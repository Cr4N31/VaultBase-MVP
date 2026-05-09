import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import commitRecords from '../api/commitRecords'
import ParseSummaryCard from '../components/upload/ParseSummaryCard'
import FlaggedRecordsTable from '../components/upload/FlaggedRecordsTable'
import Footer from '../components/shared/Footer'
import { useState } from 'react'

function PreCommitSummaryPage() {
    const location = useLocation()
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [isCommitting, setIsCommitting] = useState(false)
    const organization = location.state?.organization
    const uploadResult = location.state?.uploadResult

    if (!uploadResult) {
        return <Navigate to="/upload" replace state={{ organization }} />
    }

    async function handleCommit() {
        setError("")
        setIsCommitting(true)
        try {
            const result = await commitRecords({
                orgId: organization?.orgId,
                records: uploadResult.cleanRecords,
            })
            navigate('/storage/confirm', {
                state: {
                    commitResult: {
                        orgId: organization?.orgId,
                        orgName: organization?.orgName,
                        ...result,
                    }
                },
            })
        } catch (commitError) {
            setError(commitError.message)
        } finally {
            setIsCommitting(false)
        }
    }

    return (
        <main className="min-h-screen bg-black px-4 py-10 text-white" data-aos="fade-up">
            <div className="mx-auto grid max-w-5xl gap-5">
                <div>
                    <p className="text-xs text-white/40 uppercase tracking-wide">Pre-commit review</p>
                    <h1 className="mt-2 text-2xl font-medium text-white/80">Clean records ready to commit</h1>
                    {organization && (
                        <p className="mt-1 text-xs text-white/35">
                            {organization.orgName} · {organization.orgId}
                        </p>
                    )}
                </div>

                <ParseSummaryCard summary={uploadResult.summary} />

                <section className="rounded-lg border border-white/10 bg-white/[0.02] p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs text-white/40 uppercase tracking-wide">Clean records</p>
                        <p className="text-xs text-white/30">{uploadResult.cleanRecords.length} ready</p>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="border-b border-white/[0.08] text-white/35">
                                <tr>
                                    {['Name','Student ID','Class','Subject','Score','Grade','Term','Session'].map(h => (
                                        <th key={h} className="py-3 pr-4 text-xs font-medium last:pr-0">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.06] text-white/60">
                                {uploadResult.cleanRecords.map((record) => (
                                    <tr key={`${record.studentId}-${record.subject}-${record.term}-${record.session}`}>
                                        <td className="py-3 pr-4 text-white/80">{record.name}</td>
                                        <td className="py-3 pr-4">{record.studentId}</td>
                                        <td className="py-3 pr-4">{record.className}</td>
                                        <td className="py-3 pr-4">{record.subject}</td>
                                        <td className="py-3 pr-4">{record.score}</td>
                                        <td className="py-3 pr-4">{record.grade}</td>
                                        <td className="py-3 pr-4">{record.term}</td>
                                        <td className="py-3">{record.session}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <FlaggedRecordsTable records={uploadResult.flaggedRecords} summary={uploadResult.summary} />

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Link
                        className="rounded-md border border-white/15 px-5 py-2.5 text-center text-xs text-white/50 transition hover:border-white/30 hover:text-white/70"
                        to="/flagged-records"
                        state={{ organization, uploadResult }}
                    >
                        Review flagged records
                    </Link>
                    <button
                        className="rounded-md border border-[#ffed00] px-5 py-2.5 text-xs font-medium text-[#ffed00] transition hover:bg-[#ffed00]/[0.06] disabled:cursor-not-allowed disabled:border-white/15 disabled:text-white/25"
                        type="button"
                        disabled={uploadResult.cleanRecords.length === 0 || isCommitting}
                        onClick={handleCommit}
                    >
                        {isCommitting ? "Committing..." : "Commit clean records"}
                    </button>
                </div>
                {error && <p className="text-right text-xs text-red-400">{error}</p>}
            </div>
            <Footer />
        </main>
    )
}

export default PreCommitSummaryPage