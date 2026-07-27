import axios from "axios";

const axiosClient = axios.create({

    baseURL: import.meta.env.VITE_API_BASE_URL,

    headers: {
        "Content-Type": "application/json",
    }

});


// Request Interceptor
axiosClient.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem(
            import.meta.env.VITE_TOKEN_KEY
        );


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



// Response Interceptor
axiosClient.interceptors.response.use(

    (response) => response,


    (error) => {


        const status = error.response?.status;

        const url = error.config?.url;



        // Only logout when token expires
        // NOT during login failure

        if(
            status === 401 &&
            !url.includes("/auth/login")
        ){

            localStorage.removeItem(
                import.meta.env.VITE_TOKEN_KEY
            );


            window.location.href = "/login";

        }


        return Promise.reject(error);

    }

);


export default axiosClient;