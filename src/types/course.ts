// ===== Course =====
export type CourseStatus = "draft" | "pending" | "published" | "archived";

export interface Course {
    id: number;
    teacher_id: number;
    title: string;
    description: string;
    verified: boolean;
    price: number;
    is_free: boolean;
    cover_image_url: string | null;
    status: CourseStatus;
    total_lessons: number;
    created_at: string;
}

// ===== API response wrapper (khuyên dùng) =====
export interface ApiResponse<T> {
    data: T;
    message?: string;
}
