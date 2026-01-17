/*
  # Create Contact Messages Table

  ## Overview
  This migration creates the contact_messages table to store inquiries submitted through the portfolio website's contact form.

  ## New Tables
  
  ### `contact_messages`
  - `id` (uuid, primary key) - Unique identifier for each message
  - `name` (text, required) - Name of the person submitting the message
  - `email` (text, required) - Email address of the sender
  - `message` (text, required) - The message content
  - `created_at` (timestamptz) - Timestamp when the message was submitted
  - `read` (boolean, default false) - Flag to track if admin has read the message

  ## Security
  - Enable RLS on `contact_messages` table
  - Add policy to allow anyone to insert messages (public contact form)
  - Add policy to allow authenticated users to read all messages (admin access)

  ## Notes
  - Public users can submit messages without authentication
  - Only authenticated users (admins) can view submitted messages
  - Messages are timestamped for organization and tracking
*/

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  read boolean DEFAULT false
);

-- Enable Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert messages (public contact form)
CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users can read messages (admin access)
CREATE POLICY "Authenticated users can read all messages"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated users can update read status
CREATE POLICY "Authenticated users can update messages"
  ON contact_messages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);