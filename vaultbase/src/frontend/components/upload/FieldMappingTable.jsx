function FieldMappingTable({ fields }) {
    return (
        <section className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">Field Mapping</h2>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="border-b border-white/10 text-white/45">
                        <tr>
                            <th className="py-3 pr-4 font-medium">Source field</th>
                            <th className="py-3 pr-4 font-medium">Sample value</th>
                            <th className="py-3 pr-4 font-medium">Detected type</th>
                            <th className="py-3 font-medium">VaultBase field</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-white/75">
                        {fields.length > 0 ? fields.map((field) => (
                            <tr key={field.name}>
                                <td className="py-3 pr-4 text-white">{field.name}</td>
                                <td className="py-3 pr-4">{field.sample || "-"}</td>
                                <td className="py-3 pr-4">{field.type}</td>
                                <td className="py-3 text-[#ffed00]">{field.name}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td className="py-6 text-center text-white/45" colSpan="4">Upload a CSV file to preview field mappings.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default FieldMappingTable
