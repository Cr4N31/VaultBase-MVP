export async function searchOrg(name){
    const response = await fetch(`/api/search?name=${encodeURIComponent(name)}`)
    const payload = await response.json().catch(() => ({}))

    if(!response.ok){
        throw new Error(payload.message || 'Search failed')
    }

    return payload
}

export default searchOrg