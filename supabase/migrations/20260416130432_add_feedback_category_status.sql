CREATE TYPE public.feedback_status AS ENUM ('submitted', 'in_progress', 'reviewed', 'resolved');
CREATE TYPE public.feedback_category AS ENUM ('bug_report', 'feature_request', 'general_feedback');

ALTER TABLE public.feedbacks 
  ADD COLUMN status public.feedback_status NOT NULL DEFAULT 'submitted',
  ADD COLUMN category public.feedback_category NOT NULL DEFAULT 'general_feedback';
