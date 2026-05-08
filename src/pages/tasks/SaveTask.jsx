import React, { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import Select from "react-select";
import api from "../../api/interceptor";
import { TaskContext } from "../../context/TaskContext";
import TaskAlert from "./TaskAlert";

export default function SaveTask() {
  const { addTask, editTask, dispatch } = useContext(TaskContext);
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    project: null,
    assignedTo: null,
    dueDate: "",
    status: "todo",
  });

  const [formError, setFormError] = useState({});
  const [devs, setDevs] = useState([]);
  const [projects, setProjects] = useState([]);
  const [devSearch, setDevSearch] = useState("");
  const [projectSearch, setProjectSearch] = useState("");
  const [loadingDevs, setLoadingDevs] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (selected, name) => {
    setFormData({ ...formData, [name]: selected });
  };

  const fetchTask = async (id) => {
    try {
      const { data } = await api.get(`task/${id}`);
      const task = data.data;
      setFormData({
        title: task.title,
        description: task.description,
        project: task.project?.length
          ? { value: task.project[0]._id, label: task.project[0].title }
          : null,
        assignedTo: task.developer
          ? { value: task.developer[0]._id, label: task.developer[0].name }
          : null,
        dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
        status: task.status,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let errors = {};
    let isValid = true;

    if (!formData.title.trim()) { errors.title = "Title is required"; isValid = false; }
    if (!formData.project) { errors.project = "Project is required"; isValid = false; }
    if (!formData.assignedTo) { errors.assignedTo = "Assigned to is required"; isValid = false; }
    if (!formData.dueDate.trim()) { errors.dueDate = "Due date is required"; isValid = false; }
    if (!formData.description.trim()) { errors.description = "Description is required"; isValid = false; }

    setFormError(errors);
    if (!isValid) return;

    const payload = {
      ...formData,
      project: formData.project?.value,
      assignedTo: formData.assignedTo?.value,
    };

    if (id) {
      await editTask(id, payload);
    } else {
      await addTask(payload);
      setFormData({
        title: "",
        description: "",
        project: null,
        assignedTo: null,
        dueDate: "",
        status: "todo",
      });
    }
  };

  const fetchDevs = async (search = "") => {
    try {
      setLoadingDevs(true);
      const { data } = await api.get(`user/search/${search}?role=developer`);
      setDevs(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingDevs(false);
    }
  };

  const fetchProjects = async (search) => {
    if (!search) return;
    try {
      setLoadingProjects(true);
      const { data } = await api.get(`project/search/${search}`);
      setProjects(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    if (!devSearch.trim()) return;
    const timer = setTimeout(() => fetchDevs(devSearch), 500);
    return () => clearTimeout(timer);
  }, [devSearch]);

  useEffect(() => {
    if (!projectSearch.trim()) { setProjects([]); return; }
    const timer = setTimeout(() => fetchProjects(projectSearch), 500);
    return () => clearTimeout(timer);
  }, [projectSearch]);

  useEffect(() => { if (id) fetchTask(id); }, [id]);
  useEffect(() => { dispatch({ type: "CLEAR_TASK_MESSAGE" }); }, [dispatch]);

  return (
    <div className="container py-4">
      <TaskAlert />

      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="fw-bold mb-0">{id ? "Edit Task" : "New Task"}</h4>
          <p className="text-muted small mb-0">
            {id ? "Update the task details below" : "Fill in the details to create a task"}
          </p>
        </div>
        <Link to="/tasks" className="btn btn-outline-secondary rounded-3 px-3">
          ← Back to Tasks
        </Link>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              {/* Title */}
              <div className="col-12">
                <label className="form-label fw-semibold">Task Title</label>
                <input
                  type="text"
                  className={`form-control rounded-3 ${formError.title ? "is-invalid" : ""}`}
                  name="title"
                  placeholder="Enter task title"
                  value={formData.title}
                  onChange={handleChange}
                />
                {formError.title && <div className="invalid-feedback">{formError.title}</div>}
              </div>

              {/* Assigned To */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Assigned To</label>
                <Select
                  options={devs}
                  value={formData.assignedTo}
                  onChange={(s) => handleSelectChange(s, "assignedTo")}
                  onInputChange={(v) => setDevSearch(v)}
                  isLoading={loadingDevs}
                  placeholder="Search developer..."
                  isClearable
                  classNamePrefix="react-select"
                />
                {formError.assignedTo && (
                  <div className="text-danger small mt-1">{formError.assignedTo}</div>
                )}
              </div>

              {/* Project */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Project</label>
                <Select
                  options={projects}
                  value={formData.project}
                  onChange={(s) => handleSelectChange(s, "project")}
                  onInputChange={(v) => setProjectSearch(v)}
                  isLoading={loadingProjects}
                  placeholder="Search project..."
                  isClearable
                  classNamePrefix="react-select"
                />
                {formError.project && (
                  <div className="text-danger small mt-1">{formError.project}</div>
                )}
              </div>

              {/* Due Date */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Due Date</label>
                <input
                  type="date"
                  className={`form-control rounded-3 ${formError.dueDate ? "is-invalid" : ""}`}
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                />
                {formError.dueDate && <div className="invalid-feedback">{formError.dueDate}</div>}
              </div>

              {/* Status */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-select rounded-3"
                >
                  <option value="">Select status</option>
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="on-hold">On Hold</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {/* Description */}
              <div className="col-12">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  name="description"
                  className={`form-control rounded-3 ${formError.description ? "is-invalid" : ""}`}
                  rows="4"
                  placeholder="Describe the task..."
                  value={formData.description}
                  onChange={handleChange}
                />
                {formError.description && (
                  <div className="invalid-feedback">{formError.description}</div>
                )}
              </div>

              {/* Submit */}
              <div className="col-12">
                <hr className="mt-2 mb-3" />
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary rounded-3 px-4">
                    {id ? "Update Task" : "Save Task"}
                  </button>
                  <Link to="/tasks" className="btn btn-outline-secondary rounded-3 px-4">
                    Cancel
                  </Link>
                </div>
              </div>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
}