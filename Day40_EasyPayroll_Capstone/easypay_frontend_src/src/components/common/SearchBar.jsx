import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

function SearchBar({

    value,

    onChange,

    placeholder = "Search..."

}) {

    return (

        <div className="search-box">

            <FaSearch className="search-icon" />

            <input

                type="text"

                className="form-control"

                placeholder={placeholder}

                value={value}

                onChange={(e) => onChange(e.target.value)}

            />

        </div>

    );

}

export default SearchBar;