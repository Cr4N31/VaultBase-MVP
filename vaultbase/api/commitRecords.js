export async function commitRecords(records) {
  const response = await fetch('/api/commitRecords', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ records }),
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(payload.message || 'Commit failed.')
  }

  return payload
}