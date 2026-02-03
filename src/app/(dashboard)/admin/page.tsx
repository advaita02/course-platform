export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            {/* Page title */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Admin Dashboard
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Overview of system status and key metrics
                </p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="text-sm text-gray-500">
                        Total Courses
                    </div>
                    <div className="mt-2 text-3xl font-semibold text-gray-900">
                        12
                    </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="text-sm text-gray-500">
                        Total Users
                    </div>
                    <div className="mt-2 text-3xl font-semibold text-gray-900">
                        320
                    </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="text-sm text-gray-500">
                        Revenue (This Month)
                    </div>
                    <div className="mt-2 text-3xl font-semibold text-gray-900">
                        $2,450
                    </div>
                </div>
            </div>

            {/* Placeholder for future sections */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                    Recent Activity
                </h2>
                <p className="text-sm text-gray-500">
                    This section will show recent courses, users, or payments
                    once backend APIs are connected.
                </p>
            </div>
        </div>
    );
}
