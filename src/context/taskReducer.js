export const taskInitialstate = {
    tasks: [],
    pagination: {},
    taskError: null,
    taskDetail: null,
    taskLoading: false,
    taskSuccess: null
};

export function taskReducer(state, action) {
  switch (action.type) {

    case "TASK_LOADING":
      return {
        ...state,
        taskLoading: true,
        taskError: null,
        taskSuccess: null
      };

    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload], // ✅ FIX
        taskSuccess: action.taskSuccess,
        taskError: null,
        taskLoading: false
      };

    case "ADD_TASK_ERROR":
      return {
        ...state,
        taskError: action.taskError,
        taskSuccess: null,
        taskLoading: false
      };

    case "FETCH_TASK":
      return {
        ...state,
        tasks: action.payload,
        pagination: action.pagination,
        taskSuccess: action.taskSuccess,
        taskError: null,
        taskLoading: false
      };

    case "FETCH_TASK_ERROR":
      return {
        ...state,
        tasks: [],
        taskError: action.taskError,
        taskSuccess: null,
        taskLoading: false
      };
    case "FETCH_TASK_DETAIL":
      return {
        ...state,
        taskDetail: action.taskDetail,
        taskSuccess: action.taskSuccess,
        taskError: null,
        taskLoading: false
      };
      case "FETCH_PROJECT_DETAIL_ERROR":
      return {
        ...state,
        taskDetail: null,
        taskSuccess: null,
        taskError: action.taskError,
        taskLoading: false
      };
      case "DELETE_TASK":
        return {
            ...state,
            tasks: state.tasks.filter(task => task._id !== action.payload),
            taskSuccess: action.taskSuccess,
            taskError: null,
            taskLoading: false
        };

    case "DELETE_TASK_ERROR":
      return {
          ...state,
          taskError: action.taskError,
          taskSuccess: null,
          taskLoading: false
      };
    
    case "EDIT_TASK":
      return {
          ...state,
          tasks: state.tasks.map(task => 
              task._id === action.payload._id ? action.payload : task  // sirf updated task replace hoga
          ),
          taskSuccess: action.taskSuccess,
          taskError: null,
          taskLoading: false
      };

    case "EDIT_TASK_ERROR":
      return {
          ...state,
          taskError: action.taskError,
          taskSuccess: null,
          taskLoading: false
      };
    case "CLEAR_TASK_MESSAGE":
      return {
        ...state,
        taskSuccess: null,
        taskError: null
      };
    case "ADD_COMMENT":
      return {
        ...state,
        taskSuccess: action.taskSuccess,
        taskLoading: false
    };
    case "ADD_COMMENT_ERROR":
      return {
        ...state,
        taskError: action.taskError,
        taskLoading: false
    };
    

    case "GET_COMMENTS":
      return {
        ...state,
        taskSuccess: action.taskSuccess,
        taskLoading: false
    };
    case "GET_COMMENTS_ERROR":
      return {
        ...state,
        taskError: action.taskError,
        taskLoading: false
    };

    case "DELETE_COMMENT":
    return {
      ...state,
      taskDetail: {
        ...state.taskDetail,
        comments: state.taskDetail.comments.filter(
          (c) => c._id !== action.payload
        ),
      },
      taskSuccess: action.taskSuccess,
      taskLoading: false,
    };
    case "DELETE_COMMENT_ERROR":
    return {
        ...state,
        taskError: action.taskError,
        taskLoading: false
    };
    case "STATUS_TASK":
    return {
      ...state,
      tasks: state.tasks.map((task) =>
        task._id === action.payload._id
          ? action.payload
          : task
      ),
      taskSuccess: action.taskSuccess,
      taskError: null,
      taskLoading: false,
    };
    case "STATUS_TASK_ERROR":
      return {
          ...state,
          taskError: action.taskError,
          taskSuccess: "Status Updated",
          taskLoading: false
      };

    default:
      return state;
  }
}