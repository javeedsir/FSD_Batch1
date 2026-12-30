import { FaFolderOpen } from "react-icons/fa";
import "./EmptyState.css";

function EmptyState({

    title,

    message

}) {

    return (

        <div className="empty-state">

            <FaFolderOpen className="empty-icon" />

            <h4>{title}</h4>

            <p>{message}</p>

        </div>

    );

}

export default EmptyState;