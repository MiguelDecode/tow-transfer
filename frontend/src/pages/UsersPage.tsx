import { Link } from "react-router";
import { useMe } from "../hooks/useAuth";
import { useCenters } from "../hooks/useCenters";
import { useUpdateUser, useUsers } from "../hooks/useUsers";
import { roleLabels } from "../lib/labels";
import type { User } from "../lib/types";

const headerClass = "px-4 py-3 font-medium";
const actionClass = "rounded border px-3 py-1.5 text-sm disabled:opacity-60";

export default function UsersPage() {
  const me = useMe();
  const users = useUsers();
  const centers = useCenters();
  const update = useUpdateUser();

  const centerNames = new Map(
    (centers.data ?? []).map((center) => [center.id, center.name]),
  );

  function toggleActive(user: User) {
    const message = user.active
      ? `¿Desactivar a ${user.name}? No podrá iniciar sesión, pero se conserva su historial.`
      : `¿Reactivar a ${user.name}?`;
    if (window.confirm(message)) {
      update.mutate({ id: user.id, body: { active: !user.active } });
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Usuarios</h1>
        <Link
          to="/users/new"
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Nuevo usuario
        </Link>
      </div>

      {users.isPending && (
        <p className="mt-4 text-slate-600">Cargando usuarios…</p>
      )}
      {users.isError && (
        <p
          role="alert"
          className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          No se pudieron cargar los usuarios. Inténtalo de nuevo.
        </p>
      )}
      {update.isError && (
        <p
          role="alert"
          className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          No se pudo actualizar el usuario. Inténtalo de nuevo.
        </p>
      )}

      {users.data && (
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className={headerClass}>Nombre</th>
                <th className={headerClass}>Email</th>
                <th className={headerClass}>Rol</th>
                <th className={headerClass}>Centro</th>
                <th className={headerClass}>Estado</th>
                <th className={headerClass}>
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.data.map((user) => (
                <tr
                  key={user.id}
                  className={user.active ? "" : "bg-slate-50 text-slate-500"}
                >
                  <td className="px-4 py-3 font-medium">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{roleLabels[user.role]}</td>
                  <td className="px-4 py-3">
                    {user.centerId
                      ? (centerNames.get(user.centerId) ?? "—")
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        user.active
                          ? "bg-green-100 text-green-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {user.active ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {user.id === me.data?.id ? (
                        <span className="text-slate-500">Tú</span>
                      ) : (
                        <>
                          <Link
                            to={`/users/${user.id}/edit`}
                            className={`${actionClass} border-blue-600 text-blue-700 hover:bg-blue-50`}
                          >
                            Editar
                          </Link>
                          <button
                            type="button"
                            disabled={update.isPending}
                            onClick={() => toggleActive(user)}
                            className={`${actionClass} ${
                              user.active
                                ? "border-red-600 text-red-700 hover:bg-red-50"
                                : "border-green-700 text-green-800 hover:bg-green-50"
                            }`}
                          >
                            {user.active ? "Desactivar" : "Activar"}
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
