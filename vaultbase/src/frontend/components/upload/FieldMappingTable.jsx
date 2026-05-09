function FieldMappingTable({ fields }) {
    return (
        <section className="rounded-lg border border-white/10 bg-white/[0.02] p-5">
            <p className="text-xs text-white/40 uppercase tracking-wide">Field mapping</p>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="border-b border-white/[0.08] text-white/35">
                        <tr>
                            <th className="py-3 pr-4 text-xs font-medium">Source field</th>
                            <th className="py-3 pr-4 text-xs font-medium">Sample value</th>
                            <th className="py-3 pr-4 text-xs font-medium">Detected type</th>
                            <th className="py-3 text-xs font-medium">VaultBase field</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-white/60">
                        {fields.length > 0 ? fields.map((field) => (
                            <tr key={field.name}>
                                <td className="py-3 pr-4 text-white/80">{field.name}</td>
                                <td className="py-3 pr-4">{field.sample || "—"}</td>
                                <td className="py-3 pr-4">{field.type}</td>
                                <td className="py-3 text-[#ffed00]/80">{field.name}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td className="py-6 text-center text-xs text-white/30" colSpan="4">
                                    Upload a file to preview field mappings.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default FieldMappingTable