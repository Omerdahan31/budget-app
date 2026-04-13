-- =============================================
-- Budget App - Supabase Schema
-- Run this in the Supabase SQL Editor
-- =============================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===== PROFILES =====
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===== USER SETTINGS =====
CREATE TABLE user_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  salary_raised BOOLEAN DEFAULT FALSE,
  mc_frozen BOOLEAN DEFAULT FALSE,
  current_month TEXT NOT NULL,
  budgets JSONB NOT NULL DEFAULT '{"food":1000,"dining":800,"fun":1200,"subs":235,"energy":85,"other":200}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- ===== TRANSACTIONS =====
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  category TEXT NOT NULL CHECK (category IN ('food','dining','fun','subs','energy','other')),
  description TEXT DEFAULT '',
  month TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_transactions_user_month ON transactions(user_id, month);
CREATE INDEX idx_transactions_created ON transactions(created_at DESC);

-- ===== DEBTS =====
CREATE TABLE debts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  debt_key TEXT NOT NULL,
  name TEXT NOT NULL,
  original_amount NUMERIC(12,2) NOT NULL,
  remaining_amount NUMERIC(12,2) NOT NULL,
  monthly_payment NUMERIC(10,2) NOT NULL,
  interest_rate NUMERIC(5,2) DEFAULT 0,
  payments_left INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, debt_key)
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE debts ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Users read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- User Settings
CREATE POLICY "Users full access to own settings"
  ON user_settings FOR ALL
  USING (auth.uid() = user_id);

-- Transactions
CREATE POLICY "Users full access to own transactions"
  ON transactions FOR ALL
  USING (auth.uid() = user_id);

-- Debts
CREATE POLICY "Users full access to own debts"
  ON debts FOR ALL
  USING (auth.uid() = user_id);

-- =============================================
-- TRIGGER: Auto-create profile + settings + debts on signup
-- =============================================

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Create profile
  INSERT INTO profiles (id) VALUES (NEW.id);

  -- Create settings with current month
  INSERT INTO user_settings (user_id, current_month)
  VALUES (
    NEW.id,
    EXTRACT(YEAR FROM NOW())::text || '-' || (EXTRACT(MONTH FROM NOW())::int - 1)::text
  );

  -- Seed default debts
  INSERT INTO debts (user_id, debt_key, name, original_amount, remaining_amount, monthly_payment, interest_rate, payments_left)
  VALUES
    (NEW.id, 'dad', 'החזר לאבא', 100000, 91080, 1980, 0, 46),
    (NEW.id, 'bank', 'הלוואה דיסקונט', 65000, 46462, 1176, 9, 47),
    (NEW.id, 'mc', 'מאסטרקארד מתגלגל', 17500, 17500, 2500, 14, 8);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =============================================
-- Enable Realtime for transactions (optional)
-- =============================================
ALTER PUBLICATION supabase_realtime ADD TABLE transactions;
