import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import "../../styles/layout.css";


function DashboardLayout() {


    return (

        <div className="app-layout">


            {/* Sidebar Area */}

            <aside className="sidebar-wrapper">

                <Sidebar />

            </aside>





            {/* Main Application Area */}

            <div className="main-wrapper">


                {/* Top Navbar */}

                <Navbar />





                {/* Page Content */}

                <main className="page-content">

                    <Outlet />

                </main>



            </div>



        </div>

    );

}


export default DashboardLayout;