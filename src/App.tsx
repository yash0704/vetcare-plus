import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppShell from "./layouts/AppShell";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";

import PetsPage from "./pages/pets/Pets";
import AddPetPage from "./pages/pets/AddPet";
import EditPetPage from "./pages/pets/EditPet";
import PetDetailsPage from "./pages/pets/PetDetails";

import VetsPage from "./pages/vets/Vets";
import VetDetailsPage from "./pages/vets/VetDetails";
import AddVetPage from "./pages/vets/AddVet";
import EditVetPage from "./pages/vets/EditVet";

import OwnersPage from "./pages/owners/Owners";
import AddOwnerPage from "./pages/owners/AddOwner";
import OwnerDetailsPage from "./pages/owners/OwnerDetails";
import EditOwnerPage from "./pages/owners/EditOwner";

import AppointmentsPage from "./pages/appointments/Appointments";
import AppointmentDetailsPage from "./pages/appointments/AppointmentDetails";
import AppointmentEdit from "./pages/appointments/AppointmentEdit";

import InvoicesPage from "./pages/invoices/Invoices";
import InvoiceDetailsPage from "./pages/invoices/InvoiceDetails";
import AddInvoicePage from "./pages/invoices/AddInvoice";
import EditInvoicePage from "./pages/invoices/EditInvoice";

import ApptCalendarPage from "./pages/appointments/ApptCalendar";
import HealthPage from "./pages/health/Health";
import PayCheckoutPage from "./pages/payments/PayCheckout";
import PayResultPage from "./pages/payments/PayResult";
import SettingsPage from "./pages/settings/Settings";
import AddMedication from "./pages/health/AddMedication";
import AddVaccine from "./pages/health/AddVaccine";
import ViewVaccine from "./pages/health/ViewVaccine";
import EditVaccine from "./pages/health/EditVaccine";

// RBAC helpers
import ProtectedRoute from "./components/ProtectedRoute";
import RequireRole from "./components/RequireRole";
import Forbidden from "./pages/system/Forbidden";

// simple stub pages (kept as-is for structure)
const Page = ({ title }: { title: string }) => (
  <div className="space-y-2">
    <h1 className="text-2xl font-bold">{title}</h1>
    <p className="text-gray-600">Frontend-only stub page. We will design this next.</p>
  </div>
);

function Vets() { return <Page title="Vets" />; }
function Owners() { return <Page title="Owners" />; }
function Appointments() { return <Page title="Appointments" />; }
function Invoices() { return <Page title="Invoices" />; }
function HealthRecords() { return <Page title="Health Records" />; }
function Settings() { return <Page title="Settings" />; }
function NotFound() { return <Page title="404 — Page Not Found" />; }

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public (no AppShell) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Auth-required section */}
        <Route element={<ProtectedRoute />}>
          {/* Dashboard: any authenticated role */}
          <Route path="/dashboard" element={<AppShell><Dashboard /></AppShell>} />

          {/* OWNER-only */}
          <Route
            path="/pets"
            element={<><RequireRole allow={['OWNER']} /><AppShell><PetsPage /></AppShell></>}
          />
          <Route
            path="/pets/add"
            element={<><RequireRole allow={['OWNER']} /><AppShell><AddPetPage /></AppShell></>}
          />
          <Route
            path="/pets/:id/edit"
            element={<><RequireRole allow={['OWNER']} /><AppShell><EditPetPage /></AppShell></>}
          />
          <Route
            path="/pets/:id"
            element={<><RequireRole allow={['OWNER']} /><AppShell><PetDetailsPage /></AppShell></>}
          />
          <Route
            path="/appointments"
            element={<><RequireRole allow={['OWNER']} /><AppShell><AppointmentsPage /></AppShell></>}
          />
          {/* add must be distinct from :id */}
          <Route
            path="/appointments/add"
            element={<><RequireRole allow={['OWNER']} /><AppShell><AppointmentEdit /></AppShell></>}
          />
          <Route
            path="/appointments/:id/edit"
            element={<><RequireRole allow={['OWNER']} /><AppShell><AppointmentEdit /></AppShell></>}
          />
          <Route
            path="/appointments/:id"
            element={<><RequireRole allow={['OWNER']} /><AppShell><AppointmentDetailsPage /></AppShell></>}
          />
          <Route
            path="/pay/checkout/:apptId"
            element={<><RequireRole allow={['OWNER']} /><AppShell><PayCheckoutPage /></AppShell></>}
          />
          <Route
            path="/pay/result"
            element={<><RequireRole allow={['OWNER']} /><AppShell><PayResultPage /></AppShell></>}
          />

          {/* VET-only (medical & schedule) */}
          <Route
            path="/health"
            element={<><RequireRole allow={['VET']} /><AppShell><HealthPage /></AppShell></>}
          />
          <Route
            path="/pets/:id/add-medication"
            element={<><RequireRole allow={['VET']} /><AppShell><AddMedication /></AppShell></>}
          />
          <Route
            path="/pets/:id/add-vaccine"
            element={<><RequireRole allow={['VET']} /><AppShell><AddVaccine /></AppShell></>}
          />
          <Route
            path="/vaccines/:id/view"
            element={<><RequireRole allow={['VET']} /><AppShell><ViewVaccine /></AppShell></>}
          />
          <Route
            path="/vaccines/:id/edit"
            element={<><RequireRole allow={['VET']} /><AppShell><EditVaccine /></AppShell></>}
          />
          {/* Calendar: allow all roles */}
          <Route
            path="/appointments/calendar"
            element={<><RequireRole allow={['OWNER','VET','ADMIN']} /><AppShell><ApptCalendarPage /></AppShell></>}
          />

          {/* ADMIN-only (directory/master data) */}
          <Route
            path="/vets"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><VetsPage /></AppShell></>}
          />
          <Route
            path="/vets/add"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><AddVetPage /></AppShell></>}
          />
          <Route
            path="/vets/:id"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><VetDetailsPage /></AppShell></>}
          />
          <Route
            path="/vets/:id/edit"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><EditVetPage /></AppShell></>}
          />
          <Route
            path="/owners"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><OwnersPage /></AppShell></>}
          />
          <Route
            path="/owners/add"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><AddOwnerPage /></AppShell></>}
          />
          <Route
            path="/owners/:id"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><OwnerDetailsPage /></AppShell></>}
          />
          <Route
            path="/owners/:id/edit"
            element={<><RequireRole allow={['ADMIN']} /><AppShell><EditOwnerPage /></AppShell></>}
          />

          {/* Shared: ADMIN or OWNER */}
          <Route
            path="/invoices"
            element={<><RequireRole allow={['ADMIN','OWNER']} /><AppShell><InvoicesPage /></AppShell></>}
          />
          <Route
            path="/invoices/add"
            element={<><RequireRole allow={['ADMIN','OWNER']} /><AppShell><AddInvoicePage /></AppShell></>}
          />
          <Route
            path="/invoices/:id"
            element={<><RequireRole allow={['ADMIN','OWNER']} /><AppShell><InvoiceDetailsPage /></AppShell></>}
          />
          <Route
            path="/invoices/:id/edit"
            element={<><RequireRole allow={['ADMIN','OWNER']} /><AppShell><EditInvoicePage /></AppShell></>}
          />

          {/* Settings: any authenticated role */}
          <Route path="/settings" element={<AppShell><SettingsPage /></AppShell>} />
        </Route>

        {/* Redirects, errors */}
        <Route path="/403" element={<Forbidden />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<AppShell><NotFound /></AppShell>} />
      </Routes>
    </BrowserRouter>
  );
}