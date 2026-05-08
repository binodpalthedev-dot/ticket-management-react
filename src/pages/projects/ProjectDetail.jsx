import { useEffect, useContext, useState, useCallback } from "react"
import { ProjectContext } from "../../context/ProjectContext";
import { AuthContext } from "../../context/AuthContext";
import { useParams, Link } from "react-router-dom";
import { FaCalendarAlt, FaUser, FaTrash } from "react-icons/fa";

function ProjectDetail() {
    const { state, getProject, addComment, deleteComment } = useContext(ProjectContext);
    const { state: userAuth } = useContext(AuthContext);
    const { id } = useParams();

    const [text, setText] = useState("");

    const getStatusBadge = (status) => {
        const map = {
            active: "success",
            pending: "warning",
            completed: "primary",
            cancelled: "danger",
        };
        return map[status?.toLowerCase()] || "secondary";
    };

    const handleSubmit = async () => {
        if (!text.trim()) return;

        await addComment(id, text);
        getProject(id);
        setText("");
    };

    const handleDelete = useCallback((commentId) => {
        if (!window.confirm("Are you sure want to delete this comment?")) return;
        deleteComment(id, commentId);
        getProject(id);
    }, [id, deleteComment, getProject]);

    const formatTime = (iso) =>
        new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

    // Get current user ID directly from context - no need for useState
    let currentUserId = userAuth?.user?.data?.id;

    useEffect(() => {
        getProject(id);
    }, [id, getProject]);

    if (state.projectLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!state.projectDetail) {
        return (
            <div className="container py-5 text-center text-muted">
                <i className="bi bi-folder-x fs-1"></i>
                <p className="mt-2">No project data found.</p>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Back Button */}
            <Link to="/projects" className="btn btn-outline-secondary btn-sm mb-4">
                ← Back to Projects
            </Link>

            {/* Header Card */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                    <div className="d-flex align-items-start justify-content-between flex-wrap gap-3">
                        <div>
                            <h2 className="fw-bold mb-1 text-capitalize">{state.projectDetail.title}</h2>
                        </div>
                        <span className={`badge bg-${getStatusBadge(state.projectDetail.status)} rounded-pill px-3 py-2 fs-6 text-capitalize`}>
                            {state.projectDetail.status}
                        </span>
                    </div>
                    <div>
                        <hr className="my-3" />
                        <p className="text-muted mb-0">{state.projectDetail.description}</p>
                    </div>
                </div>
            </div>

            {/* Info Cards Row */}
            <div className="row g-3 mb-4">
                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaUser size={12} />
                                Developer
                            </p>
                            <p className="fw-semibold mb-0">{state.projectDetail.managerInfo?.name}</p>
                        </div>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaUser size={12} />
                                Client
                            </p>
                            <p className="fw-semibold mb-0">{state.projectDetail.clientInfo?.name}</p>
                        </div>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaCalendarAlt size={12} />
                                Deadline
                            </p>
                            <p className="mb-0 fw-semibold">
                                {state.projectDetail.deadline
                                    ? new Date(state.projectDetail.deadline).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
                                    : <span className="text-muted fst-italic fw-normal">—</span>
                                }
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaCalendarAlt size={12} />
                                Created
                            </p>
                            <p className="fw-semibold mb-0">{state.projectDetail.createdAt?.split("T")[0]}</p>
                        </div>
                    </div>
                </div>

            </div>

            {/* ===== Comments Section ===== */}
            <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                    {/* Header */}
                    <div className="d-flex align-items-center gap-2 mb-4">
                        <h5 className="fw-bold mb-0">Comments</h5>
                        {state?.projectDetail?.comments?.length > 0 && (
                            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-2 py-1 small fw-semibold">
                                {state?.projectDetail?.comments?.length}
                            </span>
                        )}
                    </div>

                    {/* Compose Box */}
                    <div className="mb-4">
                        <textarea
                            className="form-control border-0 bg-body-tertiary rounded-3 mb-2"
                            rows={2}
                            placeholder={"Write a comment..."}
                            value={text}
                            onChange={e => setText(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSubmit())}
                        />
                        <div className="d-flex justify-content-end">
                            <button
                                className="btn btn-primary btn-sm rounded-pill px-4"
                                onClick={handleSubmit}
                                disabled={!text.trim()}
                            >
                                {"Post Comment"}
                            </button>
                        </div>
                    </div>

                    {/* Empty State */}
                    {state?.projectDetail?.comments?.length === 0 ? (
                        <p className="text-center text-muted small py-3 mb-0">
                            No comments yet. Be the first to comment!
                        </p>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {state?.projectDetail?.comments?.map(comment => (
                                <div key={comment._id} className="d-flex gap-3">

                                    {/* Avatar */}
                                    <div
                                        className="rounded-circle bg-primary bg-opacity-10 text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                                        style={{ width: 38, height: 38, fontSize: "0.85rem" }}
                                    >
                                        {comment?.user?.name?.charAt(0)?.toUpperCase()}
                                    </div>

                                    <div className="flex-grow-1">
                                        {/* Bubble */}
                                        <div className="bg-body-tertiary rounded-3 px-3 py-2">
                                            <div className="d-flex justify-content-between align-items-center mb-1">
                                                <span className="fw-semibold small">{comment?.user?.name?.toUpperCase()}</span>
                                                <span className="text-muted" style={{ fontSize: "0.72rem" }}>
                                                    {formatTime(comment.createdAt)}
                                                </span>
                                            </div>
                                            <p className="mb-0 small">{comment.message}</p>
                                        </div>

                                        {/* Actions */}
                                        <div className="d-flex gap-3 mt-1 ps-1">
                                            
                                            {currentUserId && console.log(`This is ${currentUserId} and ${comment.user._id}`)}
                                            {currentUserId && currentUserId === comment?.user?._id && (
                                                <button
                                                    className="btn btn-link text-danger p-0 text-decoration-none d-flex align-items-center gap-1"
                                                    style={{ fontSize: "0.75rem" }}
                                                    onClick={() => handleDelete(comment._id)}
                                                >
                                                    <FaTrash size={10} /> Delete
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}

                </div>
            </div>

        </div>
    );
}

export default ProjectDetail;