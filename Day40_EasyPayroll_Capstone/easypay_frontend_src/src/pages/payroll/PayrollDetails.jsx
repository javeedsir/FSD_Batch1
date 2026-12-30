import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Layout from "../../components/Layout";

import { getPayrollById,getEmployeePayroll} from "../../services/payrollService";

function PayrollDetails() {

    const { id } = useParams();

const user = JSON.parse(localStorage.getItem("user"));
const role = user?.role;

    const navigate = useNavigate();

    const [payroll, setPayroll] = useState(null);

useEffect(() => {

    if (role === "ROLE_EMPLOYEE") {
        loadEmployeePayroll();
    } else {
        loadPayroll(id);
    }

}, []);

    const loadPayroll = async () => {

        try {

            const response = await getPayrollById(id);

            setPayroll(response.data);

        } catch (error) {

            console.error(error);

        }

    };

const loadEmployeePayroll = async () => {
    try {

        const response = await getEmployeePayroll(user.employeeId);

        const payrolls = response.data;

        if (payrolls.length > 0) {

            payrolls.sort(
                (a, b) => new Date(b.payPeriod) - new Date(a.payPeriod)
            );

            setPayroll(payrolls[0]);
        }

    } catch (error) {
        console.error(error);
    }
};

    if (!payroll) {

        return (
            <Layout>
                <div className="container mt-5">
                    <h4>Loading...</h4>
                </div>
            </Layout>
        );

    }

    

    return (
        <Layout>
            <div className="container">

                <h2 className="mb-4">
                    Payroll Details
                </h2>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Employee Information
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6">

                                <p><strong>Name :</strong> {payroll.employee.firstName} {payroll.employee.lastName}</p>

                                <p><strong>Employee ID :</strong> {payroll.employee.employeeId}</p>

                                <p><strong>Department :</strong> {payroll.employee.department.departmentName}</p>

                            </div>

                            <div className="col-md-6">

                                <p><strong>Status :</strong> {payroll.status}</p>

                                <p><strong>Pay Period :</strong> {payroll.payPeriod}</p>

                                <p><strong>Email :</strong> {payroll.employee.email}</p>

                                <p><strong>Phone :</strong> {payroll.employee.phoneNumber}</p>

                                <p><strong>Designation :</strong> {payroll.employee.designation}</p>

                                <p>
                                    <strong>Department Head :</strong>{" "}
                                    {payroll.employee.department.departmentHead}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Salary Breakdown
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6">

                                <p>
                                    <strong>Basic Salary :</strong> ₹
                                    {payroll.basicSalary}
                                </p>

                                <p>
                                    <strong>Bonus :</strong> ₹
                                    {payroll.bonusAmount}
                                </p>

                                <p>
                                    <strong>Overtime Hours :</strong>{" "}
                                    {payroll.overtimeHours}
                                </p>

                                <p>
                                    <strong>Overtime Amount :</strong> ₹
                                    {payroll.overtimeAmount}
                                </p>

                            </div>

                            <div className="col-md-6">

                                <p>
                                    <strong>Tax :</strong> ₹
                                    {payroll.taxAmount}
                                </p>

                                <p>
                                    <strong>PF :</strong> ₹
                                    {payroll.pfAmount}
                                </p>

                                <p>
                                    <strong>Gross Salary :</strong> ₹
                                    {payroll.grossSalary}
                                </p>

                                <p>
                                    <strong>Net Salary :</strong> ₹
                                    {payroll.netSalary}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>
                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Payroll Policy
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6">

                                <p>
                                    <strong>Policy Name :</strong>{" "}
                                    {payroll.payrollPolicy.policyName}
                                </p>

                                <p>
                                    <strong>Tax Percentage :</strong>{" "}
                                    {payroll.payrollPolicy.taxPercentage}%
                                </p>

                                <p>
                                    <strong>PF Percentage :</strong>{" "}
                                    {payroll.payrollPolicy.pfPercentage}%
                                </p>

                            </div>

                            <div className="col-md-6">

                                <p>
                                    <strong>Bonus Percentage :</strong>{" "}
                                    {payroll.payrollPolicy.bonusPercentage}%
                                </p>

                                <p>
                                    <strong>OT Rate :</strong> ₹
                                    {payroll.payrollPolicy.overtimeRate}
                                </p>

                                <p>
                                    <strong>Effective From :</strong>{" "}
                                    {payroll.payrollPolicy.effectiveFrom}
                                </p>

                                <p>
                                    <strong>Status :</strong>{" "}
                                    {payroll.payrollPolicy.active
                                        ? "Active"
                                        : "Inactive"}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="text-end">

                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate("/payroll")}
                    >

                        Back

                    </button>

                </div>

            </div>

        </Layout>

    );

}

export default PayrollDetails;