-- Idempotent migration for Ceylon Aquatic Plants Contact Us email notification tracking
ALTER TABLE public.contact_inquiries
    ADD COLUMN IF NOT EXISTS email_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (email_status IN ('pending', 'sent', 'failed'));

ALTER TABLE public.contact_inquiries
    ADD COLUMN IF NOT EXISTS email_error TEXT;

ALTER TABLE public.contact_inquiries
    ADD COLUMN IF NOT EXISTS client_submission_id TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_contact_inquiries_client_submission_id
    ON public.contact_inquiries(client_submission_id)
    WHERE client_submission_id IS NOT NULL;
