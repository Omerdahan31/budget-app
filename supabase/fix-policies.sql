-- Fix: Add missing INSERT policies

-- Profiles needs INSERT policy for the trigger
CREATE POLICY "Users insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Ensure user_settings has explicit INSERT policy
CREATE POLICY "Users insert own settings"
  ON user_settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Ensure transactions has explicit INSERT policy
CREATE POLICY "Users insert own transactions"
  ON transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Ensure debts has explicit INSERT policy
CREATE POLICY "Users insert own debts"
  ON debts FOR INSERT
  WITH CHECK (auth.uid() = user_id);
