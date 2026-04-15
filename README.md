# Take-Home Task: Feedback Feature

## Background

acemate is an AI-powered learning platform that helps students study more effectively by turning their notes and university documents into summaries, quizzes, flashcards, and practice exams.

This repo is a Next.js + Supabase boilerplate with authentication already implemented.

## What's Provided

- **Next.js 15** + **Supabase** boilerplate
- **Authentication** (sign up / sign in / sign out) — already implemented

## The Task

Build a feedback feature that lets authenticated users report bugs, request features, or share general thoughts about the platform. Think of it as a persistent way for users to reach the team — a button or dialog available throughout the app.

What exactly you collect, how you design the database, and how you build the UI is up to you.

Focus on quality over completion. Aim for 45 minutes — we care more about the decisions you make and the quality of what you produce than whether you finish everything.

## Setup

1. [Download and install Docker](https://www.docker.com/products/docker-desktop/) if you haven't already
2. Install the Supabase CLI: `brew install supabase/tap/supabase`
3. Install dependencies: `pnpm install`
4. Start the local Supabase instance: `supabase start`
5. Copy the output credentials into a `.env.local` file at the project root:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<API URL from supabase start output>
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable key from supabase start output>
   ```
6. Start the app: `pnpm run dev`
7. Open [http://localhost:3000](http://localhost:3000) and create an account — you'll be redirected straight to the protected page where you'll build the feature

## Bonus

Classify submitted feedback using AI.

## Submission

Fork this repo, build your feature on your fork, and open a PR back to the original when done.
