function ParseSummaryCard({ summary }) {
    return (
        <section className="rounded-lg border border-white/10 bg-white/[0.02] p-5">
            <p className="text-xs text-white/40 uppercase tracking-wide">Parse summary</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <SummaryItem label="File" value={summary.fileName || "None"} />
                <SummaryItem label="Type" value={summary.fileType || "—"} />
                <SummaryItem label="Total rows" value={summary.totalRows ?? summary.rowCount ?? 0} />
                <SummaryItem label="Clean" value={summary.cleanRows ?? 0} highlight />
                <SummaryItem label="Flagged" value={summary.flaggedRows ?? 0} warn={summary.flaggedRows > 0} />
            </div>
            {summary.message && (
                <p className="mt-4 text-xs text-white/40">{summary.message}</p>
            )}
        </section>
    )
}

function SummaryItem({ label, value, highlight, warn }) {
    return (
        <div className="rounded-md border border-white/[0.08] bg-black/30 p-3">
            <p className="text-xs text-white/35">{label}</p>
            <p className={`mt-1 truncate text-sm font-medium ${
                highlight ? 'text-[#ffed00]' : warn ? 'text-red-400' : 'text-white/80'
            }`}>
                {value}
            </p>
        </div>
    )
}

export default ParseSummaryCard