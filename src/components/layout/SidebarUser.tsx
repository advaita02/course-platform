import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";

export default function SidebarUser() {
    const user = {
        fullName: "Admin User",
        email: "admin@example.com",
        initials: "AD",
    };
    return (
        <div className="mt-auto">
            {/* <Separator className="mb-4" /> */}

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        className="w-full justify-start gap-3 p-3"
                    >
                        <Avatar className="h-8 w-8">
                            <AvatarFallback>{user.initials}</AvatarFallback>
                        </Avatar>

                        <div className="flex flex-col items-start text-left">
                            <span className="text-sm font-medium">
                                {user.fullName}
                            </span>

                            <span className="text-xs text-muted-foreground">
                                {user.email}
                            </span>
                        </div>
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56 mb-3">
                    <DropdownMenuItem>Edit profile</DropdownMenuItem>

                    <Separator className="mb-1 mt-2" />
                    <DropdownMenuItem className="text-destructive">
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
