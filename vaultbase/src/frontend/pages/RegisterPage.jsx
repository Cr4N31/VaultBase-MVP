import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import OrgTypeSelector from '../components/registration/OrgTypeSelector';
import AdminContactForm from '../components/registration/AdminContactForm';
import DataTypeSelector from '../components/registration/DataTypeSelector';
import registerOrg from '../api/registerOrg';

function RegisterPage(){
const [orgName, setOrgName] = useState("")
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

        setOrgName(organization.orgName);
        form.reset();
        setSelectedOrgType("");
        setIsFormComplete(false);
        navigate('/register-success', {
            state: {
                organization,
            },
        });
    } catch (registrationError) {
        setError(registrationError.message);
    } finally {
        setIsSubmitting(false);
    }
}

function handleFormInput(e) {
    const form = e.currentTarget;

    if (e.target.name === "orgName") {
        setOrgName(e.target.value);
    }

    setIsFormComplete(form.checkValidity());
}

function handleOrgTypeChange(orgType) {
    setSelectedOrgType(orgType);
    setError("");
}

    return(
        <main className="min-h-screen bg-black px-4 py-10 text-white" data-aos="fade-up">
            <form
                className="mx-auto max-w-2xl rounded-lg border border-[#ffed00]/25 bg-black/80 p-6 shadow-[0_0_0_1px_rgba(255,237,0,0.06)] sm:p-8"
                onChange={handleFormInput}
                onInput={handleFormInput}
                onSubmit={handleSubmit}
            >
                <h1 className="text-3xl font-bold text-white/70">Register your organization</h1>
                <div className="mt-6 flex flex-col gap-4">
                    {/* Organization details */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-[#ffed00]" htmlFor="orgName">Organization name</label>
                        <input 
                            className="h-10 rounded-md border border-white/20 bg-white/[0.03] px-3 text-white outline-none transition placeholder:text-white/35 hover:border-[#ffed00]/70 focus:border-[#ffed00] focus:ring-1 focus:ring-[#ffed00]" 
                            type="text" 
                            id="orgName" 
                            name="orgName"
                            placeholder='e.g CRAN3'
                            required 
                        />
                    </div>
                    <OrgTypeSelector
                        orgTypes={orgTypes}
                        selectedOrgType={selectedOrgType}
                        onOrgTypeChange={handleOrgTypeChange}
                    />
                    <DataTypeSelector/>
                    <AdminContactForm/>
                </div>

                {/*Register Button*/}
                <div className="mt-8 flex items-center justify-center">
                    <button className="rounded-md border border-[#ffed00] bg-transparent px-6 py-3 font-semibold text-[#ffed00] transition hover:border-[#ffed00]/40 hover:text-[#ffed00]/40 focus:outline-none focus:ring-2 focus:ring-[#ffed00] focus:ring-offset-2 focus:ring-offset-black disabled:cursor-not-allowed disabled:border-white/15 disabled:text-white/25 disabled:hover:border-white/15 disabled:hover:text-white/25" 
                            type="submit" 
                            disabled={!isFormComplete || isSubmitting}
                            >
                            {isSubmitting ? "Registering..." : "Register organization"}
                    </button>
                </div>
                {error && <p className="mt-4 text-center text-sm text-red-300">{error}</p>}
            </form>
        </main>
    )
}
export default RegisterPage;
