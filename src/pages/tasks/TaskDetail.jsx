import { useEffect, useContext, useState } from "react"
import { TaskContext } from "../../context/TaskContext";
import { AuthContext } from "../../context/AuthContext";
import { useParams, Link } from "react-router-dom";
import { FaCalendarAlt, FaFileAlt, FaProjectDiagram, FaUser, FaTrash } from "react-icons/fa";

function TaskDetail() {
    const { state, getTask, addComment, deleteComment } = useContext(TaskContext);
    const { state: userAuth } = useContext(AuthContext);
    const [text, setText] = useState("");
    const { id } = useParams();

    useEffect(() => {
        getTask(id);
    }, [id,getTask]);

    const detail = state.taskDetail;

    const getStatusBadge = (status) => {
        const map = {
            active: "success",
            pending: "warning",
            completed: "primary",
            cancelled: "danger",
        };
        return map[status?.toLowerCase()] || "secondary";
    };

    if (state.taskLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!detail) {
        return (
            <div className="container py-5 text-center text-muted">
                <i className="bi bi-folder-x fs-1"></i>
                <p className="mt-2">No task data found.</p>
            </div>
        );
    }

    const handleSubmit = async () => {
        if (!text.trim()) return;

        await addComment(id, text);
        getTask(id);
        setText("");
    };

    const handleDelete = (commentId) => {
        if(!window.confirm("Are you sure want to delete this comment?")) return;
        deleteComment(id, commentId);
    };

    const formatTime = (iso) =>
        new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

    return (
        <div className="container py-5">

            {/* Back Button */}
            <Link to="/tasks" className="btn btn-outline-secondary btn-sm mb-4">
                ← Back to Tasks
            </Link>

            {/* Header Card */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                    <div className="d-flex align-items-start justify-content-between flex-wrap gap-3">
                        <div>
                            <h2 className="fw-bold mb-1 text-capitalize">{detail.title}</h2>
                        </div>
                        <span className={`badge bg-${getStatusBadge(detail.status)} rounded-pill px-3 py-2 fs-6 text-capitalize`}>
                            {detail.status}
                        </span>
                    </div>
                    <div>
                        <hr className="my-3" />
                        <p className="text-muted mb-0">{detail.description}</p>
                    </div>
                </div>
            </div>

            {/* Info Cards Row */}
            <div className="row g-3 mb-4">

                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaUser size={12}/> 
                                Developer
                            </p>
                            <p className="fw-semibold mb-0">{detail.developer[0]?.name}</p>
                        </div>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaProjectDiagram size={12}/> Project</p>
                            <p className="fw-semibold mb-0">{detail.project[0]?.title}</p>
                        </div>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaCalendarAlt size={12}/> Deadline</p>
                            <p className="fw-semibold mb-0">{detail.dueDate?.split("T")[0]}</p>
                        </div>
                    </div>
                </div>

                <div className="col-6 col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-3">
                            <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                                <FaFileAlt size={12}/> Created</p>
                            <p className="fw-semibold mb-0">{detail.createdAt?.split("T")[0]}</p>
                        </div>
                    </div>
                </div>

            </div>

            {/* ===== Status Summary Section ===== */}
            <div className="my-4">
                <div className="row g-3">
                    {detail?.statusSummary && detail?.statusSummary?.length > 0 ? (
                        detail?.statusSummary?.map((summary) => (
                            <div key={summary?.status} className="col-6 col-md-3">
                                <div className="card border-0 shadow-sm rounded-4 h-100">
                                    <div className="card-body p-3">
                                        <p className="text-muted small fw-semibold text-uppercase mb-2 text-capitalize">
                                            {summary?.status}
                                        </p>
                                        <p className="fw-semibold mb-0 fs-5">
                                            {(summary?.totalMinutes / (60 * 24)).toFixed(2)}d
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-muted small py-3 mb-0">
                            No status summary available.
                        </p>
                    )}
                </div>
            </div>

            {/* ===== Comments Section ===== */}
            <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                    {/* Header */}
                    <div className="d-flex align-items-center gap-2 mb-4">
                        <h5 className="fw-bold mb-0">Comments</h5>
                        {state?.taskDetail?.comments?.length > 0 && (
                            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-2 py-1 small fw-semibold">
                                {state?.taskDetail?.comments?.length}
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
                    {state?.taskDetail?.comments?.length === 0 ? (
                        <p className="text-center text-muted small py-3 mb-0">
                            No comments yet. Be the first to comment!
                        </p>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {state?.taskDetail?.comments?.length > 0 && state?.taskDetail?.comments?.map(comment => (
                                <div key={comment?._id} className="d-flex gap-3">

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
                                        {console.log(userAuth?.user.data.id, comment?.user?._id)}
                                        <div className="d-flex gap-3 mt-1 ps-1">
                                            <button
                                                className="btn btn-link text-danger p-0 text-decoration-none d-flex align-items-center gap-1"
                                                style={{ fontSize: "0.75rem" }}
                                                onClick={() => handleDelete(comment._id)}
                                            >
                                                {comment?.user?._id === userAuth?.user?.data?.id && <> <FaTrash size={10} /> Delete </>}
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}

                </div>
            </div>

            {/* ===== Status Logs Section ===== */}
            <div className="card border-0 shadow-sm rounded-4 mt-4">
                <div className="card-body p-4">
                    {/* Header */}
                    <div className="d-flex align-items-center gap-2 mb-4">
                    <h5 className="fw-bold mb-0">Status Logs</h5>
                    {detail?.statusLogs?.length > 0 && (
                        <span className="badge bg-info bg-opacity-10 text-info rounded-pill px-2 py-1 small fw-semibold">
                        {detail?.statusLogs?.length}
                        </span>
                    )}
                    </div>

                    {/* Empty State */}
                    {detail?.statusLogs?.length === 0 ? (
                    <p className="text-center text-muted small py-3 mb-0">
                        No status logs yet.
                    </p>
                    ) : (
                    <div className="d-flex flex-column gap-3">
                        {detail?.statusLogs?.map((log, index) => (
                        <div key={log?._id} className="border-start border-3 border-info ps-3 py-2">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                                <span className={`badge bg-${getStatusBadge(log?.status)} rounded-pill px-2 py-1 small fw-semibold text-capitalize`}>
                                {log?.status}
                                </span>
                            </div>
                            <span className="text-muted small">
                                {formatTime(log?.startedAt)}
                            </span>
                            </div>

                            <div className="row g-2 small">
                            <div className="col-6">
                                <p className="text-muted mb-1">
                                <strong>Duration:</strong>
                                </p>
                                <p className="mb-0">
                                {log?.durationInHours > 0
                                    ? `${log?.durationInHours.toFixed(2)}h`
                                    : `${log?.durationInMinutes.toFixed(2)}m`}
                                </p>
                            </div>
                            <div className="col-6">
                                <p className="text-muted mb-1">
                                <strong>User:</strong>
                                </p>
                                <p className="mb-0">{log?.user?.name}</p>
                            </div>
                            </div>

                            {log?.endedAt && (
                            <p className="text-muted small mt-2 mb-0">
                                Ended: {formatTime(log?.endedAt)}
                            </p>
                            )}
                        </div>
                        ))}
                    </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TaskDetail;