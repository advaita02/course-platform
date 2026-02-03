import type { ReactNode } from "react";
import SideBar from "@/components/layout/SideBar";
import Header from "@/components/layout/Header";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <div className="min-h-screen flex bg-gray-100">
                <SideBar />
                {/* Main area */}
                <div className="flex-1 flex flex-col">
                    <Header />
                    <main className="flex-1 p-6">{children}</main>
                </div>
                {/* <Footer /> */}
            </div>
        </>
    );
}