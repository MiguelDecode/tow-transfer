import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { centerFormSchema, type CenterFormValues } from "../lib/centerForm";
import FormField from "./FormField";

const inputClass =
  "mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2";

type Props = {
  mode: "create" | "edit";
  defaultValues: CenterFormValues;
  pending: boolean;
  serverError: string | null;
  onSubmit: (values: CenterFormValues) => void;
};

export default function CenterForm({
  mode,
  defaultValues,
  pending,
  serverError,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CenterFormValues>({
    resolver: zodResolver(centerFormSchema),
    defaultValues,
  });
  const editing = mode === "edit";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-4 space-y-4 rounded-lg border border-slate-200 bg-white p-6"
    >
      <FormField label="Nombre" htmlFor="name" error={errors.name?.message}>
        <input id="name" className={inputClass} {...register("name")} />
      </FormField>

      <FormField
        label="Dirección"
        htmlFor="address"
        error={errors.address?.message}
        hint="Opcional."
      >
        <input id="address" className={inputClass} {...register("address")} />
      </FormField>

      {/* Always rendered (so its value is kept) but only visible when editing. */}
      <label
        className={`items-center gap-2 text-sm font-medium text-slate-700 ${
          editing ? "flex" : "hidden"
        }`}
      >
        <input type="checkbox" {...register("active")} />
        Centro activo (se puede elegir en traslados y usuarios)
      </label>

      {serverError && (
        <p
          role="alert"
          className="rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          {serverError}
        </p>
      )}

      <div className="flex justify-end gap-3">
        <Link
          to="/centers"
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
              : "Crear centro"}
        </button>
      </div>
    </form>
  );
}
