function AdminContactForm() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
                <label className="text-xs text-white/45" htmlFor="adminName">Admin name</label>
                <input
                    className="h-10 rounded-md border border-white/15 bg-white/[0.03] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ffed00]"
                    type="text"
                    id="adminName"
                    name="adminName"
                    placeholder="John Doe"
                    required
                />
            </div>
            <div className="flex flex-col gap-1.5">
                <label className="text-xs text-white/45" htmlFor="adminEmail">Admin email</label>
                <input
                    className="h-10 rounded-md border border-white/15 bg-white/[0.03] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ffed00]"
                    type="email"
                    id="adminEmail"
                    name="adminEmail"
                    placeholder="john@school.edu"
                    required
                />
            </div>
        </div>
    )
}

export default AdminContactForm