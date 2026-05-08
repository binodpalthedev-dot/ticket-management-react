import { useState, useContext, useEffect } from "react";
import { UserContext } from "../../context/UserContext";

function UserAlert() {
    const [show, setShow] = useState(false);
    const { state } = useContext(UserContext);

    const message = state.userSuccess || state.userError;
    const type = state.userSuccess ? "success" : "danger";

    // Reset show to true whenever a new message arrives
    useEffect(() => {
        if (message) setShow(true);
    }, [message]);

    if (!show || !message) return null;

    return (
        <div
            className={`alert alert-${type} alert-dismissible fade show rounded-3 border-0 shadow-sm`}
            role="alert"
        >
            <div className="d-flex align-items-center gap-2">
                <i className={`fas ${type === "success" ? "fa-circle-check" : "fa-circle-exclamation"}`}></i>
                <span>{message}</span>
            </div>
            <button
                type="button"
                className="btn-close"
                onClick={() => setShow(false)}
            ></button>
        </div>
    );
}

export default UserAlert;