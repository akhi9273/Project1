
import { Outlet } from "react-router";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

// Main application layout
function AppLayout() {
    return (
        <div className="min-h-screen bg-slate-50 md:flex">

            {/* Sidebar component */}
            <Sidebar />

            {/* Main content area */}
            <div className="min-w-0 flex-1">

                {/* Navbar component */}
                <Navbar />

                {/* Dynamic page content */}
                <main className="p-5 md:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default AppLayout;
