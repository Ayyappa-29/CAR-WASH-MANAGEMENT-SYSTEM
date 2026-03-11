# Steps to Clear Browser Cache and Fix Admin Login

## Option 1: Clear Browser Storage (Recommended)
1. Open your browser where the app is running
2. Press `F12` to open Developer Tools
3. Go to the **Application** tab (Chrome) or **Storage** tab (Firefox)
4. In the left sidebar, find **Local Storage**
5. Click on your localhost URL (e.g., `http://localhost:5173`)
6. Click "Clear All" or delete these specific items:
   - `carwash_token`
   - `carwash_user`
   - `isAdmin`
7. Close Developer Tools
8. **Hard refresh the page**: Press `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)

## Option 2: Open in Incognito/Private Window
1. Open a new **Incognito/Private** browser window
2. Navigate to your app (http://localhost:5173)
3. Try logging in as admin

## After Clearing:
1. Go to Register page
2. Register a new account with "Official" role selected
3. Go to Admin Login page
4. Login with those credentials
5. You should be redirected to Admin Dashboard

## Still Not Working?
Let me know what page you're being redirected to and I'll investigate further.
