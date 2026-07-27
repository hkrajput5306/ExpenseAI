import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

import {
    Eye,
    EyeOff,
    Wallet,
    Check,
    Mail,
    Lock
} from "lucide-react";


import { useAuth } from "../../context/AuthContext";
import AuthInput from "../../components/auth/AuthInput";

import "../../styles/login.css";


function Login() {


    const navigate = useNavigate();

    const { loginUser } = useAuth();


    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);



    const {
        register,
        handleSubmit,
        formState:{errors}

    } = useForm();



    const onSubmit = async(data)=>{

        console.log("SUBMIT CLICKED", data);
    
        try{
    
            setLoading(true);
    
            const response = await loginUser(data);
    
            console.log("LOGIN RESPONSE", response);
    
    
            if(response.success){
    
                toast.success(response.message);
    
                navigate("/dashboard", {
                    replace:true
                });
    
            }
            else{
    
                toast.error(response.message);
    
            }
    
    
        }
        catch(error){

            console.log("LOGIN ERROR:", error.response);
        
            toast.error(
                error.response?.data?.message ||
                "Invalid email or password"
            );
        
        }
        finally{
    
            setLoading(false);
    
        }
    
    };


    return (

        <div className="login-page">


            <div className="glow glow-one"></div>

            <div className="glow glow-two"></div>



            <motion.div

                initial={{
                    opacity:0,
                    scale:0.9
                }}

                animate={{
                    opacity:1,
                    scale:1
                }}

                transition={{
                    duration:0.5
                }}

                className="login-card"

            >



                <div className="logo-box">

                    <Wallet size={24}/>

                </div>



                <h1>

                    Expense
                    <span>AI</span>

                </h1>



                <p className="subtitle">

                    Welcome back! Please enter your details.

                </p>





                <form onSubmit={handleSubmit(onSubmit)}>



                    <label>
                        EMAIL ADDRESS
                    </label>



                    <AuthInput

                        type="email"

                        placeholder="me@example.com"

                        icon={<Mail size={18}/>}

                        register={
                            register("email",{
                                required:"Email required"
                            })
                        }

                    />



                    {
                        errors.email &&
                        <p className="error">

                            {errors.email.message}

                        </p>
                    }





                    <label>
                        PASSWORD
                    </label>



                    <div className="password-wrapper">


                        <AuthInput

                            type={
                                showPassword
                                ?
                                "text"
                                :
                                "password"
                            }

                            placeholder="••••••"

                            icon={<Lock size={15}/>}

                            register={
                                register("password",{
                                    required:"Password required"
                                })
                            }

                        />



                        <button

                            type="button"

                            onClick={() =>
                                setShowPassword(!showPassword)
                            }

                        >

                            {
                                showPassword
                                ?
                                <EyeOff size={17}/>
                                :
                                <Eye size={17}/>
                            }


                        </button>


                    </div>




                    {
                        errors.password &&
                        <p className="error">

                            {errors.password.message}

                        </p>
                    }






                    <div className="options">


                        <label>


                            <input
                                type="checkbox"
                                className="accent-purple-600"
                            />


                            Remember me


                        </label>




                        <button
                            type="button"
                        >

                            Forgot password?

                        </button>


                    </div>






                    <motion.button

    type="submit"

    whileTap={{
        scale:0.97
    }}

    disabled={loading}

    className="login-btn"

>


                        {
                            loading
                            ?
                            "Signing In..."
                            :
                            <>
                                Sign In
                                <Check size={17}/>
                            </>
                        }


                    </motion.button>



                </form>







                <div className="divider">

                    <span></span>

                    OR

                    <span></span>

                </div>






                <p className="register">


                    Don't have an account?


                    <Link to="/register">

                        Click to join us

                    </Link>


                </p>






                <footer className="auth-footer">


                    © {new Date().getFullYear()} ExpenseAI.
                    All rights reserved.


                    <br/>


                    Smart Expense Management Powered by AI


                </footer>





            </motion.div>



        </div>

    );


}


export default Login;