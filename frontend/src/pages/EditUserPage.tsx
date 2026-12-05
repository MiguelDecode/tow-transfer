import { Link, Navigate, useNavigate, useParams } from "react-router";
import UserForm from "../components/UserForm";
import { useMe } from "../hooks/useAuth";
import { useUpdateUser, useUsers } from "../hooks/useUsers";
import { toUpdateUserBody, toUserFormValues } from "../lib/userForm";

export default function EditUserPage() {
  const params = useParams();
  const id = Number(params.id);
  const navigate = useNavigate();
  const me = useMe();
  const users = useUsers();
  const update = useUpdateUser();

  if (!Number.isInteger(id) || id <= 0 || id === me.data?.id) {
    return <Navigate to="/users" replace />;
  }
  if (users.isPending) {
    return <p className="text-slate-600">Cargando usuario…</p>;
  }

  const user = users.data?.find((candidate) => candidate.id === id);
  if (users.isError || !user) {
    return (
      <section>
        <Link to="/users" className="text-sm text-blue-700 hover:underline">
          ← Volver a los usuarios
        </Link>
        <p
          role="alert"
          className="mt-3 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          No se encontró el usuario.
        </p>
      </section>
    );
  }

  const serverError = update.error
    ? "No se pudo guardar el usuario. Revisa los datos e inténtalo de nuevo."
    : null;

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold">Editar usuario</h1>
      <UserForm
        mode="edit"
        defaultValues={toUserFormValues(user)}
        pending={update.isPending}
        serverError={serverError}
        onSubmit={(values) =>
          update.mutate(
            { id, body: toUpdateUserBody(values) },
            { onSuccess: () => void navigate("/users") },
          )
        }
      />
    </section>
  );
}
