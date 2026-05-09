export async function uploadSpreadsheet(file) {
    const formData = new FormData()
    formData.append('spreadsheet', file)

    const response = await fetch('/api/uploadSpreadsheet', {
        method: 'POST',
        body: formData,
    })

    const payload = await response.json().catch(() => ({}))

    if (!response.ok) {
        throw new Error(payload.message || 'Unable to upload spreadsheet.')
    }

    return payload
}

export default uploadSpreadsheet
