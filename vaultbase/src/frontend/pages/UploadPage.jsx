import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import FileDropZone from '../components/upload/FileDropZone'
import uploadSpreadsheet from '../api/uploadSpreadsheet'

function UploadPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [isParsing, setIsParsing] = useState(false);

    const organization = location.state?.organization;
    const commitResult = location.state?.commitResult;

    if (!organization?.orgId) {
        return <Navigate to="/register" replace />
    }

    async function handleFileSelect(file) {
        if (!file) {
            return;
        }

        setError("");
        setIsParsing(true);

        try {
            const uploadResult = await uploadSpreadsheet(file);
            navigate('/pre-commit-summary', {
                state: {
                    organization,
                    uploadResult,
                },
            });
        } catch (uploadError) {
            setError(uploadError.message);
        } finally {
            setIsParsing(false);
        }
    }

    return (
        <main className="min-h-screen bg-black px-4 py-10 text-white" data-aos="fade-up">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">VaultBase import</p>
                    <h1 className="mt-2 text-3xl font-bold text-white/80">Upload organization data</h1>
                    {organization && (
                        <p className="mt-2 text-sm text-white/55">
                            Uploading for <span className="text-[#ffed00]">{organization.orgName}</span> ({organization.orgId})
                        </p>
                    )}
                    {commitResult && (
                        <p className="mt-2 text-sm text-emerald-300">
                            {commitResult.committedCount} clean records committed successfully.
                        </p>
                    )}
                </div>

                <div className="grid gap-5">
                    <FileDropZone
                        error={error}
                        fileName=""
                        isParsing={isParsing}
                        onFileSelect={handleFileSelect}
                    />
                </div>
            </div>
        </main>
    )
}

export default UploadPage
