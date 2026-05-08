import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/tasks/Tasks";
import Login from "./pages/auth/Login";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import NotFound from "./errors/NotFound";
import Users from "./pages/users/Users";
import SaveUser from "./pages/users/SaveUser";
import SaveTask from "./pages/tasks/SaveTask";
import SaveProject from "./pages/projects/SaveProject";
import Projects from "./pages/projects/Projects";
import ProjectDetail from "./pages/projects/ProjectDetail";
import TaskDetail from "./pages/tasks/TaskDetail";
import UserDetail from "./pages/users/UserDetail";

import RoleRoutes from "./middleware/RoleRoutes";

function App() {
  const { state } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} /> 

        {/* Protected Routes */}
        <Route element={<MainLayout />}>
          <Route 
            path="/" 
            element={
              <RoleRoutes roles={["admin", "manager", "client", "developer"]} data={state}>
                <Dashboard />
              </RoleRoutes>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <RoleRoutes roles={["admin", "manager", "client", "developer"]} data={state}>
                <Profile />
              </RoleRoutes>
            } 
          />
          <Route 
            path="/tasks" 
            element={
              <RoleRoutes roles={["admin", "manager","developer"]} data={state}>
                <Tasks />
              </RoleRoutes>
            } 
          />
          <Route path="/users" element={
            <RoleRoutes roles={["admin","manager"]}>
              <Users/>
            </RoleRoutes>
          }/>
           <Route 
            path="/projects" 
            element={
              <RoleRoutes roles={["admin", "manager"]} data={state}>
                <Projects />
              </RoleRoutes>
            } 
          />

          <Route path="/save-user/:id?" element={
            <RoleRoutes roles={["admin","manager"]}>
              <SaveUser/>
            </RoleRoutes>
          }/>
          <Route path="/save-project/:id?" element={
            <RoleRoutes roles={["admin","manager"]}>
              <SaveProject/>
            </RoleRoutes>
          }/>

          <Route path="/project-detail/:id" element={
            <RoleRoutes roles={["admin","manager"]}>
              <ProjectDetail/>
            </RoleRoutes>
          }/>
          <Route path="/task-detail/:id" element={
            <RoleRoutes roles={["admin","manager","developer"]}>
              <TaskDetail/>
            </RoleRoutes>
          }/>
          <Route path="/user-detail/:id" element={
            <RoleRoutes roles={["admin","manager"]}>
              <UserDetail/>
            </RoleRoutes>
          }/>

          <Route path="/save-task/:id?" element={
            <RoleRoutes roles={["admin","manager"]}>
              <SaveTask/>
            </RoleRoutes>
          }/>
        </Route>
        <Route path="*" element={<NotFound/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;