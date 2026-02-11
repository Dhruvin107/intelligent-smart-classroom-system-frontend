import React from "react";
import "../../styles/auth/ChooseRole.css";
import { useNavigate } from "react-router-dom";

const ChooseRole = () => {
    const navigate = useNavigate();

    const roles = [
        { name: "Admin (HOD)", icon: "🏢", route: "/admin-hod" },
        { name: "Faculty", icon: "👨‍🏫", route: "/faculty" },
        { name: "Maintenance Staff", icon: "🔧", route: "/maintenance-staff" },
        { name: "Student", icon: "🎓", route: "/student" },
    ];

    const handleRoleClick = (role) => {
        navigate(role.route);
    };

    return (
        <div className="role-container">
            {/* Header */}
            <div className="role-header">
                <h1>Select Your Role</h1>
                <p>Choose your role to continue</p>
            </div>

            {/* Role Cards */}
            <div className="role-grid">
                {roles.map((role, index) => (
                    <div
                        key={index}
                        className="role-card"
                        onClick={() => handleRoleClick(role)}
                    >
                        <div className="role-icon">{role.icon}</div>
                        <h2>{role.name}</h2>
                    </div>
                ))}
            </div>

            {/* Back to Login */}
            <div className="role-footer">
                <p>
                    Already have an account? <a href="/">Login</a>
                </p>
            </div>
        </div>
    );
};

export default ChooseRole;
