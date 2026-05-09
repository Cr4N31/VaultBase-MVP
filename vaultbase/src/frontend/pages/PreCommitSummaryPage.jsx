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

            console.log('Commit successful:', result)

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
        <main className="min-h-screen bg-black px-4 py-10 text-white">
            <div className="mx-auto grid max-w-5xl gap-5">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">Pre-commit review</p>
                    <h1 className="mt-2 text-3xl font-bold text-white/80">Clean records ready to commit</h1>
                    {organization && (
                        <p className="mt-2 text-sm text-white/55">
                            Organization: <span className="text-[#ffed00]">{organization.orgName}</span> ({organization.orgId})
                        </p>
                    )}
                </div>

                <ParseSummaryCard summary={uploadResult.summary} />

                <section className="rounded-lg border border-white/10 bg-white/[0.03] p-5" data-aos="fade-up">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <h2 className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">Clean Records</h2>
                        <p className="text-sm text-white/55">{uploadResult.cleanRecords.length} records ready</p>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="border-b border-white/10 text-white/45">
                                <tr>
                                    <th className="py-3 pr-4 font-medium">Name</th>
                                    <th className="py-3 pr-4 font-medium">Student ID</th>
                                    <th className="py-3 pr-4 font-medium">Class</th>
                                    <th className="py-3 pr-4 font-medium">Subject</th>
                                    <th className="py-3 pr-4 font-medium">Score</th>
                                    <th className="py-3 pr-4 font-medium">Grade</th>
                                    <th className="py-3 pr-4 font-medium">Term</th>
                                    <th className="py-3 font-medium">Session</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-white/75">
                                {uploadResult.cleanRecords.map((record) => (
                                    <tr key={`${record.studentId}-${record.subject}-${record.term}-${record.session}`}>
                                        <td className="py-3 pr-4 text-white">{record.name}</td>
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
                        className="rounded-md border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white/70 transition hover:border-[#ffed00]/50 hover:text-[#ffed00]"
                        to="/flagged-records"
                        state={{ organization, uploadResult }}
                    >
                        Review flagged records
                    </Link>
                    <button
                        className="rounded-md border border-[#ffed00] px-5 py-3 text-sm font-semibold text-[#ffed00] transition hover:border-[#ffed00]/40 hover:text-[#ffed00]/50 disabled:cursor-not-allowed disabled:border-white/15 disabled:text-white/25"
                        type="button"
                        disabled={uploadResult.cleanRecords.length === 0 || isCommitting}
                        onClick={handleCommit}
                    >
                        {isCommitting ? "Committing..." : "Commit clean records"}
                    </button>
                </div>
                {error && <p className="text-right text-sm text-red-300">{error}</p>}
            </div>
            <Footer />
        </main>
    )
}

export default PreCommitSummaryPage
