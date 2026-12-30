import { useEffect, useState } from "react";

import {

    FaUsers,

    FaBuilding,

    FaUserShield,

    FaCalendarCheck,

    FaMoneyCheckAlt,

    FaFileInvoiceDollar

} from "react-icons/fa";

import Layout from "../../components/Layout";

import { useAuth } from "../../context/AuthContext";

import { getDashboardData } from "../../services/dashboardService";

import "./Dashboard.css";

function Dashboard() {

    const { user } = useAuth();

    const [dashboard,setDashboard] = useState({

        totalEmployees:0,

        totalDepartments:0,

        totalUsers:0,

        pendingLeaves:0,

        generatedPayrolls:0,

        completedPayments:0

    });

    useEffect(()=>{

        loadDashboard();

    },[]);

    const loadDashboard = async()=>{

        try{

            const data = await getDashboardData();

            setDashboard(data);

        }

        catch(error){

            console.log(error);

        }

    };

    return(

        <Layout>

            <div className="dashboard-header">

                <div className="dashboard-title">

                    <h2>

                        Welcome Back, {user.username} 👋

                    </h2>

                    <p>

                        Here's what's happening in your organization today.

                    </p>

                </div>

            </div>

            <div className="stats-grid">

                <StatCard

                    title="Employees"

                    value={dashboard.totalEmployees}

                    icon={<FaUsers/>}

                    color="bg-blue"

                />

                <StatCard

                    title="Departments"

                    value={dashboard.totalDepartments}

                    icon={<FaBuilding/>}

                    color="bg-green"

                />

                <StatCard

                    title="Users"

                    value={dashboard.totalUsers}

                    icon={<FaUserShield/>}

                    color="bg-purple"

                />

                <StatCard

                    title="Pending Leaves"

                    value={dashboard.pendingLeaves}

                    icon={<FaCalendarCheck/>}

                    color="bg-orange"

                />

                <StatCard

                    title="Payroll"

                    value={dashboard.generatedPayrolls}

                    icon={<FaFileInvoiceDollar/>}

                    color="bg-dark"

                />

                <StatCard

                    title="Payments"

                    value={dashboard.completedPayments}

                    icon={<FaMoneyCheckAlt/>}

                    color="bg-pink"

                />

            </div>

        </Layout>

    );

}

function StatCard({

    title,

    value,

    icon,

    color

}){

    return(

        <div className="stat-card">

            <div className="stat-left">

                <h6>{title}</h6>

                <h2>{value}</h2>

            </div>

            <div className={`stat-icon ${color}`}>

                {icon}

            </div>

        </div>

    );

}

export default Dashboard;