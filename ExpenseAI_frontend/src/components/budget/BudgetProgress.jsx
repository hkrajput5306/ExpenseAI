function BudgetProgress({ budget }) {

    const percentage = Math.min(budget.usagePercentage, 100);

    const progressColor =
        percentage >= 100
            ? "bg-red-500"
            : percentage >= 80
            ? "bg-yellow-500"
            : "bg-green-500";


    return (

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-md">


            <div className="flex items-center justify-between">

                <div>

                    <h2 className="text-xl font-bold text-white">
                        Budget Usage
                    </h2>

                    <p className="mt-2 text-slate-400">
                        Your spending progress for this month.
                    </p>

                </div>


                <div className="text-right">

                    <p className="text-3xl font-bold text-white">
                        {budget.usagePercentage.toFixed(1)}%
                    </p>

                    <p className="text-sm text-slate-400">
                        Used
                    </p>

                </div>

            </div>



            {/* Progress Bar */}

            <div className="mt-8 mx-auto h-4 w-[97%] overflow-hidden rounded-full bg-slate-700 flex items-center">

    <div
        className={`
            ${progressColor}
            h-[50%]
            rounded-full
            transition-all
            duration-700
        `}
        style={{
            width: `${percentage}%`,
        }}
    />

</div>



            <div className="mt-8 grid grid-cols-2 gap-8">


                <div>

                    <p className="text-sm text-slate-400">
                        Total Budget
                    </p>

                    <p className="mt-2 text-xl font-bold text-white">
                        ₹{budget.budgetAmount.toLocaleString("en-IN")}
                    </p>

                </div>



                <div>

                    <p className="text-sm text-slate-400">
                        Remaining Budget
                    </p>

                    <p className="mt-2 text-xl font-bold text-green-400">
                        ₹{budget.remainingBudget.toLocaleString("en-IN")}
                    </p>

                </div>


            </div>


        </div>

    );

}

export default BudgetProgress;