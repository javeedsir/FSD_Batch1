import { useEffect, useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import Layout from "../../components/Layout";
import {
    getAllLeaves,
    approveLeave,
    rejectLeave
} from "../../services/leaveService";
import { toast } from "react-toastify";

function LeaveManagement() {

    const [leaves, setLeaves] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLeaves();
    }, []);

    const loadLeaves = async () => {

        try {

            const data = await getAllLeaves();

            setLeaves(data);

        } catch (error) {

            console.error(error);

            toast.error("Failed to load leave requests");

        } finally {

            setLoading(false);

        }

    };

    const handleApprove = async (id) => {

        if (!window.confirm("Approve this leave request?"))
            return;

        try {

            await approveLeave(id);

            toast.success("Leave Approved");

            loadLeaves();

        } catch {

            toast.error("Failed to approve leave");

        }

    };

    const handleReject = async (id) => {

        if (!window.confirm("Reject this leave request?"))
            return;

        try {

            await rejectLeave(id);

            toast.success("Leave Rejected");

            loadLeaves();

        } catch {

            toast.error("Failed to reject leave");

        }

    };

    if (loading)
        return <Layout>Loading...</Layout>;

    return (

        <Layout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h1>Leave Management</h1>

                    <p className="text-muted">

                        Review employee leave requests.

                    </p>

                </div>

            </div>

            <div className="table-responsive">

                <table className="table table-hover align-middle">

                    <thead>

                        <tr>

                            <th>Employee</th>

                            <th>Department</th>

                            <th>Leave Type</th>

                            <th>Start</th>

                            <th>End</th>

                            <th>Status</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {leaves.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="text-center"
                                >

                                    No Leave Requests

                                </td>

                            </tr>

                        ) : (

                            leaves.map((leave) => (

                                <tr key={leave.leaveId}>

                                    <td>

                                        {leave.employee.firstName}{" "}

                                        {leave.employee.lastName}

                                    </td>

                                    <td>

                                        {leave.employee.department.departmentName}

                                    </td>

                                    <td>{leave.leaveType}</td>

                                    <td>{leave.startDate}</td>

                                    <td>{leave.endDate}</td>

                                    <td>

                                        <span
                                            className={`badge ${
                                                leave.status === "APPROVED"
                                                    ? "bg-success"
                                                    : leave.status === "REJECTED"
                                                    ? "bg-danger"
                                                    : "bg-warning text-dark"
                                            }`}
                                        >

                                            {leave.status}

                                        </span>

                                    </td>

                                    <td>

                                        {leave.status === "PENDING" ? (

                                            <>

                                                <button
                                                    className="btn btn-success btn-sm me-2"
                                                    onClick={() =>
                                                        handleApprove(
                                                            leave.leaveId
                                                        )
                                                    }
                                                >

                                                    <FaCheck />

                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        handleReject(
                                                            leave.leaveId
                                                        )
                                                    }
                                                >

                                                    <FaTimes />

                                                </button>

                                            </>

                                        ) : (

                                            <span className="text-muted">

                                                Completed

                                            </span>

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

export default LeaveManagement;