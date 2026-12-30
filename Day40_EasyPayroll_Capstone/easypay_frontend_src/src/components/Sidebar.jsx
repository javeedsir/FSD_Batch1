import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { menuConfig } from "../config/menuConfig";
import "./Sidebar.css";

function Sidebar() {

    const { user } = useAuth();

    const menuItems = menuConfig[user.role] || [];

    return (

        <div className="sidebar">

            <h2 className="logo">

                EasyPay

            </h2>

            {

                menuItems.map((item) => {

                    const Icon = item.icon;

                    return (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className="menu-item"
                        >

                            <Icon />

                            <span>

                                {item.name}

                            </span>

                        </NavLink>

                    );

                })

            }

        </div>

    );

}

export default Sidebar;