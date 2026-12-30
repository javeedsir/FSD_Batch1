import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { useAuth } from "../../context/AuthContext";
import { getLeavesByEmployee } from "../../services/leaveService";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

function MyLeave() {

    const { user } = useAuth();

    const [leaves, setLeaves] = useState([]);

    useEffect(() => {
        loadLeaves();
    }, []);

    const loadLeaves = async () => {
        try {
            const data = await getLeavesByEmployee(user.employeeId);
            setLeaves(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Layout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h1>My Leave</h1>

                    <p className="text-muted">
                        View your leave requests.
                    </p>

                </div>

                <Link
                    to="/my-leave/apply"
                    className="btn btn-primary"
                >
                    <FaPlus className="me-2"/>
                    Apply Leave
                </Link>

            </div>

            <div className="table-responsive">

                <table className="table table-hover">

                    <thead>

                        <tr>

                            <th>Leave Type</th>
                            <th>Start</th>
                            <th>End</th>
                            <th>Status</th>
                            <th>Applied</th>

                        </tr>

                    </thead>

                    <tbody>

                        {leaves.length === 0 ? (

                            <tr>

                                <td colSpan="5" className="text-center">

                                    No Leave Requests

                                </td>

                            </tr>

                        ) : (

                            leaves.map((leave) => (

                                <tr key={leave.leaveId}>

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

                                    <td>{leave.appliedDate}</td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </Layout>
    );

}

export default MyLeave;