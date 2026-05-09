function FlaggedRecordsTable({ records, summary }) {
    return (
        <section className="rounded-lg border border-white/10 bg-white/[0.02] p-5">
            <div className="flex items-center justify-between">
                <p className="text-xs text-white/40 uppercase tracking-wide">Flagged records</p>
                {summary && (
                    <p className="text-xs text-white/30">
                        {summary.flaggedRows} of {summary.totalRows} rows
                    </p>
                )}
            </div>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="border-b border-white/[0.08] text-white/35">
                        <tr>
                            <th className="py-3 pr-4 text-xs font-medium">Row</th>
                            <th className="py-3 pr-4 text-xs font-medium">Issue</th>
                            <th className="py-3 text-xs font-medium">Fields</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-white/60">
                        {records.length > 0 ? records.map((record) => (
                            <tr key={`${record.rowNumber}-${record.issues.map(i => i.field).join('-')}`}>
                                <td className="py-3 pr-4 text-white/80">{record.rowNumber}</td>
                                <td className="py-3 pr-4">{record.issues.map(i => i.message).join(' ')}</td>
                                <td className="py-3 text-red-400/80">{record.issues.map(i => i.field).join(', ')}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td className="py-6 text-center text-xs text-white/30" colSpan="3">
                                    No flagged records.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default FlaggedRecordsTable