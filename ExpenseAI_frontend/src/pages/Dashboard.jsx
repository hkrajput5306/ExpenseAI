import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getDashboard } from "../api/dashboardApi";

import SummaryCards from "../components/dashboard/SummaryCards";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import AIRecommendationCard from "../components/dashboard/AIRecommendationCard";

import MonthlyTrendChart from "../components/analytics/MonthlyTrendChart";
import CategoryAnalytics from "../components/analytics/CategoryAnalytics";
import IncomeSourceChart from "../components/analytics/IncomeSourceChart";
import BudgetUsageChart from "../components/analytics/BudgetUsageChart";

import "../styles/Dashboard.css";

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            const response = await getDashboard();

            console.log("DASHBOARD DATA:", response);

            setDashboard(response);

        } catch (error) {

            console.error(error);

            toast.error("Failed to load dashboard.");

            setDashboard(null);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div className="dashboard-loader">
                <div className="spinner"></div>
            </div>
        );

    }

    if (!dashboard) {

        return (
            <div className="dashboard-loader">
                <h2>Unable to load dashboard.</h2>
                <p>Please try again later.</p>
            </div>
        );

    }

    return (

        <div className="dashboard-container">

            <section className="dashboard-summary">
                <SummaryCards dashboard={dashboard} />
            </section>

            <section className="dashboard-grid">

                <div className="dashboard-card">
                    <MonthlyTrendChart
                        data={dashboard?.monthlyTrend ?? []}
                    />
                </div>

                <div className="dashboard-card">
                    <CategoryAnalytics
                        data={dashboard?.expenseCategoryBreakdown ?? []}
                    />
                </div>

            </section>

            <section className="dashboard-grid">

                <div className="dashboard-card">
                    <IncomeSourceChart
                        data={dashboard?.incomeSourceBreakdown ?? []}
                    />
                </div>

                <div className="dashboard-card">
                    <BudgetUsageChart
                        budget={dashboard?.currentMonthBudget ?? 0}
                        remaining={dashboard?.remainingBudget ?? 0}
                        percentage={dashboard?.budgetUsagePercentage ?? 0}
                    />
                </div>

            </section>

            <section className="dashboard-grid">

                <div className="dashboard-card">
                    <RecentTransactions
                        transactions={dashboard?.recentTransactions ?? []}
                    />
                </div>

                <div className="dashboard-card">
                    <AIRecommendationCard
                        insights={dashboard?.insights ?? []}
                    />
                </div>

            </section>

        </div>

    );

}

export default Dashboard;