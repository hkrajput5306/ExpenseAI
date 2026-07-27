import { useState } from "react";
import { Bell, Moon, Shield } from "lucide-react";


function Settings() {


    const [notifications,setNotifications] = useState(true);

    const [darkMode,setDarkMode] = useState(false);



    return (

        <div className="space-y-8">


            <div>

                <h1 className="text-3xl font-bold text-white">
                    Settings
                </h1>


                <p className="text-slate-400">
                    Customize your ExpenseAI experience
                </p>


            </div>



            <div className="space-y-5">



                {/* Notifications */}

                <div className="flex items-center justify-between rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-sm">


                    <div className="flex items-center gap-4">


                        <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400">

                            <Bell size={24}/>

                        </div>


                        <div>

                            <h3 className="font-semibold text-white">

                                Notifications

                            </h3>


                            <p className="text-sm text-slate-400">

                                Receive expense reminders and alerts

                            </p>


                        </div>


                    </div>



                    <button

                        onClick={()=>setNotifications(!notifications)}

                        className={`h-7 w-14 rounded-full transition ${
                            notifications
                            ?
                            "bg-blue-600"
                            :
                            "bg-slate-700"
                        }`}

                    >

                        <div

                            className={`h-5 w-5 rounded-full bg-white transition ${
                                notifications
                                ?
                                "translate-x-8"
                                :
                                "translate-x-1"
                            }`}

                        />

                    </button>


                </div>





                {/* Theme */}

                <div className="flex items-center justify-between rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-sm">


                    <div className="flex items-center gap-4">


                        <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">

                            <Moon size={24}/>

                        </div>


                        <div>

                            <h3 className="font-semibold text-white">

                                Dark Mode

                            </h3>


                            <p className="text-sm text-slate-400">

                                Change application appearance

                            </p>


                        </div>


                    </div>



                    <button

                        onClick={()=>setDarkMode(!darkMode)}

                        className={`h-7 w-14 rounded-full transition ${
                            darkMode
                            ?
                            "bg-purple-600"
                            :
                            "bg-slate-700"
                        }`}

                    >

                        <div

                            className={`h-5 w-5 rounded-full bg-white transition ${
                                darkMode
                                ?
                                "translate-x-8"
                                :
                                "translate-x-1"
                            }`}

                        />

                    </button>


                </div>





                {/* Security */}

                <div className="rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-sm">


                    <div className="flex items-center gap-4">


                        <div className="rounded-xl bg-green-500/15 p-3 text-green-400">

                            <Shield size={24}/>

                        </div>


                        <div>

                            <h3 className="font-semibold text-white">

                                Security

                            </h3>


                            <p className="text-sm text-slate-400">

                                Your account is protected using JWT authentication

                            </p>


                        </div>


                    </div>


                </div>



            </div>


        </div>

    );

}


export default Settings;