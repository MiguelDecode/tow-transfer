import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth";
import LoginPage from "./pages/LoginPage";
import NewTransferPage from "./pages/NewTransferPage";
import AccountPage from "./pages/AccountPage";
import EditTransferPage from "./pages/EditTransferPage";
import TransferDetailPage from "./pages/TransferDetailPage";
import RequireRole from "./components/RequireRole";
import EditUserPage from "./pages/EditUserPage";
import NewUserPage from "./pages/NewUserPage";
import UsersPage from "./pages/UsersPage";
import CentersPage from "./pages/CentersPage";
import EditCenterPage from "./pages/EditCenterPage";
import NewCenterPage from "./pages/NewCenterPage";
import TransfersEntryPage from "./pages/TransfersEntryPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/transfers" replace />} />
          <Route path="/transfers" element={<TransfersEntryPage />} />
          <Route path="/transfers/new" element={<NewTransferPage />} />
          <Route path="/transfers/:id" element={<TransferDetailPage />} />
          <Route path="/transfers/:id/edit" element={<EditTransferPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route element={<RequireRole roles={["ADMIN"]} />}>
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/new" element={<NewUserPage />} />
            <Route path="/users/:id/edit" element={<EditUserPage />} />
            <Route path="/centers" element={<CentersPage />} />
            <Route path="/centers/new" element={<NewCenterPage />} />
            <Route path="/centers/:id/edit" element={<EditCenterPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
