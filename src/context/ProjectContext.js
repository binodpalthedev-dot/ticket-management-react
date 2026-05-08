import { createContext, useReducer, useCallback, useMemo } from "react";
import { projectInitialstate, projectReducer } from "./projectReducer";
import api from "../api/interceptor";

export const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [state, dispatch] = useReducer(projectReducer, projectInitialstate);

  // ✅ ADD PROJECT
  const addProject = useCallback(async (formData) => {
    try {
      await api.post(`project`, formData);

      dispatch({
        type: "ADD_PROJECT",
        projectSuccess: "Project has been added",
        projectError: null,
      });
    } catch (error) {
      dispatch({
        type: "ADD_PROJECT_ERROR",
        projectError: "Error in Project adding",
      });
    }
  }, []);

  // ✅ FETCH LIST (SAFE)
  const fetchList = useCallback(async () => {
    try {
      const { data } = await api.get(`project`);

      dispatch({
        type: "FETCH_PROJECT",
        payload: Array.isArray(data.data) ? data.data : [], // 🔥 SAFE
        pagination: data.pagination || {},
        projectSuccess: "Projects fetched!",
        projectError: null,
      });
    } catch (error) {
      dispatch({
        type: "FETCH_PROJECT_ERROR",
        projectError: "Error while fetching!",
      });
    }
  }, []);

  // ✅ EDIT PROJECT
  const editProject = useCallback(async (formData, id) => {
    try {
      await api.put(`project/${id}`, formData);

      dispatch({
        type: "EDIT_PROJECT",
        payload: formData,
        projectSuccess: "Project updated",
        projectError: null,
      });
    } catch (error) {
      dispatch({
        type: "EDIT_PROJECT_ERROR",
        projectError: "Error in Project updating",
      });
    }
  }, []);

  // ✅ DELETE DOC
  const deleteDoc = useCallback(async (projectId, public_id) => {
    try {
      await api.delete(`project/${projectId}/docs/${encodeURIComponent(public_id)}`);

      dispatch({
        type: "DELETE_DOC",
        projectSuccess: "Doc deleted",
        projectError: null,
      });
    } catch (error) {
      dispatch({
        type: "DELETE_DOC_ERROR",
        projectError: "Error in Doc Deletion",
      });
    }
  }, []);

  // ✅ DELETE PROJECT
  const deleteProject = useCallback(async (projectId) => {
    try {
      await api.delete(`project/${projectId}`);

      dispatch({
        type: "DELETE_PROJECT",
        payload: projectId,
        projectSuccess: "Project deleted",
        projectError: null,
      });
    } catch (error) {
      dispatch({
        type: "DELETE_PROJECT_ERROR",
        projectError: "Error in project deletion",
      });
    }
  }, []);

  // ✅ GET PROJECT
  const getProject = useCallback(async (projectId) => {
    try {
      const { data } = await api.get(`project/${projectId}`);

      dispatch({
        type: "FETCH_PROJECT_DETAIL",
        projectDetail: data.data || null,
        projectSuccess: "Project detail fetched",
      });
    } catch (error) {
      dispatch({
        type: "FETCH_PROJECT_DETAIL_ERROR",
        projectDetail: null,
        projectError: "Error in project fetching",
      });
    }
  }, []);

  // ✅ ADD COMMENT
  const addComment = useCallback(async (projectId, message) => {
    try {
      const { data } = await api.post(`project/${projectId}/comment`, { message });

      dispatch({
        type: "ADD_COMMENT",
        payload: data.data,
        projectSuccess: "Comment added",
      });
    } catch (error) {
      dispatch({
        type: "COMMENT_ERROR",
        projectError: "Error adding comment",
      });
    }
  }, []);

  // ✅ GET COMMENTS
  const getComments = useCallback(async (projectId) => {
    try {
      const { data } = await api.get(`project/${projectId}/comments`);

      dispatch({
        type: "GET_COMMENTS",
        payload: Array.isArray(data.data) ? data.data : [], // 🔥 SAFE
      });
    } catch (error) {
      dispatch({
        type: "COMMENT_ERROR",
        projectError: "Error fetching comments",
      });
    }
  }, []);

  // ✅ DELETE COMMENT
  const deleteComment = useCallback(async (projectId, commentId) => {
    try {
      await api.delete(`project/${projectId}/comment/${commentId}`);

      dispatch({
        type: "DELETE_COMMENT",
        payload: commentId,
        projectSuccess: "Comment deleted",
      });
    } catch (error) {
      dispatch({
        type: "COMMENT_ERROR",
        projectError: "Error deleting comment",
      });
    }
  }, []);

  // ✅🔥 MOST IMPORTANT (STOP RE-RENDER)
  const value = useMemo(() => ({
    state,
    addProject,
    fetchList,
    editProject,
    deleteDoc,
    deleteProject,
    getProject,
    addComment,
    getComments,
    deleteComment,
    dispatch,
  }), [
    state,
    addProject,
    fetchList,
    editProject,
    deleteDoc,
    deleteProject,
    getProject,
    addComment,
    getComments,
    deleteComment,
  ]);

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};