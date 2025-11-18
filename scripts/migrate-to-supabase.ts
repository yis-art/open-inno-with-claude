/**
 * Migration script to upload topics from local JSON to Supabase
 * Run this once to populate the database
 *
 * Usage: npx tsx scripts/migrate-to-supabase.ts
 */

import { createClient } from '@supabase/supabase-js';
import topics from '../data/topics.json';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function migrateTopics() {
  console.log('🚀 Starting migration...\n');

  // Transform JSON data to match Supabase schema
  const transformedTopics = topics.map((topic) => ({
    id: topic.id,
    region: topic.region,
    region_name: topic.regionName,
    category: topic.category,
    category_name: topic.categoryName,
    title: topic.title,
    tagline: topic.tagline,
    background: topic.background,
    current_status: topic.currentStatus,
    expected_outcome: topic.expectedOutcome,
    difficulty: topic.difficulty,
    team_size: topic.teamSize,
    required_skills: topic.requiredSkills,
    duration: topic.duration,
    support_items: topic.supportItems,
    provider: topic.provider,
    image_url: topic.imageUrl,
    location: topic.location,
    registered_at: new Date(topic.registeredAt).toISOString(),
    interested_count: topic.interestedCount,
    is_verified: topic.isVerified,
    deadline: topic.deadline ? new Date(topic.deadline).toISOString() : null,
  }));

  console.log(`📊 Found ${transformedTopics.length} topics to migrate\n`);

  // Insert data
  const { data, error } = await supabase
    .from('topics')
    .insert(transformedTopics)
    .select();

  if (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }

  console.log(`✅ Successfully migrated ${data?.length || 0} topics\n`);

  // Verify
  const { count } = await supabase
    .from('topics')
    .select('*', { count: 'exact', head: true });

  console.log(`📈 Total topics in database: ${count}\n`);
  console.log('✨ Migration complete!');
}

migrateTopics();
