import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import Layout from "../../components/Layout";

import {
    addEmployee,
    updateEmployee,
    getEmployeeById
} from "../../services/employeeService";

import { getAllDepartments } from "../../services/departmentService";

function EmployeeForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = !!id;

    const [departments, setDepartments] = useState([]);

    const [employee, setEmployee] = useState({

        firstName: "",

        lastName: "",

        email: "",

        phoneNumber: "",

        designation: "",

        basicSalary: "",

        departmentId: ""

    });

    const [errors, setErrors] = useState({});

    useEffect(() => {

        loadDepartments();

        if (isEdit) {

            loadEmployee();

        }

    }, []);

    const loadDepartments = async () => {

        try {

            const data = await getAllDepartments();

            setDepartments(data);

        }

        catch {

            toast.error("Unable to load departments.");

        }

    };

    const loadEmployee = async () => {

        try {

            const data = await getEmployeeById(id);

            setEmployee({

                firstName: data.firstName,

                lastName: data.lastName,

                email: data.email,

                phoneNumber: data.phoneNumber,

                designation: data.designation,

                basicSalary: data.basicSalary,

                departmentId: data.department.departmentId

            });

        }

        catch {

            toast.error("Unable to load employee.");

        }

    };

    const handleChange = (e) => {

        setEmployee({

            ...employee,

            [e.target.name]: e.target.value

        });

    };

    const validate = () => {

        const temp = {};

        if (!employee.firstName.trim()) {

            temp.firstName = "First Name is required.";

        } else if (!/^[A-Z][a-zA-Z]{2,29}$/.test(employee.firstName)) {

            temp.firstName =
                "First Name should start with a capital letter and contain 3-30 letters.";

        }

        if (!employee.lastName.trim()) {

            temp.lastName = "Last Name is required.";

        } else if (!/^[A-Z][a-zA-Z]{2,29}$/.test(employee.lastName)) {

            temp.lastName =
                "Last Name should start with a capital letter and contain 3-30 letters.";

        }

        if (!employee.email.trim()) {

            temp.email = "Email is required.";

        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) {

            temp.email = "Enter a valid email address.";

        }

        if (!employee.phoneNumber.trim()) {

            temp.phoneNumber = "Phone Number is required.";

        } else if (!/^[6-9][0-9]{9}$/.test(employee.phoneNumber)) {

            temp.phoneNumber =
                "Phone Number must contain exactly 10 digits.";

        }

        if (!employee.designation.trim()) {

            temp.designation = "Designation is required.";

        }

        if (!employee.basicSalary) {

            temp.basicSalary = "Basic Salary is required.";

        } else if (Number(employee.basicSalary) <= 0) {

            temp.basicSalary =
                "Basic Salary must be greater than zero.";

        }

        if (!employee.departmentId) {

            temp.departmentId = "Please select a Department.";

        }

        setErrors(temp);

        return Object.keys(temp).length === 0;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate())
            return;

        try {

            const payload = {

                firstName: employee.firstName.trim(),

                lastName: employee.lastName.trim(),

                email: employee.email.trim(),

                phoneNumber: employee.phoneNumber.trim(),

                designation: employee.designation.trim(),

                basicSalary: Number(employee.basicSalary),

                departmentId: Number(employee.departmentId)

            };

            if (isEdit) {

                await updateEmployee(id, payload);

                toast.success("Employee updated successfully.");

            }

            else {

                await addEmployee(payload);

                toast.success("Employee added successfully.");

            }

            navigate("/employees");

        }

        catch {

            toast.error("Unable to save employee.");

        }

    };

    return (

        <Layout>

            <div className="card shadow-sm border-0">

                <form
                    className="card-body p-4"
                    onSubmit={handleSubmit}
                >

                    <h2 className="mb-4">

                        {isEdit ? "Edit Employee" : "Add Employee"}

                    </h2>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="form-label">

                                First Name

                            </label>

                            <input
                                className="form-control"
                                name="firstName"
                                value={employee.firstName}
                                onChange={handleChange}
                            />

                            <small className="text-danger">

                                {errors.firstName}

                            </small>

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="form-label">

                                Last Name

                            </label>

                            <input
                                className="form-control"
                                name="lastName"
                                value={employee.lastName}
                                onChange={handleChange}
                            />

                            <small className="text-danger">

                                {errors.lastName}

                            </small>

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Email</label>

                            <input
                                className="form-control"
                                name="email"
                                value={employee.email}
                                onChange={handleChange}
                            />

                            <small className="text-danger">

                                {errors.email}

                            </small>

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Phone Number</label>

                            <input
                                className="form-control"
                                name="phoneNumber"
                                value={employee.phoneNumber}
                                onChange={handleChange}
                            />

                            <small className="text-danger">

                                {errors.phoneNumber}

                            </small>

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Designation</label>

                            <input
                                className="form-control"
                                name="designation"
                                value={employee.designation}
                                onChange={handleChange}
                            />

                            <small className="text-danger">

                                {errors.designation}

                            </small>

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Basic Salary</label>

                            <input
                                type="number"
                                className="form-control"
                                name="basicSalary"
                                value={employee.basicSalary}
                                onChange={handleChange}
                            />

                            <small className="text-danger">

                                {errors.basicSalary}

                            </small>

                        </div>

                        <div className="col-md-6 mb-4">

                            <label>Department</label>

                            <select
                                className="form-select"
                                name="departmentId"
                                value={employee.departmentId}
                                onChange={handleChange}
                            >

                                <option value="">

                                    Select Department

                                </option>

                                {

                                    departments.map((department) => (

                                        <option
                                            key={department.departmentId}
                                            value={department.departmentId}
                                        >

                                            {department.departmentName}

                                        </option>

                                    ))

                                }

                            </select>

                            <small className="text-danger">

                                {errors.departmentId}

                            </small>

                        </div>

                    </div>

                    <button
                        className="btn btn-primary me-2"
                        type="submit"
                    >

                        {isEdit ? "Update Employee" : "Save Employee"}

                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate("/employees")}
                    >

                        Cancel

                    </button>

                </form>

            </div>

        </Layout>

    );

}

export default EmployeeForm;