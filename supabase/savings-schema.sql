-- Savings & Investments Schema
-- Run this in Supabase SQL editor

-- ============= savings_accounts =============
CREATE TABLE savings_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  account_key TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('pension','provident','education_fund','investment')),
  provider TEXT DEFAULT '',
  monthly_employee NUMERIC(10,2) DEFAULT 0,
  monthly_employer NUMERIC(10,2) DEFAULT 0,
  current_balance NUMERIC(14,2) DEFAULT 0,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, account_key)
);

-- ============= savings_snapshots =============
CREATE TABLE savings_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  account_key TEXT NOT NULL,
  month TEXT NOT NULL,        -- "YYYY-M" format (0-indexed month)
  balance NUMERIC(14,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, account_key, month)
);

-- ============= stock_holdings =============
CREATE TABLE stock_holdings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  ticker TEXT NOT NULL,
  name TEXT NOT NULL,
  quantity NUMERIC(12,4) NOT NULL,
  avg_buy_price NUMERIC(12,2) DEFAULT 0,
  current_price NUMERIC(12,2) DEFAULT 0,
  last_price_update TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, ticker)
);

-- ============= RLS =============
ALTER TABLE savings_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE savings_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_holdings ENABLE ROW LEVEL SECURITY;

-- savings_accounts policies
CREATE POLICY "users_select_own_savings_accounts"
  ON savings_accounts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "users_insert_own_savings_accounts"
  ON savings_accounts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "users_update_own_savings_accounts"
  ON savings_accounts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "users_delete_own_savings_accounts"
  ON savings_accounts FOR DELETE USING (auth.uid() = user_id);

-- savings_snapshots policies
CREATE POLICY "users_select_own_savings_snapshots"
  ON savings_snapshots FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "users_insert_own_savings_snapshots"
  ON savings_snapshots FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "users_update_own_savings_snapshots"
  ON savings_snapshots FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "users_delete_own_savings_snapshots"
  ON savings_snapshots FOR DELETE USING (auth.uid() = user_id);

-- stock_holdings policies
CREATE POLICY "users_select_own_stock_holdings"
  ON stock_holdings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "users_insert_own_stock_holdings"
  ON stock_holdings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "users_update_own_stock_holdings"
  ON stock_holdings FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "users_delete_own_stock_holdings"
  ON stock_holdings FOR DELETE USING (auth.uid() = user_id);

-- ============= updated_at triggers =============
-- Note: if update_updated_at_column() already exists in your DB, skip this CREATE.
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER savings_accounts_updated_at
  BEFORE UPDATE ON savings_accounts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER stock_holdings_updated_at
  BEFORE UPDATE ON stock_holdings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
