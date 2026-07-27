import axios from "axios";

import { getToken } from "../services/tokenService";


const api = axios.create({

    baseURL: import.meta.env.VITE_API_BASE_URL,

    headers: {
        "Content-Type": "application/json",
    }

});



api.interceptors.request.use(

    (config) => {


        const token = getToken();


        if(token){

            config.headers.Authorization =
                `Bearer ${token}`;

        }


        return config;


    },

    (error) => {

        return Promise.reject(error);

    }

);



api.interceptors.response.use(

    (response)=> response,


    (error)=>{


        if(error.response?.status === 401){

            console.log("Unauthorized request");

        }


        return Promise.reject(error);

    }

);



export default api;