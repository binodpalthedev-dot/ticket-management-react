import { createContext, useReducer } from "react";
import { authUserReducer, initialAuthState } from "./AuthReducer";
import api from "../api/interceptor";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authUserReducer, initialAuthState);

    const userLogin = async(userData) => {
        try {
            const { data } = await api.post('/auth',userData);
            dispatch({ type: "LOGIN_SUCCESS", payload: data });
            return true;
        } catch (error) {
            dispatch({ type: "LOGIN_ERROR", payload: "Login Failed!"});
            console.log(error.messsage);
            return false;
        }
    };

    const userLogout = async() => {
        try {
            const { data } = await api.post('/auth/logout');
            dispatch({ type: "LOGOUT", payload: data});
            return true;
        } catch (error) {
            dispatch({ type: "AUTH_ERROR", payload: "Logout Failed!"});
            console.log(error);
            return false;
        }
    };

    const fetchProfile = async () => {
        try {
            const { data } = await api.get(`/profile`);
            dispatch({ type: "AUTH_DATA", payload: data});
        } catch (error) {
            dispatch({ type: "AUTH_ERROR", payload: "Login Failed!"});
            console.log(error.messsage);
        }
    };

    return (
        <AuthContext.Provider value={{state, userLogin, userLogout, fetchProfile}}>
            {children}
        </AuthContext.Provider>
    );
}