import {
    Wallet,
    FileText,
    TrendingUp,
    PieChart
} from "lucide-react";


function ExpenseCards({ expense = [] }) {


    const totalExpense = expense.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
    );


    const highestExpense =
        expense.length > 0
            ? Math.max(
                ...expense.map(
                    item => Number(item.amount || 0)
                )
            )
            : 0;


    const averageExpense =
        expense.length > 0
            ? totalExpense / expense.length
            : 0;



    const cards = [

        {
            title:"Total Expense",
            value:`₹${totalExpense.toLocaleString()}`,
            subtitle:"This Month",
            icon:Wallet,
            color:"purple"
        },


        {
            title:"Expense Records",
            value:expense.length,
            subtitle:"Total Records",
            icon:FileText,
            color:"orange"
        },


        {
            title:"Highest Expense",
            value:`₹${highestExpense.toLocaleString()}`,
            subtitle:"This Month",
            icon:TrendingUp,
            color:"green"
        },


        {
            title:"Average Expense",
            value:`₹${Math.round(averageExpense).toLocaleString()}`,
            subtitle:"Per Record",
            icon:PieChart,
            color:"blue"
        }

    ];





    const colors = {

        purple:{
            box:"bg-purple-600",
            shadow:"shadow-purple-600/30"
        },

        orange:{
            box:"bg-orange-500",
            shadow:"shadow-orange-500/30"
        },

        green:{
            box:"bg-green-500",
            shadow:"shadow-green-500/30"
        },

        blue:{
            box:"bg-blue-600",
            shadow:"shadow-blue-600/30"
        }

    };







    return (

        <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-6
        ">


            {
                cards.map((card,index)=>{


                    const Icon = card.icon;


                    return (

                        <div

                            key={index}

                            className="
                                relative
                                overflow-hidden
                                rounded-2xl
                                border
                                border-slate-800
                                bg-slate-900
                                p-5
                                transition
                                hover:-translate-y-1
                                hover:border-slate-700
                            "

                        >



                            <div className="
                                flex
                                items-center
                                justify-between
                            ">



                                <div

                                    className={`
                                        h-12
                                        w-12
                                        rounded-xl
                                        flex
                                        items-center
                                        justify-center
                                        text-white
                                        shadow-lg
                                        ${colors[card.color].box}
                                        ${colors[card.color].shadow}
                                    `}

                                >

                                    <Icon size={24}/>


                                </div>





                                <div className="
                                    h-10
                                    w-20
                                    rounded-full
                                    opacity-30
                                    border-b-2
                                    border-purple-500
                                "/>


                            </div>







                            <div className="
                                mt-5
                            ">


                                <p className="
                                    text-sm
                                    text-slate-400
                                ">

                                    {card.title}

                                </p>




                                <h3 className="
                                    mt-2
                                    text-3xl
                                    font-bold
                                    text-white
                                ">

                                    {card.value}

                                </h3>




                                <p className="
                                    mt-2
                                    text-sm
                                    text-slate-500
                                ">

                                    {card.subtitle}

                                </p>



                            </div>



                        </div>


                    )


                })
            }


        </div>

    );

}


export default ExpenseCards;