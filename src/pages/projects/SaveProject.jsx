import { useState, useEffect, useContext, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import Select from "react-select";
import api from "../../api/interceptor";
import { ProjectContext } from "../../context/ProjectContext";
import { FaFileAlt, FaTrashAlt } from "react-icons/fa";
import AlertMessage from "./ProjectAlert";

export default function SaveProject() {
  const { addProject, editProject, deleteDoc, dispatch } = useContext(ProjectContext);
  const { id } = useParams();
  const fileRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    client: null,
    manager: null,
    deadline: "",
    status: "pending",
  });

  const [formError, setFormError] = useState({});
  const [clients, setClients] = useState([]);
  const [managers, setManagers] = useState([]);
  const [projectDocs, setProjectDocs] = useState([]);
  const [clientSearch, setClientSearch] = useState("");
  const [managerSearch, setManagerSearch] = useState("");
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingManagers, setLoadingManagers] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (selected, name) => {
    setFormData({ ...formData, [name]: selected });
  };

  const fetchProject = async (id) => {
    try {
      const { data } = await api.get(`project/${id}`);
      const project = data.data;
      setProjectDocs(project.docs);
      setFormData({
        title: project.title,
        description: project.description,
        client: project.clientInfo
          ? { value: project.clientInfo._id, label: project.clientInfo.name }
          : null,
        manager: project.managerInfo
          ? { value: project.managerInfo._id, label: project.managerInfo.name }
          : null,
        deadline: project.deadline ? project.deadline.split("T")[0] : "",
        status: project.status,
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
    if (!formData.client) { errors.client = "Client is required"; isValid = false; }
    if (!formData.manager) { errors.manager = "Manager is required"; isValid = false; }
    if (!formData.deadline.trim()) { errors.deadline = "Deadline is required"; isValid = false; }
    if (!formData.description.trim()) { errors.description = "Description is required"; isValid = false; }

    setFormError(errors);
    if (!isValid) return;

    const payload = new FormData();
    payload.append("title", formData.title);
    payload.append("description", formData.description);
    payload.append("client", formData.client?.value);
    payload.append("manager", formData.manager?.value);
    payload.append("deadline", formData.deadline);
    payload.append("status", formData.status);

    if (formData.docs) {
      for (let i = 0; i < formData.docs.length; i++) {
        payload.append("docs", formData.docs[i]);
      }
    }

    if (id) {
      await editProject(payload, id);
    } else {
      await addProject(payload);
      setFormData({ title: "", description: "", client: null, manager: null, deadline: "", status: "pending" });
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  const fetchClients = async (search = "") => {
    try {
      setLoadingClients(true);
      const { data } = await api.get(`user/search/${search}?role=client`);
      setClients(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingClients(false);
    }
  };

  const fetchManagers = async (search) => {
    if (!search) return;
    try {
      setLoadingManagers(true);
      const { data } = await api.get(`user/search/${search}?role=manager`);
      setManagers(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingManagers(false);
    }
  };

  useEffect(() => {
    if (!clientSearch.trim()) return;
    const timer = setTimeout(() => fetchClients(clientSearch), 500);
    return () => clearTimeout(timer);
  }, [clientSearch]);

  useEffect(() => {
    if (!managerSearch.trim()) { setManagers([]); return; }
    const timer = setTimeout(() => fetchManagers(managerSearch), 500);
    return () => clearTimeout(timer);
  }, [managerSearch]);

  const handleRemoveDoc = (project_id, public_id) => {
    if (!window.confirm("Remove this document?")) return;
    setProjectDocs((prev) => prev.filter((f) => f.public_id !== public_id));
    deleteDoc(project_id, public_id);
  };

  useEffect(() => { if (id) fetchProject(id); }, [id]);
  useEffect(() => { dispatch({ type: "CLEAR_PROJECT_MESSAGE" }); }, [dispatch]);

  return (
    <div className="container py-4">
      <AlertMessage />

      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="fw-bold mb-0">{id ? "Edit Project" : "New Project"}</h4>
          <p className="text-muted small mb-0">
            {id ? "Update the project details below" : "Fill in the details to create a project"}
          </p>
        </div>
        <Link to="/projects" className="btn btn-outline-secondary rounded-3 px-3">
          ← Back to Projects
        </Link>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              {/* Title */}
              <div className="col-12">
                <label className="form-label fw-semibold">Project Title</label>
                <input
                  type="text"
                  className={`form-control rounded-3 ${formError.title ? "is-invalid" : ""}`}
                  name="title"
                  value={formData.title}
                  placeholder="Enter project title"
                  onChange={handleChange}
                />
                {formError.title && <div className="invalid-feedback">{formError.title}</div>}
              </div>

              {/* Client */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Client</label>
                <Select
                  options={clients}
                  value={formData.client}
                  onChange={(s) => handleSelectChange(s, "client")}
                  onInputChange={(v) => setClientSearch(v)}
                  isLoading={loadingClients}
                  placeholder="Search client..."
                  isClearable
                  classNamePrefix="react-select"
                />
                {formError.client && <div className="text-danger small mt-1">{formError.client}</div>}
              </div>

              {/* Manager */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Manager</label>
                <Select
                  options={managers}
                  value={formData.manager}
                  onChange={(s) => handleSelectChange(s, "manager")}
                  onInputChange={(v) => setManagerSearch(v)}
                  isLoading={loadingManagers}
                  placeholder="Search manager..."
                  isClearable
                  classNamePrefix="react-select"
                />
                {formError.manager && <div className="text-danger small mt-1">{formError.manager}</div>}
              </div>

              {/* Deadline */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Deadline</label>
                <input
                  type="date"
                  className={`form-control rounded-3 ${formError.deadline ? "is-invalid" : ""}`}
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                />
                {formError.deadline && <div className="invalid-feedback">{formError.deadline}</div>}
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
                  <option value="pending">Pending</option>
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
                  placeholder="Describe the project..."
                  value={formData.description}
                  onChange={handleChange}
                />
                {formError.description && <div className="invalid-feedback">{formError.description}</div>}
              </div>

              {/* File Upload */}
              <div className="col-12">
                <label className="form-label fw-semibold">Attach Files</label>
                <input
                  type="file"
                  name="docs"
                  className="form-control rounded-3"
                  multiple
                  ref={fileRef}
                  onChange={(e) => setFormData({ ...formData, docs: e.target.files })}
                />
              </div>

              {/* Uploaded Docs */}
              {projectDocs?.length > 0 && (
                <div className="col-12">
                  <label className="form-label fw-semibold">Uploaded Documents</label>
                  <ul className="list-group rounded-3">
                    {projectDocs.map((file) => (
                      <li
                        key={file.public_id}
                        className="list-group-item d-flex justify-content-between align-items-center border-0 border-bottom py-3"
                      >
                        
                         <a href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-decoration-none d-flex align-items-center gap-2 text-primary"
                        >
                          <FaFileAlt />
                          <span className="small fw-semibold">{file.name}</span>
                        </a>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger rounded-3"
                          onClick={() => handleRemoveDoc(id, file.public_id)}
                        >
                          <FaTrashAlt />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Divider + Submit */}
              <div className="col-12">
                <hr className="mt-2 mb-3" />
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary rounded-3 px-4">
                    {id ? "Update Project" : "Save Project"}
                  </button>
                  <Link to="/projects" className="btn btn-outline-secondary rounded-3 px-4">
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