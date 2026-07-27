import {
    X,
    TrendingUp,
    FileText
} from "lucide-react";

import { useForm } from "react-hook-form";


const categories = [
    "SALARY",
    "FREELANCING",
    "BUSINESS",
    "INVESTMENT",
    "RENT",
    "BONUS",
    "OTHER"
];


function IncomeForm({ onClose, onSubmit }) {


    const {
        register,
        handleSubmit
    } = useForm();



    return (

        <div
    className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/200
        backdrop-blur-[7px]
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

                            <TrendingUp size={26}/>

                        </div>



                        <div>

                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    text-white
                                "
                            >
                                Add Income
                            </h2>


                            <p
                                className="
                                    text-sm
                                    text-slate-400
                                "
                            >
                                Record your income details
                            </p>


                        </div>


                    </div>



                    <button
                        onClick={onClose}
                        className="
                            text-slate-400
                            hover:text-white
                            transition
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




                        <div className="relative">



                            <input

                                {...register("title")}

                                placeholder=" e.g. Salary, Freelance Project"

                                className="
                                    h-12
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-700
                                    bg-slate-900/60
                                    pl-12
                                    pr-4
                                    text-sm
                                    text-white
                                    outline-none
                                    placeholder:text-slate-500
                                    focus:border-purple-500
                                "

                            />


                        </div>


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
                            Description (Optional)
                        </label>




                        <textarea

                            {...register("description")}

                            placeholder="Add a short description"

                            rows="3"

                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-900/60
                                px-6
                                py-4
                                text-l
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

                                {...register("amount")}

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

                                {...register("category")}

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
                                    categories.map((category)=>(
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
                            Income Date
                        </label>



                        <input

                            type="date"

                            {...register("incomeDate")}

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
        w-25
        rounded-xl
        bg-gradient-to-r
        from-indigo-500
        to-purple-600
        font-semibold
        text-white
        shadow-lg
        shadow-purple-500/20
        hover:opacity-90
        transition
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
        hover:opacity-90
        transition
    "
>
    ↗ Add Income
</button>



                    </div>



                </form>



            </div>



        </div>

    );

}


export default IncomeForm;