import { useForm } from "react-hook-form";
import { X, PiggyBank } from "lucide-react";

function AddMoneyModal({ goal, onClose, onSubmit }) {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            amount: "",
        },
    });

    const submitHandler = async (data) => {

        await onSubmit(Number(data.amount));

        reset();

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

            <div className="w-full max-w-md rounded-2xl bg-slate-900 shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b border-slate-700 p-6">

                    <div className="flex items-center gap-3">

                        <div className="rounded-full bg-green-500/15 p-3">

                            <PiggyBank
                                className="text-green-400"
                                size={22}
                            />

                        </div>

                        <div>

                            <h2 className="text-xl font-bold text-white">

                                Add Savings

                            </h2>

                            <p className="text-sm text-slate-400">

                                {goal.title}

                            </p>

                        </div>

                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-slate-800"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Body */}

                <form
                    onSubmit={handleSubmit(submitHandler)}
                    className="space-y-6 p-6"
                >

                    <div className="rounded-xl bg-slate-800 p-4">

                        <div className="flex justify-between">

                            <span className="text-slate-400">

                                Saved

                            </span>

                            <span className="font-semibold text-green-400">

                                ₹{goal.savedAmount.toLocaleString()}

                            </span>

                        </div>

                        <div className="mt-3 flex justify-between">

                            <span className="text-slate-400">

                                Target

                            </span>

                            <span className="font-semibold text-purple-400">

                                ₹{goal.targetAmount.toLocaleString()}

                            </span>

                        </div>

                    </div>

                    <div>

                        <label className="mb-2 block font-medium text-slate-200">

                            Amount

                        </label>

                        <input
                            type="number"
                            step="0.01"
                            placeholder="Enter amount"
                            className="w-full rounded-xl border border-slate-700 px-4 py-3 outline-none transition focus:border-green-500"
                            {...register("amount", {
                                required: "Amount is required",
                                min: {
                                    value: 0.01,
                                    message:
                                        "Amount must be greater than 0",
                                },
                            })}
                        />

                        {errors.amount && (

                            <p className="mt-1 text-sm text-red-400">

                                {errors.amount.message}

                            </p>

                        )}

                    </div>

                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-700 px-5 py-3 font-medium transition hover:bg-slate-800"
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-xl bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {isSubmitting
                                ? "Saving..."
                                : "Add Money"}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AddMoneyModal;