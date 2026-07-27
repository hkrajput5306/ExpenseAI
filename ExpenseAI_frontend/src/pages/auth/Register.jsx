import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
    Eye,
    EyeOff,
    Wallet,
    Check,
    User,
    Mail,
    Lock,
    ShieldCheck
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import "../../styles/login.css";


function Register() {


    const navigate = useNavigate();


    const { registerUser } = useAuth();


    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);



    const {

        register,

        handleSubmit,

        watch,

        formState: { errors }

    } = useForm({

        defaultValues: {

            fullName: "",

            email: "",

            password: "",

            confirmPassword: ""

        }

    });



    const password = watch("password");




    const onSubmit = async(data) => {


        try {


            setLoading(true);



            const response = await registerUser({

                fullName: data.fullName,

                email: data.email,

                password: data.password

            });




            if(response.success){


                toast.success(response.message);


                navigate("/login", {

                    replace:true

                });


            }
            else{


                toast.error(response.message);


            }



        }
        catch (error) {
            console.log("REGISTER CATCH");
            debugger;
            toast.error(
                error.response?.data?.message || "Unable to register"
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

                initial={{ opacity: 0, scale: 0.9 }}

                animate={{ opacity: 1, scale: 1 }}

                transition={{ duration: 0.5 }}

                className="login-card"

            >

                <div className="logo-box">
                    <Wallet size={28} />
                </div>

                <h1>
                    Expense<span>AI</span>
                </h1>

                <p className="subtitle">
                    Create your account to start tracking smarter.
                </p>

                <form onSubmit={handleSubmit(onSubmit)}>

                    {/* Full Name */}

                    <label>
                        FULL NAME
                    </label>

                    <div className="input-box">

                        <span>
                            <User size={16} />
                        </span>

                        <input

                            type="text"

                            placeholder="John Doe"

                            {...register("fullName", {

                                required: "Full name is required",

                                minLength: {

                                    value: 3,

                                    message: "Minimum 3 characters"

                                }

                            })}

                        />

                    </div>

                    {
                        errors.fullName &&

                        <p className="error">
                            {errors.fullName.message}
                        </p>
                    }

                    {/* Email */}

                    <label>
                        EMAIL ADDRESS
                    </label>

                    <div className="input-box">

                        <span>
                            <Mail size={16} />
                        </span>

                        <input

                            type="email"

                            placeholder="me@example.com"

                            {...register("email", {

                                required: "Email is required",

                                pattern: {

                                    value:
                                    /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,

                                    message: "Invalid email address"

                                }

                            })}

                        />

                    </div>

                    {
                        errors.email &&

                        <p className="error">
                            {errors.email.message}
                        </p>
                    }

                    {/* Password */}

                    <label>
                        PASSWORD
                    </label>

                    <div className="password-wrapper">

                        <div className="input-box">

                            <span>
                                <Lock size={16} />
                            </span>

                            <input

                                type={
                                    showPassword
                                    ?
                                    "text"
                                    :
                                    "password"
                                }

                                placeholder="Create password"

                                {...register("password", {

                                    required: "Password is required",

                                    minLength: {

                                        value: 6,

                                        message: "Minimum 6 characters"

                                    }

                                })}

                            />

                        </div>

                        <button

                            type="button"

                            onClick={() =>
                                setShowPassword(!showPassword)
                            }

                        >

                            {
                                showPassword
                                ?
                                <EyeOff size={18} />
                                :
                                <Eye size={18} />
                            }

                        </button>

                    </div>

                    {
                        errors.password &&

                        <p className="error">
                            {errors.password.message}
                        </p>
                    }

                    {/* Confirm Password */}

                    <label>
                        CONFIRM PASSWORD
                    </label>

                    <div className="input-box">

                        <span>
                            <ShieldCheck size={16} />
                        </span>

                        <input

                            type={
                                showPassword
                                ?
                                "text"
                                :
                                "password"
                            }

                            placeholder="Confirm password"

                            {...register("confirmPassword", {

                                required: "Confirm your password",

                                validate: (value) =>

                                    value === password ||

                                    "Passwords do not match"

                            })}

                        />

                    </div>

                    {
                        errors.confirmPassword &&

                        <p className="error">
                            {errors.confirmPassword.message}
                        </p>
                    }

                    {/* Submit Button */}

                    <motion.button

                        whileTap={{ scale: 0.97 }}

                        type="submit"

                        disabled={loading}

                        className="login-btn"

                        style={{ marginTop: "6px" }}

                    >

                        {
                            loading
                            ?
                            "Creating Account..."
                            :
                            <>
                                Create Account
                                <Check size={18} />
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
                    Already have an account?

                    <Link to="/login">
                        Sign In
                    </Link>
                </p>

                <footer className="auth-footer">
                    © {new Date().getFullYear()} ExpenseAI. All rights reserved.
                    <br />
                    Smart Expense Management Powered by AI
                </footer>

            </motion.div>

        </div>

    );


}


export default Register;
