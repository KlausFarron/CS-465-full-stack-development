# CS-465-full-stack-development
Full stack application through the utilization of programming language frameworks.


## Setting Up the First Administrator

Only a logged-in administrator can create new admin accounts, because `/api/register`
requires a valid login token. On a new installation there is no administrator yet, so
the first one is created with a setup script.

### Steps
1. Make sure MongoDB is running and `npm install` has been run in the project folder.
2. From the project folder, run the script with the administrator's name, email, and password:
   ```
   node scripts/create-admin.js "Your Name" you@example.com 'YourPassword'
   ```
   In PowerShell, put the password in single quotes so characters like `$` are not changed.
3. The script should print: `Created the first admin account for you@example.com.`
4. Start the application (`npm start` in the project folder and `ng serve` in `app_admin`),
   then log in to the admin site at http://localhost:4200.
5. To add more administrators, log in first and send a `POST` request to `/api/register`
   with the login token (Bearer token) and the new account's name, email, and password.

### Security
- The script creates an account only if no accounts exist yet. After the first
  administrator is created, it refuses to run, so it cannot be used to add accounts later.
- The password must be at least 8 characters, the same rule as `/api/register`.
- The password is stored only as a salted hash, never as plain text, and it is not
  written in the code or any file.
- The command, including the password, may be saved in the terminal history. On a shared
  computer, clear the terminal history after running the script.
