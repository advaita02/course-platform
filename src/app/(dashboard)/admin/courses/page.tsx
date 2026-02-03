import Link from "next/link"
import { Button } from "@/components/ui/button"
import CourseTable from "@/features/course/components/CourseTable"
import { mockCourses } from "@/features/course/data/mock-course"

export default function CoursesPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          Course List
        </h1>

        <Button asChild>
          <Link href="/admin/courses/new">
            Add new course
          </Link>
        </Button>
      </div>

      <CourseTable courses={mockCourses} />
    </div>
  )
}
