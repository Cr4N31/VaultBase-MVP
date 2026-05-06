function OrgTypeSelector({ orgTypes }){
    return(
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#ffed00]" htmlFor="orgType">Organization type</label>
            <div className="flex flex-wrap gap-2">
                {orgTypes.map((type) => (
                    <button className="rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-white/70 transition hover:border-[#ffed00] hover:text-[#ffed00] focus:outline-none focus:ring-1 focus:ring-[#ffed00]" key={type} type="button">{type}</button> 
                ))}
            </div>
        </div>
    )
}

export default OrgTypeSelector
