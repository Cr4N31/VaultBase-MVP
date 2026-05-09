import { useState } from 'react'
import { searchOrg } from '../api/searchOrg'
import Footer from '../components/shared/Footer'

function PublicSearchPage() {
    const [query, setQuery] = useState('')
    const [result, setResult] = useState(null)
    const [isSearching, setIsSearching] = useState(false)
    const [error, setError] = useState('')

    async function handleSearch(e) {
        e.preventDefault()
        if (!query.trim()) return

        setError('')
        setResult(null)
        setIsSearching(true)

        try {
            const data = await searchOrg(query.trim())
            setResult(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setIsSearching(false)
        }
    }

    return (
        <main className="min-h-screen bg-black px-4 py-10 text-white">
            <div className="mx-auto max-w-xl flex flex-col gap-8">

                <div className="flex flex-col gap-1">
                    <p className="text-xs text-white/40">CRAN<span className="text-[#ffed00]">3</span></p>
                    <p className="text-2xl font-medium text-[#ffed00]">VaultBase</p>
                    <p className="mt-1 text-xs text-white/35">
                        Search to verify if an organization is registered and secured.
                    </p>
                </div>

                <form onSubmit={handleSearch} className="flex gap-2">
                    <input
                        className="h-10 flex-1 rounded-md border border-white/15 bg-white/[0.03] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ffed00]"
                        type="text"
                        placeholder="Enter organization name"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value)
                            setResult(null)
                            setError('')
                        }}
                    />
                    <button
                        className="h-10 rounded-md border border-[#ffed00] px-5 text-xs font-medium text-[#ffed00] transition hover:bg-[#ffed00]/[0.06] disabled:cursor-not-allowed disabled:border-white/15 disabled:text-white/25"
                        type="submit"
                        disabled={!query.trim() || isSearching}
                    >
                        {isSearching ? 'Searching...' : 'Search'}
                    </button>
                </form>

                {result && result.found && (
                    <div className="rounded-lg border border-white/10 bg-white/[0.02] p-5 flex flex-col gap-2">
                        <p className="text-xs text-white/40 uppercase tracking-wide">Organization found</p>
                        <p className="text-base font-medium text-white/80">{result.orgName}</p>
                        <p className="text-xs text-white/40">
                            is registered with VaultBase. Data is secured and private.
                        </p>
                    </div>
                )}

                {result && !result.found && (
                    <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-5">
                        <p className="text-sm text-white/40">
                            No organization by that name is registered.
                        </p>
                    </div>
                )}

                {error && (
                    <p className="text-xs text-red-400">{error}</p>
                )}

                <p className="text-xs text-white/20 leading-relaxed">
                    This search confirms existence only. No records, counts, or data are accessible through this interface.
                </p>
            </div>
            <Footer />
        </main>
    )
}

export default PublicSearchPage