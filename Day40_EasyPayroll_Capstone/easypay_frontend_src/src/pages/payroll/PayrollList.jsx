import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
    FaEye,
    FaCheck,
    FaCog
} from "react-icons/fa";

import Layout from "../../components/Layout";

import {
    getAllPayrolls,
    verifyPayroll,
    processPayroll
} from "../../services/payrollService";

function PayrollList() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));
    const role = user?.role;

    const [payrolls, setPayrolls] = useState([]);
    const [filteredPayrolls, setFilteredPayrolls] = useState([]);
    const [search, setSearch] = useState("");

    const loadPayrolls = async () => {
        try {

            const response = await getAllPayrolls();

            setPayrolls(response.data);
            setFilteredPayrolls(response.data);

        } catch (error) {

            console.error(error);

        }
    };
    useEffect(() => {

        loadPayrolls();

    }, []);
    useEffect(() => {

        const filtered = payrolls.filter((payroll) => {

            const fullName =
                `${payroll.employee.firstName} ${payroll.employee.lastName}`.toLowerCase();

            return fullName.includes(search.toLowerCase());

        });

        setFilteredPayrolls(filtered);

    }, [search, payrolls]);
    const handleVerify = async (id) => {

        try {

            await verifyPayroll(id);

            toast.success("Payroll Verified");

            loadPayrolls();

        } catch (error) {

            console.error(error);

            toast.error("Verification Failed");

        }

    };
    const handleProcess = async (id) => {

        try {

            await processPayroll(id);

            toast.success("Payroll Processed");

            loadPayrolls();

        } catch (error) {

            console.error(error);

            toast.error("Processing Failed");

        }

    };
    const getStatusBadge = (status) => {

        switch (status) {

            case "GENERATED":
                return "bg-warning text-dark";

            case "VERIFIED":
                return "bg-primary";

            case "PROCESSED":
                return "bg-success";

            default:
                return "bg-secondary";
        }

    };
    return (
        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2>Payroll Management</h2>

                        <p className="text-muted">

                            Manage employee payroll records.

                        </p>

                    </div>

                    {role === "ROLE_PAYROLL_PROCESSOR" && (
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/payroll/create")}
                        >
                            Generate Payroll
                        </button>
                    )}

                </div>
                <div className="mb-3">

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by Employee Name..."
                        />
                    </div>
                </div>

                <table className="table table-bordered table-hover">

                    <thead>

                        <tr>

                            <th>Employee</th>

                            <th>Department</th>

                            <th>Pay Period</th>

                            <th>Gross Salary</th>

                            <th>Net Salary</th>

                            <th>Status</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredPayrolls.length === 0 ? (

                            <tr>

                                <td colSpan="5" className="text-center">

                                    No Payroll Found

                                </td>

                            </tr>

                        ) : (

                            filteredPayrolls.map((payroll) => (

                                <tr key={payroll.payrollId}>

                                    <td>

                                        {payroll.employee.firstName}{" "}
                                        {payroll.employee.lastName}

                                    </td>

                                    <td>

                                        {payroll.employee.department.departmentName}

                                    </td>

                                    <td>

                                        {payroll.payPeriod}

                                    </td>

                                    <td>

                                        ₹ {payroll.grossSalary.toLocaleString()}

                                    </td>

                                    <td>

                                        ₹ {payroll.netSalary.toLocaleString()}

                                    </td>

                                    <td>

                                        <span className={`badge ${getStatusBadge(payroll.status)}`}>

                                            {payroll.status}

                                        </span>

                                    </td>

                                    <td>

                                        {/* Manager */}

                                        {role === "ROLE_MANAGER" &&
                                            payroll.status === "GENERATED" && (

                                                <>
                                                    <button
                                                        className="btn btn-warning btn-sm me-2"
                                                        onClick={() => handleVerify(payroll.payrollId)}
                                                    >
                                                        <FaCheck />
                                                    </button>

                                                    <button
                                                        className="btn btn-info btn-sm"
                                                        onClick={() => navigate(`/payroll/${payroll.payrollId}`)}
                                                    >
                                                        <FaEye />
                                                    </button>

                                                </>
                                            )}

                                        {/* Admin */}

                                        {role === "ROLE_ADMIN" &&
                                            payroll.status === "VERIFIED" && (

                                                <>
                                                    <button
                                                        className="btn btn-success btn-sm me-2"
                                                        onClick={() => handleProcess(payroll.payrollId)}
                                                    >
                                                        <FaCog />
                                                    </button>

                                                    <button
                                                        className="btn btn-info btn-sm"
                                                        onClick={() => navigate(`/payroll/${payroll.payrollId}`)}
                                                    >
                                                        <FaEye />
                                                    </button>

                                                </>
                                            )}

                                        {/* Payroll Processor */}

                                        {role === "ROLE_PAYROLL_PROCESSOR" &&
                                            payroll.status === "GENERATED" && (

                                                <button
                                                    className="btn btn-info btn-sm"
                                                    onClick={() => navigate(`/payroll/${payroll.payrollId}`)}
                                                >
                                                    <FaEye />
                                                </button>

                                            )}

                                        {/* Processed */}

                                        {payroll.status === "PROCESSED" && (

                                            <button
                                                className="btn btn-info btn-sm"
                                                onClick={() => navigate(`/payroll/${payroll.payrollId}`)}
                                            >
                                                <FaEye />
                                            </button>

                                        )}

                                        {/* Paid */}

                                        {payroll.status === "PAID" && (

                                            <>
                                                <span className="text-success fw-bold me-2">
                                                    Completed
                                                </span>

                                                <button
                                                    className="btn btn-info btn-sm"
                                                    onClick={() => navigate(`/payroll/${payroll.payrollId}`)}
                                                >
                                                    <FaEye />
                                                </button>

                                            </>
                                        )}

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </Layout>
    );

}

export default PayrollList;