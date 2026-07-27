import { motion } from "framer-motion";

function GoalProgress({ progress }) {

    const percentage = Math.min(
        Math.max(progress || 0, 0),
        100
    );

    const getProgressColor = () => {

        if (percentage >= 100) return "bg-green-500";

        if (percentage >= 75) return "bg-emerald-500";

        if (percentage >= 50) return "bg-blue-500";

        if (percentage >= 25) return "bg-yellow-500";

        return "bg-red-500";

    };

    return (

        <div className="space-y-2">

            <div className="flex items-center justify-between">

                <span className="text-sm font-medium text-slate-400">

                    Progress

                </span>

                <span className="text-sm font-bold text-white">

                    {percentage.toFixed(1)}%

                </span>

            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-700">

                <motion.div
                    initial={{ width: 0 }}
                    animate={{
                        width: `${percentage}%`,
                    }}
                    transition={{
                        duration: 0.8,
                    }}
                    className={`h-full rounded-full ${getProgressColor()}`}
                />

            </div>

            <div className="flex justify-between text-xs text-slate-400">

                <span>0%</span>

                <span>100%</span>

            </div>

        </div>

    );

}

export default GoalProgress;