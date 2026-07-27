import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { X, Target } from "lucide-react";
import toast from "react-hot-toast";


function GoalForm({ goal, onClose, onSubmit }) {


    const isEdit = Boolean(goal);


    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            title: "",
            description: "",
            targetAmount: "",
            targetDate: "",
        },
    });



    useEffect(() => {

        if (goal) {

            reset({

                title: goal.title,

                description: goal.description || "",

                targetAmount: goal.targetAmount,

                targetDate: goal.targetDate,

            });

        } 
        else {

            reset({

                title: "",

                description: "",

                targetAmount: "",

                targetDate: "",

            });

        }

    }, [goal, reset]);




    const submitHandler = async (data) => {

        const selectedDate = new Date(data.targetDate);
        const today = new Date();
    
        // remove time comparison issue
        today.setHours(0,0,0,0);
        selectedDate.setHours(0,0,0,0);
    
    
        if(selectedDate <= today){
    
            toast.error(
                "Please select a future date. Today's date cannot be used for a goal."
            );
    
            return;
    
        }
    
    
        const payload = {
    
            title: data.title,
    
            description: data.description,
    
            targetAmount: Number(data.targetAmount),
    
            targetDate: data.targetDate,
    
        };
    
    
        await onSubmit(payload);
    
    };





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

                            <Target size={26}/>

                        </div>




                        <div>


                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    text-white
                                "
                            >

                                {isEdit ? "Edit Goal" : "Create Goal"}

                            </h2>



                            <p
                                className="
                                    text-sm
                                    text-slate-400
                                "
                            >

                                Set your financial savings target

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

                    onSubmit={handleSubmit(submitHandler)}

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

                            Goal Title

                        </label>




                        <input

                            type="text"

                            placeholder="e.g. Buy MacBook Pro"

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

                            {...register("title",{
                                required:"Title is required"
                            })}

                        />



                        {
                            errors.title && (

                                <p className="mt-2 text-sm text-red-400">

                                    {errors.title.message}

                                </p>

                            )
                        }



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

                            placeholder="Describe your goal..."

                            className="
                                w-full
                                resize-none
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

                            {...register("description")}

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

                            Target Amount

                        </label>




                        <input

                            type="number"

                            step="0.01"

                            placeholder="₹ 150000"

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

                            {...register("targetAmount",{

                                required:"Target amount is required",

                                min:{
                                    value:1,
                                    message:"Amount must be greater than 0"
                                }

                            })}

                        />




                        {
                            errors.targetAmount && (

                                <p className="mt-2 text-sm text-red-400">

                                    {errors.targetAmount.message}

                                </p>

                            )
                        }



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

                            Target Date

                        </label>




                        <input

                            type="date"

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
                            "

                            {...register("targetDate",{

                                required:"Target date is required"

                            })}

                        />



                        {
                            errors.targetDate && (

                                <p className="mt-2 text-sm text-red-400">

                                    {errors.targetDate.message}

                                </p>

                            )
                        }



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

                            disabled={isSubmitting}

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
                                disabled:opacity-60
                            "

                        >

                            {
                                isSubmitting
                                    ? "Saving..."
                                    : isEdit
                                        ? "Update Goal"
                                        : "Create Goal"
                            }


                        </button>





                    </div>




                </form>





            </div>





        </div>


    );

}


export default GoalForm;