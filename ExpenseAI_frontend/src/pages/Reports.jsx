import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    IndianRupee,
    Wallet,
    PiggyBank,
    Target,
    TrendingUp,
    Calendar
} from "lucide-react";

import {
    getReportSummary,
    getMonthlyReports,
    getYearlyReports
} from "../api/reportApi";

const Reports = () => {

    const [summary, setSummary] = useState(null);
    const [monthlyReports, setMonthlyReports] = useState([]);
    const [yearlyReports, setYearlyReports] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {

        try {

            setLoading(true);

            const [
                summaryData,
                monthlyData,
                yearlyData
            ] = await Promise.all([
                getReportSummary(),
                getMonthlyReports(),
                getYearlyReports()
            ]);

            setSummary(summaryData);
            setMonthlyReports(monthlyData);
            setYearlyReports(yearlyData);

        } catch (err) {

            setError("Failed to load reports.");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div className="flex justify-center items-center h-screen text-lg font-semibold">
                Loading Reports...
            </div>
        );

    }

    if (error) {

        return (
            <div className="flex justify-center items-center h-screen text-red-400 text-lg">
                {error}
            </div>
        );

    }

    return (

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 space-y-8"
        >

            <h1 className="text-3xl font-bold">
                Financial Reports
            </h1>

            {/* Summary Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                <SummaryCard
                    title="Total Income"
                    value={summary.totalIncome}
                    icon={<IndianRupee size={28} />}
                />

                <SummaryCard
                    title="Total Expense"
                    value={summary.totalExpense}
                    icon={<Wallet size={28} />}
                />

                <SummaryCard
                    title="Total Budget"
                    value={summary.totalBudget}
                    icon={<PiggyBank size={28} />}
                />

                <SummaryCard
                    title="Savings"
                    value={summary.totalSavings}
                    icon={<TrendingUp size={28} />}
                />

            </div>

            {/* Financial Health */}

            <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-md p-6">

                <h2 className="text-xl font-semibold mb-4">
                    Financial Health
                </h2>

                <div className="grid md:grid-cols-2 gap-6">

                    <Info
                        title="Savings Rate"
                        value={`${summary.savingsRate.toFixed(2)} %`}
                    />

                    <Info
                        title="Financial Status"
                        value={summary.financialHealth}
                    />

                    <Info
                        title="Active Goals"
                        value={summary.activeGoals}
                    />

                    <Info
                        title="Completed Goals"
                        value={summary.completedGoals}
                    />

                </div>

            </div>

            {/* Monthly Reports */}

            <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-md p-6">

                <div className="flex items-center gap-2 mb-4">

                    <Calendar />

                    <h2 className="text-xl font-semibold">
                        Monthly Reports
                    </h2>

                </div>

                <div className="overflow-x-auto">

                    <table className="min-w-full text-sm">

                        <thead>

                        <tr className="border-b border-slate-700 text-slate-400">

                            <th className="text-left py-3 px-4 font-semibold">Month</th>
                            <th className="py-3 px-4 font-semibold">Income</th>
                            <th className="py-3 px-4 font-semibold">Expense</th>
                            <th className="py-3 px-4 font-semibold">Budget</th>
                            <th className="py-3 px-4 font-semibold">Savings</th>
                            <th className="py-3 px-4 font-semibold">Remaining</th>

                        </tr>

                        </thead>

                        <tbody>

                        {monthlyReports.map((report) => (

                            <tr
                                key={`${report.month}-${report.year}`}
                                className="border-b border-slate-800 text-center transition hover:bg-slate-800/50"
                            >

                                <td className="py-3 px-4 text-left font-medium text-white">
                                    {report.month} {report.year}
                                </td>

                                <td className="py-3 px-4 text-green-400">₹{report.totalIncome}</td>

                                <td className="py-3 px-4 text-red-400">₹{report.totalExpense}</td>

                                <td className="py-3 px-4">₹{report.budget}</td>

                                <td className="py-3 px-4">₹{report.savings}</td>

                                <td className="py-3 px-4">₹{report.budgetRemaining}</td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Yearly Reports */}

            <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-md p-6">

                <div className="flex items-center gap-2 mb-4">

                    <Target />

                    <h2 className="text-xl font-semibold">
                        Yearly Reports
                    </h2>

                </div>

                <div className="overflow-x-auto">

                    <table className="min-w-full text-sm">

                        <thead>

                        <tr className="border-b border-slate-700 text-slate-400">

                            <th className="py-3 px-4 font-semibold">Year</th>
                            <th className="py-3 px-4 font-semibold">Income</th>
                            <th className="py-3 px-4 font-semibold">Expense</th>
                            <th className="py-3 px-4 font-semibold">Savings</th>
                            <th className="py-3 px-4 font-semibold">Avg Income</th>
                            <th className="py-3 px-4 font-semibold">Avg Expense</th>
                            <th className="py-3 px-4 font-semibold">Highest Expense Month</th>

                        </tr>

                        </thead>

                        <tbody>

                        {yearlyReports.map((report) => (

                            <tr
                                key={report.year}
                                className="border-b border-slate-800 text-center transition hover:bg-slate-800/50"
                            >

                                <td className="py-3 px-4 font-medium text-white">{report.year}</td>

                                <td className="py-3 px-4 text-green-400">₹{report.totalIncome}</td>

                                <td className="py-3 px-4 text-red-400">₹{report.totalExpense}</td>

                                <td className="py-3 px-4">₹{report.totalSavings}</td>

                                <td className="py-3 px-4">₹{report.averageMonthlyIncome.toFixed(2)}</td>

                                <td className="py-3 px-4">₹{report.averageMonthlyExpense.toFixed(2)}</td>

                                <td className="py-3 px-4">{report.highestExpenseMonth}</td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </motion.div>

    );

};

const SummaryCard = ({ title, value, icon }) => (

    <div className="bg-slate-900 border border-slate-800 shadow-md rounded-xl p-6 flex justify-between items-center">

        <div>

            <p className="text-slate-400">
                {title}
            </p>

            <h2 className="text-2xl font-bold">
                ₹{value}
            </h2>

        </div>

        {icon}

    </div>

);

const Info = ({ title, value }) => (

    <div>

        <p className="text-slate-400">
            {title}
        </p>

        <h2 className="text-xl font-semibold">
            {value}
        </h2>

    </div>

);

export default Reports;