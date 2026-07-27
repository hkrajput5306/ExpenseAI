import { motion } from "framer-motion";
import {
    Pencil,
    Trash2,
    PiggyBank,
    CheckCircle2,
    Target,
    CalendarDays,
} from "lucide-react";

import GoalProgress from "./GoalProgress";

function GoalCard({
    goal,
    onEdit,
    onDelete,
    onAddMoney,
}) {

    const remaining =
        goal.targetAmount - goal.savedAmount;

    return (

        <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-sm transition hover:shadow-lg"
        >

            {/* Header */}

            <div className="flex items-start justify-between">

                <div>

                    <div className="flex items-center gap-2">

                        <Target
                            className="text-purple-400"
                            size={20}
                        />

                        <h2 className="text-lg font-semibold text-white">

                            {goal.title}

                        </h2>

                    </div>

                    <p className="mt-2 text-sm text-slate-400">

                        {goal.description || "No description"}

                    </p>

                </div>

                {

                    goal.completed ? (

                        <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-400">

                            Completed

                        </span>

                    ) : (

                        <span className="rounded-full bg-yellow-500/15 px-3 py-1 text-xs font-semibold text-yellow-400">

                            Active

                        </span>

                    )

                }

            </div>

            {/* Amounts */}

            <div className="mt-6 grid grid-cols-2 gap-4">

                <div className="rounded-xl bg-slate-800 p-4">

                    <p className="text-xs uppercase tracking-wide text-slate-400">

                        Saved

                    </p>

                    <h3 className="mt-2 text-xl font-bold text-green-400">

                        ₹{goal.savedAmount.toLocaleString()}

                    </h3>

                </div>

                <div className="rounded-xl bg-slate-800 p-4">

                    <p className="text-xs uppercase tracking-wide text-slate-400">

                        Target

                    </p>

                    <h3 className="mt-2 text-xl font-bold text-purple-400">

                        ₹{goal.targetAmount.toLocaleString()}

                    </h3>

                </div>

            </div>

            {/* Progress */}

            <div className="mt-6">

                <GoalProgress
                    progress={goal.progressPercentage}
                />

            </div>

            {/* Remaining */}

            <div className="mt-5 flex items-center justify-between rounded-xl bg-blue-500/10 p-4">

                <div>

                    <p className="text-xs text-slate-400">

                        Remaining

                    </p>

                    <h3 className="text-lg font-semibold text-blue-400">

                        ₹{remaining.toLocaleString()}

                    </h3>

                </div>

                <CheckCircle2
                    size={30}
                    className="text-blue-400"
                />

            </div>

            {/* Target Date */}

            <div className="mt-5 flex items-center gap-2 text-slate-400">

                <CalendarDays size={18} />

                <span>

                    {goal.targetDate}

                </span>

            </div>

            {/* Buttons */}

            <div className="mt-6 flex flex-wrap gap-3">

                <button
                    onClick={() => onAddMoney(goal)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-medium text-white transition hover:bg-green-700"
                >

                    <PiggyBank size={18} />

                    Add Savings

                </button>

                <button
                    onClick={() => onEdit(goal)}
                    className="rounded-xl bg-blue-500/15 p-3 text-blue-400 transition hover:bg-blue-500/20"
                >

                    <Pencil size={18} />

                </button>

                <button
                    onClick={() => onDelete(goal.id)}
                    className="rounded-xl bg-red-500/15 p-3 text-red-400 transition hover:bg-red-500/20"
                >

                    <Trash2 size={18} />

                </button>

            </div>

        </motion.div>

    );

}

export default GoalCard;