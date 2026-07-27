import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { X, Wallet } from "lucide-react";
import { MONTHS } from "../../utils/months";


function BudgetForm({ budget, onClose, onSubmit }) {


    const {
        register,
        handleSubmit,
        reset,
    } = useForm();



    useEffect(() => {

        const today = new Date();


        if (budget) {

            reset({

                month: budget.month,

                year: budget.year,

                budgetAmount: budget.budgetAmount,

            });

        } 
        else {

            reset({

                month: today.getMonth() + 1,

                year: today.getFullYear(),

                budgetAmount: "",

            });

        }


    }, [budget, reset]);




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
                    scale-90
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
                                bg-purple-600/20
                                border
                                border-purple-500/40
                                text-purple-400
                            "
                        >

                            <Wallet size={26}/>

                        </div>




                        <div>


                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    text-white
                                "
                            >

                                {budget ? "Update Budget" : "Create Budget"}

                            </h2>



                            <p
                                className="
                                    text-sm
                                    text-slate-400
                                "
                            >

                                Manage your monthly budget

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





                    {/* Month */}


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

                            Month

                        </label>



                        <select

                            {...register("month", {
                                required:true
                            })}

                            disabled={!!budget}

                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-900/60
                                px-5
                                text-white
                                outline-none
                                focus:border-purple-500
                                disabled:opacity-70
                            "

                        >


                            {
                                MONTHS.map((month)=>(
                                    
                                    <option

                                        key={month.value}

                                        value={month.value}

                                    >

                                        {month.label}

                                    </option>

                                ))
                            }


                        </select>


                    </div>








                    {/* Year */}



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

                            Year

                        </label>




                        <input

                            type="number"

                            {...register("year", {
                                required:true
                            })}

                            disabled={!!budget}

                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-900/60
                                px-5
                                text-white
                                outline-none
                                focus:border-purple-500
                                disabled:opacity-70
                            "

                        />



                    </div>








                    {/* Amount */}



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

                            Monthly Budget (₹)

                        </label>




                        <input

                            type="number"

                            step="0.01"

                            placeholder="Enter budget amount"

                            {...register("budgetAmount",{
                                required:true,
                                min:1
                            })}


                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-900/60
                                px-5
                                text-white
                                outline-none
                                placeholder:text-slate-500
                                focus:border-purple-500
                            "

                        />



                    </div>









                    {
                        budget && (

                            <div

                                className="
                                    rounded-xl
                                    border
                                    border-blue-500/20
                                    bg-blue-500/10
                                    px-5
                                    py-4
                                    text-sm
                                    text-blue-300
                                "

                            >

                                💡 Month and year are locked after creation.
                                Only budget amount can be updated.

                            </div>

                        )
                    }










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

                            ↗ {budget ? "Update Budget" : "Create Budget"}

                        </button>



                    </div>




                </form>




            </div>



        </div>

    );

}


export default BudgetForm;