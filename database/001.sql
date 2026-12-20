CREATE TABLE IF NOT EXISTS school(id text primary key, name text not null);
CREATE TABLE IF NOT EXISTS member(handle text primary key, school text references school not null, role text not null, hash text not null, child text references member, grade int check(grade between 1 and 10));
CREATE TABLE IF NOT EXISTS ticket(token text primary key, handle text references member, expiry timestamptz not null);
CREATE TABLE IF NOT EXISTS win(handle text references member, mission int, earned timestamptz default now(), primary key(handle,mission));
CREATE TABLE IF NOT EXISTS assignment(school text references school, mission int, author text references member, primary key(school,mission));
CREATE TABLE IF NOT EXISTS draft(id serial primary key, school text references school, author text references member, body text not null, status text default 'draft');CREATE TABLE IF NOT EXISTS admin_event(
 id bigserial primary key, school text not null references school,
 actor text not null references member, action text not null,
 detail text not null, created timestamptz not null default now()
);
CREATE INDEX IF NOT EXISTS admin_school_history ON admin_event(school,id desc);
