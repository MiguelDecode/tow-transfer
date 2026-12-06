import { useMe } from "../hooks/useAuth";
import DriverTransfersPage from "./DriverTransfersPage";
import TransfersPage from "./TransfersPage";

// Drivers get the mobile-first card view; everybody else, the table.
export default function TransfersEntryPage() {
  const me = useMe();
  return me.data?.role === "DRIVER" ? (
    <DriverTransfersPage />
  ) : (
    <TransfersPage />
  );
}
