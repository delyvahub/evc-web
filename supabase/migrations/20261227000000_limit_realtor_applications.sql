-- One realtor application per email address per day (UTC), so the public form cannot be used to flood an inbox.
create unique index if not exists uniq_realtor_application_per_day
  on public.web_contact_inquiries (lower(email), ((received_at at time zone 'utc')::date))
  where source = 'realtor-application';
