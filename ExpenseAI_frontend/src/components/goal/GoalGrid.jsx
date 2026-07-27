import GoalCard from "./GoalCard";


function GoalGrid({
    goals,
    loading,
    onEdit,
    onDelete,
    onAddMoney
}) {


    if (loading) {

        return (

            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-10 text-center">

                Loading goals...

            </div>

        );

    }



    if (!goals || goals.length === 0) {

        return (

            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center">

                <h2 className="text-xl font-semibold text-white">

                    No Goals Created

                </h2>


                <p className="mt-2 text-slate-400">

                    Create your first financial goal to start saving.

                </p>

            </div>

        );

    }



    return (

        <div className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
        ">

            {
                goals.map((goal) => (

                    <GoalCard

                        key={goal.id}

                        goal={goal}

                        onEdit={onEdit}

                        onDelete={onDelete}

                        onAddMoney={onAddMoney}

                    />

                ))
            }

        </div>

    );

}


export default GoalGrid;