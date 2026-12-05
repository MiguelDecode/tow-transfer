import { useNavigate } from "react-router";
import CenterForm from "../components/CenterForm";
import { useCreateCenter } from "../hooks/useCenters";
import { ApiError } from "../lib/api";
import { emptyCenterForm, toCreateCenterBody } from "../lib/centerForm";

export default function NewCenterPage() {
  const navigate = useNavigate();
  const createCenter = useCreateCenter();

  let serverError: string | null = null;
  if (createCenter.error) {
    serverError =
      createCenter.error instanceof ApiError &&
      createCenter.error.status === 409
        ? "Ya existe un centro con ese nombre."
        : "No se pudo crear el centro. Revisa los datos e inténtalo de nuevo.";
  }

  return (
    <section className="mx-auto max-w-xl">
      <h1 className="text-2xl font-semibold">Nuevo centro</h1>
      <CenterForm
        mode="create"
        defaultValues={emptyCenterForm}
        pending={createCenter.isPending}
        serverError={serverError}
        onSubmit={(values) =>
          createCenter.mutate(toCreateCenterBody(values), {
            onSuccess: () => void navigate("/centers"),
          })
        }
      />
    </section>
  );
}
