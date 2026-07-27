import {
    LayoutDashboard,
    Wallet,
    Receipt,
    PiggyBank,
    Target,
    BarChart3,
    Sparkles,
    FileText,
    Settings,
    User,
    LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";



function Sidebar() {


    const { logoutUser, user } = useAuth();



    const menuItems = [

        {
            name:"Dashboard",
            path:"/dashboard",
            icon:LayoutDashboard
        },

        {
            name:"Income",
            path:"/income",
            icon:Wallet
        },

        {
            name:"Expense",
            path:"/expense",
            icon:Receipt
        },

        {
            name:"Budget",
            path:"/budget",
            icon:PiggyBank
        },

        {
            name:"Goals",
            path:"/goal",
            icon:Target
        },

        {
            name:"Analytics",
            path:"/analytics",
            icon:BarChart3
        },

        {
            name:"AI Assistant",
            path:"/ai",
            icon:Sparkles
        },

        {
            name:"Reports",
            path:"/report",
            icon:FileText
        }

    ];





    return (

        <aside className="
            fixed
            left-0
            top-0
            z-40
            flex
            h-screen
            w-72
            flex-col
            border-r
            border-slate-800
            bg-slate-950
            px-5
            py-6
        ">


            {/* Logo */}


            <div className="
                flex
                items-center
                gap-3
                mb-10
            ">


                <div className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-purple-600
                    to-blue-600
                    shadow-lg
                    shadow-purple-600/30
                ">


                    <Sparkles
                        size={25}
                        className="text-white"
                    />


                </div>



                <div>


                    <h1 className="
                        text-xl
                        font-bold
                        text-white
                    ">

                        ExpenseAI

                    </h1>


                    <p className="
                        text-xs
                        text-slate-400
                    ">

                        Smart Finance

                    </p>


                </div>


            </div>







            {/* Navigation */}


            <nav className="
                flex-1
                space-y-2
            ">


                {
                    menuItems.map((item)=>{


                        const Icon = item.icon;



                        return (

                            <NavLink

                                key={item.path}

                                to={item.path}

                                className={({isActive})=>

                                    `
                                    group
                                    flex
                                    items-center
                                    gap-4
                                    rounded-xl
                                    px-4
                                    py-3
                                    text-sm
                                    font-medium
                                    transition-all

                                    ${
                                        isActive

                                        ?

                                        "bg-purple-600 text-white shadow-lg shadow-purple-600/20"

                                        :

                                        "text-slate-400 hover:bg-slate-800 hover:text-white"

                                    }

                                    `
                                }

                            >


                                <Icon

                                    size={20}

                                    className="
                                        transition
                                        group-hover:scale-110
                                    "

                                />


                                {item.name}



                            </NavLink>


                        )


                    })
                }



            </nav>








            {/* Bottom Profile */}


            <div className="
                border-t
                border-slate-800
                pt-5
            ">



                <div className="
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    bg-slate-900
                    p-3
                    mb-3
                ">


                </div>







                <button

                    onClick={logoutUser}

                    className="
                        flex
                        w-full
                        items-center
                        gap-3
                        rounded-xl
                        px-4
                        py-3
                        text-sm
                        text-red-400
                        transition
                        hover:bg-red-500/10
                    "

                >

                    <LogOut size={20}/>

                    Logout


                </button>



            </div>




        </aside>

    );

}


export default Sidebar;