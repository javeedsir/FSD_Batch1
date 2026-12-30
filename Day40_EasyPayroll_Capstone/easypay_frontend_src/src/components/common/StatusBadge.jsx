function StatusBadge({ status }) {

    const getClass = () => {

        switch (status) {

            case "APPROVED":
            case "SUCCESS":
            case "PAID":
                return "bg-success";

            case "PENDING":
            case "GENERATED":
            case "VERIFIED":
            case "PROCESSED":
                return "bg-warning text-dark";

            case "FAILED":
            case "REJECTED":
                return "bg-danger";

            default:
                return "bg-secondary";
        }

    };

    return (

        <span className={`badge ${getClass()}`}>

            {status}

        </span>

    );

}

export default StatusBadge;