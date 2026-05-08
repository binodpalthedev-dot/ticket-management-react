export const projectInitialstate = {
    projects: [],
    pagination: {},
    projectDetail: null,
    projectError: null,
    projectLoading: false,
    projectSuccess: null
};

export function projectReducer(state, action) {
  switch (action.type) {

    case "PROJECT_LOADING":
      return {
        ...state,
        projectLoading: true
      };

    case "ADD_PROJECT":
      return {
        ...state,
        projectSuccess: action.projectSuccess,
        projectError: null,
        projectLoading: false
      };

    case "ADD_PROJECT_ERROR":
      return {
        ...state,
        projectError: action.projectError,
        projectSuccess: null,
        projectLoading: false
      };

    case "FETCH_PROJECT":
      return {
        ...state,
        projects: action.payload,
        pagination: action.pagination,
        projectSuccess: action.projectSuccess,
        projectError: null,
        projectLoading: false
      };

    case "FETCH_PROJECT_ERROR":
      return {
        ...state,
        projects: [],
        projectError: action.projectError,
        projectSuccess: null,
        projectLoading: false
      };
    
    case "EDIT_PROJECT":
      return {
        ...state,
        projects: state.projects.map(project =>
          project._id === action.payload._id ? action.payload : project
        ),
        projectSuccess: action.projectSuccess,
        projectError: null,
        projectLoading: false
      };

    case "EDIT_PROJECT_ERROR":
      return {
        ...state,
        projectError: action.projectError,
        projectSuccess: null,
        projectLoading: false
      };

    case "FETCH_PROJECT_DETAIL":
      return {
        ...state,
        projectDetail: action.projectDetail,
        projectSuccess: action.projectSuccess,
        projectError: null,
        projectLoading: false
      };

    case "FETCH_PROJECT_DETAIL_ERROR":
      return {
        ...state,
        projectDetail: null,
        projectSuccess: null,
        projectError: action.projectError,
        projectLoading: false
      };
    
    case "DELETE_PROJECT":
      return {
        ...state,
        projects: state.projects.filter(project => project._id !== action.payload),
        projectSuccess: action.projectSuccess,
        projectError: null,
        projectLoading: false
      };

    case "DELETE_PROJECT_ERROR":
      return {
        ...state,
        projectError: action.projectError,
        projectSuccess: null,
        projectLoading: false
      };

    case "DELETE_DOC":
      return {
        ...state,
        projectSuccess: action.projectSuccess,
        projectError: null,
        projectLoading: false
      };
    
    case "DELETE_DOC_ERROR":
      return {
        ...state,
        projectError: action.projectError,
        projectSuccess: null,
        projectLoading: false
      };

    case "CLEAR_PROJECT_MESSAGE":
      return {
        ...state,
        projectDetail: null,
        projectSuccess: null,
        projectError: null
      };
    
    case "ADD_COMMENT":
      return {
        ...state,
        projectSuccess: action.projectSuccess,
        projectLoading: false
    };
    case "ADD_COMMENT_ERROR":
      return {
        ...state,
        projectError: action.projectError,
        projectLoading: false
    };
    

    case "GET_COMMENTS":
      return {
        ...state,
        projectSuccess: action.projectSuccess,
        projectLoading: false
    };
    case "GET_COMMENTS_ERROR":
      return {
        ...state,
        projectError: action.projectError,
        projectLoading: false
    };

    case "DELETE_COMMENT":
    return {
        ...state,
        projectDetail : {
          ...state.projectDetail,
          comments: state.projectDetail.comments.filter(c => c._id !== action.payload)
        },
        projectSuccess: action.projectSuccess,
        projectLoading: false
    };
    case "DELETE_COMMENT_ERROR":
    return {
        ...state,
        projectError: action.projectError,
        projectLoading: false
    };
    default:
      return state;
  }
}