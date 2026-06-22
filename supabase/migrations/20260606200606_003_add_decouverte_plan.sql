-- Update subscription_plan to include 'decouverte'
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_subscription_plan_check;

ALTER TABLE profiles ADD CONSTRAINT profiles_subscription_plan_check 
  CHECK (subscription_plan IN ('decouverte', 'plume', 'starter', 'pro', 'premium', 'artillerie'));

-- Set default plan to 'decouverte' for new users
ALTER TABLE profiles ALTER COLUMN subscription_plan SET DEFAULT 'decouverte';