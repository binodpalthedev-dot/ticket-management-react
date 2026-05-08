import React, { useContext, useEffect, useState, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import NotAllowed from "../components/NotAllowed";

const RoleRoutes = ({ children, roles }) => {

    const { state, fetchProfile } = useContext(AuthContext);
    const [loading, setLoading] = useState(true);

    // Memoize checkUser function to prevent unnecessary re-renders
    const checkUser = useCallback(async () => {
        if (!state.user || state.user.length === 0) {
            const success = await fetchProfile();
            if (!success) {
                setLoading(false);
                return;
            }
        }
        setLoading(false);
    }, [state.user, fetchProfile]);

    useEffect(() => {
        checkUser();
    }, [checkUser]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!state.isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!roles.includes(state?.user?.data?.role)) {
        return <NotAllowed />;
    }

    return React.cloneElement(children, { user: state.user?.data });
};

export default RoleRoutes;