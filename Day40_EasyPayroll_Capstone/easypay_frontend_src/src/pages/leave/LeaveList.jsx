import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";

import DataTable from "../../components/DataTable";
import SearchBar from "../../components/SearchBar";

import { getAllLeaves } from "../../services/leaveService";

function LeaveList() {

    const [leaves, setLeaves] = useState([]);

    const [filteredLeaves, setFilteredLeaves] = useState([]);

    useEffect(() => {

        loadLeaves();

    }, []);

    const loadLeaves = async () => {

        try {

            const response = await getAllLeaves();

            setLeaves(response.data);

            setFilteredLeaves(response.data);

        }

        catch {

            toast.error("Unable to load leave requests.");

        }

    };

    const handleSearch = (value) => {

        const keyword = value.toLowerCase();

        setFilteredLeaves(

            leaves.filter((leave) =>

                `${leave.employee.firstName} ${leave.employee.lastName}`
                    .toLowerCase()
                    .includes(keyword)

            )

        );

    };

    const columns = [

        {
            header: "ID",
            accessor: "leaveId"
        },

        {
            header: "Employee",
            render: (row) =>
                `${row.employee.firstName} ${row.employee.lastName}`
        },

        {
            header: "Leave Type",
            accessor: "leaveType"
        },

        {
            header: "Start Date",
            accessor: "startDate"
        },

        {
            header: "End Date",
            accessor: "endDate"
        },

        {
            header: "Status",
            type: "status",
            accessor: "status"
        }

    ];

    return (

        <div className="page-container">

            <div className="d-flex justify-content-between align-items-center mb-3">

                <div>

                    <h1>Leave Requests</h1>

                    <p className="text-muted">

                        Manage employee leave requests.

                    </p>

                </div>

                <button className="btn btn-primary">

                    <FaPlus />

                    {" "}Apply Leave

                </button>

            </div>

            <SearchBar
                placeholder="Search Employee..."
                onSearch={handleSearch}
            />

            <DataTable

                columns={columns}

                data={filteredLeaves}

            />

        </div>

    );

}

export default LeaveList;