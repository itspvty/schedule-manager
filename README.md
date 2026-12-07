# Schedule Manager

A web application designed to make scheduling events with groups easier by comparing everyone's availability and highlighting the best possible meeting times!

## The Problem

Finding a time when everyone in a group is available can be irritating, especially when people have different class and work schedules. I want to make it easier to check everyone's availability and find times that work for the most people without creating tons of extra work for everyone.

## Run locally

Install Git and Node.js 24 or newer with npm. In a terminal, run these commands.

```sh
git clone https://github.com/itspvty/schedule-manager.git
cd schedule-manager
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Create a group with a name and a start date. Open its invite link in another browser, or enter its code on the homepage. Groups are kept in memory until the backend restarts. Press Ctrl+C in the terminal to stop both servers.

To share across devices on the same Wi-Fi, run `node backend/server.ts` and `npx vite --host` in separate terminals instead of `npm run dev`. Open Vite's Network URL before creating the group so the invite link uses your computer's network address.

## How It Works

I made it so every group has three days of one-hour slots from 9 AM to 6 PM. Just enter your name, check the hours you can meet, and then save. Reopen the link in the same browser to edit your response. Saving with no hours checked implies none of the times work for you.

The 9 AM to 6 PM window uses the group creator's time zone. When you open an invite, the calendar shows each slot under your own local date and time.

Each browser gets an edit token for the group. When someone saves, the server set/replaces their response and counts how many people picked each hour. You can refresh to see new changes from other people.

EXAMPLE: If person A picks 2 PM and 3 PM and person B picks just 3 PM on the same day, the calendar shows `1/2` at 2 PM and `2/2` at 3 PM. Both people can make 3 PM, so it would be green in this case.

![System diagram showing group creation, invite links, availability submissions, and the results calendar](docs/system-diagram.png)

[Editable diagram](docs/system-diagram.drawio) · [Eisenhower matrix](docs/eisenhower-matrix.pdf)

## Tech Stack

**Frontend**

- TypeScript
- React
- Vite
- CSS
- date-fns

**Backend**

- Node.js
- Express
- TypeScript
- @date-fns/tz

**Data Storage**

- In-memory maps on the server for groups and responses
- Browser local storage for each group's edit token

**Development**

- Git and GitHub for version control

## Roadmap

- [x] Create and join groups through a link or invite code
- [x] Submit and edit availability
- [x] Score time slots and highlight the best times
- [x] Automatic time zone conversions
- [ ] Google Calendar and Outlook integration
- [ ] Email reminders and notifications
- [ ] Recurring availability schedules
- [ ] Persistent groups and optional user accounts

## Demo

[Schedule Manager video walkthrough](https://aries.pizza/public/purdue/cs19300/finalprojectvideo)
