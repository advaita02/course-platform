import { Badge } from "@/components/ui/badge";

interface Props {
    isFree: boolean;
    price: number;
}

export default function CoursePriceBadge({ isFree, price }: Props) {
    if (isFree) {
        return (
            <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                Free
            </Badge>
        );
    }

    return <Badge className="outline">${price}</Badge>;
}
