import SidebarUser from "@/components/layout/SidebarUser";

export default function SidebarDemoPage() {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Fake sidebar */}
            <aside className="flex w-64 flex-col bg-white border-r">
                <div className="p-4 font-semibold">
                    Sidebar Demo
                </div>

                <div className="flex-1" />

                <SidebarUser />
            </aside>

            {/* Fake main content */}
            <main className="flex-1 p-8">
                <h1 className="text-2xl font-bold">
                    Demo Area
                </h1>
                <p className="mt-2 text-muted-foreground">
                    Page này chỉ dùng để xem giao diện SidebarUser.
                </p>
            </main>
        </div>
    );
}