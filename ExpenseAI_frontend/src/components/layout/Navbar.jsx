import { Search, Bell } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";


function Navbar() {

    const { user } = useAuth();

    const location = useLocation();

    const navigate = useNavigate();


    const pageTitles = {

        "/dashboard": "Dashboard",

        "/income": "Income",

        "/expense": "Expenses",

        "/budget": "Budgets",

        "/goal": "Goals",

        "/analytics": "Analytics",

        "/report": "Reports",

        "/ai": "AI Assistant",

        "/profile": "Profile",

        "/settings": "Settings"

    };


    const pageTitle =
        pageTitles[location.pathname] || "ExpenseAI";


    const today = new Date().toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );


    const getInitials = () => {

        if (!user?.fullName?.trim()) {
            return "U";
        }

        return user.fullName
            .trim()
            .split(" ")
            .map(name => name[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

    };


    const getFirstName = () => {

        if (!user?.fullName) {
            return "User";
        }

        return user.fullName.split(" ")[0];

    };


    return (

        <header
            className="
                sticky
                top-0
                z-20
                flex
                h-20
                items-center
                justify-between
                border-b
                border-slate-700
                bg-slate-900
                px-6
                lg:px-8
                shadow-sm
            "
        >


            {/* Left */}

            <div>

                <h1 className="text-2xl font-bold text-white lg:text-3xl">

                    {pageTitle}

                </h1>


                <p className="mt-1 text-sm text-slate-400">

                    {today}

                </p>

            </div>



            {/* Right */}

            <div className="flex items-center gap-3 lg:gap-5">


                {/* Search */}

                <div className="relative w-96">

    <Search
        size={20}
        className="absolute left-4 top-1/3 -translate-y-1/2 text-slate-400"
    />

    <input
        type="text"
        placeholder="Search..."
        className="
            w-full
            h-12
            rounded-xl
            border
            border-slate-700
            bg-slate-900
            text-white
            placeholder-slate-400
            !pl-12
            pr-4
            outline-none
            focus:border-purple-500
        "
    />

</div>




                {/* Notification */}

                <button

                    className="
                        relative
                        rounded-xl
                        bg-slate-800
                        p-3
                        transition
                        hover:bg-slate-700
                    "

                >

                    <Bell size={20}/>


                    <span

                        className="
                            absolute
                            -right-1
                            -top-1
                            flex
                            h-5
                            w-5
                            items-center
                            justify-center
                            rounded-full
                            bg-red-500
                            text-xs
                            font-semibold
                            text-white
                        "

                    >

                        3

                    </span>


                </button>




                {/* User */}

                <button

                    onClick={() => navigate("/profile")}

                    className="
                        flex
                        items-center
                        gap-3
                        rounded-xl
                        p-1
                        transition
                        hover:bg-slate-800
                    "

                >


                    {/* Avatar */}

                    <div

                        className="
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-full
                            bg-gradient-to-br
                            from-purple-600
                            to-blue-600
                            text-lg
                            font-bold
                            text-white
                        "

                    >

                        {getInitials()}

                    </div>



                    {/* User Details */}

                    <div className="hidden text-left lg:block">


                        <h3 className="font-semibold text-white">

                            Hello, {getFirstName()} 👋

                        </h3>


                        


                    </div>


                </button>


            </div>


        </header>

    );

}


export default Navbar;