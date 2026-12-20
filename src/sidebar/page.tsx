
import { Link } from "react-router-dom";
import { useAbility } from "@casl/react";

export default function Sidebar() {

    const ability = useAbility();

    return (
        <aside className="w-64 min-h-screen bg-[#1e454c] text-white p-5">

            <h2 className="text-xl font-bold mb-8 text-center">
                My Dashboard
            </h2>

            <nav className="flex flex-col gap-4">

                {ability.can("read", "Dashboard") && (
                    <Link to="/">
                        داشبورد
                    </Link>
                )}

                {ability.can("read", "UserManagement") && (
                    <Link to="/users">
                        مدیریت کاربران
                    </Link>
                )}

                {ability.can("read", "Reports") && (
                    <Link to="/reports">
                        گزارش‌ها
                    </Link>
                )}

            </nav>

            <button
                onClick={() => {
                    localStorage.removeItem("user");
                    window.location.href = "/Login";
                }}
                className="mt-10 bg-red-500 p-2 rounded w-full"
            >
                خروج از حساب
            </button>

        </aside>
    );
}



