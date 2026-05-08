import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: "fas fa-tachometer-alt",
    roles: ["admin", "manager", "developer"],
  },
  {
    name: "Projects",
    icon: "fas fa-diagram-project",
    roles: ["admin", "manager"],
    children: [
      { name: "All Projects", path: "/projects", roles: ["admin", "manager"] },
      { name: "Create Project", path: "/save-project", roles: ["admin", "manager"] },
    ],
  },
  {
    name: "Tasks",
    icon: "fas fa-list-check",
    roles: ["admin", "manager", "developer"],
    children: [
      { name: "All Tasks", path: "/tasks", roles: ["admin", "manager", "developer"] },
      { name: "Create Task", path: "/save-task", roles: ["admin", "manager"] },
    ],
  },
  {
    name: "Users",
    icon: "fas fa-users",
    roles: ["admin", "manager"],
    children: [
      { name: "All Users", path: "/users", roles: ["admin", "manager"] },
      { name: "Create User", path: "/save-user", roles: ["admin", "manager"] },
    ],
  },
];

const MainLayout = () => {
  const { state, userLogout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openMenus, setOpenMenus] = useState({});

  const userRole = state?.user?.data?.role || "admin"; // Default role

  // Role check करने के लिए function
  const hasAccess = (requiredRoles) => {
    if (!requiredRoles) return true;
    return requiredRoles.includes(userRole);
  };

  const handleLogout = async () => {
    if (!window.confirm("Do you really want to logout?")) return;
    const signOut = await userLogout();
    if (signOut) navigate("/login");
  };

  const toggleMenu = (name) => {
    setOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const isActive = (path) => location.pathname === path;
  const isParentActive = (children) =>
    children?.some((child) => location.pathname === child.path);

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>

      {/* Sidebar */}
      <aside
        className="d-flex flex-column bg-dark text-white"
        style={{
          width: sidebarOpen ? "250px" : "0px",
          minWidth: sidebarOpen ? "250px" : "0px",
          overflow: "hidden",
          transition: "all 0.3s ease",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        {/* Brand */}
        <div className="px-4 py-3 border-bottom border-secondary d-flex align-items-center gap-2">
          <i className="fas fa-layer-group text-primary fs-5"></i>
          <span className="fw-bold fs-5">TaskManager</span>
        </div>

        {/* Nav */}
        <nav className="flex-grow-1 overflow-auto py-2">
          <ul className="nav flex-column px-2">
            <li className="nav-item mb-1 p-2 text-center">
              <span className="text-capitalize fw-bold">Hello, {state?.user?.data?.name ? `${state.user.data.name}` : ''}!</span>
              <small className="d-block text-white-50 text-capitalize">{userRole}</small>
            </li>
            {menuItems.map((menu, index) => {
              // Parent menu के लिए access check
              if (!hasAccess(menu.roles)) return null;

              return (
                <li className="nav-item mb-1" key={index}>

                  {menu.children ? (
                    <>
                      {/* Parent Toggle */}
                      <button
                        className={`btn w-100 text-start d-flex align-items-center gap-2 px-3 py-2 rounded-3
                          ${isParentActive(menu.children)
                            ? "text-white fw-semi-bold"
                            : "text-white-50 hover-bg"
                          }`}
                        onClick={() => toggleMenu(menu.name)}
                        style={{ background: "transparent", border: "none" }}
                      >
                        <i className={`${menu.icon} fa-fw`}></i>
                        <span className="flex-grow-1">{menu.name}</span>
                        <i
                          className={`fas fa-chevron-down small transition ${
                            openMenus[menu.name] || isParentActive(menu.children)
                              ? "rotate-180"
                              : ""
                          }`}
                          style={{
                            transform:
                              openMenus[menu.name] || isParentActive(menu.children)
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                            transition: "transform 0.2s ease",
                          }}
                        ></i>
                      </button>

                      {/* Children */}
                      {(openMenus[menu.name] || isParentActive(menu.children)) && (
                        <ul className="nav flex-column ps-4 mt-1">
                          {menu.children.map((child, i) => {
                            // Child menu के लिए access check
                            if (!hasAccess(child.roles)) return null;

                            return (
                              <li key={i} className="nav-item mb-1">
                                <Link
                                  to={child.path}
                                  className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 small
                                    ${isActive(child.path)
                                      ? "text-white fw-semibold"
                                      : "text-white-50"
                                    }`}
                                >
                                  <i className="fas fa-circle fa-2xs"></i>
                                  {child.name}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      to={menu.path}
                      className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3
                        ${isActive(menu.path)
                          ? "text-white fw-semibold"
                          : "text-white-50"
                        }`}
                    >
                      <i className={`${menu.icon} fa-fw`}></i>
                      {menu.name}
                    </Link>
                  )}

                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="px-4 py-3 border-top border-secondary">
          <small className="text-white-50">© 2026 TaskManager</small>
        </div>
      </aside>

      {/* Main Area */}
      <div className="d-flex flex-column flex-grow-1" style={{ minWidth: 0 }}>

        {/* Navbar */}
        <nav className="navbar bg-white border-bottom px-4 py-2 sticky-top shadow-sm">
          <div className="d-flex align-items-center gap-3 w-100">

            {/* Toggle Sidebar */}
            <button
              className="btn btn-outline-secondary rounded-3"
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              <i className="fas fa-bars"></i>
            </button>

            {/* Page Brand on small screens */}
            <span className="fw-semibold text-muted d-none d-md-inline">
              Task Manager
            </span>

            <div className="ms-auto d-flex align-items-center gap-2">
              
              <Link className="text-decoration-none px-3 text-dark d-flex align-items-center gap-2" to={"./profile"}>
                <i className="fas fa-user-circle fs-5" aria-hidden="true" />
                <span className="text-capitalize">
                  {state?.user?.data?.name ? `${state.user.data.name}` : ''}
                </span>
              </Link>
              <button
                className="btn btn-outline-danger rounded-3 px-3"
                onClick={handleLogout}
              >
                <i className="fas fa-right-from-bracket me-2"></i>Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-grow-1 p-4 bg-light">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default MainLayout;