import { Link, Navigate, useNavigate, useParams } from "react-router";
import CenterForm from "../components/CenterForm";
import { useAllCenters, useUpdateCenter } from "../hooks/useCenters";
import { ApiError } from "../lib/api";
import { toCenterFormValues, toUpdateCenterBody } from "../lib/centerForm";

export default function EditCenterPage() {
  const params = useParams();
  const id = Number(params.id);
  const navigate = useNavigate();
  const centers = useAllCenters();
  const update = useUpdateCenter();

  if (!Number.isInteger(id) || id <= 0) {
    return <Navigate to="/centers" replace />;
  }
  if (centers.isPending) {
    return <p className="text-slate-600">Cargando centro…</p>;
  }

  const center = centers.data?.find((candidate) => candidate.id === id);
  if (centers.isError || !center) {
    return (
      <section>
        <Link to="/centers" className="text-sm text-blue-700 hover:underline">
          ← Volver a los centros
        </Link>
        <p
          role="alert"
          className="mt-3 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          No se encontró el centro.
        </p>
      </section>
    );
  }

  let serverError: string | null = null;
  if (update.error) {
    serverError =
      update.error instanceof ApiError && update.error.status === 409
        ? "Ya existe un centro con ese nombre."
        : "No se pudo guardar el centro. Revisa los datos e inténtalo de nuevo.";
  }

  return (
    <section className="mx-auto max-w-xl">
      <h1 className="text-2xl font-semibold">Editar centro</h1>
      <CenterForm
        mode="edit"
        defaultValues={toCenterFormValues(center)}
        pending={update.isPending}
        serverError={serverError}
        onSubmit={(values) =>
          update.mutate(
            { id, body: toUpdateCenterBody(values) },
            { onSuccess: () => void navigate("/centers") },
          )
        }
      />
    </section>
  );
}
