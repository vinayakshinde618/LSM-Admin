import { Navigate } from "react-router-dom";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const PrivateRoute = ({ children }) => {
    const authUser = localStorage.getItem("authUser");

    if (!authUser) {
        return <Navigate to="/login" replace />;
    }

    const loginTime = localStorage.getItem("loginTime");
    if (!loginTime || Date.now() - Number(loginTime) > ONE_DAY_MS) {
        localStorage.clear();
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default PrivateRoute;
