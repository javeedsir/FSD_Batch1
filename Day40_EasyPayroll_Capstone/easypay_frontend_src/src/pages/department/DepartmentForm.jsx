import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import Layout from "../../components/Layout";

import {

    addDepartment,

    updateDepartment,

    getDepartmentById

} from "../../services/departmentService";

function DepartmentForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = !!id;

    const [department, setDepartment] = useState({

        departmentName: "",

        departmentHead: ""

    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        setDepartment({

            ...department,

            [e.target.name]: e.target.value

        });

    };

    const loadDepartment = async () => {

        try {

            const data = await getDepartmentById(id);

            setDepartment({

                departmentName: data.departmentName,

                departmentHead: data.departmentHead

            });

        }

        catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        if (isEdit) {

            loadDepartment();

        }

    }, [id]);

    const validate = () => {

        const newErrors = {};

        if (!department.departmentName.trim()) {

            newErrors.departmentName = "Department Name is required";

        }

        if (!department.departmentHead.trim()) {

            newErrors.departmentHead = "Department Head is required";

        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate()) return;

        try {

            if (isEdit) {

                await updateDepartment(id, department);

                toast.success("Department updated successfully!");

                navigate("/departments");

            }

            else {

                await addDepartment(department);

                toast.success("Department added successfully!");

                navigate("/departments");

            }

        }

        catch (error) {

            toast.error("Something went wrong.");

        }

    };

    return (

        <Layout>

            <div className="card shadow-sm border-0">

                <form className="card-body p-4" onSubmit={handleSubmit}>

                    <h2 className="mb-4">

                        {

                            isEdit

                                ?

                                "Edit Department"

                                :

                                "Add Department"

                        }

                    </h2>

                    <div className="mb-3">

                        <label className="form-label">

                            Department Name

                        </label>

                        <input

                            type="text"

                            className="form-control"

                            name="departmentName"

                            value={department.departmentName}

                            onChange={handleChange}

                        />

                        {

                            errors.departmentName &&

                            <small className="text-danger">

                                {errors.departmentName}

                            </small>

                        }

                    </div>

                    <div className="mb-4">

                        <label className="form-label">

                            Department Head

                        </label>

                        <input

                            type="text"

                            className="form-control"

                            name="departmentHead"

                            value={department.departmentHead}

                            onChange={handleChange}

                        />

                        {

                            errors.departmentHead &&

                            <small className="text-danger">

                                {errors.departmentHead}

                            </small>

                        }

                    </div>

                    <div className="d-flex gap-3">

                        <button
                            type="submit"
                            className="btn btn-primary"
                        >

                            {

                                isEdit

                                    ?

                                    "Update Department"

                                    :

                                    "Save Department"

                            }

                        </button>

                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate("/departments")}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </Layout>

    );

}

export default DepartmentForm;