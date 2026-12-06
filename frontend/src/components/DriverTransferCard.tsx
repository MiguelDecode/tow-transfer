import { useState } from "react";
import { Link } from "react-router";
import { useTransferAction } from "../hooks/useTransfers";
import { actionErrorMessage } from "../lib/errors";
import { formatDateTime } from "../lib/format";
import type { Transfer, Urgency } from "../lib/types";
import { StatusBadge, UrgencyBadge } from "./Badges";
import { AssignPanel } from "./TransferActions";

// Urgent transfers stand out with a colored edge.
const urgencyEdge: Record<Urgency, string> = {
  LOW: "border-l-slate-300",
  NORMAL: "border-l-slate-300",
  HIGH: "border-l-amber-500",
  URGENT: "border-l-red-600",
};

const buttonBase = "h-11 rounded px-4 text-sm font-medium disabled:opacity-60";

type Props = {
  transfer: Transfer;
  // "available": pending transfers anyone can take. "mine": the driver's own.
  mode: "available" | "mine";
};

export default function DriverTransferCard({ transfer: t, mode }: Props) {
  const [assigning, setAssigning] = useState(false);
  const action = useTransferAction();

  function run(name: "start" | "deliver" | "release", confirmMessage?: string) {
    if (confirmMessage && !window.confirm(confirmMessage)) return;
    action.mutate({ id: t.id, action: name });
  }

  return (
    <article
      className={`rounded-lg border border-l-4 border-slate-200 bg-white p-4 shadow-sm ${urgencyEdge[t.urgency]}`}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold">{t.plate ?? t.vin}</h2>
        <div className="flex flex-wrap justify-end gap-1.5">
          <UrgencyBadge urgency={t.urgency} />
          {mode === "mine" && <StatusBadge status={t.status} />}
        </div>
      </div>

      <p className="mt-1">
        {t.brand} {t.model}
      </p>
      <p className="mt-1 text-sm">
        {t.originCenter.name} → {t.destinationCenter.name}
      </p>
      <p className="mt-1 text-sm text-slate-600">
        {mode === "available"
          ? `Fecha deseada: ${formatDateTime(t.requestedAt)}`
          : `Fecha asignada: ${formatDateTime(t.scheduledAt)}`}
      </p>
      {t.notes && (
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{t.notes}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {t.allowedActions.selfAssign && (
          <button
            type="button"
            aria-expanded={assigning}
            onClick={() => setAssigning(!assigning)}
            className={`${buttonBase} bg-blue-600 text-white hover:bg-blue-700`}
          >
            {assigning ? "Cerrar" : "Asignármelo"}
          </button>
        )}
        {t.allowedActions.start && (
          <button
            type="button"
            disabled={action.isPending}
            onClick={() => run("start")}
            className={`${buttonBase} bg-blue-600 text-white hover:bg-blue-700`}
          >
            Iniciar traslado
          </button>
        )}
        {t.allowedActions.deliver && (
          <button
            type="button"
            disabled={action.isPending}
            onClick={() => run("deliver")}
            className={`${buttonBase} bg-green-700 text-white hover:bg-green-800`}
          >
            Marcar como entregado
          </button>
        )}
        {t.allowedActions.release && (
          <button
            type="button"
            disabled={action.isPending}
            onClick={() =>
              run(
                "release",
                "El traslado volverá a estar pendiente y sin gruista. ¿Quieres liberarlo?",
              )
            }
            className={`${buttonBase} border border-slate-300 bg-white hover:bg-slate-100`}
          >
            Liberar
          </button>
        )}
        <Link
          to={`/transfers/${t.id}`}
          className={`${buttonBase} inline-flex items-center border border-blue-600 text-blue-700 hover:bg-blue-50`}
        >
          Ver detalle
        </Link>
      </div>

      {assigning && (
        <div className="mt-4 border-t border-slate-200 pt-4">
          <AssignPanel transfer={t} />
        </div>
      )}

      {action.isError && (
        <p
          role="alert"
          className="mt-3 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          {actionErrorMessage(action.error)}
        </p>
      )}
    </article>
  );
}
