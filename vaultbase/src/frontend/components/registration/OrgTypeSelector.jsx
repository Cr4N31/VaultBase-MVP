function OrgTypeSelector({ orgTypes, selectedOrgType, onOrgTypeChange }) {
    return (
        <div className="flex flex-col gap-1.5">
            <p className="text-xs text-white/45">Organization type</p>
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
                        <span className="inline-flex rounded-md border border-white/15 px-4 py-2 text-xs text-white/50 transition hover:border-white/30 hover:text-white/70 peer-checked:border-[#ffed00] peer-checked:text-[#ffed00] peer-checked:bg-[#ffed00]/[0.06]">
                            {type}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    )
}

export default OrgTypeSelector