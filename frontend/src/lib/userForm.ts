import { z } from "zod";
import type { CreateUserBody, Role, UpdateUserBody, User } from "./types";

export type UserFormValues = {
  name: string;
  email: string;
  role: Role;
  centerId: string;
  active: boolean;
  password: string;
};

export const emptyUserForm: UserFormValues = {
  name: "",
  email: "",
  role: "REQUESTER",
  centerId: "",
  active: true,
  password: "",
};

// Order in which the roles are offered in the form.
export const roleOrder: Role[] = ["REQUESTER", "DRIVER", "MANAGER", "ADMIN"];

// On creation the password is required; when editing it is only filled in to reset it.
export function buildUserFormSchema(mode: "create" | "edit") {
  const password =
    mode === "create"
      ? z.string().min(8, "Mínimo 8 caracteres").max(72, "Máximo 72 caracteres")
      : z
          .string()
          .refine((v) => v === "" || (v.length >= 8 && v.length <= 72), {
            message: "Entre 8 y 72 caracteres",
          });

  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, "Introduce el nombre")
        .max(100, "Máximo 100 caracteres"),
      email: z.email("Introduce un email válido"),
      role: z.enum(["ADMIN", "MANAGER", "DRIVER", "REQUESTER"]),
      centerId: z.string(),
      active: z.boolean(),
      password,
    })
    .refine((data) => data.role !== "REQUESTER" || data.centerId !== "", {
      message: "Selecciona el centro del solicitante",
      path: ["centerId"],
    });
}

// Only requesters belong to a center.
const centerIdFor = (values: UserFormValues) =>
  values.role === "REQUESTER" ? Number(values.centerId) : null;

export function toCreateUserBody(values: UserFormValues): CreateUserBody {
  return {
    name: values.name,
    email: values.email,
    role: values.role,
    centerId: centerIdFor(values),
    password: values.password,
  };
}

export function toUpdateUserBody(values: UserFormValues): UpdateUserBody {
  return {
    name: values.name,
    role: values.role,
    centerId: centerIdFor(values),
    active: values.active,
    ...(values.password ? { password: values.password } : {}),
  };
}

export function toUserFormValues(user: User): UserFormValues {
  return {
    name: user.name,
    email: user.email,
    role: user.role,
    centerId: user.centerId ? String(user.centerId) : "",
    active: user.active,
    password: "",
  };
}
