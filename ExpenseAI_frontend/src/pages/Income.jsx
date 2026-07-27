import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";

import {
    getAllIncome,
    createIncome,
    updateIncome,
    deleteIncome,
} from "../api/incomeApi";

import IncomeCards from "../components/income/IncomeCards";
import IncomeTable from "../components/income/IncomeTable";
import IncomeForm from "../components/income/IncomeForm";

function Income() {

    const [incomeList, setIncomeList] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedIncome, setSelectedIncome] = useState(null);

    useEffect(() => {
        fetchIncome();
    }, []);

    const fetchIncome = async () => {

        try {

            setLoading(true);

            const data = await getAllIncome();

            setIncomeList(data);

        } catch (error) {

            console.error(error);

            toast.error("Failed to fetch income.");

        } finally {

            setLoading(false);

        }

    };

    const handleCreateIncome = async (formData) => {

        try {

            await createIncome(formData);

            toast.success("Income added successfully.");

            setIsFormOpen(false);

            fetchIncome();

        } catch (error) {

            console.error(error);

            toast.error("Failed to add income.");

        }

    };

    const handleUpdateIncome = async (formData) => {

        try {

            await updateIncome(selectedIncome.id, formData);

            toast.success("Income updated successfully.");

            setSelectedIncome(null);

            setIsFormOpen(false);

            fetchIncome();

        } catch (error) {

            console.error(error);

            toast.error("Failed to update income.");

        }

    };

    const handleDeleteIncome = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this income?"
        );

        if (!confirmed) return;

        try {

            await deleteIncome(id);

            toast.success("Income deleted successfully.");

            fetchIncome();

        } catch (error) {

            console.error(error);

            toast.error("Failed to delete income.");

        }

    };

    const openCreateModal = () => {

        setSelectedIncome(null);

        setIsFormOpen(true);

    };

    const openEditModal = (income) => {

        setSelectedIncome(income);

        setIsFormOpen(true);

    };

    const closeModal = () => {

        setSelectedIncome(null);

        setIsFormOpen(false);

    };

    return (

        <div className="space-y-8">

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>

                    <h1 className="text-3xl font-bold text-white">

                        Income Management

                    </h1>

                    <p className="mt-2 text-slate-400">

                        Track and manage all your income records.

                    </p>

                </div>

                <button

                onClick={openCreateModal}

                className="
                    flex
                    items-center
                    gap-0.1
                    rounded-xl
                    bg-gradient-to-r
                    from-blue-600
                    to-purple-600
                    py-3
                    pl-5
                    pr-10
                    font-medium
                    text-white
                    transition
                    hover:bg-blue-700
                "

            >

                <Plus size={20} />

                <span>
                    Add Income
                </span>

            </button>

            </div>

            <IncomeCards income={incomeList} />

            <IncomeTable

                income={incomeList}

                loading={loading}

                onEdit={openEditModal}

                onDelete={handleDeleteIncome}

            />

            {

                isFormOpen && (

                    <IncomeForm

                        income={selectedIncome}

                        onClose={closeModal}

                        onSubmit={

                            selectedIncome

                                ? handleUpdateIncome

                                : handleCreateIncome

                        }

                    />

                )

            }

        </div>

    );

}

export default Income;