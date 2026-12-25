import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";

import {
    getCurrentMonthExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
} from "../api/expenseApi";

import ExpenseCards from "../components/expense/ExpenseCards";
import ExpenseTable from "../components/expense/ExpenseTable";
import ExpenseForm from "../components/expense/ExpenseForm";

function Expense() {

    const [expenseList, setExpenseList] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedExpense, setSelectedExpense] = useState(null);

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {

        try {

            setLoading(true);

            const data = await getCurrentMonthExpenses();

            setExpenseList(data);

        } catch (error) {

            console.error(error);

            toast.error("Failed to fetch expenses.");

        } finally {

            setLoading(false);

        }

    };

    const handleCreateExpense = async (formData) => {

        try {

            await createExpense(formData);

            toast.success("Expense added successfully.");

            setIsFormOpen(false);

            fetchExpenses();

        } catch (error) {

            console.error(error);

            toast.error("Failed to add expense.");

        }

    };

    const handleUpdateExpense = async (formData) => {

        try {

            await updateExpense(selectedExpense.id, formData);

            toast.success("Expense updated successfully.");

            setSelectedExpense(null);

            setIsFormOpen(false);

            fetchExpenses();

        } catch (error) {

            console.error(error);

            toast.error("Failed to update expense.");

        }

    };

    const handleDeleteExpense = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmed) return;

        try {

            await deleteExpense(id);

            toast.success("Expense deleted successfully.");

            fetchExpenses();

        } catch (error) {

            console.error(error);

            toast.error("Failed to delete expense.");

        }

    };

    const openCreateModal = () => {

        setSelectedExpense(null);

        setIsFormOpen(true);

    };

    const openEditModal = (expense) => {

        setSelectedExpense(expense);

        setIsFormOpen(true);

    };

    const closeModal = () => {

        setSelectedExpense(null);

        setIsFormOpen(false);

    };

    return (

        <div className="space-y-8">

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>

                    <h1 className="text-3xl font-bold text-white">

                        Expense Management

                    </h1>

                    <p className="mt-2 text-slate-400">

                        Track and manage all your expenses.

                    </p>

                </div>

                <button

    onClick={openCreateModal}

    className="
        flex
        items-center
        rounded-xl
        bg-gradient-to-r
        from-blue-600
        to-purple-600
        px-6
        py-3
        font-medium
        text-white
        transition
        hover:brightness-110
    "

>

    <Plus size={20} />

    <span className="mr-2">
        Add Expense
    </span>

</button>

            </div>

            <ExpenseCards expense={expenseList} />

            <ExpenseTable

                expense={expenseList}

                loading={loading}

                onEdit={openEditModal}

                onDelete={handleDeleteExpense}

            />

            {

                isFormOpen && (

                    <ExpenseForm

                        expense={selectedExpense}

                        onClose={closeModal}

                        onSubmit={

                            selectedExpense

                                ? handleUpdateExpense

                                : handleCreateExpense

                        }

                    />

                )

            }

        </div>

    );

}

export default Expense;