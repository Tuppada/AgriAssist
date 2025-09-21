-- Create users profile table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  location TEXT,
  farm_size DECIMAL,
  farm_type TEXT,
  experience_years INTEGER,
  preferred_language TEXT DEFAULT 'en',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create crops table
CREATE TABLE IF NOT EXISTS public.crops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  scientific_name TEXT,
  category TEXT NOT NULL,
  season TEXT NOT NULL,
  growth_duration INTEGER, -- in days
  water_requirement TEXT,
  soil_type TEXT,
  climate_requirement TEXT,
  market_price DECIMAL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create crop recommendations table
CREATE TABLE IF NOT EXISTS public.crop_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  crop_id UUID NOT NULL REFERENCES public.crops(id) ON DELETE CASCADE,
  location TEXT NOT NULL,
  soil_type TEXT,
  season TEXT,
  confidence_score DECIMAL,
  weather_data JSONB,
  recommendation_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create marketplace products table
CREATE TABLE IF NOT EXISTS public.marketplace_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  price DECIMAL NOT NULL,
  quantity INTEGER NOT NULL,
  unit TEXT NOT NULL,
  location TEXT NOT NULL,
  images TEXT[],
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create marketplace orders table
CREATE TABLE IF NOT EXISTS public.marketplace_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.marketplace_products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  total_amount DECIMAL NOT NULL,
  commission_amount DECIMAL NOT NULL,
  status TEXT DEFAULT 'pending',
  delivery_address TEXT,
  payment_status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create chat conversations table
CREATE TABLE IF NOT EXISTS public.chat_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.marketplace_products(id) ON DELETE CASCADE,
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create chat messages table
CREATE TABLE IF NOT EXISTS public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.chat_conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  message_type TEXT DEFAULT 'text',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create plant health analysis table
CREATE TABLE IF NOT EXISTS public.plant_health_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  crop_type TEXT,
  analysis_result JSONB,
  health_status TEXT,
  recommendations TEXT[],
  confidence_score DECIMAL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create government schemes table
CREATE TABLE IF NOT EXISTS public.government_schemes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  eligibility_criteria TEXT[],
  benefits TEXT[],
  application_process TEXT,
  documents_required TEXT[],
  deadline DATE,
  state TEXT,
  category TEXT,
  contact_info JSONB,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketplace_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketplace_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plant_health_analysis ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- Create RLS policies for crop recommendations
CREATE POLICY "crop_recommendations_select_own" ON public.crop_recommendations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "crop_recommendations_insert_own" ON public.crop_recommendations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "crop_recommendations_update_own" ON public.crop_recommendations FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "crop_recommendations_delete_own" ON public.crop_recommendations FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for marketplace products
CREATE POLICY "marketplace_products_select_all" ON public.marketplace_products FOR SELECT TO authenticated USING (true);
CREATE POLICY "marketplace_products_insert_own" ON public.marketplace_products FOR INSERT WITH CHECK (auth.uid() = seller_id);
CREATE POLICY "marketplace_products_update_own" ON public.marketplace_products FOR UPDATE USING (auth.uid() = seller_id);
CREATE POLICY "marketplace_products_delete_own" ON public.marketplace_products FOR DELETE USING (auth.uid() = seller_id);

-- Create RLS policies for marketplace orders
CREATE POLICY "marketplace_orders_select_own" ON public.marketplace_orders FOR SELECT USING (auth.uid() = buyer_id OR auth.uid() = seller_id);
CREATE POLICY "marketplace_orders_insert_buyer" ON public.marketplace_orders FOR INSERT WITH CHECK (auth.uid() = buyer_id);
CREATE POLICY "marketplace_orders_update_own" ON public.marketplace_orders FOR UPDATE USING (auth.uid() = buyer_id OR auth.uid() = seller_id);

-- Create RLS policies for chat conversations
CREATE POLICY "chat_conversations_select_own" ON public.chat_conversations FOR SELECT USING (auth.uid() = buyer_id OR auth.uid() = seller_id);
CREATE POLICY "chat_conversations_insert_own" ON public.chat_conversations FOR INSERT WITH CHECK (auth.uid() = buyer_id OR auth.uid() = seller_id);

-- Create RLS policies for chat messages
CREATE POLICY "chat_messages_select_own" ON public.chat_messages FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.chat_conversations 
    WHERE id = conversation_id AND (buyer_id = auth.uid() OR seller_id = auth.uid())
  )
);
CREATE POLICY "chat_messages_insert_own" ON public.chat_messages FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Create RLS policies for plant health analysis
CREATE POLICY "plant_health_select_own" ON public.plant_health_analysis FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "plant_health_insert_own" ON public.plant_health_analysis FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "plant_health_update_own" ON public.plant_health_analysis FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "plant_health_delete_own" ON public.plant_health_analysis FOR DELETE USING (auth.uid() = user_id);

-- Create trigger for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_marketplace_products_updated_at BEFORE UPDATE ON public.marketplace_products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_marketplace_orders_updated_at BEFORE UPDATE ON public.marketplace_orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_government_schemes_updated_at BEFORE UPDATE ON public.government_schemes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
