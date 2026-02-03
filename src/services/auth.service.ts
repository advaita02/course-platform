import { apiFetch } from "@/lib/fetcher";
import { User } from "@/types/course";

export const authService = {
    getMe(): Promise<User> {
        return apiFetch<User>("/api/auth/me");
    },

    login(role: "admin" | "employee" | "teacher" | "student"): Promise<User> {
        return apiFetch<User>("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ role }),
        });
    },

    logout(): Promise<void> {
        return apiFetch<void>("/api/auth/logout", {
            method: "POST",
        });
    },
};
