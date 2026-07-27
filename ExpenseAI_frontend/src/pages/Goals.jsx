import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import {
    getGoals,
    createGoal,
    updateGoal,
    deleteGoal,
    addMoneyToGoal,
} from "../api/goalApi";

import GoalProgress from "../components/goal/GoalProgress";
import GoalForm from "../components/goal/GoalForm";
import GoalCard from "../components/goal/GoalCard";
import AddMoneyModal from "../components/goal/AddMoneyModal";
import GoalGrid from "../components/goal/GoalGrid";


function Goal() {

    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isGoalFormOpen, setIsGoalFormOpen] = useState(false);
    const [isMoneyModalOpen, setIsMoneyModalOpen] = useState(false);

    const [selectedGoal, setSelectedGoal] = useState(null);

    useEffect(() => {
        fetchGoals();
    }, []);

    const fetchGoals = async () => {

        try {

            setLoading(true);

            const data = await getGoals();

            setGoals(data);

        } catch (error) {

            console.error(error);

            toast.error("Failed to fetch goals.");

        } finally {

            setLoading(false);

        }

    };

    const handleCreateGoal = async (formData) => {

        try {

            await createGoal(formData);

            toast.success("Goal created successfully.");

            setIsGoalFormOpen(false);

            fetchGoals();

        } catch (error) {

            console.error(error);

            toast.error("Failed to create goal.");

        }

    };

    const handleUpdateGoal = async (formData) => {

        try {

            await updateGoal(selectedGoal.id, formData);

            toast.success("Goal updated successfully.");

            setSelectedGoal(null);

            setIsGoalFormOpen(false);

            fetchGoals();

        } catch (error) {

            console.error(error);

            toast.error("Failed to update goal.");

        }

    };

    const handleDeleteGoal = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this goal?"
        );

        if (!confirmed) return;

        try {

            await deleteGoal(id);

            toast.success("Goal deleted successfully.");

            fetchGoals();

        } catch (error) {

            console.error(error);

            toast.error("Failed to delete goal.");

        }

    };

    const handleAddMoney = async (amount) => {

        try {

            await addMoneyToGoal(selectedGoal.id, amount);

            toast.success("Money added successfully.");

            setSelectedGoal(null);

            setIsMoneyModalOpen(false);

            fetchGoals();

        } catch (error) {

            console.error(error);

            toast.error("Failed to add money.");

        }

    };

    const openCreateModal = () => {

        setSelectedGoal(null);

        setIsGoalFormOpen(true);

    };

    const openEditModal = (goal) => {

        setSelectedGoal(goal);

        setIsGoalFormOpen(true);

    };

    const openMoneyModal = (goal) => {

        setSelectedGoal(goal);

        setIsMoneyModalOpen(true);

    };

    const closeGoalForm = () => {

        setSelectedGoal(null);

        setIsGoalFormOpen(false);

    };

    const closeMoneyModal = () => {

        setSelectedGoal(null);

        setIsMoneyModalOpen(false);

    };

    return (

        <div className="space-y-8">

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>

                    <h1 className="text-3xl font-bold text-white">

                        Financial Goals

                    </h1>

                    <p className="mt-2 text-slate-400">

                        Create savings goals and track your progress.

                    </p>

                </div>

                <button

                    onClick={openCreateModal}

                    className="
                        flex
                        items-center
                        rounded-xl
                        bg-gradient-to-r
                        from-purple-600
                        to-blue-600
                        px-6
                        py-3
                        font-semibold
                        text-white
                        shadow-lg
                        transition-all
                        duration-300
                        hover:scale-105
                        hover:shadow-purple-500/30
                    "

                >

                    <Plus size={20} />

                    <span className="ml-1 mr-2">
                        New Goal
                    </span>

                </button>       

            </div>

            <GoalGrid
                goals={goals}
                loading={loading}
                onEdit={openEditModal}
                onDelete={handleDeleteGoal}
                onAddMoney={openMoneyModal}
            />

            {
                isGoalFormOpen && (

                    <GoalForm
                        goal={selectedGoal}
                        onClose={closeGoalForm}
                        onSubmit={
                            selectedGoal
                                ? handleUpdateGoal
                                : handleCreateGoal
                        }
                    />

                )
            }

            {
                isMoneyModalOpen && selectedGoal && (

                    <AddMoneyModal
                        goal={selectedGoal}
                        onClose={closeMoneyModal}
                        onSubmit={handleAddMoney}
                    />

                )
            }

        </div>

    );

}

export default Goal;