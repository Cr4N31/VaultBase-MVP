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
