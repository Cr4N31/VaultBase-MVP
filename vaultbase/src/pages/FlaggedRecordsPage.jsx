import { Link, Navigate, useLocation } from 'react-router-dom'
import FlaggedRecordsTable from '../components/upload/FlaggedRecordsTable'
import ParseSummaryCard from '../components/upload/ParseSummaryCard'

function FlaggedRecordsPage() {
    const location = useLocation()
    const organization = location.state?.organization
    const uploadResult = location.state?.uploadResult

    if (!uploadResult) {
        return <Navigate to="/upload" replace state={{ organization }} />
    }

    return (
        <main className="min-h-screen bg-black px-4 py-10 text-white">
            <div className="mx-auto grid max-w-5xl gap-5">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">Review needed</p>
                    <h1 className="mt-2 text-3xl font-bold text-white/80">Flagged records</h1>
                    {organization && (
                        <p className="mt-2 text-sm text-white/55">
                            Organization: <span className="text-[#ffed00]">{organization.orgName}</span> ({organization.orgId})
                        </p>
                    )}
                </div>

                <ParseSummaryCard summary={uploadResult.summary} />
                <FlaggedRecordsTable records={uploadResult.flaggedRecords} summary={uploadResult.summary} />

                <section className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">Raw flagged data</h2>
                    <div className="mt-4 grid gap-3">
                        {uploadResult.flaggedRecords.length > 0 ? uploadResult.flaggedRecords.map((record) => (
                            <div className="rounded-md border border-white/10 bg-black/40 p-4" key={record.rowNumber}>
                                <p className="text-sm font-semibold text-white">Row {record.rowNumber}</p>
                                <p className="mt-1 text-sm text-red-300">
                                    {record.issues.map((issue) => issue.message).join(" ")}
                                </p>
                                <pre className="mt-3 overflow-x-auto text-xs text-white/55">
                                    {JSON.stringify(record.rawRecord, null, 2)}
                                </pre>
                            </div>
                        )) : (
                            <p className="text-sm text-white/55">No flagged records were returned by the parser.</p>
                        )}
                    </div>
                </section>

                <div className="flex justify-end">
                    <Link
                        className="rounded-md border border-[#ffed00] px-5 py-3 text-sm font-semibold text-[#ffed00] transition hover:border-[#ffed00]/40 hover:text-[#ffed00]/50"
                        to="/pre-commit-summary"
                        state={{ organization, uploadResult }}
                    >
                        Back to summary
                    </Link>
                </div>
            </div>
        </main>
    )
}

export default FlaggedRecordsPage
