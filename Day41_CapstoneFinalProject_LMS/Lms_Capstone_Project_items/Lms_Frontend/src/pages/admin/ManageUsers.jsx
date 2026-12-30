import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAllUsers } from "../../services/userService";
import "./ManageUsers.css";

function ManageUsers() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    const filteredUsers = users.filter(
    (user) =>
        user.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase()) ||
        user.role?.toLowerCase().includes(search.toLowerCase()) ||
        user.phoneNumber?.toLowerCase().includes(search.toLowerCase())
);

    const loadUsers = async () => {

    try {

        const response = await getAllUsers();

        console.log("Users:", response.data);

        setUsers(response.data);

    } catch (error) {

        console.error(error);

        toast.error("Failed to load users.");

    }

};

    useEffect(() => {
    loadUsers();
}, []);

    return (
        
        <div className="manage-users">

            <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="users-table">

    <thead>

        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Phone Number</th>
        </tr>

    </thead>

    <tbody>

{filteredUsers.map((user) => (

<tr key={user.userId}>

    <td>{user.userId}</td>

    <td>{user.fullName}</td>

    <td>{user.email}</td>

    <td>{user.role}</td>

    <td>{user.phoneNumber}</td>

</tr>

))}

</tbody>

</table>

        </div>
    );
}

export default ManageUsers;