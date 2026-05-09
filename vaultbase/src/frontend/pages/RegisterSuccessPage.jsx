
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

function RegisterSuccessPage(){ 
    const location = useLocation()
    const navigate = useNavigate()
    const organization = location.state?.organization

    if (!organization) {
        return <Navigate to="/register" replace />
    }

    function handleContinue() {
        navigate('/upload', {
            state: {
                organization,
            },
        })
    }

    return(
        <main className="min-h-screen bg-black px-4 py-10 text-white">
            <section className="mx-auto max-w-2xl rounded-lg border border-emerald-400/25 bg-white/[0.03] p-6 text-center text-white/70 sm:p-8" data-aos="fade-up">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10">
                    <svg className="h-8 w-8 animate-[checkmark-pop_500ms_ease-out] text-emerald-400" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                            className="animate-[checkmark-draw_700ms_ease-out_forwards]"
                            d="M5 12.5L10 17.5L19 7.5"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            pathLength="1"
                        />
                    </svg>
                </div>
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-emerald-400">Account Active</h3>
                <p className="mt-2 text-lg text-white">
                    <span className="text-[#ffed00]">{organization.orgName}</span> is registered with VaultBase
                </p>
                <p className="mt-4 text-sm">Organization ID: <span className="font-medium text-[#ffed00]">{organization.orgId}</span></p>
                <div className="mt-8 flex justify-center">
                    <button
                        className="rounded-md border border-[#ffed00] bg-transparent px-6 py-3 font-semibold text-[#ffed00] transition hover:border-[#ffed00]/40 hover:text-[#ffed00]/40 focus:outline-none focus:ring-2 focus:ring-[#ffed00] focus:ring-offset-2 focus:ring-offset-black"
                        type="button"
                        onClick={handleContinue}
                    >
                        Continue to upload
                    </button>
                </div>
            </section>
        </main>
    )
}

export default RegisterSuccessPage
