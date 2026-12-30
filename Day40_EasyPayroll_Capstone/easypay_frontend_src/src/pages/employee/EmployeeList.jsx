import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";

import Layout from "../../components/Layout";

import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import DataTable from "../../components/common/DataTable";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import EmptyState from "../../components/common/EmptyState";
import ConfirmDeleteModal from "../../components/common/ConfirmDeleteModal";

import {

    getAllEmployees,

    terminateEmployee,

    deleteEmployee

} from "../../services/employeeService";

function EmployeeList() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showTerminate, setShowTerminate] = useState(false);

    const [showDelete, setShowDelete] = useState(false);

    const [selectedEmployee, setSelectedEmployee] = useState(null);

    useEffect(() => {

        loadEmployees();

    }, []);

    const loadEmployees = async () => {

        try {

            setLoading(true);

            const data = await getAllEmployees();

            setEmployees(data);

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load employees.");

        }

        finally {

            setLoading(false);

        }

    };

    const filteredEmployees = employees.filter((employee) =>

        (`${employee.firstName} ${employee.lastName}`)

            .toLowerCase()

            .includes(search.toLowerCase())

    );

    const columns = [

        {

            header: "ID",

            accessor: "employeeId"

        },

        {

            header: "Employee",

            render: (row) => (

                `${row.firstName} ${row.lastName}`

            )

        },

        {

            header: "Email",

            accessor: "email"

        },

        {

            header: "Designation",

            accessor: "designation"

        },

        {

            header: "Department",

            accessor: "department.departmentName"

        },

        {

            header: "Status",

            render: (row) => (

                <span

                    className={`badge ${row.status === "ACTIVE"

                        ? "bg-success"

                        : "bg-danger"

                        }`}

                >

                    {row.status}

                </span>

            )

        }

    ];

    const handleAdd = () => {

        navigate("/employees/add");

    };

    const handleEdit = (employee) => {

        navigate(`/employees/edit/${employee.employeeId}`);

    };

    const handleTerminate = (employee) => {

        setSelectedEmployee(employee);

        setShowTerminate(true);

    };

    const handleDelete = (employee) => {

        setSelectedEmployee(employee);

        setShowDelete(true);

    };

    const confirmTerminate = async () => {

        try {

            await terminateEmployee(selectedEmployee.employeeId);

            toast.success("Employee terminated successfully.");

            setShowTerminate(false);

            loadEmployees();

        }

        catch {

            toast.error("Unable to terminate employee.");

        }

    };

    const confirmDelete = async () => {

        try {

            await deleteEmployee(selectedEmployee.employeeId);

            toast.success("Employee deleted successfully.");

            setShowDelete(false);

            loadEmployees();

        }

        catch {

            toast.error("Unable to delete employee.");

        }

    };

    if (loading)

        return (

            <Layout>

                <LoadingSpinner />

            </Layout>

        );

    return (

        <Layout>

            <PageHeader

                title="Employees"

                subtitle="Manage all employees in the organization."

                buttonText="Add Employee"

                buttonIcon={<FaPlus />}

                onButtonClick={handleAdd}

            />

            <SearchBar

                value={search}

                onChange={setSearch}

                placeholder="Search Employee..."

            />

            {

                filteredEmployees.length === 0

                    ?

                    <EmptyState

                        title="No Employees Found"

                        message="Click Add Employee to create one."

                    />

                    :

                    <DataTable

                        columns={columns}

                        data={filteredEmployees}

                        onEdit={handleEdit}

                        onTerminate={handleTerminate}

                        onDelete={handleDelete}

                    />

            }

            <ConfirmDeleteModal

                show={showTerminate}

                title="Terminate Employee"

                message={`Are you sure you want to terminate ${selectedEmployee?.firstName} ${selectedEmployee?.lastName}?

This employee will no longer be able to login to EasyPay.

Payroll history and records will be preserved.`}

                onConfirm={confirmTerminate}

                onCancel={() => setShowTerminate(false)}

            />

            <ConfirmDeleteModal

                show={showDelete}

                title="Delete Employee"

                message={`Are you sure you want to permanently delete ${selectedEmployee?.firstName} ${selectedEmployee?.lastName}?

This action cannot be undone.`}

                onConfirm={confirmDelete}

                onCancel={() => setShowDelete(false)}

            />

        </Layout>

    );

}

export default EmployeeList;