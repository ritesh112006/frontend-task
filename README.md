# CFM App — Construction Field Management

A responsive React.js web application for managing construction projects and daily progress reports. Built as part of the **GetFly Technologies Frontend Web Developer Intern Selection Task**.

---

## 🛠️ Tech Stack

| Category        | Technology              |
|-----------------|-------------------------|
| Framework       | React 19 (Vite)         |
| Routing         | React Router v6         |
| Styling         | Tailwind CSS v3         |
| HTTP Client     | Axios (mock data used)  |
| State Mgmt      | useState + useContext   |
| Build Tool      | Vite                    |

---

## ⚡ Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Clone & Run

```bash
# 1. Clone the repository
git clone <your-github-repo-url>
cd frontend-task

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

App runs at: **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔑 Demo Login Credentials

| Field    | Value            |
|----------|------------------|
| Email    | test@test.com    |
| Password | 123456           |

---

## ✅ Features Implemented

### Login Screen
- [x] Email + password fields with client-side validation
- [x] Show/hide password toggle
- [x] Mock authentication (`test@test.com` / `123456`)
- [x] Descriptive error message on failed login
- [x] Redirect to Project List on success
- [x] Demo credentials fill button

### Project List Screen
- [x] 5 hard-coded projects with name, status badge, start date, location, manager
- [x] Colour-coded status badges (Active = green, On Hold = amber, Completed = blue)
- [x] Click project card → opens DPR Form with that project pre-selected
- [x] Search/filter by name or location
- [x] Filter by status (All / Active / On Hold / Completed)
- [x] Empty state when no results match

### DPR Form Screen
- [x] Project dropdown (pre-selected if navigated from a card)
- [x] Date picker (capped at today)
- [x] Weather dropdown (Sunny / Cloudy / Rainy / Windy / Overcast)
- [x] Work Description textarea with character counter (min 20 chars)
- [x] Worker Count number input (1–1000)
- [x] Photo upload: 1–3 images with live thumbnail previews and remove button
- [x] Submit button with full validation — highlights all errors at once
- [x] Loading spinner during fake submission
- [x] Success toast / confirmation on submission
- [x] Back navigation to Project List

### Responsive Design
- [x] Mobile-first layout (375px base width)
- [x] Tablet breakpoints (768px)
- [x] Desktop layout (1280px+)
- [x] No horizontal scroll on any screen size

### Bonus Features
- [x] Dark mode toggle (persisted in localStorage, respects system preference)
- [x] Animated page transitions and hover effects
- [x] Sticky glassmorphism navbar
- [x] Session persistence (stays logged in across page refreshes)

---

## ❌ Not Implemented

- No real backend / database
- No real file upload (images stay in browser memory)
- No Redux (used Context API as instructed)
- No unit tests

---

## ⚠️ Known Issues / Limitations

- Photo previews are object URLs created with `URL.createObjectURL()` and are only valid for the current browser session. On form submission they are cleared, not uploaded anywhere.
- The mock login always accepts `test@test.com` / `123456` only. There is no sign-up flow.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky top bar with dark mode + logout
│   ├── ProtectedRoute.jsx  # Redirects unauthenticated users
│   ├── ProjectCard.jsx     # Individual project card
│   ├── Toast.jsx           # Auto-dismiss toast notification
│   └── PhotoUpload.jsx     # Image upload with previews
├── constants/
│   ├── projects.js         # Hard-coded project data
│   └── weather.js          # Weather options + status colours
├── context/
│   ├── AuthContext.jsx     # Auth state via useContext
│   └── ThemeContext.jsx    # Dark mode state via useContext
├── pages/
│   ├── LoginPage.jsx       # Login screen
│   ├── ProjectListPage.jsx # Project listing screen
│   └── DPRFormPage.jsx     # Daily Progress Report form
├── utils/
│   ├── auth.js             # mockLogin() utility
│   └── validation.js       # Form validators
├── App.jsx                 # Router + layout setup
├── main.jsx                # App entry point
└── index.css               # Tailwind + global styles
```

---

## 📬 Submission

- **GitHub Repository**: `<your-repo-url>`
- **Deployed Preview**: `<vercel/netlify-url>`
- **Video Walkthrough**: `<loom-url>`
- **Deadline**: 13th March 2026, 12:00 PM
- **Mail to**: contact@getflytechnologies.com
