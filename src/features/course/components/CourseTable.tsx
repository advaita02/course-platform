"use client";

import Image from "next/image";
import Link from "next/link";
import CourseStatusBadge from "./CourseStatusBadge";
import CoursePriceBadge from "./CoursePriceBadge";

import { MoreHorizontal } from "lucide-react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { Course } from "@/types/course";

interface CourseTableProps {
    courses: Course[];
}

export default function CourseTable({ courses }: CourseTableProps) {
    const courseId = "123"; // mock
    return (
        <div className="rounded-lg border bg-background">
            <Table>
                <TableHeader>
                    <TableRow className="text-center">
                        <TableHead>Image</TableHead>
                        <TableHead>Course Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created At</TableHead>
                        <TableHead className="w-[60px]" />
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {courses.map((course) => (
                        <TableRow key={course.id} className="hover:bg-muted/50">
                            <TableCell>
                                <a
                                    href={course.cover_image_url}
                                    target="_blank"
                                >
                                    <div className="relative h-12 w-12 overflow-hidden rounded-md bg-muted">
                                        {course.cover_image_url && (
                                            <Image
                                                src={course.cover_image_url}
                                                alt={course.title}
                                                fill
                                                sizes="48px"
                                                className="object-cover"
                                            />
                                        )}
                                    </div>
                                </a>
                            </TableCell>

                            <TableCell className="font-medium">
                                {course.title}
                            </TableCell>

                            <TableCell>{course.description}</TableCell>

                            <TableCell className="max-w-xs">
                                <p className="line-clamp-2 text-sm text-muted-foreground">
                                    <CoursePriceBadge
                                        isFree={course.is_free}
                                        price={course.price}
                                    />
                                </p>
                            </TableCell>

                            <TableCell className="text-sm text-muted-foreground">
                                {new Date(
                                    course.created_at,
                                ).toLocaleDateString()}
                            </TableCell>

                            <TableCell>
                                <CourseStatusBadge status={course.status} />
                            </TableCell>

                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href={`/admin/courses/${courseId}/edit`}
                                            >
                                                Edit
                                            </Link>
                                        </DropdownMenuItem>

                                        <DropdownMenuItem
                                            className="text-destructive"
                                            onClick={() => {
                                                console.log(
                                                    "Delete course",
                                                    courseId,
                                                );
                                            }}
                                        >
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
