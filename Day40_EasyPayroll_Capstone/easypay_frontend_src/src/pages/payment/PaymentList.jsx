import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import {
    FaCheck, FaTimes, FaEye,FaCheckCircle
} from "react-icons/fa";

import {
    getAllPayments,
    markPaymentSuccess,
    markPaymentFailed
} from "../../services/paymentService";


function PaymentList() {

    const navigate = useNavigate();
    const [payments, setPayments] = useState([]);
    const [search, setSearch] = useState("");

    const user = JSON.parse(localStorage.getItem("user"));
    const role = user?.role;
    useEffect(() => {
        loadPayments();
    }, []);

    const loadPayments = async () => {

        try {

            const response = await getAllPayments();

            setPayments(response);

        }
        catch (error) {

            console.error(error);

            toast.error("Unable to load payments");
        }
    };

    const handlePaymentSuccess = async (paymentId) => {
        try {
            await markPaymentSuccess(paymentId);

            toast.success("Payment marked as successful.");

            loadPayments(); // Refresh the table
        } catch (error) {
            console.error(error);
            toast.error("Unable to update payment.");
        }
    };

    const handlePaymentFailed = async (paymentId) => {
        try {

            await markPaymentFailed(paymentId);

            toast.success("Payment marked as Failed");

            loadPayments();

        } catch (error) {

            console.error(error);

            toast.error("Unable to update payment");

        }
    };

    const filteredPayments = payments.filter(payment => {

        const employee =
            payment.payroll?.employee?.firstName +
            " " +
            payment.payroll?.employee?.lastName;

        return employee
            .toLowerCase()
            .includes(search.toLowerCase());

    });

    const getStatusBadge = (status) => {

        switch (status) {

            case "PENDING":
                return "badge bg-warning";

            case "SUCCESS":
                return "badge bg-success";

            case "FAILED":
                return "badge bg-danger";

            default:
                return "badge bg-secondary";
        }
    };

    return (
        <Layout>
            <div className="container-fluid">

                {/* Header */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h1 className="fw-bold">Payment Management</h1>

                        <p className="text-muted mb-0">
                            Manage employee salary payments.
                        </p>

                    </div>

                    {role === "ROLE_PAYROLL_PROCESSOR" && (

                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/payments/create")}
                        >
                            Create Payment
                        </button>

                    )}

                </div>

                {/* Search */}

                <div className="row mb-4">

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Search by Employee..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                </div>

                {/* Table */}

                <div className="card shadow-sm border-0">

                    <div className="card-body p-0">

                        <table className="table table-hover align-middle mb-0">

                            <thead className="table-light">

                                <tr>

                                    <th>Employee</th>

                                    <th>Pay Period</th>

                                    <th>Amount</th>

                                    <th>Method</th>

                                    <th>Status</th>

                                    <th width="180">Actions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredPayments.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="text-center py-5 text-muted"
                                        >
                                            No Payments Found
                                        </td>

                                    </tr>

                                ) : (

                                    filteredPayments.map((payment) => (

                                        <tr key={payment.paymentId}>

                                            <td>

                                                {payment.payroll?.employee?.firstName}{" "}
                                                {payment.payroll?.employee?.lastName}

                                            </td>

                                            <td>

                                                {payment.payroll?.payPeriod}

                                            </td>

                                            <td>

                                                ₹ {payment.amount}

                                            </td>

                                            <td>

                                                {payment.paymentMethod}

                                            </td>

                                            <td>

                                                <span
                                                    className={getStatusBadge(
                                                        payment.status
                                                    )}
                                                >
                                                    {payment.status}
                                                </span>

                                            </td>

                                            <td>

                                                {/* Payroll Processor */}

                                                {role === "ROLE_PAYROLL_PROCESSOR" && (
                                                    <>
                                                        {payment.status === "PENDING" && (
                                                            <>
                                                                <button
                                                                    className="btn btn-success btn-sm me-2"
                                                                    title="Confirm Payment"
                                                                    onClick={() => handlePaymentSuccess(payment.paymentId)}
                                                                >
                                                                    <FaCheckCircle />
                                                                </button>

                                                                <button
                                                                    className="btn btn-danger btn-sm"
                                                                    title="Payment Failed"
                                                                    onClick={() => handlePaymentFailed(payment.paymentId)}
                                                                >
                                                                    <FaTimes />
                                                                </button>

                                                                <button
                                                                    className="btn btn-info btn-sm"
                                                                    onClick={() => navigate(`/payments/${payment.paymentId}`)}
                                                                >
                                                                    <FaEye />
                                                                </button>
                                                            </>
                                                        )}

                                                        {payment.status === "SUCCESS" && (
                                                            <>
                                                                <span className="text-success fw-bold me-2">
                                                                    Completed
                                                                </span>

                                                                <button
                                                                    className="btn btn-info btn-sm"
                                                                    onClick={() => navigate(`/payments/${payment.paymentId}`)}
                                                                >
                                                                    <FaEye />
                                                                </button>
                                                            </>
                                                        )}

                                                        {payment.status === "FAILED" && (

                                                            <div className="d-flex align-items-center gap-2">

                                                                <span className="text-danger fw-bold">
                                                                    Failed
                                                                </span>

                                                                <button
                                                                    className="btn btn-info btn-sm"
                                                                    title="View"
                                                                    onClick={() => navigate(`/payments/${payment.paymentId}`)}
                                                                >
                                                                    <FaEye />
                                                                </button>

                                                            </div>

                                                        )}
                                                    </>
                                                )}

                                                {/* Admin */}

                                                {role === "ROLE_ADMIN" && payment.status === "SUCCESS" && (
                                                    <>
                                                        <span className="text-success fw-bold me-2">
                                                            Completed
                                                        </span>

                                                        <button
                                                            className="btn btn-info btn-sm"
                                                            onClick={() => navigate(`/payments/${payment.paymentId}`)}
                                                        >
                                                            <FaEye />
                                                        </button>
                                                    </>
                                                )}

                                                {role === "ROLE_ADMIN" && payment.status === "FAILED" && (

                                                    <div className="d-flex align-items-center gap-2">

                                                        <span className="text-danger fw-bold">
                                                            Failed
                                                        </span>

                                                        <button
                                                            className="btn btn-info btn-sm"
                                                            title="View"
                                                            onClick={() => navigate(`/payments/${payment.paymentId}`)}
                                                        >
                                                            <FaEye />
                                                        </button>

                                                    </div>

                                                )}

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        </Layout>
    );

}

export default PaymentList;