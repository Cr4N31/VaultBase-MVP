function ParseSummaryCard({ summary }) {
    return (
        <section className="rounded-lg border border-white/10 bg-white/[0.03] p-5" data-aos="fade-up">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">Parse Summary</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
                <SummaryItem label="File" value={summary.fileName || "None"} />
                <SummaryItem label="Type" value={summary.fileType || "-"} />
                <SummaryItem label="Rows" value={summary.totalRows ?? summary.rowCount ?? 0} />
                <SummaryItem label="Clean" value={summary.cleanRows ?? 0} />
                <SummaryItem label="Flagged" value={summary.flaggedRows ?? 0} />
            </div>
            {summary.message && <p className="mt-4 text-sm text-white/55">{summary.message}</p>}
        </section>
    )
}

function SummaryItem({ label, value }) {
    return (
        <div className="rounded-md border border-white/10 bg-black/40 p-3">
            <p className="text-xs text-white/45">{label}</p>
            <p className="mt-1 truncate text-sm font-medium text-white">{value}</p>
        </div>
    )
}

export default ParseSummaryCard
