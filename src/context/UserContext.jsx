import { createContext, useReducer, useMemo, useCallback } from "react";
import { userReducer, userInitialstate } from "./UserReducer";
import api from "../api/interceptor";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, userInitialstate);

  // ✅ ADD USER
  const addUser = useCallback(async (userData) => {
    try {
      const { data } = await api.post(`user`, userData);

      dispatch({
        type: "ADD_USER",
        payload: data,
        userSuccess: "User has been added",
        userError: null,
      });
    } catch (error) {
      dispatch({
        type: "ADD_USER_ERROR",
        payload: [],
        userSuccess: null,
        userError: "Something went wrong",
      });
    }
  }, []);

  // ✅ FETCH LIST (MOST IMPORTANT)
  const fetchList = useCallback(async (page = 1) => {
    try {
      const { data } = await api.get(`user?page=${page}`);

      dispatch({
        type: "FETCH_USER",
        payload: data.data || [],          // ✅ SAFE ARRAY
        pagination: data.pagination || {},
        userSuccess: "Users fetched!",
        userError: null,
      });
    } catch (error) {
      dispatch({
        type: "FETCH_USER_ERROR",
        payload: [],
        userSuccess: null,
        userError: "Error while fetching",
      });
    }
  }, []);

  // ✅ EDIT USER
  const editUser = useCallback(async (id, userData) => {
    dispatch({ type: "USER_LOADING" });

    try {
      const { data } = await api.put(`user/${id}`, userData);

      dispatch({
        type: "EDIT_USER",
        payload: data.user,
        userSuccess: "User updated!",
        userError: null,
      });
    } catch (error) {
      dispatch({
        type: "EDIT_USER_ERROR",
        userSuccess: null,
        userError: "Something went wrong",
      });
    }
  }, []);

  // ✅ GET SINGLE USER
  const getUser = useCallback(async (userId) => {
    try {
      const { data } = await api.get(`user/${userId}`);

      dispatch({
        type: "FETCH_PROJECT_DETAIL",
        userDetail: data.data || null,
        userSuccess: "User detail fetched",
      });
    } catch (error) {
      dispatch({
        type: "FETCH_PROJECT_DETAIL_ERROR",
        userDetail: null,
        userSuccess: null,
      });
    }
  }, []);

  // ✅ DELETE USER
  const deleteUser = useCallback(async (id) => {
    dispatch({ type: "USER_LOADING" });

    try {
      await api.delete(`user/${id}`);

      dispatch({
        type: "DELETE_USER",
        payload: id,
        userSuccess: "User deleted!",
        userError: null,
      });
    } catch (error) {
      dispatch({
        type: "DELETE_USER_ERROR",
        userSuccess: null,
        userError: "Something went wrong",
      });
    }
  }, []);

  //MOST IMPORTANT FIX (STOP RE-RENDER)
  const value = useMemo(() => ({
    state,
    addUser,
    fetchList,
    editUser,
    deleteUser,
    dispatch,
    getUser,
  }), [state, addUser, fetchList, editUser, deleteUser, getUser]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};