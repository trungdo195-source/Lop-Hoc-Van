CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL UNIQUE,
  display_name text NOT NULL,
  role_code text NOT NULL CHECK (role_code IN ('admin', 'mother', 'support')),
  password_salt text NOT NULL,
  password_hash text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_permissions (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action text NOT NULL,
  group_code text NOT NULL DEFAULT '*',
  PRIMARY KEY (user_id, action, group_code)
);

CREATE TABLE IF NOT EXISTS auth_sessions (
  token_hash text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  csrf_token text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz
);

CREATE TABLE IF NOT EXISTS groups (
  code text PRIMARY KEY,
  grade text NOT NULL,
  display_name text NOT NULL,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_code text NOT NULL REFERENCES groups(code),
  local_date date NOT NULL,
  opens_at timestamptz NOT NULL,
  starts_at timestamptz NOT NULL,
  late_at timestamptz NOT NULL,
  closes_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'open', 'closed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (group_code, local_date),
  CHECK (opens_at <= starts_at AND starts_at <= late_at AND late_at < closes_at AND closes_at <= ends_at)
);

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_code text NOT NULL REFERENCES groups(code),
  full_name text NOT NULL,
  normalized_name text NOT NULL,
  guardian_phone text,
  school text,
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'studying', 'paused', 'left', 'completed')),
  first_attendance_at timestamptz,
  created_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS students_group_name_idx ON students (group_code, normalized_name, full_name);

CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id),
  session_id uuid NOT NULL REFERENCES sessions(id),
  status text NOT NULL CHECK (status IN ('present', 'late', 'absent', 'excused')),
  source text NOT NULL CHECK (source IN ('online', 'server_finalize', 'manual_correction')),
  marked_at timestamptz NOT NULL,
  actor_id uuid REFERENCES users(id),
  reason text,
  version integer NOT NULL DEFAULT 1,
  UNIQUE (student_id, session_id)
);

CREATE INDEX IF NOT EXISTS attendance_student_time_idx ON attendance (student_id, marked_at DESC);

CREATE TABLE IF NOT EXISTS attendance_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  attendance_id uuid NOT NULL REFERENCES attendance(id),
  before_status text,
  after_status text NOT NULL,
  actor_id uuid REFERENCES users(id),
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS operations (
  id uuid PRIMARY KEY,
  actor_id uuid NOT NULL REFERENCES users(id),
  payload_hash text NOT NULL,
  response_json jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS audit_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES users(id),
  action text NOT NULL,
  resource_type text NOT NULL,
  resource_id text NOT NULL,
  before_json jsonb,
  after_json jsonb,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS schema_migrations (
  name text PRIMARY KEY,
  applied_at timestamptz NOT NULL DEFAULT now()
);
