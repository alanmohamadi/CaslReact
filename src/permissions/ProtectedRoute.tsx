import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAbility } from "@casl/react";

interface ProtectedRouteProps {
    subject: string;
    children: ReactNode;
}

export default function ProtectedRoute({
    subject,
    children
}: ProtectedRouteProps) {

    const ability = useAbility();

    const currentUser = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    // اگر کاربر وارد نشده بود اینو میده بهم
    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    // اگه کاربر دسرسی نداشت اینو میده بهم
    if (!ability.can("read", subject)) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}
