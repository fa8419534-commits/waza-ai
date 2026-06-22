-- Update subscription_plan to include 'plume'
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_subscription_plan_check;

ALTER TABLE profiles ADD CONSTRAINT profiles_subscription_plan_check 
  CHECK (subscription_plan IN ('plume', 'starter', 'pro', 'premium', 'artillerie'));

-- Update existing profiles that have 'starter' to show the new default
-- (keeping starter as default for backward compatibility)