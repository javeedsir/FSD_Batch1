import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import Layout from "../../components/Layout";

import {
    createPolicy,
    updatePolicy,
    getPolicyById
} from "../../services/payrollPolicyService";

function PayrollPolicyForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = !!id;

        const [policy, setPolicy] = useState({

        policyName: "",

        taxPercentage: "",

        pfPercentage: "",

        bonusPercentage: "",

        overtimeRate: "",

        effectiveFrom: ""

    });

        useEffect(() => {

        if (isEdit) {

            loadPolicy();

        }

    }, []);

        const loadPolicy = async () => {

        try {

            const data = await getPolicyById(id);

            setPolicy({

                policyName: data.policyName,

                taxPercentage: data.taxPercentage,

                pfPercentage: data.pfPercentage,

                bonusPercentage: data.bonusPercentage,

                overtimeRate: data.overtimeRate,

                effectiveFrom: data.effectiveFrom

            });

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load payroll policy.");

        }

    };

        const handleChange = (e) => {

        setPolicy({

            ...policy,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    if (
        !policy.policyName ||
        !policy.taxPercentage ||
        !policy.pfPercentage ||
        !policy.bonusPercentage ||
        !policy.overtimeRate ||
        !policy.effectiveFrom
    ) {

        toast.error("Please fill all the fields.");

        return;

    }

    try {

        if (isEdit) {

            await updatePolicy(id, policy);

            toast.success("Payroll Policy Updated Successfully");

        }

        else {

            await createPolicy(policy);

            toast.success("Payroll Policy Created Successfully");

        }

        navigate("/payroll-policy");

    }

    catch (error) {

        console.error(error);

        toast.error("Failed to save payroll policy.");

    }

};

const handleCancel = () => {

    navigate("/payroll-policy");

};

return (

    <Layout>

        <div className="container-fluid">

            <div className="card shadow-sm">

                <div className="card-header">

                    <h3>

                        {

                            isEdit

                                ? "Edit Payroll Policy"

                                : "Create Payroll Policy"

                        }

                    </h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">

                                Policy Name

                            </label>

                            <input

                                type="text"

                                className="form-control"

                                name="policyName"

                                value={policy.policyName}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Tax Percentage

                                </label>

                                <input

                                    type="number"

                                    className="form-control"

                                    name="taxPercentage"

                                    value={policy.taxPercentage}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    PF Percentage

                                </label>

                                <input

                                    type="number"

                                    className="form-control"

                                    name="pfPercentage"

                                    value={policy.pfPercentage}

                                    onChange={handleChange}

                                />

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Bonus Percentage

                                </label>

                                <input

                                    type="number"

                                    className="form-control"

                                    name="bonusPercentage"

                                    value={policy.bonusPercentage}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Overtime Rate

                                </label>

                                <input

                                    type="number"

                                    className="form-control"

                                    name="overtimeRate"

                                    value={policy.overtimeRate}

                                    onChange={handleChange}

                                />

                            </div>

                        </div>

                        <div className="mb-4">

                            <label className="form-label">

                                Effective From

                            </label>

                            <input

                                type="date"

                                className="form-control"

                                name="effectiveFrom"

                                value={policy.effectiveFrom}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="d-flex gap-2">

                            <button

                                type="submit"

                                className="btn btn-primary"

                            >

                                {

                                    isEdit

                                        ? "Update Policy"

                                        : "Create Policy"

                                }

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

    </Layout>

);

}

export default PayrollPolicyForm;