
function RegisterSuccessPage({ orgName, organizationId }){ 
    return(
        <section className="mx-auto mt-6 max-w-2xl rounded-lg border border-emerald-400/25 bg-white/[0.03] p-6 text-center text-white/70">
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
                <span className="text-[#ffed00]">{orgName}</span> is registered with VaultBase
            </p>
            <p className="mt-4 text-sm">Organization ID: <span className="font-medium text-[#ffed00]">{organizationId}</span></p>
        </section>
    )
}

export default RegisterSuccessPage
