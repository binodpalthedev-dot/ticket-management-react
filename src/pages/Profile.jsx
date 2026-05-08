import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { UserContext } from "../context/UserContext";
import { Link } from "react-router-dom";
import api from "../api/interceptor";
import UserAlert from "./users/UserAlert";
import NoImage from "../components/NoImage";

const Profile = () => {
    const { state } = useContext(AuthContext);
    const { editUser } = useContext(UserContext);

    const [formData, setFormData] = useState({
        id:"",
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "",
        status: "",
        avatar: null,
    });

    const [formError, setFormError] = useState({});
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [existingAvatar, setExistingAvatar] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle avatar upload with preview
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
        // Validate file type
        if (!file.type.startsWith("image/")) {
            setFormError((prev) => ({ ...prev, avatar: "Please select an image file" }));
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            setFormError((prev) => ({ ...prev, avatar: "Image size should be less than 5MB" }));
            return;
        }

        setFormError((prev) => {
            const newErrors = { ...prev };
            delete newErrors.avatar;
            return newErrors;
        });

        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatarPreview(reader.result);
            setFormData((prev) => ({ ...prev, avatar: file }));
        };
        reader.readAsDataURL(file);
        }
    };

    // Remove avatar
    const handleRemoveAvatar = () => {
        setAvatarPreview(null);
        setExistingAvatar(null);
        setFormData((prev) => ({ ...prev, avatar: null }));
        const fileInput = document.getElementById("avatarInput");
        if (fileInput) fileInput.value = "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let errors = {};
        let isValid = true;

        if (!formData.name.trim()) {
        errors.name = "Name is required";
        isValid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errors.email = "Please enter a valid email address";
        isValid = false;
        }

        if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
        errors.phone = "Please enter a valid phone number";
        isValid = false;
        }

        if (!formData.role.trim()) {
        errors.role = "Role is required";
        isValid = false;
        }

        if (!formData.status.trim()) {
        errors.status = "Status is required";
        isValid = false;
        }

        setFormError(errors);
        if (!isValid) return;

        const submitData = new FormData();

        submitData.append("name", formData.name);
        submitData.append("email", formData.email);
        submitData.append("phone", formData.phone);
        submitData.append("role", formData.role);
        submitData.append("status", formData.status);

        if (formData.password && formData.password.trim()) {
        submitData.append("password", formData.password);
        }

        if (formData.avatar) {
        submitData.append("avatar", formData.avatar);
        }

        await editUser(formData.id, submitData);
    };

    const fetchUser = async (id) => {
        try {
        const { data } = await api.get(`user/${id}`);
        const user = data?.data;
        if (user) {
            setFormData({
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                password: "",
                role: user.role,
                status: user.status,
                avatar: null,
            });
            // Set existing avatar if available
            if (user.avatar) {
                setExistingAvatar(user.avatar.url);
            }
        }
        } catch (error) {
        console.error(error);
        }
    };

    useEffect(() => {
        if(state.user?.data?.id) {
            fetchUser(state.user?.data?.id)
        }
    },[state.user?.data?.id])

    return (
        <div className="container py-4">
        <UserAlert />

        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-4">
            <div>
            <h4 className="fw-bold mb-0">{"Edit Profile"}</h4>
            <p className="text-muted small mb-0">
                {"Update details below"}
            </p>
            </div>
            <Link to="/users" className="btn btn-outline-secondary rounded-3 px-3">
            ← Back to Users
            </Link>
        </div>

        {/* Form Card */}
        <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
                <div className="row g-3">

                {/* Avatar Section */}
                <div className="col-12">
                    <div className="d-flex align-items-end gap-4">
                    {/* Avatar Preview */}
                    <div className="position-relative">
                        <div
                        className="rounded-circle overflow-hidden bg-light d-flex align-items-center justify-content-center"
                        style={{ width: "120px", height: "120px" }}
                        >
                        {avatarPreview ? (
                            <img src={avatarPreview} alt="Preview" className="w-100 h-100 object-fit-cover" />
                        ) : existingAvatar ? (
                            <img src={existingAvatar} alt="Current" className="w-100 h-100 object-fit-cover" />
                        ) : (
                            <div className="text-center text-muted">
                                <NoImage/>
                            </div>
                        )}
                        </div>
                    </div>

                    {/* Upload Controls */}
                    <div className="flex-grow-1">
                        <label className="form-label fw-semibold mb-2">Profile Picture</label>
                        <div className="d-flex gap-2">
                        <input
                            type="file"
                            id="avatarInput"
                            className="d-none"
                            accept="image/*"
                            onChange={handleAvatarChange}
                        />
                        <button
                            type="button"
                            className="btn btn-outline-primary rounded-3"
                            onClick={() => document.getElementById("avatarInput").click()}
                        >
                            <span>📤 Upload Photo</span>
                        </button>
                        {(avatarPreview || existingAvatar) && (
                            <button
                            type="button"
                            className="btn btn-outline-danger rounded-3"
                            onClick={handleRemoveAvatar}
                            >
                            🗑️ Remove
                            </button>
                        )}
                        </div>
                        {formError.avatar && (
                        <div className="text-danger small mt-2">{formError.avatar}</div>
                        )}
                        <p className="text-muted small mt-2 mb-0">
                        Supported formats: JPG, PNG, GIF • Max size: 5MB
                        </p>
                    </div>
                    </div>
                    <hr className="mt-4 mb-4" />
                </div>

                {/* Name */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input
                    type="text"
                    className={`form-control rounded-3 ${formError.name ? "is-invalid" : ""}`}
                    placeholder="Enter full name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    />
                    {formError.name && <div className="invalid-feedback">{formError.name}</div>}
                </div>

                {/* Email */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input
                    type="email"
                    className={`form-control rounded-3 ${formError.email ? "is-invalid" : ""}`}
                    placeholder="Enter email address"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    />
                    {formError.email && <div className="invalid-feedback">{formError.email}</div>}
                </div>

                {/* Phone */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <input
                    type="number"
                    className={`form-control rounded-3 ${formError.phone ? "is-invalid" : ""}`}
                    placeholder="Enter phone number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    />
                    {formError.phone && <div className="invalid-feedback">{formError.phone}</div>}
                </div>

                {/* Password */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">
                    Password
                    {<span className="text-muted fw-normal ms-1 small">(leave blank to keep current)</span>}
                    </label>
                    <input
                    type="password"
                    className={`form-control rounded-3 ${formError.password ? "is-invalid" : ""}`}
                    placeholder={"Leave blank to keep current"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    />
                    {formError.password && <div className="invalid-feedback">{formError.password}</div>}
                </div>

                {/* Role */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Role</label>
                    <select
                    name="role"
                    className={`form-select rounded-3 ${formError.role ? "is-invalid" : ""}`}
                    onChange={handleChange}
                    value={formData.role}
                    >
                    <option value="">Select role</option>
                    <option value="client">Client</option>
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                    <option value="developer">Developer</option>
                    </select>
                    {formError.role && <div className="invalid-feedback">{formError.role}</div>}
                </div>

                {/* Status */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                    name="status"
                    className={`form-select rounded-3 ${formError.status ? "is-invalid" : ""}`}
                    onChange={handleChange}
                    value={formData.status}
                    >
                    <option value="">Select status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    </select>
                    {formError.status && <div className="invalid-feedback">{formError.status}</div>}
                </div>

                {/* Submit */}
                <div className="col-12">
                    <hr className="mt-2 mb-3" />
                    <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary rounded-3 px-4">
                        {"Save Changes"}
                    </button>
                    <Link to="/users" className="btn btn-outline-secondary rounded-3 px-4">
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
};

export default Profile;