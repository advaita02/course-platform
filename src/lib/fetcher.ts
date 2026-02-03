import { ApiResponse } from "@/types/course";

const API_BASE_URL = ""; // dùng relative path cho Next.js

export async function apiFetch<T>(
    url: string,
    options?: RequestInit,
): Promise<T> {
    const res = await fetch(API_BASE_URL + url, {
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...(options?.headers || {}),
        },
        ...options,
    });

    if (!res.ok) {
        const errorBody = await res.json().catch(() => ({}));
        throw new Error(errorBody.message || "API Error");
    }

    const json: ApiResponse<T> = await res.json();
    return json.data;
}
