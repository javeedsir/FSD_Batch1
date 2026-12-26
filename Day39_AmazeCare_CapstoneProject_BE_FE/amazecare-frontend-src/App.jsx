import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

import Login from "./components/auth/Login";
import OAuth2Redirect from "./components/auth/OAuth2Redirect";
import ForgotPassword from "./components/auth/ForgotPassword";
import ResetPassword from "./components/auth/ResetPassword";
import Register from "./components/auth/Register";
import Unauthorized from "./components/Unauthorized";
import RoleRoute from "./common/RoleRoute";

import AdminDashboard from "./components/admin/AdminDashboard";
import ManageDoctors from "./components/admin/ManageDoctors";
import AddDoctor from "./components/admin/AddDoctor";
import EditDoctor from "./components/admin/EditDoctor";
import ManagePatients from "./components/admin/ManagePatients";
import AddPatient from "./components/admin/AddPatient";
import EditPatient from "./components/admin/EditPatient";
import ManageAppointments from "./components/admin/ManageAppointments";

import DoctorDashboard from "./components/doctor/DoctorDashboard";
import DoctorAppointments from "./components/doctor/DoctorAppointments";
import ChangePassword from "./components/doctor/ChangePassword";
import Consultation from "./components/doctor/Consultation";

import PatientDashboard from "./components/patient/PatientDashboard";
import CompleteProfile from "./components/patient/CompleteProfile";
import BrowseDoctors from "./components/patient/BrowseDoctors";
import BookAppointment from "./components/patient/BookAppointment";
import MyAppointments from "./components/patient/MyAppointments";
import MedicalHistory from "./components/patient/MedicalHistory";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/oauth2/redirect" element={<OAuth2Redirect />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/unauthorized" element={<Unauthorized />} />
                <Route path="/change-password" element={<RoleRoute allowedRole="ANY"><ChangePassword /></RoleRoute>} />

                {/* Admin */}
                <Route path="/admin/dashboard" element={<RoleRoute allowedRole="ROLE_ADMIN"><AdminDashboard /></RoleRoute>} />
                <Route path="/admin/doctors" element={<RoleRoute allowedRole="ROLE_ADMIN"><ManageDoctors /></RoleRoute>} />
                <Route path="/admin/doctors/add" element={<RoleRoute allowedRole="ROLE_ADMIN"><AddDoctor /></RoleRoute>} />
                <Route path="/admin/doctors/edit/:id" element={<RoleRoute allowedRole="ROLE_ADMIN"><EditDoctor /></RoleRoute>} />
                <Route path="/admin/patients" element={<RoleRoute allowedRole="ROLE_ADMIN"><ManagePatients /></RoleRoute>} />
                <Route path="/admin/patients/add" element={<RoleRoute allowedRole="ROLE_ADMIN"><AddPatient /></RoleRoute>} />
                <Route path="/admin/patients/edit/:id" element={<RoleRoute allowedRole="ROLE_ADMIN"><EditPatient /></RoleRoute>} />
                <Route path="/admin/appointments" element={<RoleRoute allowedRole="ROLE_ADMIN"><ManageAppointments /></RoleRoute>} />

                {/* Doctor */}
                <Route path="/doctor/dashboard" element={<RoleRoute allowedRole="ROLE_DOCTOR"><DoctorDashboard /></RoleRoute>} />
                <Route path="/doctor/appointments" element={<RoleRoute allowedRole="ROLE_DOCTOR"><DoctorAppointments /></RoleRoute>} />
                <Route path="/doctor/consultation/:appointmentId" element={<RoleRoute allowedRole="ROLE_DOCTOR"><Consultation /></RoleRoute>} />
                <Route path="/doctor/change-password" element={<RoleRoute allowedRole="ROLE_DOCTOR"><ChangePassword /></RoleRoute>} />

                {/* Patient */}
                <Route path="/patient/dashboard" element={<RoleRoute allowedRole="ROLE_PATIENT"><PatientDashboard /></RoleRoute>} />
                <Route path="/patient/profile" element={<RoleRoute allowedRole="ROLE_PATIENT"><CompleteProfile /></RoleRoute>} />
                <Route path="/patient/doctors" element={<RoleRoute allowedRole="ROLE_PATIENT"><BrowseDoctors /></RoleRoute>} />
                <Route path="/patient/book" element={<RoleRoute allowedRole="ROLE_PATIENT"><BookAppointment /></RoleRoute>} />
                <Route path="/patient/appointments" element={<RoleRoute allowedRole="ROLE_PATIENT"><MyAppointments /></RoleRoute>} />
                <Route path="/patient/history" element={<RoleRoute allowedRole="ROLE_PATIENT"><MedicalHistory /></RoleRoute>} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
