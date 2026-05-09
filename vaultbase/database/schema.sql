CREATE TABLE IF NOT EXISTS organizations (
    id BIGSERIAL PRIMARY KEY,
    org_id TEXT NOT NULL,
    org_name TEXT NOT NULL,
    org_type TEXT NOT NULL CHECK (
        org_type IN ('SME School', 'Large School', 'Clinic', 'Business')
    ),
    primary_data_type TEXT NOT NULL CHECK (
        lower(btrim(primary_data_type)) IN ('student record', 'student records')
    ),
    admin_name TEXT NOT NULL,
    admin_email TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status = 'active'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CHECK (btrim(org_id) <> ''),
    CHECK (btrim(org_name) <> ''),
    CHECK (btrim(admin_name) <> ''),
    CHECK (btrim(admin_email) <> ''),
    CHECK (admin_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
    CONSTRAINT organizations_org_id_key UNIQUE (org_id),
    CONSTRAINT organizations_org_name_key UNIQUE (org_name)
);

CREATE TABLE IF NOT EXISTS student_records (
    id BIGSERIAL PRIMARY KEY,
    org_id TEXT NOT NULL REFERENCES organizations(org_id) ON DELETE CASCADE,
    student_name TEXT NOT NULL,
    student_id TEXT NOT NULL,
    class_name TEXT NOT NULL,
    subject TEXT NOT NULL,
    score NUMERIC(5, 2) NOT NULL CHECK (score >= 0 AND score <= 100),
    grade TEXT NOT NULL,
    term TEXT NOT NULL,
    session TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    committed_at TIMESTAMPTZ,
    CHECK (btrim(student_name) <> ''),
    CHECK (btrim(student_id) <> ''),
    CHECK (btrim(class_name) <> ''),
    CHECK (btrim(subject) <> ''),
    CHECK (btrim(grade) <> ''),
    CHECK (btrim(term) <> ''),
    CHECK (btrim(session) <> '')
);
