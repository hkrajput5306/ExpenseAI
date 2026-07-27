import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";


function ProtectedRoute({ children }) {

    const { user, loading } = useAuth();


    // Wait until auth state is checked
    if (loading) {

        return (

            <div className="flex h-screen items-center justify-center">

                <div className="text-lg font-semibold text-blue-400">

                    Loading...

                </div>

            </div>

        );

    }


    // Not logged in

    if (!user) {

        return (

            <Navigate
                to="/login"
                replace
            />

        );

    }


    return children;

}


export default ProtectedRoute;