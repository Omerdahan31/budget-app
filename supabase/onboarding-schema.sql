-- =============================================
-- Onboarding & Households Schema
-- Run this in Supabase SQL editor AFTER the base schema
-- =============================================

-- ============= Extend user_settings =============
ALTER TABLE user_settings
  ADD COLUMN IF NOT EXISTS onboarding_state TEXT DEFAULT 'welcome',
  ADD COLUMN IF NOT EXISTS onboarding_mode TEXT CHECK (onboarding_mode IN ('solo', 'family')),
  ADD COLUMN IF NOT EXISTS intent TEXT CHECK (intent IN (
    'stop_guessing', 'exit_minus', 'save_big', 'just_breathe',
    'track_together', 'save_together', 'stop_fighting', 'curious_together'
  )),
  ADD COLUMN IF NOT EXISTS display_name TEXT,
  ADD COLUMN IF NOT EXISTS partner_name TEXT,
  ADD COLUMN IF NOT EXISTS salary_amount NUMERIC(10,2),
  ADD COLUMN IF NOT EXISTS partner_salary NUMERIC(10,2),
  ADD COLUMN IF NOT EXISTS num_children INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS savings_goal_type TEXT,
  ADD COLUMN IF NOT EXISTS savings_goal_amount NUMERIC(12,2),
  ADD COLUMN IF NOT EXISTS onboarding_completed_at TIMESTAMPTZ;

-- ============= households =============
CREATE TABLE households (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT DEFAULT 'הבית שלנו',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============= household_members =============
CREATE TABLE household_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id UUID NOT NULL REFERENCES households(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('owner', 'member')),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(household_id, user_id)
);

-- ============= household_invites =============
CREATE TABLE household_invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id UUID NOT NULL REFERENCES households(id) ON DELETE CASCADE,
  invited_by UUID NOT NULL REFERENCES auth.users(id),
  invite_code TEXT UNIQUE NOT NULL,
  partner_name TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'expired')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days')
);

-- ============= Extend transactions =============
ALTER TABLE transactions
  ADD COLUMN IF NOT EXISTS ownership TEXT DEFAULT 'personal'
    CHECK (ownership IN ('shared', 'personal', 'pocket')),
  ADD COLUMN IF NOT EXISTS household_id UUID REFERENCES households(id);

-- ============= RLS =============
ALTER TABLE households ENABLE ROW LEVEL SECURITY;
ALTER TABLE household_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE household_invites ENABLE ROW LEVEL SECURITY;

-- Households: members can see their own household
CREATE POLICY "members_select_own_household"
  ON households FOR SELECT
  USING (id IN (
    SELECT household_id FROM household_members WHERE user_id = auth.uid()
  ));

-- Households: any authenticated user can create (during onboarding)
CREATE POLICY "authenticated_insert_household"
  ON households FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- Household members: see members of your household
CREATE POLICY "members_select_household_members"
  ON household_members FOR SELECT
  USING (household_id IN (
    SELECT household_id FROM household_members WHERE user_id = auth.uid()
  ));

-- Household members: insert yourself into a household
CREATE POLICY "users_insert_own_membership"
  ON household_members FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Invites: creator can manage their invites
CREATE POLICY "creator_manage_invites"
  ON household_invites FOR ALL
  USING (invited_by = auth.uid());

-- Invites: anyone can read by code (for accepting)
CREATE POLICY "anyone_select_invite"
  ON household_invites FOR SELECT
  USING (true);

-- Invites: any authenticated user can update status (for accepting)
CREATE POLICY "authenticated_update_invite"
  ON household_invites FOR UPDATE
  USING (auth.uid() IS NOT NULL);

-- ============= Update handle_new_user trigger =============
-- Remove hardcoded debt seeding, add display_name extraction
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Create profile with display name from auth metadata
  INSERT INTO profiles (id, display_name)
  VALUES (
    NEW.id,
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      split_part(NEW.email, '@', 1)
    )
  );

  -- Create settings with current month
  INSERT INTO user_settings (user_id, current_month, display_name)
  VALUES (
    NEW.id,
    EXTRACT(YEAR FROM NOW())::text || '-' || (EXTRACT(MONTH FROM NOW())::int - 1)::text,
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      split_part(NEW.email, '@', 1)
    )
  );

  -- No more hardcoded debts - users add their own

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
