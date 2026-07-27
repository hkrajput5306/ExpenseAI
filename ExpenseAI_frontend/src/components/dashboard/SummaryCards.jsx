import { motion } from "framer-motion";
import {
    IndianRupee,
    TrendingUp,
    TrendingDown,
    PiggyBank,
    Wallet,
    Percent,
    Receipt
} from "lucide-react";


function SummaryCards({ dashboard }) {


    const formatCurrency = (amount) => {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount ?? 0);

    };


    const cards = [

        {
            title: "Current Balance",
            value: formatCurrency(dashboard.currentBalance),
            icon: Wallet,
            bg: "bg-blue-600"
        },

        {
            title: "Total Income",
            value: formatCurrency(dashboard.totalIncome),
            icon: TrendingUp,
            bg: "bg-green-600"
        },

        {
            title: "Total Expense",
            value: formatCurrency(dashboard.totalExpense),
            icon: TrendingDown,
            bg: "bg-red-600"
        },

        {
            title: "Monthly Budget",
            value: formatCurrency(dashboard.currentMonthBudget),
            icon: PiggyBank,
            bg: "bg-purple-600"
        },

        {
            title: "Remaining Budget",
            value: formatCurrency(dashboard.remainingBudget),
            icon: IndianRupee,
            bg: "bg-cyan-600"
        },

        {
            title: "Budget Used",
            value: `${(dashboard.budgetUsagePercentage ?? 0).toFixed(1)} %`,
            icon: Percent,
            bg: "bg-orange-600"
        },

        {
            title: "Transactions",
            value: dashboard.totalTransactions ?? 0,
            icon: Receipt,
            bg: "bg-slate-700"
        }

    ];



    return (

        <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-5
            w-full
        ">


            {
                cards.map((card)=>{


                    const Icon = card.icon;


                    return (

                        <motion.div


                            key={card.title}


                            whileHover={{
                                y:-5,
                                scale:1.01
                            }}


                            transition={{
                                duration:0.2
                            }}



                            className="
                                w-full
                                h-32
                                rounded-2xl
                                bg-slate-900
                                border
                                border-slate-800
                                px-6
                                py-4
                                shadow-md
                                transition-shadow
                                hover:shadow-xl
                            ">


                            <div className="
                                flex
                                items-center
                                justify-between
                                h-full
                            ">


                                <div>

                                    <p className="
                                        text-sm
                                        text-slate-400
                                    ">

                                        {card.title}

                                    </p>


                                    <h2 className="
                                        mt-2
                                        text-2xl
                                        font-bold
                                        text-white
                                    ">

                                        {card.value}

                                    </h2>

                                </div>




                                <div

                                    className={`
                                        ${card.bg}
                                        rounded-xl
                                        p-4
                                        text-white
                                        shadow-lg
                                    `}

                                >

                                    <Icon size={26}/>

                                </div>


                            </div>


                        </motion.div>


                    );


                })
            }


        </div>

    );


}


export default SummaryCards;