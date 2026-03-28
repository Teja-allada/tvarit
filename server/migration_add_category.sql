-- Add category column to ingredients table if it doesn't exist
ALTER TABLE ingredients ADD COLUMN IF NOT EXISTS category VARCHAR(50) DEFAULT 'other';
