import {
    FaHome,
    FaBuilding,
    FaUsers,
    FaUserCog,
    FaCalendarAlt,
    FaFileInvoiceDollar,
    FaMoneyCheckAlt,
    FaUser,
    FaClipboardCheck
} from "react-icons/fa";

export const menuConfig = {

    ROLE_ADMIN: [

        { name: "Dashboard", path: "/dashboard", icon: FaHome },

        { name: "Departments", path: "/departments", icon: FaBuilding },

        { name: "Employees", path: "/employees", icon: FaUsers },

        { name: "Users", path: "/users", icon: FaUserCog },

        { name: "Payroll Policy", path: "/payroll-policy", icon: FaClipboardCheck },

        { name: "Payroll", path: "/payroll", icon: FaMoneyCheckAlt },

        { name: "Payments", path: "/payments", icon: FaMoneyCheckAlt }

    ],

    ROLE_MANAGER: [

        { name: "Dashboard", path: "/dashboard", icon: FaHome },

        { name: "Employees", path: "/employees", icon: FaUsers },

        { name: "Leave Management", path: "/leave-management", icon: FaCalendarAlt },

        { name: "Payroll", path: "/payroll", icon: FaMoneyCheckAlt }


    ],

    ROLE_EMPLOYEE: [

        { name: "Dashboard", path: "/dashboard", icon: FaHome },

        { name: "My Profile", path: "/profile", icon: FaUser },

        { name: "My Leave", path: "/my-leave", icon: FaCalendarAlt },

        { name: "My Payroll", path: "/my-payroll-details", icon: FaMoneyCheckAlt }

    ],

   ROLE_PAYROLL_PROCESSOR: [

    { name: "Dashboard", path: "/dashboard", icon: FaHome },

    { name: "Payroll Policy", path: "/payroll-policy", icon: FaClipboardCheck },

    { name: "Payroll", path: "/payroll", icon: FaMoneyCheckAlt },

    { name: "Payments", path: "/payments", icon: FaMoneyCheckAlt }

]

};