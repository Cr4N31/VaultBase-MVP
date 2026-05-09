function AdminContactForm(){
    return(
        <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex flex-1 flex-col gap-1.5">
                <label className="text-sm font-medium text-[#ffed00]" htmlFor="adminName">Admin name</label>
                <input className="h-10 rounded-md border border-white/20 bg-white/[0.03] px-3 text-white outline-none transition placeholder:text-white/35 hover:border-[#ffed00]/70 focus:border-[#ffed00] focus:ring-1 focus:ring-[#ffed00]"
                        type="text" 
                        id="adminName" 
                        name="adminName" 
                        placeholder='e.g John doe'
                        required />
            </div>
            <div className="flex flex-1 flex-col gap-1.5">
                <label className="text-sm font-medium text-[#ffed00]" htmlFor="adminEmail">Admin email</label>
                <input className="h-10 rounded-md border border-white/20 bg-white/[0.03] px-3 text-white outline-none transition placeholder:text-white/35 hover:border-[#ffed00]/70 focus:border-[#ffed00] focus:ring-1 focus:ring-[#ffed00]" 
                        type="email" 
                        id="adminEmail" 
                        name="adminEmail" 
                        placeholder="e.g example@email.com"
                        required />   
            </div>
        </div>
    )
}
export default AdminContactForm