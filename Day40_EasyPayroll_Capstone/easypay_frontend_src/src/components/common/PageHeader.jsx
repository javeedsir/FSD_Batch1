import "./PageHeader.css";

function PageHeader({

    title,

    subtitle,

    buttonText,

    buttonIcon,

    onButtonClick

}) {

    return (

        <div className="page-header">

            <div>

                <h2>{title}</h2>

                <p>{subtitle}</p>

            </div>

            {buttonText && (

                <button
                    className="btn btn-primary page-header-btn"
                    onClick={onButtonClick}
                >

                    {buttonIcon}

                    <span>{buttonText}</span>

                </button>

            )}

        </div>

    );

}

export default PageHeader;