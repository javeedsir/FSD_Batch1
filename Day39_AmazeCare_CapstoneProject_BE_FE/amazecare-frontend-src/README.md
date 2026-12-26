# AmazeCare Frontend (React + Vite + react-bootstrap)

Auth foundation: login, register, role-based route guards, role-based navbar, dashboards.

## Setup
npm create vite@latest amazecare-frontend   (React + JavaScript)
cd amazecare-frontend
npm install
npm install axios react-router-dom bootstrap react-bootstrap
Replace src/ with this folder.
npm run dev

## Backend
Connects to http://localhost:8080
Login:    POST /users/login/authenticate  { username, password } -> { token, role }
Register: POST /users/registration/new    UserInfo -> String

## Test users (from your DB) - login uses the NAME as username
Admin:   admin
Doctor:  Sreeja M
Patient: Archana M
(You need the original passwords, or register a new patient, or reset a password hash in DB.)

## Roles
ROLE_ADMIN, ROLE_DOCTOR, ROLE_PATIENT

## CORS
Backend already configured for localhost:5173 (and 3000).

## Structure
src/
  http-common.js              axios + JWT token interceptor
  common/RoleRoute.jsx        role-based route guard
  services/                   AuthService, DoctorService
  context/                    (AuthContext - to add if needed)
  components/
    auth/     Login, Register
    admin/    AdminDashboard
    doctor/   DoctorDashboard
    patient/  PatientDashboard
    Navbar.jsx, Unauthorized.jsx
  App.jsx                     routing
  main.jsx                    entry point

## Next to build
Admin: ManageDoctors (list/add/edit/delete)
Patient: BrowseDoctors, BookAppointment, MyAppointments
Doctor: DoctorAppointments, Consultation
