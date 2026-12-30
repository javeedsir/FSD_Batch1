import { FaTrash } from "react-icons/fa";
import {

    FaEdit,

    FaUserSlash

} from "react-icons/fa";
import "./DataTable.css";

function DataTable({

    columns,

    data,

    keyField,

    onEdit,

    onDelete

}) {

    const getValue = (obj, accessor) => {

        return accessor
            .split(".")
            .reduce((value, key) => value?.[key], obj);

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "ACTIVE":
                return <span className="badge bg-success">ACTIVE</span>;

            case "TERMINATED":
                return <span className="badge bg-danger">TERMINATED</span>;

            case "PENDING":
                return <span className="badge bg-warning text-dark">PENDING</span>;

            case "APPROVED":
                return <span className="badge bg-success">APPROVED</span>;

            case "REJECTED":
                return <span className="badge bg-danger">REJECTED</span>;

            default:
                return <span className="badge bg-secondary">{status}</span>;
        }

    };
    return (

        <div className="table-responsive">

            <table className="table custom-table align-middle">

                <thead>

                    <tr>

                        {

                            columns.map((column) => (

                                <th key={column.accessor}>

                                    {column.header}

                                </th>

                            ))

                        }

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        data.map((row) => (

                            <tr key={row[keyField]}>

                                {

                                    columns.map((column) => (

                                        <td key={column.accessor}>

                                            {

                                                column.render

                                                    ?

                                                    column.render(row)

                                                    :

                                                    getValue(row, column.accessor)

                                            }

                                        </td>

                                    ))

                                }

                                <td>

                                    {/* Edit */}

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        disabled={row.status === "TERMINATED"}
                                        onClick={() => onEdit(row)}
                                        title="Edit Employee"
                                    >

                                        <FaEdit />

                                    </button>

                                    {

                                        row.status === "ACTIVE"

                                            ?

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => onTerminate(row)}
                                                title="Terminate Employee"
                                            >

                                                <FaUserSlash />

                                            </button>

                                            :

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => onDelete(row)}
                                                title="Delete Employee"
                                            >

                                                <FaTrash />

                                            </button>

                                    }

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default DataTable;