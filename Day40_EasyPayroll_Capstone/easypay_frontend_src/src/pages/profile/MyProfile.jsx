import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import Layout from "../../components/Layout";
import { useAuth } from "../../context/AuthContext";
import { getEmployeeById } from "../../services/employeeService";

import "./MyProfile.css";

function MyProfile() {

    const { user } = useAuth();

    const [employee, setEmployee] = useState(null);

    useEffect(() => {

    if (user?.employeeId) {
        loadProfile();
    }

}, [user]);

    const loadProfile = async () => {
    try {
        const employeeData = await getEmployeeById(user.employeeId);

        console.log(employeeData);

        setEmployee(employeeData);
    } catch (error) {
        console.error(error);
    }
};

    if (!employee) {
        return (
            <Layout>
                <div className="text-center mt-5">
                    Loading...
                </div>
            </Layout>
        );
    }

    return (

        <Layout>

            <div className="profile-container">

                <div className="profile-card">

                    <div className="profile-header">

                        <FaUserCircle className="profile-avatar" />

                        <div>

                            <h2>
                                {employee.firstName} {employee.lastName}
                            </h2>

                            <p>{employee.designation}</p>

                        </div>

                    </div>

                    <div className="profile-grid">

                        <div>

                            <label>Employee ID</label>

                            <p>{employee.employeeId}</p>

                        </div>

                        <div>

                            <label>Email</label>

                            <p>{employee.email}</p>

                        </div>

                        <div>

                            <label>Phone</label>

                            <p>{employee.phoneNumber}</p>

                        </div>

                        <div>

                            <label>Department</label>

                            <p>{employee.department?.departmentName}</p>

                        </div>

                        <div>

                            <label>Department Head</label>

                            <p>{employee.department?.departmentHead}</p>

                        </div>

                        <div>

                            <label>Designation</label>

                            <p>{employee.designation}</p>

                        </div>

                        <div>

                            <label>Basic Salary</label>

                            <p>
                                ₹ {employee.basicSalary?.toLocaleString()}
                            </p>

                        </div>

                        <div>

                            <label>Status</label>

                            <span
                                className={
                                    employee.status === "ACTIVE"
                                        ? "badge bg-success"
                                        : "badge bg-danger"
                                }
                            >
                                {employee.status}
                            </span>

                        </div>

                        <div>

                            <label>Role</label>

                            <p>
                                {user.role.replace("ROLE_", "")}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default MyProfile;