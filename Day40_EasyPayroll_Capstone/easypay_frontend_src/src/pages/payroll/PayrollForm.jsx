import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Layout from "../../components/Layout";

import { getAllEmployees } from "../../services/employeeService";
import { createPayroll } from "../../services/payrollService";

function PayrollForm() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);

    const [formData, setFormData] = useState({
        employeeId: "",
        payPeriod: "",
        overtimeHours: ""
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {

        try {

            const employees = await getAllEmployees();

            console.log("Employees:", employees);

            const activeEmployees = employees.filter(
                employee => employee.status === "ACTIVE"
            );

            setEmployees(activeEmployees);

        } catch (error) {

            console.error(error);

            toast.error("Unable to load employees.");

        }

    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

    };

    const validate = () => {

        const newErrors = {};

        if (!formData.employeeId)
            newErrors.employeeId = "Please select an employee.";

        if (!formData.payPeriod)
            newErrors.payPeriod = "Pay Period is required.";

        if (
            formData.overtimeHours === "" ||
            Number(formData.overtimeHours) < 0
        )
            newErrors.overtimeHours = "Overtime Hours must be 0 or greater.";

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate())
            return;

        try {

            await createPayroll({

                employeeId: Number(formData.employeeId),

                payPeriod: formData.payPeriod,

                overtimeHours: Number(formData.overtimeHours)

            });

            toast.success("Payroll Generated Successfully");

            navigate("/payroll");

        } catch (error) {

            console.error(error);

            toast.error("Failed to Generate Payroll");

        }

    };

    return (

        <Layout>

            <div className="container mt-4">

                <div className="card shadow">

                    <div className="card-header">

                        <h3>Generate Payroll</h3>

                    </div>

                    <div className="card-body">

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label">

                                    Employee

                                </label>

                                <select
                                    className="form-select"
                                    name="employeeId"
                                    value={formData.employeeId}
                                    onChange={handleChange}
                                >

                                    <option value="">
                                        Select Employee
                                    </option>

                                    {employees.map(employee => (

                                        <option
                                            key={employee.employeeId}
                                            value={employee.employeeId}
                                        >

                                            {employee.firstName} {employee.lastName}

                                        </option>

                                    ))}

                                </select>

                                <small className="text-danger">

                                    {errors.employeeId}

                                </small>

                            </div>

                            <div className="mb-3">

                                <label className="form-label">

                                    Pay Period

                                </label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="payPeriod"
                                    value={formData.payPeriod}
                                    onChange={handleChange}
                                />

                                <small className="text-danger">

                                    {errors.payPeriod}

                                </small>

                            </div>

                            <div className="mb-4">

                                <label className="form-label">

                                    Overtime Hours

                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    min="0"
                                    step="0.5"
                                    name="overtimeHours"
                                    value={formData.overtimeHours}
                                    onChange={handleChange}
                                />

                                <small className="text-danger">

                                    {errors.overtimeHours}

                                </small>

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary me-2"
                            >

                                Generate Payroll

                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => navigate("/payroll")}
                            >

                                Cancel

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default PayrollForm;