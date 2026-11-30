# Join

Join is a responsive Kanban tool for managing tasks and contacts. It was created as a learning project during a web development bootcamp.

## Features

- Sign in with an email address and password or as a guest
- Create, edit, and delete tasks
- Manage tasks on a Kanban board and move them using drag and drop
- Search tasks by title or description
- View task details, including priority, due date, assignees, and subtasks
- Create, edit, delete, and search contacts
- Assign contacts to tasks
- View a task overview on the dashboard
- Responsive layout for desktop and mobile devices

## Technologies

- HTML
- CSS
- JavaScript (ES Modules)
- Firebase Authentication
- Firebase Realtime Database

## Run the project locally

The project does not require a package manager. Run it through a local web server because the application uses JavaScript modules and Firebase.

1. Clone the repository:

   ```bash
   git clone <REPOSITORY-URL>
   ```

2. Open the project folder in Visual Studio Code.

3. Open `index.html` using a local server extension, such as **Live Server**.

> Do not open the application directly using `file://`.

## Set up Firebase

The Firebase configuration is located in `scripts/firebase.js`. To set up your own installation:

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).

2. Enable **Firebase Authentication** and **Realtime Database**.

3. Replace the Firebase configuration in `scripts/firebase.js` with your own project's configuration.

4. Enable the desired sign-in providers, including email/password and anonymous sign-in if needed.

5. Set secure database rules.

6. Authorize your hosting domain in Firebase for sign-in.

## Project structure

```text
.
├── assets/       # Icons and fonts
├── CSS/          # Stylesheets
├── html/         # Application pages
├── scripts/      # JavaScript modules
├── index.html    # Login page
├── script.js     # Shared functions
└── style.css     # Global styles
```

## Note

> This is a practice project created for learning purposes during our training at [Developer Akademie](https://developerakademie.com).
