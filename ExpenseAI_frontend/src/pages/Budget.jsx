import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Pencil } from "lucide-react";

import {
    getCurrentBudget,
    createBudget,
    updateBudget,
} from "../api/budgetApi";

import BudgetCard from "../components/budget/BudgetCard";
import BudgetProgress from "../components/budget/BudgetProgress";
import BudgetForm from "../components/budget/BudgetForm";

function Budget() {

    const [budget, setBudget] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        fetchBudget();
    }, []);

    const fetchBudget = async () => {

        try {

            setLoading(true);

            const data = await getCurrentBudget();

            setBudget(data);

        } catch (error) {

            console.error(error);

            if (error.response?.status !== 404) {

                toast.error("Failed to load budget.");

            }

        } finally {

            setLoading(false);

        }

    };

    const handleCreate = async (formData) => {

        try {

            await createBudget(formData);

            toast.success("Budget created successfully.");

            setIsFormOpen(false);

            fetchBudget();

        } catch (error) {

            console.error(error);

            toast.error("Failed to create budget.");

        }

    };

    const handleUpdate = async (formData) => {

        try {

            await updateBudget(budget.id, formData);

            toast.success("Budget updated successfully.");

            setIsFormOpen(false);

            fetchBudget();

        } catch (error) {

            console.error(error);

            toast.error("Failed to update budget.");

        }

    };

    return (

        <div className="space-y-8">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-3xl font-bold text-white">

                        Monthly Budget

                    </h1>

                    <p className="mt-2 text-slate-400">

                        Set and monitor your monthly spending limit.

                    </p>

                </div>

                <button
    onClick={() => setIsFormOpen(true)}
    className="
        flex
        items-center
        gap-1
        rounded-xl
        bg-purple-600
        px-6
        py-3
        font-medium
        text-white
        transition
        hover:bg-purple-700
    "
>

    {
        budget
            ? <Pencil size={18} />
            : <Plus size={18} />
    }

    <span className="ml-1 mr-2">
        {
            budget
                ? "Edit Budget"
                : "Create Budget"
        }
    </span>

</button>

            </div>

            {

                loading ? (

                    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-10 text-center shadow">

                        Loading...

                    </div>

                ) : budget ? (

                    <>

                        <BudgetCard budget={budget}/>

                        <BudgetProgress budget={budget}/>

                    </>

                ) : (

                    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center shadow">

                        <h2 className="text-xl font-semibold">

                            No Budget Created

                        </h2>

                        <p className="mt-2 text-slate-400">

                            Create your monthly budget to begin tracking your spending.

                        </p>

                    </div>

                )

            }

            {

                isFormOpen && (

                    <BudgetForm

                        budget={budget}

                        onClose={() => setIsFormOpen(false)}

                        onSubmit={
                            budget
                                ? handleUpdate
                                : handleCreate
                        }

                    />

                )

            }

        </div>

    );

}

export default Budget;