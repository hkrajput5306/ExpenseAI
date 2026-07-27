import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getAnalytics } from "../api/analyticsApi";

import CategoryAnalytics from "../components/analytics/CategoryAnalytics";
import MonthlyTrendChart from "../components/analytics/MonthlyTrendChart";
// import IncomeExpenseChart from "../components/analytics/IncomeExpenseChart";
import IncomeSourceChart from "../components/analytics/IncomeSourceChart";
import BudgetUsageChart from "../components/analytics/BudgetUsageChart";


function Analytics() {

    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        fetchAnalytics();

    }, []);



    const fetchAnalytics = async () => {

        try {

            setLoading(true);

            const response = await getAnalytics();

            setAnalytics(response);


        } catch (error) {

            console.error(error);

            toast.error("Failed to load analytics");


        } finally {

            setLoading(false);

        }

    };



    if (loading) {

        return (

            <div className="flex h-[70vh] items-center justify-center">

                <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>

            </div>

        );

    }



    if (!analytics) {

        return (

            <div className="flex h-[70vh] items-center justify-center">

                <p className="text-slate-400">
                    No analytics data available
                </p>

            </div>

        );

    }



    return (

        <div className="space-y-8">


            {/* Page Header */}

            <div>

                <h1 className="text-3xl font-bold text-white">

                    Analytics

                </h1>

                <p className="mt-2 text-slate-400">

                    Track your spending patterns and financial trends.

                </p>

            </div>



            {/* Charts */}

            <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">


                <MonthlyTrendChart

                    data={analytics.monthlyTrend}

                />


                <CategoryAnalytics

                    data={analytics.expenseCategoryBreakdown}

                />


            </div>




            <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">


            <BudgetUsageChart

                  budget={analytics.totalBudget}

                  remaining={analytics.remainingBudget}

                  percentage={analytics.budgetUsagePercentage}

            />


                <IncomeSourceChart

                    data={analytics.incomeSourceBreakdown}

                />


            </div>



            {/* Summary Cards */}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">


                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow">

                    <p className="text-sm text-slate-400">

                        Total Income

                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-green-400">

                        ₹ {analytics.totalIncome || 0}

                    </h2>

                </div>



                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow">

                    <p className="text-sm text-slate-400">

                        Total Expense

                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-red-400">

                        ₹ {analytics.totalExpense || 0}

                    </h2>

                </div>



                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow">

                    <p className="text-sm text-slate-400">

                        Savings

                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-blue-400">

                        ₹ {analytics.totalSavings || 0}

                    </h2>

                </div>


            </div>


        </div>

    );

}


export default Analytics;