import { Bell, CalendarDays, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";


function Topbar() {

    const navigate = useNavigate();

    const { user } = useAuth();


    const getFormattedDate = () => {

        return new Date().toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

    };


    const getFirstName = () => {

        if (!user?.fullName) {
            return "User";
        }

        return user.fullName.split(" ")[0];

    };


    return (

        <header className="flex items-center justify-between border-b border-slate-700 bg-slate-900 px-6 py-4">


            {/* Left Section */}

            <div>

                <h2 className="text-xl font-semibold text-white">

                    Good Morning, {getFirstName()} 👋

                </h2>


                <div className="mt-1 flex items-center gap-2 text-sm text-slate-400">

                    <CalendarDays size={16} />

                    <span>

                        {getFormattedDate()}

                    </span>

                </div>

            </div>



            {/* Right Section */}

            <div className="flex items-center gap-4">


                {/* Notification */}

                <button

                    className="
                        relative
                        rounded-xl
                        p-3
                        text-slate-400
                        transition
                        hover:bg-slate-800
                    "

                >

                    <Bell size={22} />


                    <span
                        className="
                            absolute
                            right-2
                            top-2
                            h-2
                            w-2
                            rounded-full
                            bg-red-500
                        "
                    />

                </button>



                {/* Profile */}

                <button

                    onClick={() => navigate("/profile")}

                    className="
                        flex
                        items-center
                        gap-3
                        rounded-xl
                        px-3
                        py-2
                        transition
                        hover:bg-slate-800
                    "

                >

                    <div
                        className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-full
                            bg-blue-600
                            font-semibold
                            text-white
                        "
                    >

                        {
                            user?.fullName
                                ? user.fullName
                                    .split(" ")
                                    .map(name => name[0])
                                    .join("")
                                    .substring(0,2)
                                    .toUpperCase()
                                : "U"
                        }

                    </div>


                    <div className="hidden text-left md:block">

                        <p className="font-medium text-white">

                            {user?.fullName || "User"}

                        </p>


                        <p className="text-xs text-slate-400">

                            {user?.email || "user@email.com"}

                        </p>

                    </div>


                    <UserCircle
                        size={20}
                        className="text-slate-400"
                    />

                </button>


            </div>


        </header>

    );

}


export default Topbar;