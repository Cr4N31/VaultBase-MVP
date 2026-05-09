function DataTypeSelector() {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs text-white/45">Primary data type</label>
            <div className="flex h-10 items-center gap-2 rounded-md border border-white/[0.08] bg-white/[0.02] px-3">
                <span className="text-sm text-white/40">Student Records</span>
                <span className="rounded px-1.5 py-0.5 text-[10px] font-medium"
                      style={{ background: 'rgba(212,188,0,0.1)', color: '#a89600' }}>
                    MVP
                </span>
            </div>
            <input type="hidden" name="primaryDataType" value="Student Records" />
        </div>
    )
}

export default DataTypeSelector