import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getAllEmployees } from "../../services/employeeService";

import Layout from "../../components/Layout";

import {
    getAllUsers,
    addUser,
    getUserById,
    updateUser
} from "../../services/userService";

function UserForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [employees, setEmployees] = useState([]);

    const [formData, setFormData] = useState({

        employeeId: "",

        username: "",

        email: "",

        password: "",

        role: ""

    });

    useEffect(() => {

        loadEmployees();

        if (isEdit) {

            loadUser();

        }

    }, []);

    const loadEmployees = async () => {

        try {

            const employeeData = await getAllEmployees();

            const userData = await getAllUsers();

            const usedEmployeeIds = userData.map(

                user => user.employee.employeeId

            );

            const availableEmployees = employeeData.filter(employee =>

                employee.status === "ACTIVE" &&

                (

                    isEdit ||

                    !usedEmployeeIds.includes(employee.employeeId)

                )

            );

            setEmployees(availableEmployees);

        }

        catch (error) {

            console.log(error);

        }

    };

    const loadUser = async () => {

        try {

            const user = await getUserById(id);

            setFormData({

                employeeId: user.employee.employeeId,

                username: user.username,

                email: user.email,

                password: "",

                role: user.role

            });

        }

        catch (error) {

            console.log(error);

            toast.error("Unable to load user details.");

        }

    };


    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({

            ...formData,

            [name]: value

        });

    };

    const validateForm = () => {

        if (!formData.employeeId) {

            toast.error("Please select an employee.");

            return false;

        }

        if (!formData.username.trim()) {

            toast.error("Username is required.");

            return false;

        }

        if (!formData.email.trim()) {

            toast.error("Email is required.");

            return false;

        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(formData.email)) {

            toast.error("Invalid email address.");

            return false;

        }

        if (!isEdit) {

            const passwordRegex =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

            if (!passwordRegex.test(formData.password)) {

                toast.error(

                    "Password must contain uppercase, lowercase, number and special character."

                );

                return false;

            }

        }

        if (!formData.role) {

            toast.error("Please select a role.");

            return false;

        }

        return true;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validateForm()) return;

        try {

            if (isEdit) {

                const updatedUser = {

                    username: formData.username,

                    email: formData.email,

                    role: formData.role,

                    employeeId: formData.employeeId

                };

                await updateUser(id, updatedUser);

                toast.success("User updated successfully.");

            }
            else {

                await addUser(formData);

                toast.success("User created successfully.");

            }

            navigate("/users");

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Operation failed."

            );

        }

    };

    return (

        <Layout>

            <div className="container">

                <div className="card shadow border-0">

                    <div className="card-header bg-white">

                        <h3>

                            {

                                isEdit

                                    ? "Edit User"

                                    : "Create User"

                            }

                        </h3>

                    </div>

                    <form className="card-body" onSubmit={handleSubmit}>

                        {/* Employee */}

                        <div className="mb-3">

                            <label className="form-label">

                                Employee

                            </label>

                            <select

                                className="form-select"

                                name="employeeId"

                                value={formData.employeeId}

                                onChange={handleChange}

                                disabled={isEdit}

                            >

                                <option value="">

                                    Select Employee

                                </option>

                                {

                                    employees.map(employee => (

                                        <option

                                            key={employee.employeeId}

                                            value={employee.employeeId}

                                        >

                                            {employee.firstName} {employee.lastName} ({employee.department.departmentName})

                                        </option>

                                    ))

                                }

                            </select>

                        </div>

                        {/* Username */}

                        <div className="mb-3">

                            <label className="form-label">

                                Username

                            </label>

                            <input

                                type="text"

                                className="form-control"

                                name="username"

                                value={formData.username}

                                onChange={handleChange}

                            />

                        </div>

                        {/* Email */}

                        <div className="mb-3">

                            <label className="form-label">

                                Email

                            </label>

                            <input

                                type="email"

                                className="form-control"

                                name="email"

                                value={formData.email}

                                onChange={handleChange}

                            />

                        </div>

                        {/* Password */}

                        {

                            !isEdit &&

                            <div className="mb-3">

                                <label className="form-label">

                                    Password

                                </label>

                                <input

                                    type="password"

                                    className="form-control"

                                    name="password"

                                    value={formData.password}

                                    onChange={handleChange}

                                />

                            </div>

                        }

                        {/* Role */}

                        <div className="mb-4">

                            <label className="form-label">

                                Role

                            </label>

                            <select
                                className="form-select"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                            >

                                <option value="">
                                    Select Role
                                </option>

                                <option value="ADMIN">
                                    ADMIN
                                </option>

                                <option value="MANAGER">
                                    MANAGER
                                </option>

                                <option value="EMPLOYEE">
                                    EMPLOYEE
                                </option>

                                <option value="PAYROLL_PROCESSOR">
                                    PAYROLL PROCESSOR
                                </option>

                            </select>

                        </div>

                        <div className="d-flex gap-3">

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >

                                {

                                    isEdit

                                        ? "Update User"

                                        : "Create User"

                                }

                            </button>

                            <button

                                className="btn btn-secondary"

                                onClick={() => navigate("/users")}

                            >

                                Cancel

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </Layout>

    );

}

export default UserForm;