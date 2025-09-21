-- Create farm analytics tables
CREATE TABLE IF NOT EXISTS public.farm_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  metric_type TEXT NOT NULL, -- 'crop_yield', 'revenue', 'expense', 'weather_impact'
  metric_value DECIMAL NOT NULL,
  metric_unit TEXT,
  crop_id UUID REFERENCES public.crops(id),
  season TEXT,
  year INTEGER,
  month INTEGER,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create weather data table
CREATE TABLE IF NOT EXISTS public.weather_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location TEXT NOT NULL,
  temperature DECIMAL,
  humidity DECIMAL,
  rainfall DECIMAL,
  wind_speed DECIMAL,
  weather_condition TEXT,
  forecast_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create AI chat sessions table
CREATE TABLE IF NOT EXISTS public.ai_chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  session_title TEXT,
  total_messages INTEGER DEFAULT 0,
  last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create AI chat messages table
CREATE TABLE IF NOT EXISTS public.ai_chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES public.ai_chat_sessions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create customer-farmer interaction table
CREATE TABLE IF NOT EXISTS public.farmer_customer_interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  interaction_type TEXT NOT NULL, -- 'inquiry', 'order', 'consultation', 'feedback'
  subject TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending',
  priority TEXT DEFAULT 'medium',
  response TEXT,
  responded_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for new tables
ALTER TABLE public.farm_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farmer_customer_interactions ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "farm_analytics_select_own" ON public.farm_analytics FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "farm_analytics_insert_own" ON public.farm_analytics FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "farm_analytics_update_own" ON public.farm_analytics FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "ai_chat_sessions_select_own" ON public.ai_chat_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "ai_chat_sessions_insert_own" ON public.ai_chat_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "ai_chat_sessions_update_own" ON public.ai_chat_sessions FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "ai_chat_messages_select_own" ON public.ai_chat_messages FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "ai_chat_messages_insert_own" ON public.ai_chat_messages FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "farmer_customer_interactions_select_own" ON public.farmer_customer_interactions 
FOR SELECT USING (auth.uid() = farmer_id OR auth.uid() = customer_id);
CREATE POLICY "farmer_customer_interactions_insert_own" ON public.farmer_customer_interactions 
FOR INSERT WITH CHECK (auth.uid() = farmer_id OR auth.uid() = customer_id);
CREATE POLICY "farmer_customer_interactions_update_own" ON public.farmer_customer_interactions 
FOR UPDATE USING (auth.uid() = farmer_id OR auth.uid() = customer_id);
