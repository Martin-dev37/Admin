-- Add phone column to contacts table for comprehensive contact details
ALTER TABLE public.contacts 
ADD COLUMN phone text NULL;

-- Add comment for documentation
COMMENT ON COLUMN public.contacts.phone IS 'Optional phone number for contact';
