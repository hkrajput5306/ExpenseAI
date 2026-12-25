import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import ExpenseTable from "./ExpenseTable";

function PreviousExpenses({ expense = [], onEdit, onDelete }) {

    const [expandedMonths, setExpandedMonths] = useState({});

    const groupedExpenses = {};

    expense.forEach((item) => {

        if (!item.expenseDate) return;

        const month = item.expenseDate.slice(0, 7);

        if (!groupedExpenses[month]) {
            groupedExpenses[month] = [];
        }

        groupedExpenses[month].push(item);
    });

    const months = Object.keys(groupedExpenses)
        .sort((a, b) => b.localeCompare(a));

    const toggleMonth = (month) => {
        setExpandedMonths((prev) => ({
            ...prev,
            [month]: !prev[month]
        }));
    };

    if (months.length === 0) return null;

    return (
        <div className="space-y-4">

            <div>
                <h2 className="text-xl font-bold text-white">
                    Previous Expenses
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                    View your monthly expense history
                </p>
            </div>

            {months.map((month) => {

                const records = groupedExpenses[month];

                const total = records.reduce(
                    (sum, item) => sum + Number(item.amount),
                    0
                );

                const monthName = new Date(
                    `${month}-01T00:00:00`
                ).toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric"
                });

                const isExpanded = expandedMonths[month];

                return (
                    <div
                        key={month}
                        className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
                    >

                        <button
                            type="button"
                            onClick={() => toggleMonth(month)}
                            aria-expanded={!!isExpanded}
                            className="box-border flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-800/50"
                        >

                            <div className="flex items-center gap-4">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">

                                    <CalendarDays size={23} />

                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-white">
                                        {monthName}
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-400">
                                        {records.length} transactions
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-center gap-4">

                                <span className="text-lg font-bold text-red-400">
                                    ₹{total.toLocaleString("en-IN")}
                                </span>

                                <ChevronDown
                                    size={20}
                                    className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                                        isExpanded ? "rotate-180" : ""
                                    }`}
                                />

                            </div>

                        </button>

                        {isExpanded && (
                            <div className="border-t border-slate-800 p-3">

                                <ExpenseTable
                                    expense={records}
                                    loading={false}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                    showHeader={false}
                                />

                            </div>
                        )}

                    </div>
                );
            })}

        </div>
    );
}

export default PreviousExpenses;