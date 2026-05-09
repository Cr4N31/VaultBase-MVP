import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import OrgTypeSelector from '../components/registration/OrgTypeSelector';
import AdminContactForm from '../components/registration/AdminContactForm';
import DataTypeSelector from '../components/registration/DataTypeSelector';
import registerOrg from '../api/registerOrg';
import Footer from '../components/shared/Footer';

function RegisterPage(){
    const [selectedOrgType, setSelectedOrgType] = useState("")
    const [isFormComplete, setIsFormComplete] = useState(false)
    const [error, setError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()
    const orgTypes = ["SME School", "Large School", "Clinic", "Business"];

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        const form = e.currentTarget;
        const formData = new FormData(form);
        const registration = Object.fromEntries(formData.entries());

        try {
            const organization = await registerOrg(registration);
            form.reset();
            setSelectedOrgType("");
            setIsFormComplete(false);
            navigate('/register-success', { state: { organization } });
        } catch (registrationError) {
            setError(registrationError.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleFormInput(e) {
        const form = e.currentTarget;
        setIsFormComplete(form.checkValidity());
    }

    function handleOrgTypeChange(orgType) {
        setSelectedOrgType(orgType);
        setError("");
    }

    return (
        <main className="min-h-screen bg-black px-4 py-10 text-white">
            <form
                className="mx-auto max-w-xl flex flex-col gap-6 rounded-lg border border-white/10 bg-white/[0.02] p-8"
                onChange={handleFormInput}
                onInput={handleFormInput}
                onSubmit={handleSubmit}
            >
                <div className="flex flex-col gap-1">
                    <p className="text-xs text-white/40">CRAN<span className="text-[#ffed00]">3</span></p>
                    <p className="text-2xl font-medium text-[#ffed00]">VaultBase</p>
                </div>

                <div>
                    <h1 className="text-lg font-medium text-white">Register your organization</h1>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-white/45" htmlFor="orgName">Organization name</label>
                        <input
                            className="h-10 rounded-md border border-white/15 bg-white/[0.03] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ffed00]"
                            type="text"
                            id="orgName"
                            name="orgName"
                            placeholder="e.g. Bright Future Academy"
                            required
                        />
                    </div>

                    <OrgTypeSelector
                        orgTypes={orgTypes}
                        selectedOrgType={selectedOrgType}
                        onOrgTypeChange={handleOrgTypeChange}
                    />

                    <DataTypeSelector />

                    <div className="h-px bg-white/[0.07]" />

                    <AdminContactForm />
                </div>

                <button
                    className="h-10 w-full rounded-md border border-[#ffed00] bg-transparent text-sm font-medium text-[#ffed00] transition hover:bg-[#ffed00]/[0.06] disabled:cursor-not-allowed disabled:border-white/15 disabled:text-white/25"
                    type="submit"
                    disabled={!isFormComplete || isSubmitting}
                >
                    {isSubmitting ? "Registering..." : "Register organization"}
                </button>

                {error && <p className="text-center text-xs text-red-400">{error}</p>}

                <p className="text-center text-xs text-white/25">
                    Your data will be encrypted and stored securely.
                </p>
            </form>
            <Footer />
        </main>
    )
}

export default RegisterPage;