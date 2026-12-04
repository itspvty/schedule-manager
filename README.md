# Schedule Manager

A web application designed to make scheduling events with groups easier by comparing everyone's availability and highlighting the best possible meeting times!

## Run locally

Install Node.js 24 or newer with npm. Open a terminal in the repository root and run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Create a group with a name and a start date. Open its invite link in another browser, or enter its code on the homepage. Groups are kept in memory until the backend restarts. Press Ctrl+C in the terminal to stop both servers.

To share across devices on the same Wi-Fi, run `node backend/server.ts` and `npx vite --host` in separate terminals instead of `npm run dev`. Open Vite's Network URL before creating the group so the invite link uses your computer's network address.

I made it so every group has three days of one-hour slots from 9 AM to 6 PM. Just enter your name, check the hours you can meet, and then save. Reopen the link to edit your response. Saving with no hours checked implies none of the times work for you.

The 9 AM to 6 PM window uses the group creator's time zone. When you open an invite, the calendar shows each slot under your own local date and time.

EXAMPLE: If person A picks 2 PM and 3 PM and person B picks just 3 PM on the same day, the calendar shows `1/2` at 2 PM and `2/2` at 3 PM. Both people can make 3 PM, so it would be green in this case.

## Goal

Finding a time when everyone in a group is available can be frustrating, especially when people have different class and work schedules. This tool aims to simplify this process by letting people share their availability through a shared calendar and automatically finding the times that work best for the group, with scored rankings from most convinent to less convinent ones that could still work.

## MVP Features

The initial version of the application will include:

- Creating scheduling groups with shareable invitation links
- Joining groups without requiring an account
- An interactive calendar for selecting available time slots
- Submitting and updating individual availability
- Backend logic to compare participants' availability
- A color-coded calendar showing the best times for the group

The goal is to create a simple and usable scheduling tool that aids the problem.

## Tech Stack

**Frontend**
- TypeScript
- React
- Vite
- Tailwind CSS
- date-fns

**Backend**
- Node.js
- Express
- TypeScript
- @date-fns/tz

**Data Storage**
- Temporary in-memory storage for the initial implementation
- MongoDB and Mongoose if time allows

**Development**
- Git and GitHub for version control

## Development Plan

1. Initialize the repository and project structure
2. Build the homepage and group creation/joining forms
3. Implement backend endpoints for groups and invitations
4. Connect the frontend and backend
5. Build the availability calendar
6. Implement availability submissions
7. Add availability comparison and scoring logic
8. Display results using a color-coded calendar
9. Test, optimize, and improve responsiveness
10. If time, add MongoDB

## Roadmap

- [ ] Google Calendar and Outlook integration
- [x] Automatic time zone conversions
- [ ] Email reminders and notifications
- [ ] Recurring availability schedules
- [ ] Groups and optional user accounts
