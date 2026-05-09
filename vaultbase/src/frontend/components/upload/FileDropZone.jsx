function FileDropZone({ error, fileName, isParsing, onFileSelect }) {
    function handleDrop(e) {
        e.preventDefault();
        onFileSelect(e.dataTransfer.files?.[0]);
    }

    return (
        <section
            className="rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-10 text-center transition hover:border-white/30"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
        >
            <input
                className="sr-only"
                type="file"
                id="spreadsheetUpload"
                accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onChange={(e) => onFileSelect(e.target.files?.[0])}
            />
            <label className="cursor-pointer flex flex-col items-center gap-3" htmlFor="spreadsheetUpload">
                <p className="text-sm font-medium text-white/70">Drop a CSV or XLSX file here</p>
                <p className="text-xs text-white/30">or</p>
                <span className="inline-flex rounded-md border border-white/20 px-4 py-2 text-xs text-white/50 transition hover:border-[#ffed00] hover:text-[#ffed00]">
                    Choose file
                </span>
            </label>
            {fileName && (
                <p className="mt-4 text-xs text-white/40">
                    {isParsing ? "Reading" : "Selected"}: <span className="text-white/70">{fileName}</span>
                </p>
            )}
            {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
        </section>
    )
}

export default FileDropZone