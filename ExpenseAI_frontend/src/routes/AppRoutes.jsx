import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../components/layout/ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";


// Auth Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";


// Main Pages
import Dashboard from "../pages/Dashboard";
import Income from "../pages/Income";
import Expense from "../pages/Expense";
import Budget from "../pages/Budget";
import Goals from "../pages/Goals";
import Analytics from "../pages/Analytics";
import Reports from "../pages/Reports";
import AIAssistant from "../pages/AIAssistant";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";


// Error Page
import NotFound from "../pages/NotFound";


function AppRoutes() {

    return (

        <Routes>


            {/* Default Redirect */}

            <Route
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />



            {/* Public Routes */}

            <Route
                path="/login"
                element={<Login />}
            />


            <Route
                path="/register"
                element={<Register />}
            />



            {/* Protected Routes */}

            <Route

                element={

                    <ProtectedRoute>

                        <DashboardLayout />

                    </ProtectedRoute>

                }

            >


                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />


                <Route
                    path="/income"
                    element={<Income />}
                />


                <Route
                    path="/expense"
                    element={<Expense />}
                />


                <Route
                    path="/budget"
                    element={<Budget />}
                />


                <Route
                    path="/goal"
                    element={<Goals />}
                />


                <Route
                    path="/analytics"
                    element={<Analytics />}
                />


                <Route
                    path="/report"
                    element={<Reports />}
                />


                <Route
                    path="/ai"
                    element={<AIAssistant />}
                />


                <Route
                    path="/profile"
                    element={<Profile />}
                />


                <Route
                    path="/settings"
                    element={<Settings />}
                />


            </Route>



            {/* 404 */}

            <Route
                path="*"
                element={<NotFound />}
            />


        </Routes>

    );

}


export default AppRoutes;