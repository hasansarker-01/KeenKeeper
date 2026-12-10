# KeenKeeper — Keep Your Friendships Alive

KeenKeeper is a personal friendship tracker. See who you have not talked to in a while, set how often you want to connect, and log calls, texts and video chats to build an interaction history.

## Features

- **Friend dashboard** with summary cards and a responsive grid of friend cards colour-coded by status (Overdue, Almost Due, On-Track).
- **Friend details** with contact stats, a relationship goal, and a Quick Check-in panel. Each Call, Text or Video check-in is added to the timeline and confirmed with a toast.
- **Timeline and analytics** with filtering, sorting and search, plus a Recharts pie chart of interaction types.

## Technologies

Next.js 15 (App Router), React 19, Tailwind CSS 4, Recharts, and a JSON data source (`public/friends.json`).

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project Structure

```
app/          Routes: Home, friend details, timeline, stats, 404
components/   Navbar, Footer, FriendCard, SummaryCards, Loader, Providers
lib/          Status helpers, data hook, timeline and toast contexts
public/       friends.json and icons
```
