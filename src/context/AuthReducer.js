export const initialAuthState = {
    user: [],
    isAuthenticated: false,
    profileError: "",
    profileSuccess: ""
};

export function authUserReducer(state, action) {
    switch (action.type) {
        case "AUTH_DATA":
        case "LOGIN_SUCCESS":
            return { ...state, user: action.payload, profileError: "", isAuthenticated: true };
        case "AUTH_ERROR":
        case "LOGIN_ERROR":
            return { ...state, user: [], profileError: action.payload, isAuthenticated: false };
        case "LOGOUT":
            return { ...state, user: [], profileError: "", isAuthenticated: false };
        case "PROFILE_EDIT":
            return {
                ...state,
                users: action.payload,
                profileError:"",
                profileSuccess: action.profileSuccess
            };
        case "PROFILE_EDIT_ERROR":
            return {
                ...state,
                profileError: action.profileError
            };
    
        default:
            return state;
    }
}
