export async function commitRecords({ orgId, records }) {
    const response = await fetch('/api/commitRecords', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            orgId,
            records,
        }),
    })

    const payload = await response.json().catch(() => ({}))

    if (!response.ok) {
        throw new Error(payload.message || 'Unable to commit records.')
    }

    return payload
}

export default commitRecords
