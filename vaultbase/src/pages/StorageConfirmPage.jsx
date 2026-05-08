import { useLocation, useNavigate } from 'react-router-dom'
import { useRef } from 'react'

export default function StorageConfirmPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const receiptRef = useRef()

  const { orgId, orgName, committedCount, committedAt, encryptionStatus } = 
    location.state?.commitResult || {}

  const formattedDate = committedAt
    ? new Date(committedAt).toLocaleString('en-GB', { timeZone: 'Africa/Lagos' })
    : 'N/A'

  function downloadReceipt() {
    const receipt = `
VAULTBASE — STORAGE RECEIPT
============================
Organization: ${orgName}
Organization ID: ${orgId}
Records Committed: ${committedCount}
Timestamp: ${formattedDate} (WAT)
Encryption: ${encryptionStatus}
============================
This receipt confirms that your data has been 
encrypted and stored securely in the VaultBase 
system. No VaultBase staff member can view or 
edit this data.
    `.trim()

    const blob = new Blob([receipt], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `vaultbase-receipt-${orgId}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">
          Storage confirmed
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white/80">
          Data encrypted and stored
        </h1>

        <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.03] p-6 space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Organization</span>
            <span className="text-[#ffed00]">{orgName}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Organization ID</span>
            <span className="font-mono">{orgId}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Records committed</span>
            <span className="font-bold text-white">{committedCount}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Timestamp (WAT)</span>
            <span className="font-mono">{formattedDate}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Encryption</span>
            <span className="text-emerald-400">{encryptionStatus}</span>
          </div>
          <div className="pt-2 border-t border-white/10 text-xs text-white/30 text-center">
            No VaultBase staff member can view or edit this data.
          </div>
        </div>

        <div className="mt-6 flex gap-3 justify-end">
          <button
            onClick={downloadReceipt}
            className="rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white/70 hover:border-[#ffed00]/50 hover:text-[#ffed00] transition"
          >
            Download receipt
          </button>
          <button
            onClick={() => navigate('/upload', { state: { organization: { orgId, orgName } } })}
            className="rounded-md border border-[#ffed00] px-5 py-3 text-sm font-semibold text-[#ffed00] hover:border-[#ffed00]/40 hover:text-[#ffed00]/50 transition"
          >
            Upload more records
          </button>
        </div>
      </div>
    </main>
  )
}