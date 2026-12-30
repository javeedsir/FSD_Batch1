import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEdit, FaCheckCircle } from "react-icons/fa";

import Layout from "../../components/Layout";
import { useAuth } from "../../context/AuthContext";

import {
    getAllPolicies,
    activatePolicy
} from "../../services/payrollPolicyService";

function PayrollPolicyList() {

    const navigate = useNavigate();

    const { user } = useAuth();

    const [policies, setPolicies] = useState([]);

    const [filteredPolicies, setFilteredPolicies] = useState([]);

    const [search, setSearch] = useState("");

    const loadPolicies = async () => {

        try {

            const data = await getAllPolicies();

            setPolicies(data);

            setFilteredPolicies(data);

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load payroll policies.");

        }

    };

    useEffect(() => {

        loadPolicies();

    }, []);

    useEffect(() => {

        const filtered = policies.filter(policy =>

            policy.policyName
                .toLowerCase()
                .includes(search.toLowerCase())

        );

        setFilteredPolicies(filtered);

    }, [search, policies]);

    const getStatusBadge = (active) => {

        if (active) {

            return "bg-success";

        }

        return "bg-secondary";

    };

    const handleActivate = async (id) => {
        const confirm = window.confirm(
            "Activate this payroll policy?\n\nThe currently active policy will be deactivated."
        );

        if (!confirm) return;

        try {
            await activatePolicy(id);

            toast.success("Payroll Policy Activated");

            loadPolicies();
        } catch (error) {
            console.error(error);
            toast.error("Failed to activate policy");
        }
    };

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2>Payroll Policies</h2>

                        <p className="text-muted">

                            Manage payroll calculation policies.

                        </p>

                    </div>

                    {
                        user?.role === "ROLE_PAYROLL_PROCESSOR" &&

                        <button
                            className="btn btn-primary px-4"
                            onClick={() => navigate("/payroll-policy/add")}
                        >

                            Add Policy

                        </button>

                    }

                </div>

                <div className="row mb-3">

                    <div className="col-md-5">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search Policy..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                </div>

                <div className="card shadow-sm border-0">

                    <div className="card-body">

                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead className="bg-primary text-white">

                                    <tr>

                                        <th>Policy Name</th>

                                        <th>Tax %</th>

                                        <th>PF %</th>

                                        <th>Bonus %</th>

                                        <th>OT Rate</th>

                                        <th>Effective From</th>

                                        <th className="text-center" style={{ width: "130px" }} >Status</th>

                                        <th className="text-center" style={{ width: "130px" }}>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {
                                        filteredPolicies.length === 0 ? (

                                            <tr>

                                                <td
                                                    colSpan="8"
                                                    className="text-center"
                                                >
                                                    No Payroll Policies Found
                                                </td>

                                            </tr>

                                        ) : (

                                            filteredPolicies.map((policy) => (

                                                <tr key={policy.policyId}>

                                                    <td>
                                                        {policy.policyName}
                                                    </td>

                                                    <td>
                                                        {policy.taxPercentage} %
                                                    </td>

                                                    <td>
                                                        {policy.pfPercentage} %
                                                    </td>

                                                    <td>
                                                        {policy.bonusPercentage} %
                                                    </td>

                                                    <td>
                                                        ₹ {policy.overtimeRate}
                                                    </td>

                                                    <td>
                                                        {policy.effectiveFrom}
                                                    </td>

                                                    <td className="text-center">

                                                        <span
                                                            className={`badge ${getStatusBadge(policy.active)}`}
                                                        >

                                                            {policy.active ? "ACTIVE" : "INACTIVE"}

                                                        </span>

                                                    </td>

                                                    <td className="text-center">
                                                        <div className="d-flex justify-content-center gap-2">

                                                            <button
                                                                className="btn btn-warning btn-sm rounded-circle"
                                                                style={{ width: "38px", height: "38px" }}
                                                                title="Edit Policy"
                                                                onClick={() =>
                                                                    navigate(`/payroll-policy/edit/${policy.policyId}`)
                                                                }
                                                            >
                                                                <FaEdit />
                                                            </button>

                                                            {!policy.active && (
                                                                <button
                                                                    className="btn btn-success btn-sm rounded-circle"
                                                                    style={{ width: "38px", height: "38px" }}
                                                                    title="Activate Policy"
                                                                    onClick={() => handleActivate(policy.policyId)}
                                                                >
                                                                    <FaCheckCircle />
                                                                </button>
                                                            )}

                                                        </div>
                                                    </td>
                                                </tr>

                                            ))

                                        )

                                    }

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default PayrollPolicyList;
