import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Layout from "../../components/Layout";

import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import ConfirmDeleteModal from "../../components/common/ConfirmDeleteModal";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import EmptyState from "../../components/common/EmptyState";

import {
    getAllDepartments,
    deleteDepartment
} from "../../services/departmentService";

import "./Department.css";

function DepartmentList() {

    const [departments, setDepartments] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showDelete, setShowDelete] = useState(false);

    const [selectedDepartment, setSelectedDepartment] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {

        loadDepartments();

    }, []);

    const loadDepartments = async () => {

        try {

            setLoading(true);

            const data = await getAllDepartments();

            setDepartments(data);

        }
        catch (error) {

            console.error(error);

        }
        finally {

            setLoading(false);

        }

    };

    const columns = [

        {
            header: "ID",
            accessor: "departmentId"
        },

        {
            header: "Department Name",
            accessor: "departmentName"
        },

        {
            header: "Department Head",
            accessor: "departmentHead"
        }

    ];

    const filteredDepartments = departments.filter((department) =>

        department.departmentName
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    const handleAdd = () => {

        navigate("/departments/add");

    };

    const handleEdit = (department) => {

        navigate(`/departments/edit/${department.departmentId}`);

    };

    const handleDelete = (department) => {

        setSelectedDepartment(department);

        setShowDelete(true);

    };

    const confirmDeleteDepartment = async () => {

        try {

            await deleteDepartment(selectedDepartment.departmentId);

            toast.success("Department deleted successfully!");

            setShowDelete(false);

            loadDepartments();

        }
        catch (error) {

            toast.error("Unable to delete department.");

        }

    };

    if (loading) {

        return (

            <Layout>

                <LoadingSpinner />

            </Layout>

        );

    }

    return (

        <Layout>

            <PageHeader

                title="Departments"

                subtitle="Manage all departments in the organization."

                buttonText="Add Department"

                buttonIcon={<FaPlus />}

                onButtonClick={handleAdd}

            />

            <SearchBar

                value={search}

                onChange={setSearch}

                placeholder="Search Department..."

            />

            {

                filteredDepartments.length === 0 ?

                    <EmptyState

                        title="No Departments Found"

                        message="Click Add Department to create one."

                    />

                    :

                    <DataTable

                        keyField="departmentId"

                        columns={columns}

                        data={filteredDepartments}

                        onEdit={handleEdit}

                        onDelete={handleDelete}

                    />

            }

            <ConfirmDeleteModal

                show={showDelete}

                title="Delete Department"

                message={`Are you sure you want to delete "${selectedDepartment?.departmentName}" ?`}

                onConfirm={confirmDeleteDepartment}

                onCancel={() => setShowDelete(false)}

            />

        </Layout>

    );

}

export default DepartmentList;