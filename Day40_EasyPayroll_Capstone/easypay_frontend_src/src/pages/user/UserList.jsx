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
    getAllUsers,
    disableUser
} from "../../services/userService";

function UserList() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [showDisableModal, setShowDisableModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {

        loadUsers();

    }, []);

    const loadUsers = async () => {

        try {

            setLoading(true);

            const data = await getAllUsers();

            setUsers(data);

        }
        catch (error) {

            console.log(error);

            toast.error("Unable to load users.");

        }
        finally {

            setLoading(false);

        }

    };

    const filteredUsers = users.filter((user) =>

        user.username.toLowerCase().includes(search.toLowerCase()) ||

        user.employee.firstName.toLowerCase().includes(search.toLowerCase()) ||

        user.employee.lastName.toLowerCase().includes(search.toLowerCase())

    );

    const handleAdd = () => {

        navigate("/users/add");

    };

    const handleEdit = (user) => {

        navigate(`/users/edit/${user.userId}`);

    };

    const handleDisable = (user) => {

        setSelectedUser(user);

        setShowDisableModal(true);

    };
    const confirmDisable = async () => {

        try {

            await disableUser(selectedUser.userId);

            toast.success("User disabled successfully.");

            loadUsers();

        }

        catch (error) {

            toast.error("Unable to disable user.");

        }

        finally {

            setShowDisableModal(false);

            setSelectedUser(null);

        }

    };

    const columns = [

        {
            header: "Username",
            accessor: "username"
        },

        {
            header: "Employee",

            render: (row) =>

                `${row.employee.firstName} ${row.employee.lastName}`

        },

        {
            header: "Department",

            render: (row) =>

                row.employee.department.departmentName

        },

        {
            header: "Role",
            accessor: "role"
        },

        {
            header: "Status",

            render: (row) => (

                <span
                    className={`badge ${row.active
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                >

                    {row.active ? "ACTIVE" : "DISABLED"}

                </span>

            )

        }

    ];

    if (loading)

        return (

            <Layout>

                <LoadingSpinner />

            </Layout>

        );

    return (

        <Layout>

            <PageHeader

                title="Users"

                subtitle="Manage all user accounts."

                buttonText="Add User"

                buttonIcon={<FaPlus />}

                onButtonClick={handleAdd}

            />

            <SearchBar

                value={search}

                onChange={setSearch}

                placeholder="Search User..."

            />

            {

                filteredUsers.length === 0

                    ?

                    <EmptyState

                        title="No Users Found"

                        message="Click Add User to create one."

                    />

                    :

                    <DataTable

                        columns={columns}

                        data={filteredUsers}

                        onEdit={handleEdit}

                        onDelete={handleDisable}

                    />

            }

            <ConfirmDeleteModal

                show={showDisableModal}

                title="Disable User"

                message={`Are you sure you want to disable "${selectedUser?.username}" ?`}

                confirmText="Disable"

                confirmVariant="warning"

                onCancel={() => {

                    setShowDisableModal(false);

                    setSelectedUser(null);

                }}

                onConfirm={confirmDisable}

            />

        </Layout>

    );

}

export default UserList;