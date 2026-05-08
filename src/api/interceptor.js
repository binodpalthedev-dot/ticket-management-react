
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api/",
    withCredentials: true
});

api.interceptors.request.use(
    (config) => {
        // console.log(config.url);
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if(error.response?.status === 401) {
            console.log(error.response)
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;