import { Navigate, Outlet } from "react-router-dom";

const ParticipantRoute = () => {
    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (user.role !== "participant") {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

export default ParticipantRoute;