import { useState, useEffect, useCallback, useMemo } from 'react';
import api from '../api/interceptor';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API call ke liye
  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`dashboard`);
      setData(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch dashboard data');
      console.error('Dashboard API Error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Component mount par data fetch karna
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Stat cards ke liye data prepare karna - memoized
  const statCards = useMemo(() => {
    if (!data) return [];

    return [
      {
        label: "Total Users",
        value: data.totals.users,
        icon: "fas fa-users",
        color: "primary"
      },
      {
        label: "Total Projects",
        value: data.totals.projects,
        icon: "fas fa-diagram-project",
        color: "info"
      },
      {
        label: "Total Tasks",
        value: data.totals.tasks,
        icon: "fas fa-list-check",
        color: "warning"
      }
    ];
  }, [data]);

  // Project status mapping ke liye
  const getProjectStatus = useCallback((project) => {
    // Agar projectStats se data available hai, use that
    if (data?.projectStats) {
      // Based on highest count
      const stats = data.projectStats;
      if (stats.completed > 0) return "completed";
      if (stats['in-progress'] > 0) return "in-progress";
      if (stats['on-hold'] > 0) return "on-hold";
      if (stats.todo > 0) return "todo";
    }
    // Default to pending
    return "pending";
  }, [data]);

  // Task status mapping ke liye
  const getTaskStatus = useCallback((task) => {
    // Default pending status, ya API se aaye status se
    return task.status || "pending";
  }, []);

  // Recent projects memoized
  const recentProjects = useMemo(() => {
    return data?.recentProjects || [];
  }, [data]);

  // Recent tasks memoized
  const recentTasks = useMemo(() => {
    return data?.recentTasks || [];
  }, [data]);

  // Badge class determine karne ke liye reusable function
  const getStatusBadgeClass = useCallback((status) => {
    const baseClass = "badge rounded-pill px-3 py-1 text-capitalize";
    const statusClasses = {
      completed: "bg-success-subtle text-success border border-success-subtle",
      "in-progress": "bg-info-subtle text-info border border-info-subtle",
      pending: "bg-warning-subtle text-warning border border-warning-subtle",
      "on-hold": "bg-secondary-subtle text-secondary border border-secondary-subtle",
      todo: "bg-warning-subtle text-warning border border-warning-subtle",
    };
    return `${baseClass} ${statusClasses[status] || statusClasses.pending}`;
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="container py-4">
        <div className="alert alert-info" role="alert">
          <i className="fas fa-spinner fa-spin"></i> Loading dashboard...
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
          <button 
            className="btn btn-sm btn-danger mt-2" 
            onClick={fetchDashboardData}
          >
            <i className="fas fa-redo"></i> Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="mb-4">
        <h4 className="fw-bold mb-0">Dashboard</h4>
        <p className="text-muted small mb-0">Welcome back! Here's what's going on.</p>
      </div>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        {statCards.map((stat, i) => (
          <div className="col-lg-4 col-sm-6" key={i}>
            <div className={`card border-0 shadow-sm rounded-4 h-100`}>
              <div className="card-body d-flex align-items-center justify-content-between p-4">
                <div>
                  <p className="text-muted small mb-1">{stat.label}</p>
                  <h3 className="fw-bold mb-0">{stat.value}</h3>
                </div>
                <div className={`bg-${stat.color}-subtle rounded-3 p-3`}>
                  <i className={`${stat.icon} fs-4 text-${stat.color}`}></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Task & Project Stats Row */}
      <div className="row g-3 mb-4">
        {/* Task Statistics */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3">Task Statistics</h6>
              <div className="row g-2">
                <div className="col-6">
                  <div className="bg-warning-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">To Do</p>
                    <h5 className="fw-bold mb-0 text-warning">{data?.taskStats.todo || 0}</h5>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-info-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">In Progress</p>
                    <h5 className="fw-bold mb-0 text-info">{data?.taskStats['in-progress'] || 0}</h5>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-secondary-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">On Hold</p>
                    <h5 className="fw-bold mb-0 text-secondary">{data?.taskStats['on-hold'] || 0}</h5>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-success-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">Completed</p>
                    <h5 className="fw-bold mb-0 text-success">{data?.taskStats.completed || 0}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Statistics */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3">Project Statistics</h6>
              <div className="row g-2">
                <div className="col-6">
                  <div className="bg-warning-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">To Do</p>
                    <h5 className="fw-bold mb-0 text-warning">{data?.projectStats.todo || 0}</h5>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-info-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">In Progress</p>
                    <h5 className="fw-bold mb-0 text-info">{data?.projectStats['in-progress'] || 0}</h5>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-secondary-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">On Hold</p>
                    <h5 className="fw-bold mb-0 text-secondary">{data?.projectStats['on-hold'] || 0}</h5>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-success-subtle rounded-3 p-3 text-center">
                    <p className="text-muted small mb-1">Completed</p>
                    <h5 className="fw-bold mb-0 text-success">{data?.projectStats.completed || 0}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Row */}
      <div className="row g-3">

        {/* Recent Projects */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3">Recent Projects</h6>
              <ul className="list-group list-group-flush">
                {recentProjects.length > 0 ? (
                  recentProjects.map((project, i) => {
                    const status = getProjectStatus(project);
                    return (
                      <li 
                        key={project._id || i} 
                        className="list-group-item px-0 d-flex justify-content-between align-items-center border-0 border-bottom py-3"
                      >
                        <div className="d-flex align-items-center gap-2">
                          <i className="fas fa-diagram-project text-muted"></i>
                          <span className="fw-semibold text-capitalize">{project.title}</span>
                        </div>
                        <span className={getStatusBadgeClass(status)}>
                          {status}
                        </span>
                      </li>
                    );
                  })
                ) : (
                  <li className="list-group-item px-0 py-3 text-muted">
                    No projects found
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3">Recent Tasks</h6>
              <ul className="list-group list-group-flush">
                {recentTasks.length > 0 ? (
                  recentTasks.map((task, i) => {
                    const status = getTaskStatus(task);
                    return (
                      <li 
                        key={task._id || i} 
                        className="list-group-item px-0 d-flex justify-content-between align-items-center border-0 border-bottom py-3"
                      >
                        <div>
                          <p className="fw-semibold mb-0 text-capitalize">{task.title}</p>
                          <small className="text-muted">
                            Assigned to: {task.assignedTo?.name || 'Unassigned'}
                          </small>
                        </div>
                        <span className={getStatusBadgeClass(status)}>
                          {status}
                        </span>
                      </li>
                    );
                  })
                ) : (
                  <li className="list-group-item px-0 py-3 text-muted">
                    No tasks found
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;