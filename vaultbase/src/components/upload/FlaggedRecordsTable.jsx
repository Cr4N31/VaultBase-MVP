function FlaggedRecordsTable({ records, summary }) {
    return (
        <section className="rounded-lg border border-white/10 bg-white/[0.03] p-5" data-aos="fade-up">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">Flagged Records</h2>
                {summary && (
                    <p className="text-sm text-white/55">
                        {summary.flaggedRows} flagged of {summary.totalRows} rows
                    </p>
                )}
            </div>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="border-b border-white/10 text-white/45">
                        <tr>
                            <th className="py-3 pr-4 font-medium">Row</th>
                            <th className="py-3 pr-4 font-medium">Issue</th>
                            <th className="py-3 font-medium">Fields</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-white/75">
                        {records.length > 0 ? records.map((record) => (
                            <tr key={`${record.rowNumber}-${record.issues.map((issue) => issue.field).join("-")}`}>
                                <td className="py-3 pr-4 text-white">{record.rowNumber}</td>
                                <td className="py-3 pr-4">{record.issues.map((issue) => issue.message).join(" ")}</td>
                                <td className="py-3 text-red-300">{record.issues.map((issue) => issue.field).join(", ")}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td className="py-6 text-center text-white/45" colSpan="3">No flagged records yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default FlaggedRecordsTable
