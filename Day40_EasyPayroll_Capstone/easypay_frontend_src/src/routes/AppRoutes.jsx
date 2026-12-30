import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import DepartmentList from "../pages/department/DepartmentList";
import DepartmentForm from "../pages/department/DepartmentForm";
import EmployeeList from "../pages/employee/EmployeeList";
import EmployeeForm from "../pages/employee/EmployeeForm";
import UserList from "../pages/user/UserList";
import UserForm from "../pages/user/UserForm";
import Unauthorized from "../components/common/Unauthorized";
import MyProfile from "../pages/profile/MyProfile";
import MyLeave from "../pages/leave/MyLeave";
import LeaveForm from "../pages/leave/LeaveForm";
import LeaveManagement from "../pages/leave/LeaveManagement";
import PayrollList from "../pages/payroll/PayrollList";
import PayrollForm from "../pages/payroll/PayrollForm";
import PayrollDetails from "../pages/payroll/PayrollDetails";
import MyPayroll from "../pages/payroll/MyPayroll";
import PayrollPolicyList from "../pages/payrollPolicy/PayrollPolicyList";
import PayrollPolicyForm from "../pages/payrollPolicy/PayrollPolicyForm";
import PaymentList from "../pages/payment/PaymentList";
import PaymentForm from "../pages/payment/PaymentForm";
import PaymentDetails from "../pages/payment/PaymentDetails";

export default function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_MANAGER",
                                "ROLE_EMPLOYEE",
                                "ROLE_PAYROLL_PROCESSOR"
                            ]}
                        >
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/departments"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                            <DepartmentList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/departments/add"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                            <DepartmentForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/departments/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                            <DepartmentForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_MANAGER"
                            ]}
                        >
                            <EmployeeList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees/add"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_MANAGER"
                            ]}
                        >
                            <EmployeeForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees/edit/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_MANAGER"
                            ]}
                        >
                            <EmployeeForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/users"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                            <UserList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/users/add"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                            <UserForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/users/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                            <UserForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/unauthorized"
                    element={<Unauthorized />}
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_EMPLOYEE"]}>
                            <MyProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-leave"
                    element={
                        <ProtectedRoute
                            allowedRoles={["ROLE_EMPLOYEE"]}
                        >
                            <MyLeave />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-leave/apply"
                    element={
                        <ProtectedRoute
                            allowedRoles={["ROLE_EMPLOYEE"]}
                        >
                            <LeaveForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/leave-management"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_MANAGER",
                                "ROLE_HR_MANAGER"
                            ]}
                        >
                            <LeaveManagement />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-payroll-details"
                    element={
                        <ProtectedRoute allowedRoles={["ROLE_EMPLOYEE"]}>
                            <PayrollDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payroll"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_PAYROLL_PROCESSOR",
                                "ROLE_MANAGER"
                            ]}
                        >
                            <PayrollList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payroll/create"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_PAYROLL_PROCESSOR"
                            ]}
                        >
                            <PayrollForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payroll/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_PAYROLL_PROCESSOR",
                                "ROLE_MANAGER"
                            ]}
                        >
                            <PayrollDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-payroll"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_EMPLOYEE"
                            ]}
                        >
                            <MyPayroll />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payroll-policy"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_ADMIN",
                                "ROLE_PAYROLL_PROCESSOR"
                            ]}
                        >
                            <PayrollPolicyList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payroll-policy/add"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_PAYROLL_PROCESSOR"
                            ]}
                        >
                            <PayrollPolicyForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payroll-policy/edit/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_PAYROLL_PROCESSOR"
                            ]}
                        >
                            <PayrollPolicyForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payments"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_PAYROLL_PROCESSOR",
                                "ROLE_ADMIN"
                            ]}
                        >
                            <PaymentList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payments/create"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_PAYROLL_PROCESSOR"
                            ]}
                        >
                            <PaymentForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payments/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "ROLE_PAYROLL_PROCESSOR",
                                "ROLE_ADMIN"
                            ]}
                        >
                            <PaymentDetails />
                        </ProtectedRoute>
                    }
                />

            </Routes>





        </BrowserRouter>

    );

}