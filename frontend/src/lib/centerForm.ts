import { z } from "zod";
import type { Center, CreateCenterBody, UpdateCenterBody } from "./types";

export type CenterFormValues = {
  name: string;
  address: string;
  active: boolean;
};

export const emptyCenterForm: CenterFormValues = {
  name: "",
  address: "",
  active: true,
};

export const centerFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Introduce el nombre")
    .max(100, "Máximo 100 caracteres"),
  address: z.string().trim().max(200, "Máximo 200 caracteres"),
  active: z.boolean(),
});

export function toCreateCenterBody(values: CenterFormValues): CreateCenterBody {
  return { name: values.name, address: values.address || null };
}

export function toUpdateCenterBody(values: CenterFormValues): UpdateCenterBody {
  return {
    name: values.name,
    address: values.address || null,
    active: values.active,
  };
}

export function toCenterFormValues(center: Center): CenterFormValues {
  return {
    name: center.name,
    address: center.address ?? "",
    active: center.active,
  };
}
