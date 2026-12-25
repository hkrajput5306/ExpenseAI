import {
    Pencil,
    Trash2,
    IndianRupee
} from "lucide-react";

function ExpenseTable({
    expense = [],
    loading = false,
    onEdit,
    onDelete,
    showHeader = true
}) {

    if (loading) {
        return (
            <div className="box-border w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
                Loading expenses...
            </div>
        );
    }

    return (
        <div
            className={`box-border w-full max-w-full min-w-0 overflow-hidden ${
                showHeader
                    ? "rounded-2xl border border-slate-800 bg-slate-900"
                    : ""
            }`}
        >

            {/* Card Header */}

            {showHeader && (

                <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">

                    <div>

                        <h2 className="text-xl font-bold text-white">
                            This Month Expenses
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            View and manage your transactions
                        </p>

                    </div>

                    <div className="rounded-xl bg-slate-800 px-4 py-2 text-sm text-slate-300">
                        {expense.length} Records
                    </div>

                </div>

            )}

            {/* Empty State */}

            {expense.length === 0 ? (

                <div className="flex h-60 items-center justify-center text-slate-400">
                    No expenses found
                </div>

            ) : (

                <div className="box-border min-w-0 px-4 pb-3">

                    <table className="box-border w-full max-w-full table-fixed border-collapse text-sm">

                        {/* Column Widths */}

                        <colgroup>
                            <col className="w-[22%]" />
                            <col className="w-[15%]" />
                            <col className="w-[10%]" />
                            <col className="w-[15%]" />
                            <col className="w-[22%]" />
                            <col className="w-[8%]" />
                            <col className="w-[8%]" />
                        </colgroup>

                        {/* Table Headers */}

                        <thead>

                            <tr className="border-b border-slate-700 text-slate-400">

                                <th scope="col" className="px-3 py-5 text-left font-semibold">

                                    <div className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-3">

                                        <span aria-hidden="true"></span>

                                        <span>Title</span>

                                    </div>

                                </th>

                                <th scope="col" className="px-3 py-5 text-left font-semibold">
                                    Category
                                </th>

                                <th scope="col" className="px-3 py-5 text-left font-semibold">
                                    Amount
                                </th>

                                <th scope="col" className="px-3 py-5 text-left font-semibold">
                                    Date
                                </th>

                                <th scope="col" className="px-3 py-5 text-left font-semibold">
                                    Description
                                </th>

                                <th scope="col" className="px-1 py-5 text-center font-semibold">
                                    Edit
                                </th>

                                <th scope="col" className="px-1 py-5 text-center font-semibold">
                                    Delete
                                </th>

                            </tr>

                        </thead>

                        {/* Table Body */}

                        <tbody>

                            {expense.map((item) => (

                                <tr
                                    key={item.id}
                                    className="border-b border-slate-800 transition last:border-b-0 hover:bg-slate-800/50"
                                >

                                    {/* Title */}

                                    <td className="px-3 py-5 align-middle">

                                        <div className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-3">

                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">

                                                <IndianRupee size={18} />

                                            </div>

                                            <span className="min-w-0 break-words font-semibold text-white">
                                                {item.title}
                                            </span>

                                        </div>

                                    </td>

                                    {/* Category */}

                                    <td className="px-3 py-5 align-middle">

                                        <span className="inline-block max-w-full break-words rounded-full bg-purple-500/10 px-2 py-1 text-xs font-medium text-purple-400">

                                            {item.category}

                                        </span>

                                    </td>

                                    {/* Amount */}

                                    <td className="break-words px-3 py-5 align-middle font-bold text-red-400">

                                        ₹{item.amount}

                                    </td>

                                    {/* Date */}

                                    <td className="px-3 py-5 align-middle text-slate-300">

                                        {item.expenseDate
                                            ? new Date(
                                                item.expenseDate
                                            ).toLocaleDateString("en-IN", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                                timeZone: "UTC"
                                            })
                                            : "NA"}

                                    </td>

                                    {/* Description */}

                                    <td className="break-words px-3 py-5 align-middle text-slate-400">

                                        {item.description || "-"}

                                    </td>

                                    {/* Edit */}

                                    <td className="px-1 py-5 text-center align-middle">

                                        <button
                                            type="button"
                                            onClick={() => onEdit(item)}
                                            title="Edit expense"
                                            aria-label="Edit expense"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition hover:bg-blue-500/20"
                                        >

                                            <Pencil size={17} />

                                        </button>

                                    </td>

                                    {/* Delete */}

                                    <td className="px-1 py-5 text-center align-middle">

                                        <button
                                            type="button"
                                            onClick={() => onDelete(item.id)}
                                            title="Delete expense"
                                            aria-label="Delete expense"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-red-400 transition hover:bg-red-500/20"
                                        >

                                            <Trash2 size={17} />

                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default ExpenseTable;