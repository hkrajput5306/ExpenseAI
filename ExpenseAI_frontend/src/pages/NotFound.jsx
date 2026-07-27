import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";


function NotFound() {

    return (

        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">

            <div className="text-center">


                <h1 className="text-8xl font-bold text-blue-400">
                    404
                </h1>


                <h2 className="mt-4 text-3xl font-bold text-white">
                    Page Not Found
                </h2>


                <p className="mt-3 text-slate-400">
                    Sorry, the page you are looking for does not exist.
                </p>


                <div className="mt-8 flex justify-center gap-4">


                    <Link
                        to="/dashboard"
                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
                    >

                        <Home size={20}/>

                        Dashboard

                    </Link>


                    <button

                        onClick={() => window.history.back()}

                        className="flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3 text-slate-200 transition hover:bg-slate-800"

                    >

                        <ArrowLeft size={20}/>

                        Go Back

                    </button>


                </div>


            </div>


        </div>

    );

}


export default NotFound;