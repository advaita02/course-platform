import { LoginPayload, LoginResponse } from "../types/auth.types";

export async function loginApi(payload: LoginPayload): Promise<LoginResponse> {
    const res = await fetch("/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        throw new Error("Invalid credentials");
    }

    return res.json();
}