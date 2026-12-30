import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { useAuth } from "../../context/AuthContext";
import { applyLeave } from "../../services/leaveService";
import { toast } from "react-toastify";

function LeaveForm() {

    const navigate = useNavigate();
    const { user } = useAuth();

    const [formData, setFormData] = useState({

        leaveType: "",

        startDate: "",

        endDate: "",

        reason: ""

    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const validate = () => {

        const newErrors = {};

        if (!formData.leaveType)
            newErrors.leaveType = "Leave Type is required";

        if (!formData.startDate)
            newErrors.startDate = "Start Date is required";

        if (!formData.endDate)
            newErrors.endDate = "End Date is required";

        if (!formData.reason.trim())
            newErrors.reason = "Reason is required";

        if (
            formData.startDate &&
            formData.endDate &&
            formData.endDate < formData.startDate
        ) {
            newErrors.endDate =
                "End Date cannot be before Start Date";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate())
            return;

        try {

            const payload = {

                ...formData,

                employeeId: user.employeeId

            };

            await applyLeave(payload);

            toast.success("Leave request submitted successfully");

            navigate("/my-leave");

        } catch (error) {

            console.error(error);

            toast.error("Failed to apply leave");

        }

    };

    return (

        <Layout>

            <div className="card shadow-sm">

                <div className="card-header">

                    <h3>Apply Leave</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">
                                Leave Type
                            </label>

                            <select
                                className="form-select"
                                name="leaveType"
                                value={formData.leaveType}
                                onChange={handleChange}
                            >

                                <option value="">
                                    Select Leave Type
                                </option>

                                <option value="CASUAL">
                                    Casual Leave
                                </option>

                                <option value="SICK">
                                    Sick Leave
                                </option>

                                <option value="EARNED">
                                    Earned Leave
                                </option>

                            </select>

                            <small className="text-danger">
                                {errors.leaveType}
                            </small>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Start Date</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                />

                                <small className="text-danger">
                                    {errors.startDate}
                                </small>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>End Date</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                />

                                <small className="text-danger">
                                    {errors.endDate}
                                </small>

                            </div>

                        </div>

                        <div className="mb-3">

                            <label>Reason</label>

                            <textarea
                                rows="4"
                                className="form-control"
                                name="reason"
                                value={formData.reason}
                                onChange={handleChange}
                            />

                            <small className="text-danger">
                                {errors.reason}
                            </small>

                        </div>

                        <button
                            className="btn btn-primary me-2"
                        >
                            Apply Leave
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/my-leave")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </Layout>

    );

}

export default LeaveForm;