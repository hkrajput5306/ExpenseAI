import {
    Pencil,
    Trash2,
    CalendarDays,
    IndianRupee
} from "lucide-react";


function ExpenseTable({
    expense = [],
    loading,
    onEdit,
    onDelete
}) {



    if (loading) {

        return (

            <div className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900
                p-10
                text-center
                text-slate-400
            ">

                Loading expenses...

            </div>

        );

    }






    return (

        <div className="
            overflow-hidden
            rounded-2xl
            border
            border-slate-800
            bg-slate-900
        ">




            {/* Header */}

            <div className="
                flex
                items-center
                justify-between
                border-b
                border-slate-800
                px-6
                py-5
            ">


                <div>


                    <h2 className="
                        text-xl
                        font-bold
                        text-white
                    ">

                        Recent Expenses

                    </h2>


                    <p className="
                        mt-1
                        text-sm
                        text-slate-400
                    ">

                        View and manage your transactions

                    </p>


                </div>



                <div className="
                    rounded-xl
                    bg-slate-800
                    px-4
                    py-2
                    text-sm
                    text-slate-300
                ">

                    {expense.length} Records

                </div>



            </div>







            {
                expense.length === 0 ?

                (

                    <div className="
                        flex
                        h-60
                        items-center
                        justify-center
                        text-slate-400
                    ">

                        No expenses found

                    </div>

                )

                :

                (

                <div className="
                    overflow-x-auto
                ">


                    <table className="
                        w-full
                        text-left
                    ">



                        <thead>


                            <tr className="
                                border-b
                                border-slate-800
                                text-sm
                                text-slate-400
                            ">


                                <th className="
                                    px-6
                                    py-4
                                    font-medium
                                ">

                                    Title

                                </th>


                                <th className="
                                    px-6
                                    py-4
                                    font-medium
                                ">

                                    Category

                                </th>


                                <th className="
                                    px-6
                                    py-4
                                    font-medium
                                ">

                                    Amount

                                </th>


                                <th className="
                                    px-6
                                    py-4
                                    font-medium
                                ">

                                    Date

                                </th>


                                <th className="
                                    px-6
                                    py-4
                                    font-medium
                                ">

                                    Description

                                </th>


                                <th className="
                                    px-6
                                    py-4
                                    text-right
                                    font-medium
                                ">

                                    Action

                                </th>


                            </tr>


                        </thead>







                        <tbody>


                        {
                            expense.map((item)=> (


                                <tr

                                    key={item.id}

                                    className="
                                        border-b
                                        border-slate-800
                                        transition
                                        hover:bg-slate-800/50
                                    "

                                >



                                    {/* Title */}

                                    <td className="
                                        px-6
                                        py-5
                                    ">


                                        <div className="
                                            flex
                                            items-center
                                            gap-3
                                        ">


                                            <div className="
                                                flex
                                                h-10
                                                w-10
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-purple-500/10
                                                text-purple-400
                                            ">

                                                <IndianRupee size={18}/>

                                            </div>



                                            <span className="
                                                font-semibold
                                                text-white
                                            ">

                                                {item.title}

                                            </span>


                                        </div>


                                    </td>








                                    {/* Category */}


                                    <td className="
                                        px-6
                                        py-5
                                    ">


                                        <span className="
                                            rounded-full
                                            bg-purple-500/10
                                            px-3
                                            py-1
                                            text-sm
                                            text-purple-400
                                        ">

                                            {item.category}

                                        </span>


                                    </td>








                                    {/* Amount */}


                                    <td className="
                                        px-6
                                        py-5
                                        font-bold
                                        text-red-400
                                    ">

                                        ₹{item.amount}


                                    </td>









                                    {/* Date */}


                                    <td className="
                                        px-6
                                        py-5
                                        text-slate-300
                                    ">


                                        <div className="
                                            flex
                                            items-center
                                            gap-2
                                        ">


                                            <CalendarDays size={16}/>


                                            {item.date}



                                        </div>


                                    </td>









                                    {/* Description */}


                                    <td className="
                                        max-w-xs
                                        px-6
                                        py-5
                                        text-slate-400
                                    ">


                                        {item.description || "-"}



                                    </td>









                                    {/* Actions */}


                                    <td className="
                                        px-6
                                        py-5
                                    ">


                                        <div className="
                                            flex
                                            justify-end
                                            gap-3
                                        ">



                                            <button

                                                onClick={()=>onEdit(item)}

                                                className="
                                                    rounded-lg
                                                    bg-blue-500/10
                                                    p-2
                                                    text-blue-400
                                                    transition
                                                    hover:bg-blue-500/20
                                                "

                                            >

                                                <Pencil size={17}/>


                                            </button>





                                            <button

                                                onClick={()=>onDelete(item.id)}

                                                className="
                                                    rounded-lg
                                                    bg-red-500/10
                                                    p-2
                                                    text-red-400
                                                    transition
                                                    hover:bg-red-500/20
                                                "

                                            >

                                                <Trash2 size={17}/>


                                            </button>




                                        </div>


                                    </td>



                                </tr>


                            ))
                        }


                        </tbody>



                    </table>


                </div>

                )

            }



        </div>

    );

}



export default ExpenseTable;