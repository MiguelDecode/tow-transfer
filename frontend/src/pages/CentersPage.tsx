import { Link } from "react-router";
import { useAllCenters, useUpdateCenter } from "../hooks/useCenters";
import type { Center } from "../lib/types";

const headerClass = "px-4 py-3 font-medium";
const actionClass = "rounded border px-3 py-1.5 text-sm disabled:opacity-60";

export default function CentersPage() {
  const centers = useAllCenters();
  const update = useUpdateCenter();

  function toggleActive(center: Center) {
    const message = center.active
      ? `¿Desactivar «${center.name}»? Dejará de poder elegirse en traslados y usuarios, pero los traslados existentes lo conservan.`
      : `¿Reactivar «${center.name}»?`;
    if (window.confirm(message)) {
      update.mutate({ id: center.id, body: { active: !center.active } });
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Centros</h1>
        <Link
          to="/centers/new"
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Nuevo centro
        </Link>
      </div>

      {centers.isPending && (
        <p className="mt-4 text-slate-600">Cargando centros…</p>
      )}
      {centers.isError && (
        <p
          role="alert"
          className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          No se pudieron cargar los centros. Inténtalo de nuevo.
        </p>
      )}
      {update.isError && (
        <p
          role="alert"
          className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          No se pudo actualizar el centro. Inténtalo de nuevo.
        </p>
      )}

      {centers.data && (
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className={headerClass}>Nombre</th>
                <th className={headerClass}>Dirección</th>
                <th className={headerClass}>Estado</th>
                <th className={headerClass}>
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {centers.data.map((center) => (
                <tr
                  key={center.id}
                  className={center.active ? "" : "bg-slate-50 text-slate-500"}
                >
                  <td className="px-4 py-3 font-medium">{center.name}</td>
                  <td className="px-4 py-3">{center.address ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        center.active
                          ? "bg-green-100 text-green-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {center.active ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/centers/${center.id}/edit`}
                        className={`${actionClass} border-blue-600 text-blue-700 hover:bg-blue-50`}
                      >
                        Editar
                      </Link>
                      <button
                        type="button"
                        disabled={update.isPending}
                        onClick={() => toggleActive(center)}
                        className={`${actionClass} ${
                          center.active
                            ? "border-red-600 text-red-700 hover:bg-red-50"
                            : "border-green-700 text-green-800 hover:bg-green-50"
                        }`}
                      >
                        {center.active ? "Desactivar" : "Activar"}
                      </button>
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
