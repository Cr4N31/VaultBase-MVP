import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import FieldMappingTable from '../components/upload/FieldMappingTable'
import FileDropZone from '../components/upload/FileDropZone'
import FlaggedRecordsTable from '../components/upload/FlaggedRecordsTable'
import ParseSummaryCard from '../components/upload/ParseSummaryCard'

const emptySummary = {
    fileName: "",
    fileType: "",
    rowCount: 0,
    columnCount: 0,
    message: "Only CSV and XLSX spreadsheet files are accepted.",
}

function parseCsv(text) {
    const rows = [];
    let currentCell = "";
    let currentRow = [];
    let insideQuotes = false;

    for (let i = 0; i < text.length; i += 1) {
        const char = text[i];
        const nextChar = text[i + 1];

        if (char === '"' && insideQuotes && nextChar === '"') {
            currentCell += '"';
            i += 1;
        } else if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === "," && !insideQuotes) {
            currentRow.push(currentCell.trim());
            currentCell = "";
        } else if ((char === "\n" || char === "\r") && !insideQuotes) {
            if (char === "\r" && nextChar === "\n") {
                i += 1;
            }

            currentRow.push(currentCell.trim());
            rows.push(currentRow);
            currentCell = "";
            currentRow = [];
        } else {
            currentCell += char;
        }
    }

    if (currentCell || currentRow.length > 0) {
        currentRow.push(currentCell.trim());
        rows.push(currentRow);
    }

    return rows.filter((row) => row.some((cell) => cell !== ""));
}

function detectType(values) {
    const filledValues = values.filter(Boolean);

    if (filledValues.length === 0) {
        return "Empty";
    }

    if (filledValues.every((value) => !Number.isNaN(Number(value)))) {
        return "Number";
    }

    if (filledValues.every((value) => !Number.isNaN(Date.parse(value)))) {
        return "Date";
    }

    if (filledValues.every((value) => value.includes("@"))) {
        return "Email";
    }

    return "Text";
}

function buildUploadData(file, rows) {
    const headers = rows[0] || [];
    const dataRows = rows.slice(1);

    const fields = headers.map((header, index) => {
        const values = dataRows.map((row) => row[index] || "");

        return {
            name: header || `Column ${index + 1}`,
            sample: values.find(Boolean) || "",
            type: detectType(values),
        }
    })

    const flaggedRecords = dataRows.reduce((issues, row, rowIndex) => {
        const missingFields = headers.filter((header, index) => !row[index]);

        if (missingFields.length > 0) {
            issues.push({
                row: rowIndex + 2,
                issue: "Missing values",
                fields: missingFields,
            })
        }

        return issues;
    }, [])

    return {
        fields,
        flaggedRecords,
        summary: {
            fileName: file.name,
            fileType: "CSV",
            rowCount: dataRows.length,
            columnCount: headers.length,
            message: "CSV parsed successfully. Review field mappings and flagged rows before importing.",
        },
    }
}

function isSpreadsheetFile(file) {
    const lowerName = file.name.toLowerCase();

    return lowerName.endsWith(".csv") || lowerName.endsWith(".xlsx");
}

function UploadPage() {
    const location = useLocation();
    const [summary, setSummary] = useState(emptySummary);
    const [fields, setFields] = useState([]);
    const [flaggedRecords, setFlaggedRecords] = useState([]);
    const [error, setError] = useState("");
    const [isParsing, setIsParsing] = useState(false);

    const hasParsedData = useMemo(() => fields.length > 0, [fields]);
    const organization = location.state?.organization;

    function resetUploadState() {
        setFields([]);
        setFlaggedRecords([]);
        setSummary(emptySummary);
    }

    function handleFileSelect(file) {
        if (!file) {
            return;
        }

        setError("");
        resetUploadState();

        if (!isSpreadsheetFile(file)) {
            setError("Unsupported file type. Upload a CSV or XLSX spreadsheet file.");
            return;
        }

        if (file.name.toLowerCase().endsWith(".xlsx")) {
            setSummary({
                fileName: file.name,
                fileType: "XLSX",
                rowCount: 0,
                columnCount: 0,
                message: "XLSX uploads are restricted correctly, but this project needs an XLSX parser dependency before workbook rows can be previewed.",
            });
            return;
        }

        setIsParsing(true);

        const reader = new FileReader();

        reader.onload = () => {
            const rows = parseCsv(String(reader.result || ""));

            if (rows.length < 2) {
                setError("The CSV needs a header row and at least one data row.");
                resetUploadState();
                setIsParsing(false);
                return;
            }

            const uploadData = buildUploadData(file, rows);
            setSummary(uploadData.summary);
            setFields(uploadData.fields);
            setFlaggedRecords(uploadData.flaggedRecords);
            setIsParsing(false);
        }

        reader.onerror = () => {
            setError("Unable to read that file. Try exporting it again as CSV.");
            resetUploadState();
            setIsParsing(false);
        }

        reader.readAsText(file);
    }

    return (
        <main className="min-h-screen bg-black px-4 py-10 text-white">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#ffed00]">VaultBase import</p>
                    <h1 className="mt-2 text-3xl font-bold text-white/80">Upload organization data</h1>
                    {organization && (
                        <p className="mt-2 text-sm text-white/55">
                            Uploading for <span className="text-[#ffed00]">{organization.orgName}</span> ({organization.orgId})
                        </p>
                    )}
                </div>

                <div className="grid gap-5">
                    <FileDropZone
                        error={error}
                        fileName={summary.fileName}
                        isParsing={isParsing}
                        onFileSelect={handleFileSelect}
                    />
                    <ParseSummaryCard summary={summary} />
                    <FieldMappingTable fields={fields} />
                    <FlaggedRecordsTable records={hasParsedData ? flaggedRecords : []} />
                </div>
            </div>
        </main>
    )
}

export default UploadPage
