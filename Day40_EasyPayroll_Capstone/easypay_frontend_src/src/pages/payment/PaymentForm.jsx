import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { createPayment } from "../../services/paymentService";
import { getAllPayrolls } from "../../services/payrollService";

function PaymentForm() {
    const navigate = useNavigate();

    const [payrolls, setPayrolls] = useState([]);

    const [formData, setFormData] = useState({
        payrollId: "",
        transactionReference: "",
        paymentDate: new Date().toISOString().split("T")[0],
        amount: "",
        paymentMethod: "BANK_TRANSFER"
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadPayrolls();
    }, []);

    const loadPayrolls = async () => {
    try {
        const response = await getAllPayrolls();

        // Because payrollService returns the complete Axios response
        const payrollList = response.data;

        console.log("All Payrolls:", payrollList);

        const processedPayrolls = payrollList.filter(
            payroll => payroll.status === "PROCESSED"
        );

        console.log("Processed Payrolls:", processedPayrolls);

        setPayrolls(processedPayrolls);
    } catch (error) {
        console.error("Error loading payrolls:", error);
        toast.error("Unable to load processed payrolls.");
    }
};

    const handlePayrollChange = (e) => {

        const payrollId = e.target.value;

        const payroll = payrolls.find(
            p => p.payrollId.toString() === payrollId
        );

        if (!payroll) return;

        setFormData({
            payrollId,
            transactionReference: "TXN-" + Date.now(),
            paymentDate: new Date().toISOString().split("T")[0],
            amount: payroll.netSalary,
            paymentMethod: "BANK_TRANSFER"
        });
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            await createPayment(formData);

            toast.success("Payment Created Successfully");

            navigate("/payments");

        } catch (error) {

            console.error(error);

            toast.error("Failed to create payment");

        } finally {

            setLoading(false);

        }

    };

    const handleCancel = () => {
        navigate("/payments");
    };
    return (
        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold">Create Payment</h1>
                    <p className="text-muted">
                        Create employee salary payment.
                    </p>
                </div>
            </div>

            <div className="card shadow-sm border-0">

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        {/* Payroll */}

                        <div className="mb-3">
                            <label className="form-label">
                                Processed Payroll
                            </label>

                            <select
                                className="form-select"
                                value={formData.payrollId}
                                onChange={handlePayrollChange}
                                required
                            >

                                <option value="">
                                    Select Payroll
                                </option>

                                {payrolls.map((payroll) => (

                                    <option
                                        key={payroll.payrollId}
                                        value={payroll.payrollId}
                                    >

                                        {payroll.employee.firstName}{" "}
                                        {payroll.employee.lastName}
                                        {" / Pay Period Date: "}
                                        {payroll.payPeriod}

                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* Amount */}

                        <div className="mb-3">

                            <label className="form-label">
                                Amount
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                value={formData.amount}
                                readOnly
                            />

                        </div>

                        {/* Payment Date */}

                        <div className="mb-3">

                            <label className="form-label">
                                Payment Date
                            </label>

                            <input
                                type="date"
                                name="paymentDate"
                                className="form-control"
                                value={formData.paymentDate}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* Transaction Reference */}

                        <div className="mb-3">

                            <label className="form-label">
                                Transaction Reference
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={formData.transactionReference}
                                readOnly
                            />

                        </div>

                        {/* Payment Method */}

                        <div className="mb-4">

                            <label className="form-label">
                                Payment Method
                            </label>

                            <select
                                className="form-select"
                                name="paymentMethod"
                                value={formData.paymentMethod}
                                onChange={handleChange}
                            >

                                <option value="BANK_TRANSFER">
                                    Bank Transfer
                                </option>

                                <option value="UPI">
                                    UPI
                                </option>

                                <option value="CHEQUE">
                                    Cheque
                                </option>

                                <option value="CASH">
                                    Cash
                                </option>

                            </select>

                        </div>

                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading
                                    ? "Creating..."
                                    : "Create Payment"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );

}

export default PaymentForm;