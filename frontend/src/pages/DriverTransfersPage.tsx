import { useSearchParams } from "react-router";
import DriverTransferCard from "../components/DriverTransferCard";
import { useMe } from "../hooks/useAuth";
import { useTransfers } from "../hooks/useTransfers";

const MAX_ITEMS = 50;

const tabClass = (active: boolean) =>
  `h-11 rounded px-4 text-sm font-medium ${
    active
      ? "bg-blue-600 text-white"
      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
  }`;

export default function DriverTransfersPage() {
  const me = useMe();
  const [searchParams, setSearchParams] = useSearchParams();

  // The tab and the view of "my transfers" live in the URL.
  const tab = searchParams.get("tab") === "mine" ? "mine" : "available";
  const history = searchParams.get("view") === "history";

  function select(changes: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setSearchParams(next);
  }

  const available = useTransfers(
    { status: "PENDING", sort: "urgency", page: 1, pageSize: MAX_ITEMS },
    { enabled: tab === "available" },
  );
  const mine = useTransfers(
    {
      driverId: me.data?.id ?? 0,
      statuses: history
        ? ["DELIVERED", "CANCELLED"]
        : ["ASSIGNED", "IN_PROGRESS"],
      sort: history ? "created" : "scheduled",
      page: 1,
      pageSize: MAX_ITEMS,
    },
    { enabled: tab === "mine" && me.data !== undefined && me.data !== null },
  );

  const query = tab === "available" ? available : mine;
  const { data } = query;

  const emptyMessage =
    tab === "available"
      ? "No hay traslados disponibles ahora mismo."
      : history
        ? "Todavía no tienes traslados entregados."
        : "No tienes traslados por hacer. Mira los disponibles.";

  return (
    <section>
      <div role="tablist" className="grid grid-cols-2 gap-2">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "available"}
          className={tabClass(tab === "available")}
          onClick={() => select({ tab: null, view: null })}
        >
          Disponibles
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "mine"}
          className={tabClass(tab === "mine")}
          onClick={() => select({ tab: "mine" })}
        >
          Mis traslados
        </button>
      </div>

      {tab === "mine" && (
        <div className="mt-3">
          <label
            htmlFor="view"
            className="block text-sm font-medium text-slate-700"
          >
            Ver
          </label>
          <select
            id="view"
            value={history ? "history" : "todo"}
            onChange={(event) =>
              select({
                view: event.target.value === "history" ? "history" : null,
              })
            }
            className="mt-1 h-11 w-full rounded border border-slate-300 bg-white px-3 text-sm sm:w-64"
          >
            <option value="todo">Por hacer</option>
            <option value="history">Historial</option>
          </select>
        </div>
      )}

      <div className="mt-4 space-y-3">
        {query.isPending && (
          <p className="text-slate-600">Cargando traslados…</p>
        )}

        {query.isError && (
          <p
            role="alert"
            className="rounded bg-red-50 px-3 py-2 text-sm text-red-800"
          >
            No se pudieron cargar los traslados. Inténtalo de nuevo.
          </p>
        )}

        {data && data.items.length === 0 && (
          <p className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-center text-slate-600">
            {emptyMessage}
          </p>
        )}

        {data?.items.map((transfer) => (
          <DriverTransferCard
            key={transfer.id}
            transfer={transfer}
            mode={tab}
          />
        ))}

        {data && data.total > data.items.length && (
          <p className="text-center text-sm text-slate-500">
            Mostrando los primeros {data.items.length} de {data.total}{" "}
            traslados.
          </p>
        )}
      </div>
    </section>
  );
}
