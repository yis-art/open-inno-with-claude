-- Quest for Community Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create topics table
CREATE TABLE IF NOT EXISTS topics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Basic info
  region TEXT NOT NULL CHECK (region IN ('cheongdo', 'mungyeong', 'boeun', 'taebaek')),
  region_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('idle-space', 'heritage', 'commerce', 'product', 'tourism', 'environment')),
  category_name TEXT NOT NULL,

  -- Core information
  title TEXT NOT NULL,
  tagline TEXT NOT NULL,

  -- Detailed information
  background TEXT NOT NULL,
  current_status TEXT NOT NULL,
  expected_outcome TEXT NOT NULL,

  -- Project information
  difficulty TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  team_size TEXT NOT NULL,
  required_skills TEXT[] NOT NULL,
  duration TEXT NOT NULL,

  -- Support information
  support_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  provider JSONB NOT NULL,

  -- Meta information
  image_url TEXT NOT NULL,
  location TEXT NOT NULL,
  registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  interested_count INTEGER NOT NULL DEFAULT 0,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  deadline TIMESTAMPTZ,

  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create index for common queries
CREATE INDEX IF NOT EXISTS idx_topics_region ON topics(region);
CREATE INDEX IF NOT EXISTS idx_topics_category ON topics(category);
CREATE INDEX IF NOT EXISTS idx_topics_difficulty ON topics(difficulty);
CREATE INDEX IF NOT EXISTS idx_topics_is_verified ON topics(is_verified);
CREATE INDEX IF NOT EXISTS idx_topics_deadline ON topics(deadline);

-- Create full-text search index
CREATE INDEX IF NOT EXISTS idx_topics_search ON topics
USING gin(to_tsvector('korean', title || ' ' || tagline || ' ' || background));

-- Enable Row Level Security (RLS)
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;

-- Create policy: Anyone can read verified topics
CREATE POLICY "Anyone can view verified topics"
  ON topics FOR SELECT
  USING (is_verified = true);

-- Create policy: Authenticated users can view all topics (for admin later)
CREATE POLICY "Authenticated users can view all topics"
  ON topics FOR SELECT
  TO authenticated
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_topics_updated_at BEFORE UPDATE ON topics
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to increment interested_count
CREATE OR REPLACE FUNCTION increment_interested_count(topic_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE topics
  SET interested_count = interested_count + 1
  WHERE id = topic_id;
END;
$$ language 'plpgsql';
