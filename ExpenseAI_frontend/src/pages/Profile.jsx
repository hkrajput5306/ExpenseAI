import { useAuth } from "../context/AuthContext";
import { UserCircle } from "lucide-react";


function Profile() {


    const { user } = useAuth();



    return (

        <div className="space-y-8">


            <div>

                <h1 className="text-3xl font-bold text-white">
                    Profile
                </h1>

                <p className="text-slate-400">
                    Manage your personal information
                </p>

            </div>



            <div className="rounded-2xl bg-slate-900 p-8 shadow-sm border border-slate-700">


                <div className="flex items-center gap-6">


                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-3xl font-bold text-white shadow-lg shadow-purple-900/20">


                        {

                            user?.fullName

                            ?

                            user.fullName
                            .split(" ")
                            .map(name=>name[0])
                            .join("")
                            .substring(0,2)
                            .toUpperCase()

                            :

                            "U"

                        }


                    </div>



                    <div>


                        <h2 className="text-2xl font-bold text-white">

                            {user?.fullName || "User"}

                        </h2>


                        <p className="text-slate-400">

                            {user?.email || "user@example.com"}

                        </p>


                    </div>


                </div>



                <div className="mt-8 grid gap-6 md:grid-cols-2">


                    <div>

                        <label className="text-sm text-slate-400">
                            Full Name
                        </label>

                        <div className="mt-2 rounded-xl bg-slate-800 p-4 font-medium">

                            {user?.fullName || "Not Available"}

                        </div>

                    </div>



                    <div>

                        <label className="text-sm text-slate-400">
                            Email
                        </label>

                        <div className="mt-2 rounded-xl bg-slate-800 p-4 font-medium">

                            {user?.email || "Not Available"}

                        </div>

                    </div>


                </div>


            </div>


        </div>

    );

}


export default Profile;