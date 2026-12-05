import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Link } from "react-router";
import { useCenters } from "../hooks/useCenters";
import { roleLabels } from "../lib/labels";
import {
  buildUserFormSchema,
  roleOrder,
  type UserFormValues,
} from "../lib/userForm";
import FormField from "./FormField";

const inputClass =
  "mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2";

type Props = {
  mode: "create" | "edit";
  defaultValues: UserFormValues;
  pending: boolean;
  serverError: string | null;
  onSubmit: (values: UserFormValues) => void;
};

export default function UserForm({
  mode,
  defaultValues,
  pending,
  serverError,
  onSubmit,
}: Props) {
  const centers = useCenters();
  const [showPassword, setShowPassword] = useState(false);
  const schema = useMemo(() => buildUserFormSchema(mode), [mode]);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const role = useWatch({ control, name: "role" });
  const isRequester = role === "REQUESTER";
  const editing = mode === "edit";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-4 grid gap-4 rounded-lg border border-slate-200 bg-white p-6 sm:grid-cols-2"
    >
      <FormField label="Nombre" htmlFor="name" error={errors.name?.message}>
        <input id="name" className={inputClass} {...register("name")} />
      </FormField>

      <FormField
        label="Email"
        htmlFor="email"
        error={errors.email?.message}
        hint={
          editing
            ? "El email no se puede cambiar."
            : "Será su usuario para entrar."
        }
      >
        <input
          id="email"
          type="email"
          readOnly={editing}
          className={`${inputClass} ${editing ? "bg-slate-100 text-slate-600" : ""}`}
          {...register("email")}
        />
      </FormField>

      <FormField label="Rol" htmlFor="role" error={errors.role?.message}>
        <select id="role" className={inputClass} {...register("role")}>
          {roleOrder.map((value) => (
            <option key={value} value={value}>
              {roleLabels[value]}
            </option>
          ))}
        </select>
      </FormField>

      {/* Always rendered (so its value is kept) but only visible for requesters. */}
      <FormField
        label="Centro"
        htmlFor="centerId"
        error={errors.centerId?.message}
        hint="Solo los solicitantes pertenecen a un centro."
        className={isRequester ? "" : "hidden"}
      >
        <select id="centerId" className={inputClass} {...register("centerId")}>
          <option value="">Seleccionar…</option>
          {(centers.data ?? []).map((center) => (
            <option key={center.id} value={center.id}>
              {center.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        label={editing ? "Nueva contraseña (opcional)" : "Contraseña inicial"}
        htmlFor="password"
        error={errors.password?.message}
        hint={
          editing
            ? "Déjala vacía para no cambiarla. Comunícasela al usuario por un canal seguro."
            : "Entre 8 y 72 caracteres. El usuario podrá cambiarla desde «Mi cuenta»."
        }
      >
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          className={inputClass}
          {...register("password")}
        />
        <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(event) => setShowPassword(event.target.checked)}
          />
          Mostrar contraseña
        </label>
      </FormField>

      {editing && (
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" {...register("active")} />
            Usuario activo (puede iniciar sesión)
          </label>
        </div>
      )}

      {serverError && (
        <p
          role="alert"
          className="rounded bg-red-50 px-3 py-2 text-sm text-red-800 sm:col-span-2"
        >
          {serverError}
        </p>
      )}

      <div className="flex justify-end gap-3 sm:col-span-2">
        <Link
          to="/users"
          className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100"
        >
          Cancelar
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {pending
            ? "Guardando…"
            : editing
              ? "Guardar cambios"
              : "Crear usuario"}
        </button>
      </div>
    </form>
  );
}
