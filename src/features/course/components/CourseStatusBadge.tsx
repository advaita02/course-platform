import { Badge } from "@/components/ui/badge";
import { CourseStatus } from "@/types/course";

interface Props {
    status: CourseStatus;
}

export default function CourseStatusBadge({ status }: Props) {
    switch (status) {
        case "published":
            return (
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    Published
                </Badge>
            );
        case "pending":
            return (
                <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                    Pending
                </Badge>
            );
        case "draft":
            return <Badge variant="secondary">Draft</Badge>;
        default:
            return null;
    }
}
