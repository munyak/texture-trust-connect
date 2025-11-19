-- Create bookings table for appointments
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  parent_id UUID NOT NULL,
  child_id UUID NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  stylist_id UUID NOT NULL,
  service_id UUID NOT NULL REFERENCES public.services(id) ON DELETE CASCADE,
  appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT valid_status CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled'))
);

-- Create saved_stylists table for favorites
CREATE TABLE public.saved_stylists (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  parent_id UUID NOT NULL,
  stylist_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(parent_id, stylist_id)
);

-- Enable RLS on both tables
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_stylists ENABLE ROW LEVEL SECURITY;

-- RLS policies for bookings
CREATE POLICY "Parents can view own bookings"
  ON public.bookings
  FOR SELECT
  USING (auth.uid() = parent_id);

CREATE POLICY "Parents can create own bookings"
  ON public.bookings
  FOR INSERT
  WITH CHECK (auth.uid() = parent_id);

CREATE POLICY "Parents can update own bookings"
  ON public.bookings
  FOR UPDATE
  USING (auth.uid() = parent_id);

CREATE POLICY "Parents can delete own bookings"
  ON public.bookings
  FOR DELETE
  USING (auth.uid() = parent_id);

CREATE POLICY "Stylists can view their bookings"
  ON public.bookings
  FOR SELECT
  USING (auth.uid() = stylist_id);

CREATE POLICY "Stylists can update their bookings"
  ON public.bookings
  FOR UPDATE
  USING (auth.uid() = stylist_id);

-- RLS policies for saved_stylists
CREATE POLICY "Parents can view own saved stylists"
  ON public.saved_stylists
  FOR SELECT
  USING (auth.uid() = parent_id);

CREATE POLICY "Parents can add saved stylists"
  ON public.saved_stylists
  FOR INSERT
  WITH CHECK (auth.uid() = parent_id);

CREATE POLICY "Parents can remove saved stylists"
  ON public.saved_stylists
  FOR DELETE
  USING (auth.uid() = parent_id);

-- Create trigger for bookings updated_at
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();