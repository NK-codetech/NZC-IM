-- Subscription Plans and Features
-- Add this to your database-schema.sql

-- Subscription plans table
CREATE TABLE IF NOT EXISTS plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  price NUMERIC NOT NULL,
  billing_cycle TEXT NOT NULL CHECK (billing_cycle IN ('monthly', 'yearly')),
  features JSONB NOT NULL,
  max_records INTEGER,
  history_days INTEGER,
  report_level TEXT CHECK (report_level IN ('basic', 'advanced', 'enterprise')),
  allow_exports BOOLEAN DEFAULT FALSE,
  analytics_level TEXT CHECK (analytics_level IN ('basic', 'advanced', 'enterprise')),
  allow_benchmarking BOOLEAN DEFAULT FALSE,
  allow_compliance BOOLEAN DEFAULT FALSE,
  access_level TEXT CHECK (access_level IN ('basic', 'premium', 'enterprise')),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id UUID REFERENCES plans(id),
  status TEXT NOT NULL CHECK (status IN ('active', 'cancelled', 'expired', 'suspended')),
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE,
  auto_renew BOOLEAN DEFAULT TRUE,
  payment_method JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscription usage tracking
CREATE TABLE IF NOT EXISTS subscription_usage (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  feature TEXT NOT NULL,
  usage_count INTEGER DEFAULT 0,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default plans
INSERT INTO plans (name, description, price, billing_cycle, features, max_records, history_days, report_level, allow_exports, analytics_level, allow_benchmarking, allow_compliance, access_level) VALUES
(
  'Basic',
  'Perfect for individuals and small teams',
  0,
  'monthly',
  '["basic_dashboard", "carbon_tracking", "basic_reports", "email_support"]',
  50,
  30,
  'basic',
  false,
  'basic',
  false,
  false,
  'basic'
),
(
  'Professional',
  'Ideal for growing businesses',
  29,
  'monthly',
  '["basic_dashboard", "carbon_tracking", "advanced_reports", "industry_benchmarking", "exports", "priority_support"]',
  1000,
  365,
  'advanced',
  true,
  'advanced',
  true,
  true,
  'premium'
),
(
  'Enterprise',
  'Complete solution for large organizations',
  99,
  'monthly',
  '["basic_dashboard", "carbon_tracking", "advanced_reports", "industry_benchmarking", "exports", "predictive_analytics", "compliance_reports", "api_access", "dedicated_support", "custom_integrations"]',
  10000,
  -1, -- Unlimited
  'enterprise',
  true,
  'enterprise',
  true,
  true,
  'enterprise'
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS subscriptions_user_id_idx ON subscriptions(user_id);
CREATE INDEX IF NOT EXISTS subscriptions_status_idx ON subscriptions(status);
CREATE INDEX IF NOT EXISTS subscription_usage_user_id_idx ON subscription_usage(user_id);

-- RLS policies
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_usage ENABLE ROW LEVEL SECURITY;

-- Plans are publicly readable
CREATE POLICY "Plans are publicly readable" ON plans
  FOR SELECT USING (is_active = true);

-- Users can view their own subscriptions
CREATE POLICY "Users can view own subscriptions" ON subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- Users can view their own usage
CREATE POLICY "Users can view own usage" ON subscription_usage
  FOR SELECT USING (auth.uid() = user_id);

-- Function to check subscription limits
CREATE OR REPLACE FUNCTION check_subscription_limit(
  user_id UUID,
  feature TEXT,
  usage_amount INTEGER DEFAULT 1
) RETURNS BOOLEAN AS $$
DECLARE
  user_plan RECORD;
  current_usage INTEGER;
  limit_value INTEGER;
BEGIN
  -- Get user's current plan
  SELECT p.* INTO user_plan
  FROM subscriptions s
  JOIN plans p ON s.plan_id = p.id
  WHERE s.user_id = check_subscription_limit.user_id
    AND s.status = 'active'
    AND (s.end_date IS NULL OR s.end_date > NOW());
  
  -- If no active subscription, return false for premium features
  IF user_plan IS NULL THEN
    RETURN feature IN ('basic_dashboard', 'carbon_tracking', 'basic_reports');
  END IF;
  
  -- Check specific limits
  CASE feature
    WHEN 'max_records' THEN
      RETURN usage_amount <= user_plan.max_records;
    WHEN 'history_days' THEN
      RETURN usage_amount <= user_plan.history_days;
    WHEN 'advanced_reports' THEN
      RETURN user_plan.report_level IN ('advanced', 'enterprise');
    WHEN 'exports' THEN
      RETURN user_plan.allow_exports = true;
    WHEN 'benchmarking' THEN
      RETURN user_plan.allow_benchmarking = true;
    WHEN 'compliance' THEN
      RETURN user_plan.allow_compliance = true;
    ELSE
      RETURN true;
  END CASE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to track usage
CREATE OR REPLACE FUNCTION track_usage(
  user_id UUID,
  feature TEXT
) RETURNS VOID AS $$
BEGIN
  INSERT INTO subscription_usage (user_id, feature, usage_count, period_start, period_end)
  VALUES (
    user_id,
    feature,
    1,
    DATE_TRUNC('month', NOW()),
    DATE_TRUNC('month', NOW()) + INTERVAL '1 month' - INTERVAL '1 day'
  )
  ON CONFLICT (user_id, feature, period_start, period_end)
  DO UPDATE SET
    usage_count = subscription_usage.usage_count + 1;
END;
$$ LANGUAGE plpgsql;
