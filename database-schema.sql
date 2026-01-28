-- NZC IM Database Schema
-- Run this in Supabase SQL Editor

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin', 'super_admin')),
  organization_id UUID REFERENCES organizations(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Organizations table
CREATE TABLE IF NOT EXISTS organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  industry TEXT,
  size TEXT,
  website TEXT,
  carbon_goal NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Carbon records table
CREATE TABLE IF NOT EXISTS carbon_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES organizations(id),
  category TEXT NOT NULL CHECK (category IN ('energy', 'transport', 'waste', 'supply_chain', 'other')),
  source TEXT NOT NULL,
  emissions_kg NUMERIC NOT NULL,
  emissions_co2e NUMERIC GENERATED ALWAYS AS (emissions_kg * COEFFICIENT) STORED,
  data JSONB,
  period_start DATE,
  period_end DATE,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'responded', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Demo requests table
CREATE TABLE IF NOT EXISTS demo_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  size TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'scheduled', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Carbon goals table
CREATE TABLE IF NOT EXISTS carbon_goals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  target_reduction_percent NUMERIC NOT NULL,
  baseline_year INTEGER NOT NULL,
  target_year INTEGER NOT NULL,
  current_reduction NUMERIC DEFAULT 0,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'achieved', 'paused')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS carbon_records_user_id_idx ON carbon_records(user_id);
CREATE INDEX IF NOT EXISTS carbon_records_org_id_idx ON carbon_records(organization_id);
CREATE INDEX IF NOT EXISTS carbon_records_category_idx ON carbon_records(category);
CREATE INDEX IF NOT EXISTS carbon_records_period_idx ON carbon_records(period_start, period_end);
CREATE INDEX IF NOT EXISTS profiles_org_id_idx ON profiles(organization_id);

-- RLS (Row Level Security) Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE carbon_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Carbon records policies
CREATE POLICY "Users can view own carbon records" ON carbon_records
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own carbon records" ON carbon_records
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own carbon records" ON carbon_records
  FOR UPDATE USING (auth.uid() = user_id);

-- Organizations policies
CREATE POLICY "Users can view own organization" ON organizations
  FOR SELECT USING (
    id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- Functions for calculations
CREATE OR REPLACE FUNCTION calculate_carbon_footprint(input_data JSONB)
RETURNS NUMERIC AS $$
DECLARE
  total_emissions NUMERIC := 0;
  category TEXT;
  emissions NUMERIC;
BEGIN
  -- Energy calculations
  IF input_data ? 'energy' THEN
    FOR category, emissions IN SELECT * FROM jsonb_each_text(input_data->'energy') LOOP
      total_emissions := total_emissions + (emissions::NUMERIC * get_emission_factor(category, 'energy'));
    END LOOP;
  END IF;

  -- Transport calculations
  IF input_data ? 'transport' THEN
    FOR category, emissions IN SELECT * FROM jsonb_each_text(input_data->'transport') LOOP
      total_emissions := total_emissions + (emissions::NUMERIC * get_emission_factor(category, 'transport'));
    END LOOP;
  END IF;

  -- Other categories
  IF input_data ? 'other' THEN
    FOR category, emissions IN SELECT * FROM jsonb_each_text(input_data->'other') LOOP
      total_emissions := total_emissions + (emissions::NUMERIC * get_emission_factor(category, 'other'));
    END LOOP;
  END IF;

  RETURN total_emissions;
END;
$$ LANGUAGE plpgsql;

-- Helper function for emission factors
CREATE OR REPLACE FUNCTION get_emission_factor(category TEXT, type TEXT)
RETURNS NUMERIC AS $$
BEGIN
  -- These are example factors - you should use real data
  CASE 
    WHEN type = 'energy' AND category = 'electricity' THEN RETURN 0.5;
    WHEN type = 'energy' AND category = 'gas' THEN RETURN 2.2;
    WHEN type = 'transport' AND category = 'car' THEN RETURN 0.21;
    WHEN type = 'transport' AND category = 'flight' THEN RETURN 0.9;
    ELSE RETURN 1.0;
  END CASE;
END;
$$ LANGUAGE plpgsql;

-- Dashboard stats function
CREATE OR REPLACE FUNCTION get_dashboard_stats(user_id UUID)
RETURNS JSONB AS $$
DECLARE
  result JSONB;
BEGIN
  SELECT jsonb_build_object(
    'total_emissions', COALESCE(SUM(emissions_kg), 0),
    'record_count', COUNT(*),
    'latest_record', (
      SELECT created_at 
      FROM carbon_records 
      WHERE user_id = dashboard_stats.user_id 
      ORDER BY created_at DESC 
      LIMIT 1
    ),
    'monthly_average', COALESCE(
      AVG(emissions_kg) FILTER (
        WHERE created_at >= NOW() - INTERVAL '30 days'
      ), 0
    )
  ) INTO result
  FROM carbon_records
  WHERE user_id = dashboard_stats.user_id;

  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_carbon_records_updated_at BEFORE UPDATE ON carbon_records
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger to create profile after user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
