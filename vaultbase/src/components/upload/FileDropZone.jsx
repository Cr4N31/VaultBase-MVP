function FileDropZone({ error, fileName, isParsing, onFileSelect }) {
    function handleDrop(e) {
        e.preventDefault();
        onFileSelect(e.dataTransfer.files?.[0]);
    }

    return (
        <section
            className="rounded-lg border border-dashed border-[#ffed00]/35 bg-white/[0.03] p-8 text-center transition hover:border-[#ffed00]/70"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            data-aos="fade-up"
        >
            <input
                className="sr-only"
                type="file"
                id="spreadsheetUpload"
                accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onChange={(e) => onFileSelect(e.target.files?.[0])}
            />
            <label className="cursor-pointer" htmlFor="spreadsheetUpload">
                <span className="block text-lg font-semibold text-white">Upload spreadsheet</span>
                <span className="mt-2 block text-sm text-white/55">Drop a CSV or XLSX file here, or click to browse.</span>
                <span className="mt-5 inline-flex rounded-md border border-[#ffed00] px-4 py-2 text-sm font-semibold text-[#ffed00] transition hover:border-[#ffed00]/50 hover:text-[#ffed00]/60">
                    Choose file
                </span>
            </label>
            {fileName && <p className="mt-4 text-sm text-white/70">{isParsing ? "Reading" : "Selected"}: {fileName}</p>}
            {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
        </section>
    )
}

export default FileDropZone
