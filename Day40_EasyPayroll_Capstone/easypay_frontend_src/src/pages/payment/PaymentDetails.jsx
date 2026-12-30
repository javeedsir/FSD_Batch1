import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { getPaymentById } from "../../services/paymentService";

function PaymentDetails() {

    const { id } = useParams();
const navigate = useNavigate();

const [payment, setPayment] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
    loadPayment();
}, []);

const loadPayment = async () => {
    try {
        const response = await getPaymentById(id);

        setPayment(response);
    } catch (error) {
        console.error(error);
        toast.error("Unable to load payment details.");
    } finally {
        setLoading(false);
    }
};

if (loading) {
    return (
        <div className="text-center mt-5">
            <div className="spinner-border text-primary"></div>
        </div>
    );
}

if (!payment) {
    return (
        <div className="alert alert-danger">
            Payment not found.
        </div>
    );
}
return (
    <div className="container-fluid py-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h2 className="fw-bold">Payment Details</h2>
                <p className="text-muted">
                    View payment transaction information.
                </p>
            </div>

            <button
                className="btn btn-secondary"
                onClick={() => navigate("/payments")}
            >
                Back
            </button>
        </div>

        {/* Payment Information */}
        <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Payment Information</h5>
            </div>

            <div className="card-body">

                <div className="row mb-3">
                    <div className="col-md-4">
                        <strong>Payment ID</strong>
                        <p>{payment.paymentId}</p>
                    </div>

                    <div className="col-md-4">
                        <strong>Transaction Reference</strong>
                        <p>{payment.transactionReference}</p>
                    </div>

                    <div className="col-md-4">
                        <strong>Status</strong>
                        <p>
                            <span className={`badge ${
                                payment.status === "SUCCESS"
                                    ? "bg-success"
                                    : payment.status === "FAILED"
                                    ? "bg-danger"
                                    : "bg-warning text-dark"
                            }`}>
                                {payment.status}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="row">

                    <div className="col-md-4">
                        <strong>Payment Date</strong>
                        <p>{payment.paymentDate}</p>
                    </div>

                    <div className="col-md-4">
                        <strong>Payment Method</strong>
                        <p>{payment.paymentMethod.replace("_", " ")}</p>
                    </div>

                    <div className="col-md-4">
                        <strong>Amount</strong>
                        <p className="fw-bold text-success">
                            ₹ {payment.amount}
                        </p>
                    </div>

                </div>

            </div>
        </div>

        {/* Employee Information */}
        <div className="card shadow-sm border-0">

            <div className="card-header bg-success text-white">
                <h5 className="mb-0">Employee Information</h5>
            </div>

            <div className="card-body">

                <div className="row mb-3">

                    <div className="col-md-4">
                        <strong>Employee ID</strong>
                        <p>{payment.payroll.employee.employeeId}</p>
                    </div>

                    <div className="col-md-4">
                        <strong>Employee Name</strong>
                        <p>
                            {payment.payroll.employee.firstName}{" "}
                            {payment.payroll.employee.lastName}
                        </p>
                    </div>

                    <div className="col-md-4">
                        <strong>Designation</strong>
                        <p>{payment.payroll.employee.designation}</p>
                    </div>

                </div>

                <div className="row mb-3">

                    <div className="col-md-4">
                        <strong>Email</strong>
                        <p>{payment.payroll.employee.email}</p>
                    </div>

                    <div className="col-md-4">
                        <strong>Phone Number</strong>
                        <p>{payment.payroll.employee.phoneNumber}</p>
                    </div>

                    <div className="col-md-4">
                        <strong>Department</strong>
                        <p>
                            {payment.payroll.employee.department.departmentName}
                        </p>
                    </div>

                </div>

                <div className="row">

                    <div className="col-md-4">
                        <strong>Basic Salary</strong>
                        <p className="fw-bold">
                            ₹ {payment.payroll.employee.basicSalary}
                        </p>
                    </div>

                </div>

            </div>

        </div>

    </div>
);
}

export default PaymentDetails;