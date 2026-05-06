export async function registerOrg(registration) {
    const response = await fetch('/api/registerOrg', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(registration),
    })

    const payload = await response.json().catch(() => ({}))

    if (!response.ok) {
        const error = new Error(payload.message || 'Unable to register organization.')
        error.status = response.status
        error.code = payload.error
        throw error
    }

    return payload.organization
}

export default registerOrg
