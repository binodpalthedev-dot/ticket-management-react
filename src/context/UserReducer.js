export const userInitialstate = {
    users: [],
    pagination: {},
    userDetail: null,
    userError: null,
    userLoading: false,
    userSuccess: null
};

export function userReducer(state, action) {
  switch (action.type) {

    case "USER_LOADING":
      return {
        ...state,
        userLoading: true
      };

    case "ADD_USER":
      return {
        ...state,
        users: action.payload,
        userSuccess: action.userSuccess,
        userError: null,
        userLoading: false
      };

    case "ADD_USER_ERROR":
      return {
        ...state,
        userError: action.userError,
        userSuccess: null,
        userLoading: false
      };

    case "FETCH_USER":
      return {
        ...state,
        users: action.payload,
        pagination: action.pagination,
        userSuccess: action.userSuccess,
        userError: null,
        userLoading: false
      };

    case "FETCH_USER_ERROR":
      return {
        ...state,
        users: [],
        userDetail: action.userError,
        userError: action.userError,
        userSuccess: null,
        userLoading: false
      };

    case "FETCH_PROJECT_DETAIL":
      return {
        ...state,
        userDetail: action.userDetail,
        userSuccess: action.userSuccess,
        userError: null,
        userLoading: false
      };

    case "FETCH_PROJECT_DETAIL_ERROR":
      return {
        ...state,
        userDetail: null,
        userSuccess: null,
        userError: action.userError,
        userLoading: false
      };
    
    case "EDIT_USER":
      return {
        ...state,
        users: state.users.map(user =>
          user._id === action.payload._id ? action.payload : user
        ),
        userSuccess: action.userSuccess,
        userError: null,
        userLoading: false
      };

    case "EDIT_USER_ERROR":
      return {
        ...state,
        userError: action.userError,
        userSuccess: null,
        userLoading: false
      };
    
    case "DELETE_USER":
      return {
        ...state,
        users: state.users.filter(user => user._id !== action.payload),
        userSuccess: action.userSuccess,
        userError: null,
        userLoading: false
      };

    case "DELETE_USER_ERROR":
      return {
        ...state,
        userError: action.userError,
        userSuccess: null,
        userLoading: false
      };
    case "CLEAR_USER_MESSAGE":
      return {
        ...state,
        userSuccess: null,
        userError: null
      };

    default:
      return state;
  }
}