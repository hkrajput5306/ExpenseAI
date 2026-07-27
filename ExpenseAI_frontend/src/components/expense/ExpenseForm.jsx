import {
    X,
    TrendingDown
} from "lucide-react";

import { useEffect } from "react";
import { useForm } from "react-hook-form";


const categories = [
    "FOOD",
    "TRANSPORT",
    "SHOPPING",
    "ENTERTAINMENT",
    "HEALTH",
    "EDUCATION",
    "TRAVEL",
    "BILLS",
    "RENT",
    "GROCERIES",
    "INSURANCE",
    "INVESTMENT",
    "OTHER",
];


function ExpenseForm({ expense, onClose, onSubmit }) {


    const {
        register,
        handleSubmit,
        reset
    } = useForm();



    useEffect(() => {

        if (expense) {

            reset({
                title: expense.title,
                description: expense.description,
                amount: expense.amount,
                category: expense.category,
                expenseDate: expense.expenseDate,
            });

        } 
        else {

            reset({
                title: "",
                description: "",
                amount: "",
                category: "",
                expenseDate: new Date()
                    .toISOString()
                    .split("T")[0],
            });

        }

    }, [expense, reset]);



    return (

        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/20
                backdrop-blur-[2px]
                p-4
            "
        >


            <div
                className="
                    w-full
                    max-w-xl
                    rounded-2xl
                    border
                    border-slate-700
                    bg-[#0b1225]
                    shadow-2xl
                    shadow-purple-900/30
                "
            >



                {/* Header */}


                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-slate-800
                        px-8
                        py-6
                    "
                >


                    <div className="flex items-center gap-4">


                        <div
                            className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-full
                                bg-red-500/20
                                border
                                border-red-500/40
                                text-red-400
                            "
                        >

                            <TrendingDown size={26}/>

                        </div>



                        <div>


                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    text-white
                                "
                            >

                                {expense ? "Edit Expense" : "Add Expense"}

                            </h2>


                            <p
                                className="
                                    text-sm
                                    text-slate-400
                                "
                            >

                                Track your expense details

                            </p>


                        </div>


                    </div>




                    <button
                        onClick={onClose}
                        className="
                            text-slate-400
                            transition
                            hover:text-white
                        "
                    >

                        <X size={24}/>

                    </button>


                </div>






                {/* Form */}


                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="
                        space-y-7
                        px-10
                        py-10
                    "

                >




                    {/* Title */}


                    <div>


                        <label
                            className="
                                mb-3
                                block
                                text-sm
                                font-medium
                                text-slate-300
                            "
                        >

                            Title

                        </label>


                        <input

                            {...register("title", {
                                required:true
                            })}

                            placeholder="e.g. Grocery Shopping"

                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-900/60
                                px-5
                                text-sm
                                text-white
                                outline-none
                                placeholder:text-slate-500
                                focus:border-purple-500
                            "

                        />


                    </div>






                    {/* Description */}


                    <div>


                        <label
                            className="
                                mb-3
                                block
                                text-sm
                                font-medium
                                text-slate-300
                            "
                        >

                            Description

                        </label>



                        <textarea

                            rows="3"

                            {...register("description")}

                            placeholder="Add a short description"

                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-900/60
                                px-5
                                py-4
                                text-sm
                                text-white
                                outline-none
                                placeholder:text-slate-500
                                focus:border-purple-500
                            "

                        />


                    </div>






                    {/* Amount + Category */}



                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-5
                        "
                    >


                        <div>


                            <label
                                className="
                                    mb-3
                                    block
                                    text-sm
                                    font-medium
                                    text-slate-300
                                "
                            >

                                Amount

                            </label>


                            <input

                                type="number"

                                step="0.01"

                                {...register("amount", {
                                    required:true
                                })}

                                placeholder="₹ 0.00"

                                className="
                                    h-12
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-700
                                    bg-slate-900/60
                                    px-5
                                    text-sm
                                    text-white
                                    outline-none
                                    focus:border-purple-500
                                "

                            />


                        </div>




                        <div>


                            <label
                                className="
                                    mb-3
                                    block
                                    text-sm
                                    font-medium
                                    text-slate-300
                                "
                            >

                                Category

                            </label>



                            <select

                                {...register("category", {
                                    required:true
                                })}

                                className="
                                    h-12
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-700
                                    bg-slate-900/60
                                    px-5
                                    text-sm
                                    text-slate-300
                                    outline-none
                                    focus:border-purple-500
                                "

                            >

                                <option value="">
                                    Select Category
                                </option>


                                {
                                    categories.map(category => (

                                        <option
                                            key={category}
                                            value={category}
                                        >

                                            {category}

                                        </option>

                                    ))
                                }


                            </select>


                        </div>


                    </div>







                    {/* Date */}


                    <div>


                        <label
                            className="
                                mb-3
                                block
                                text-sm
                                font-medium
                                text-slate-300
                            "
                        >

                            Expense Date

                        </label>



                        <input

                            type="date"

                            {...register("expenseDate", {
                                required:true
                            })}

                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-900/60
                                px-5
                                text-sm
                                text-white
                                outline-none
                                focus:border-purple-500
                            "

                        />


                    </div>






                    {/* Buttons */}



                    <div

                        className="
                            flex
                            justify-end
                            gap-4
                            border-t
                            border-slate-800
                            pt-6
                        "

                    >



                        <button

                            type="button"

                            onClick={onClose}

                            className="
                                h-10
                                w-28
                                rounded-xl
                                border
                                border-slate-700
                                text-slate-300
                                transition
                                hover:bg-slate-800
                            "

                        >

                            Cancel

                        </button>





                        <button

                            type="submit"

                            className="
                                h-10
                                w-40
                                rounded-xl
                                bg-gradient-to-r
                                from-indigo-500
                                to-purple-600
                                font-semibold
                                text-white
                                shadow-lg
                                shadow-purple-500/20
                                transition
                                hover:opacity-90
                            "

                        >

                            ↗ {expense ? "Update Expense" : "Add Expense"}

                        </button>



                    </div>


                </form>


            </div>


        </div>

    );

}


export default ExpenseForm;