-- Create function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, location, farm_size, farm_type, experience_years, preferred_language)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', null),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', null),
    COALESCE(NEW.raw_user_meta_data ->> 'location', null),
    COALESCE((NEW.raw_user_meta_data ->> 'farm_size')::decimal, null),
    COALESCE(NEW.raw_user_meta_data ->> 'farm_type', null),
    COALESCE((NEW.raw_user_meta_data ->> 'experience_years')::integer, null),
    COALESCE(NEW.raw_user_meta_data ->> 'preferred_language', 'en')
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger for new user profile creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
