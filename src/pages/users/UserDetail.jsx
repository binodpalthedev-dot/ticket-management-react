import { useEffect, useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { useParams, Link } from "react-router-dom";
import {
    FaEnvelope,
    FaPhone,
    FaShieldAlt,
    FaClock,
    FaArrowLeft,
    FaUserCircle,
} from "react-icons/fa";

const STATUS_CONFIG = {
    active:   { badge: "success", label: "Active"   },
    inactive: { badge: "danger",  label: "Inactive" },
};

const ROLE_CONFIG = {
    admin:     { badge: "danger",  label: "Admin"     },
    manager:   { badge: "primary", label: "Manager"   },
    developer: { badge: "warning", label: "Developer" },
    client:    { badge: "info",    label: "Client"    },
};

function StatusBadge({ status }) {
    const config = STATUS_CONFIG[status?.toLowerCase()] || { badge: "secondary", label: status };
    return (
        <span className={`badge bg-${config.badge} bg-opacity-10 text-${config.badge} border border-${config.badge} border-opacity-25 rounded-pill px-3 py-2`}>
            {config.label}
        </span>
    );
}

function RoleBadge({ role }) {
    const config = ROLE_CONFIG[role?.toLowerCase()] || { badge: "secondary", label: role };
    return (
        <span className={`badge bg-${config.badge} bg-opacity-10 text-${config.badge} border border-${config.badge} border-opacity-25 rounded-pill px-3 py-2`}>
            {config.label}
        </span>
    );
}

function InfoCard({ icon, label, value }) {
    return (
        <div className="card border-0 bg-body-tertiary rounded-4 h-100">
            <div className="card-body p-3">
                <p className="text-muted small fw-semibold text-uppercase mb-2 d-flex align-items-center gap-1">
                    {icon}
                    {label}
                </p>
                <p className="mb-0 fw-semibold">
                    {value || <span className="text-muted fst-italic fw-normal">—</span>}
                </p>
            </div>
        </div>
    );
}

function SkeletonLoader() {
    return (
        <div className="container py-5 placeholder-glow">
            <div className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-body p-4">
                    <span className="placeholder col-12 rounded-3 d-block" style={{height: 60}}></span>
                </div>
            </div>
            <div className="row g-3">
                {[1,2,3,4].map(i => (
                    <div key={i} className="col-6 col-md-3">
                        <span className="placeholder col-12 rounded-4 d-block" style={{height: 80}}></span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function formatDate(iso) {
    if (!iso) return null;
    return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function UserDetail() {
    const { state, getUser } = useContext(UserContext);
    const { id } = useParams();

    useEffect(() => {
        getUser(id);
    }, [id, getUser]);

    const detail = state.userDetail;

    if (state.userLoading) return <SkeletonLoader />;

    if (!detail) {
        return (
            <div className="container py-5 d-flex flex-column justify-content-center align-items-center text-center min-vh-50">
                <FaUserCircle size={48} className="text-muted opacity-25 mb-3" />
                <h5 className="fw-semibold text-muted mb-1">User not found</h5>
                <p className="text-muted small mb-4">This user may have been deleted or doesn't exist.</p>
                <Link to="/users" className="btn btn-outline-secondary btn-sm rounded-pill px-4">
                    ← Back to Users
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Back */}
            <Link to="/users" className="btn btn-link text-muted text-decoration-none d-inline-flex align-items-center gap-2 mb-4 p-0 small">
                <FaArrowLeft size={13} />
                Back to Users
            </Link>

            {/* Header */}
            <div className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-body p-4">
                    <div className="d-flex align-items-center gap-3 flex-wrap">

                        {/* Avatar */}
                        {detail.avatar?.url ? (
                            <img
                                src={detail.avatar.url}
                                alt={detail.name}
                                className="rounded-circle object-fit-cover flex-shrink-0"
                                width={64}
                                height={64}
                            />
                        ) : (
                            <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: 64, height: 64 }}>
                                <span className="fw-bold text-primary fs-4 text-uppercase">
                                    {detail.name?.charAt(0)}
                                </span>
                            </div>
                        )}

                        {/* Name + Badges */}
                        <div className="flex-grow-1">
                            <h2 className="fw-bold mb-2 text-capitalize fs-4">
                                {detail.name}
                            </h2>
                            <div className="d-flex align-items-center gap-2 flex-wrap">
                                <RoleBadge role={detail.role} />
                                <StatusBadge status={detail.status} />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Info Grid */}
            <div className="row g-3">
                <div className="col-6 col-md-3">
                    <InfoCard icon={<FaEnvelope size={11} />} label="Email" value={detail.email} />
                </div>
                <div className="col-6 col-md-3">
                    <InfoCard icon={<FaPhone size={11} />} label="Phone" value={detail.phone} />
                </div>
                <div className="col-6 col-md-3">
                    <InfoCard icon={<FaShieldAlt size={11} />} label="Role" value={<span className="text-capitalize">{detail.role}</span>} />
                </div>
                <div className="col-6 col-md-3">
                    <InfoCard icon={<FaClock size={11} />} label="Joined" value={formatDate(detail.createdAt)} />
                </div>
            </div>

        </div>
    );
}

export default UserDetail;
