import { createContext, useCallback, useReducer, useMemo } from "react";
import { taskInitialstate, taskReducer } from "./taskReducer";
import api from "../api/interceptor";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, taskInitialstate);

  // ADD TASK
  const addTask = useCallback(async (taskdata) => {
    try {
      const { data } = await api.post(`task`, taskdata);

      dispatch({
        type: "ADD_TASK",
        payload: data,
        taskSuccess: "Task added",
        taskError: null,
      });
    } catch (error) {
      dispatch({
        type: "ADD_TASK_ERROR",
        taskError: "Task not added",
      });
    }
  }, []);

  // FETCH LIST (SAFE)
  const fetchList = useCallback(async (page = 1) => {
    try {
      const { data } = await api.get(`task?page=${page}`);

      dispatch({
        type: "FETCH_TASK",
        payload: Array.isArray(data.data) ? data.data : [], // 🔥 SAFE
        pagination: data.pagination || {},
        taskSuccess: "Tasks fetched!",
        taskError: null,
      });
    } catch (error) {
      dispatch({
        type: "FETCH_TASK_ERROR",
        taskError: "Task list not fetched",
      });
    }
  }, []);

  // GET TASK
  const getTask = useCallback(async (taskId) => {
    try {
      const { data } = await api.get(`task/${taskId}`);

      dispatch({
        type: "FETCH_TASK_DETAIL",
        taskDetail: data.data || null,
        taskSuccess: "Task detail fetched",
      });
    } catch (error) {
      dispatch({
        type: "FETCH_TASK_DETAIL_ERROR",
        taskDetail: null,
        taskError: "Error in task fetching",
      });
    }
  }, []);

  // DELETE TASK
  const deleteTask = useCallback(async (id) => {
    dispatch({ type: "TASK_LOADING" });

    try {
      await api.delete(`task/${id}`);

      dispatch({
        type: "DELETE_TASK",
        payload: id,
        taskSuccess: "Task deleted",
        taskError: null,
      });
    } catch (error) {
      dispatch({
        type: "DELETE_TASK_ERROR",
        taskError: "Something went wrong",
      });
    }
  }, []);

  // EDIT TASK
  const editTask = useCallback(async (id, taskData) => {
    dispatch({ type: "TASK_LOADING" });

    try {
      const { data } = await api.put(`task/${id}`, taskData);

      dispatch({
        type: "EDIT_TASK",
        payload: data.data,
        taskSuccess: "Task updated",
        taskError: null,
      });
    } catch (error) {
      dispatch({
        type: "EDIT_TASK_ERROR",
        taskError: "Something went wrong",
      });
    }
  }, []);

  // ADD COMMENT
  const addComment = useCallback(async (taskId, message) => {
    try {
      const { data } = await api.post(`task/${taskId}/comment`, { message });

      dispatch({
        type: "ADD_COMMENT",
        payload: data.data,
        taskSuccess: "Comment added",
      });
    } catch (error) {
      dispatch({
        type: "COMMENT_ERROR",
        taskError: "Error adding comment",
      });
    }
  }, []);

  // GET COMMENTS
  const getComments = useCallback(async (taskId) => {
    try {
      const { data } = await api.get(`task/${taskId}/comments`);

      dispatch({
        type: "GET_COMMENTS",
        payload: Array.isArray(data.data) ? data.data : [], // 🔥 SAFE
      });
    } catch (error) {
      dispatch({
        type: "COMMENT_ERROR",
        taskError: "Error fetching comments",
      });
    }
  }, []);

  // DELETE COMMENT
  const deleteComment = useCallback(async (taskId, commentId) => {
    try {
      await api.delete(`task/${taskId}/comment/${commentId}`);

      dispatch({
        type: "DELETE_COMMENT",
        payload: commentId,
        taskSuccess: "Comment deleted",
      });
    } catch (error) {
      dispatch({
        type: "COMMENT_ERROR",
        taskError: "Error deleting comment",
      });
    }
  }, []);

  // Status TASK
  const updateTaskStatus = useCallback(async (id, status) => {
  // dispatch({ type: "TASK_LOADING" });

  try {
    const response = await api.patch(`task/${id}/status`, { status });

    // console.log(response.);
    dispatch({
      type: "STATUS_TASK",
      payload: response.data.data,
      taskSuccess: "Status updated",
      taskError: null,
    });
  } catch (error) {
    dispatch({
      type: "STATUS_TASK_ERROR",
      taskError: "Something went wrong",
    });
  }
}, []);

  const value = useMemo(() => ({
    state,
    addTask,
    fetchList,
    deleteTask,
    editTask,
    dispatch,
    getTask,
    addComment,
    getComments,
    deleteComment,
    updateTaskStatus
  }), [state, addTask, fetchList, deleteTask, editTask, getTask, addComment, getComments, deleteComment, updateTaskStatus]);

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};