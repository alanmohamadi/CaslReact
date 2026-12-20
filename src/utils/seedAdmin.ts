const adminUser = {
    id: 1,
    name: "admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
    loggedIn: false,
    createdAt: new Date().toISOString(),
};

export function createAdminUser() {
    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    const adminExists = users.some(
        (user: any) => user.role === "admin"
    );

    if (!adminExists) {
        localStorage.setItem(
            "users",
            JSON.stringify([...users, adminUser])
        );
    }
}