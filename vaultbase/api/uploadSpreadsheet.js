export async function uploadSpreadsheet(files) {
  const formData = new FormData()
    // handle both single file and array
  if (Array.isArray(file)) {
    file.forEach(f => formData.append('spreadsheet', f))
  } else {
    formData.append('spreadsheet', file)
  };
  
  const response = await fetch('/api/uploadSpreadsheet', {
    method: 'POST',
    body: formData,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(payload.message || 'Upload failed.')
  }

  return payload
}