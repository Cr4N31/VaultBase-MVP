function DataTypeSelector(){
    return(
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#ffed00]" htmlFor="dataType">Primary data type</label>
            <input
                className="h-10 rounded-md border border-white/20 bg-white/[0.03] px-3 text-white outline-none transition placeholder:text-white/35 hover:border-[#ffed00]/70 focus:border-[#ffed00] focus:ring-1 focus:ring-[#ffed00]"
                type="text"
                id="dataType"
                name="primaryDataType"
                placeholder="e.g Student record, Results, Hospital records etc."
                required
            />
        </div>
    )
}

export default DataTypeSelector
