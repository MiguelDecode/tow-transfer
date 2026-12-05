import { useNavigate } from "react-router";
import UserForm from "../components/UserForm";
import { useCreateUser } from "../hooks/useUsers";
import { ApiError } from "../lib/api";
import { emptyUserForm, toCreateUserBody } from "../lib/userForm";

export default function NewUserPage() {
  const navigate = useNavigate();
  const createUser = useCreateUser();

  let serverError: string | null = null;
  if (createUser.error) {
    serverError =
      createUser.error instanceof ApiError && createUser.error.status === 409
        ? "Ya existe un usuario con ese email."
        : "No se pudo crear el usuario. Revisa los datos e inténtalo de nuevo.";
  }

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold">Nuevo usuario</h1>
      <UserForm
        mode="create"
        defaultValues={emptyUserForm}
        pending={createUser.isPending}
        serverError={serverError}
        onSubmit={(values) =>
          createUser.mutate(toCreateUserBody(values), {
            onSuccess: () => void navigate("/users"),
          })
        }
      />
    </section>
  );
}
