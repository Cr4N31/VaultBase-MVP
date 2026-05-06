function OrgTypeSelector({ orgTypes, selectedOrgType, onOrgTypeChange }){
    return(
        <div className="flex flex-col gap-1.5">
            <p className="text-sm font-medium text-[#ffed00]">Organization type</p>
            <div className="flex flex-wrap gap-2">
                {orgTypes.map((type) => (
                    <label className="cursor-pointer" key={type}>
                        <input
                            className="sr-only peer"
                            type="radio"
                            name="orgType"
                            value={type}
                            checked={selectedOrgType === type}
                            onChange={(e) => onOrgTypeChange(e.target.value)}
                            required
                        />
                        <span className="inline-flex rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-white/70 transition hover:border-[#ffed00] hover:text-[#ffed00] peer-checked:border-[#ffed00] peer-checked:text-[#ffed00] peer-focus-visible:ring-1 peer-focus-visible:ring-[#ffed00]">
                            {type}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    )
}

export default OrgTypeSelector
