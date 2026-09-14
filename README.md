# Family Travel Tracker

A full-stack web application that helps family members keep track of the countries they have visited. Each member has a personal profile and color, with their travel history displayed on a world map.

## Features

- Add family members with a name and preferred color.
- Switch between family members to view their travel history.
- Search for countries by name and add them to the selected member’s visited list.
- Highlight visited countries on an SVG world map.
- Display the selected member’s total number of recorded country visits.
- Store profiles and travel records in PostgreSQL.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript and EJS
- **Backend:** Node.js and Express.js
- **Database:** PostgreSQL
- **Packages:** `pg`, `body-parser`, `ejs` and `express`

## How It Works

Express handles profile selection and country submissions. PostgreSQL stores family members and their visited countries, while EJS renders the selected member’s data. Client-side JavaScript uses country codes to color the corresponding regions on the map.

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/SABBYYYYY/Family-Travel-Tracker.git
cd Family-Travel-Tracker
npm install
```

### 2. Set up PostgreSQL

Create a database named `world`.

The application requires three tables:

- `users`: family member IDs, names and colors.
- `visited_countries`: country codes linked to family member IDs.
- `countries`: country names and their two-letter country codes.

The relevant schema and sample data for `users` and `visited_countries` are in the **EXERCISE SOLUTION AND SETUP** section of `queries.sql`.

**Setup notes:**

- `queries.sql` also contains unrelated SQL exercises, so do not run the entire file as a setup script.
- The exercise setup includes `DROP TABLE` statements; use it only with a disposable development database.
- The `countries` lookup table and its dataset must be created and populated separately. It needs `country_name` and `country_code` columns.
- Keep the sample users for the initial run: the current application starts with user ID `1`.

### 3. Configure the database connection

Update the PostgreSQL connection settings in `index.js` to match your local database.

### 4. Start the application

```bash
node index.js
```

Open [http://localhost:3000](http://localhost:3000).

## Main Project Files

- `index.js` — Express server, routes and database queries.
- `views/index.ejs` — Family selection, country form and world map.
- `views/new.ejs` — New family member form.
- `public/` — Static assets and styles.
- `queries.sql` — SQL exercises and travel tracker table setup.

## Current Scope

This is a learning project for managing family profiles and visualizing travel data. Profile selection is stored in server memory and shared across browser sessions; profiles are not authenticated user accounts.

## Learning Focus

- Building routes with Express.
- Rendering dynamic pages with EJS.
- Working with relational data and PostgreSQL queries.
- Connecting form submissions to persistent storage.
- Updating an SVG map with JavaScript.

## Author

[Sabyasachi Sinha](https://github.com/SABBYYYYY)
