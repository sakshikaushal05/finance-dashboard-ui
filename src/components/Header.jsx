const Header = ({ role, setRole }) => {
    return (
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                        Dashboard Overview
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                        Finance Dashboard
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm text-gray-500">
                        Track your income, expenses, spending patterns, and key financial
                        insights in one place.
                    </p>
                </div>

                <div className="flex items-center gap-3 self-start rounded-2xl bg-gray-50 px-4 py-3 ring-1 ring-gray-200">
                    <label className="text-sm font-medium text-gray-600">Role</label>

                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none"
                    >
                        <option value="viewer">Viewer</option>
                        <option value="admin">Admin</option>
                    </select>

                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            role === "admin"
                                ? "bg-green-100 text-green-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                    >
                        {role === "admin" ? "Full Access" : "Read Only"}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Header;