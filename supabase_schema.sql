
-- Enable PostGIS extension for geolocation queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create users table (synchronized with Firebase Auth)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY, -- This will match the Firebase UID
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    role TEXT CHECK (role IN ('freelancer', 'client', 'both')),
    bio TEXT,
    skills TEXT[],
    rating FLOAT DEFAULT 5.0,
    ai_insights JSONB, -- Detailed AI-driven evaluation
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create gigs table
CREATE TABLE IF NOT EXISTS public.gigs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    pay NUMERIC NOT NULL,
    location_name TEXT NOT NULL,
    location_geom GEOMETRY(Point, 4326), -- PostGIS point for coordinates
    type TEXT, -- e.g., 'Video', 'Photo', 'Tech'
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Row Level Security (RLS) Policies

-- Users Table Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all profiles" 
ON public.users FOR SELECT 
USING (true);

CREATE POLICY "Users can update their own profile" 
ON public.users FOR UPDATE 
USING (auth.uid()::uuid = id);

-- Gigs Table Policies
ALTER TABLE public.gigs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Gigs are viewable by everyone" 
ON public.gigs FOR SELECT 
USING (true);

-- Authenticated is handled by Supabase Auth usually, but since we use Firebase, 
-- we'll rely on the service role or a custom JWT mapping if we wanted deep integration.
-- For now, we'll keep it simple: if you have a valid session in Supabase.
CREATE POLICY "Authenticated users can create gigs" 
ON public.gigs FOR INSERT 
WITH CHECK (true); -- We will enforce auth in the app logic for now

CREATE POLICY "Creators can update their own gigs" 
ON public.gigs FOR UPDATE 
USING (auth.uid()::uuid = creator_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS gigs_location_idx ON public.gigs USING GIST (location_geom);
CREATE INDEX IF NOT EXISTS gigs_creator_id_idx ON public.gigs (creator_id);
