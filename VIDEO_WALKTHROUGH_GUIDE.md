# Video Walkthrough Presentation Guide

This guide is designed to help you record your 5–10 minute Loom video explaining the Construction Field Management App. Keep this document open on a second screen or printed out while you record.

## ⏱️ Suggested Timeline (approx. 6-8 minutes total)
1. **Introduction & Tech Stack** (1 min)
2. **Folder Structure & Architecture** (1 min)
3. **App Demo** (3 mins)
4. **Code Deep Dive** (2 mins)
5. **Conclusion** (30 secs)

---

## 🎬 Script & Talking Points

### 1. Introduction & Tech Stack (0:00 - 1:00)
**Action:** Start with your camera on, showing your face. Have the login screen of the app open in the background.
**What to say:**
* "Hi there! My name is [Your Name], and this is my submission for the Frontend Web Developer Intern task."
* "I've built a responsive Construction Field Management application."
* "For the tech stack, I chose **React.js** scaffolded with **Vite** for fast performance."
* "For routing, I used **React Router v6**."
* "For styling, I used **Tailwind CSS**. It allowed me to rapidly build a clean, responsive UI and easily implement a dark mode."
* "Instead of Redux, I used React's built-in **Context API** (`useContext`) for state management because the state requirements (just auth and theme) were relatively simple, adhering to the requirement to avoid prop drilling."

### 2. Folder Structure & Architecture (1:00 - 2:00)
**Action:** Switch to VS Code and show the `src` folder expanded.
**What to say:**
* "Before showing the app, I want to briefly highlight how I organized the code."
* "I kept the architecture modular and scalable:"
  * **`pages/`**: Contains the main route views (`LoginPage`, `ProjectListPage`, `DPRFormPage`).
  * **`components/`**: Contains reusable UI elements like the `Navbar`, `ProjectCard`, and a custom `PhotoUpload` component.
  * **`context/`**: Holds my `AuthContext` and `ThemeContext`.
  * **`utils/`**: Contains pure functions. `auth.js` for the mock login API, and `validation.js` which handles all the form validation logic centrally instead of cluttering the components.
  * **`constants/`**: Holds the hard-coded mock project data.

### 3. App Demo - Screen by Screen (2:00 - 5:00)
**Action:** Switch back to the browser and walk through the app.

**Step A: The Login Screen**
* **Action:** Click "Sign In" while empty to show validation errors. Then click "Fill demo credentials" and log in.
* **What to say:** "Starting at the Login screen, I've implemented client-side validation. If I try to submit empty or invalid data, user-friendly error messages appear immediately. Since there is no actual backend, I created a mock authentication utility with an artificial delay to simulate a real network request. I'll use the demo credentials to log in."

**Step B: The Project List Screen**
* **Action:** Point out the layout. Type something in the search bar. Click the status filters ("Active", "Completed"). Resize the browser window to show mobile responsiveness. Toggle Dark Mode.
* **What to say:** "Upon login, we enter the Protected Route and see the Project List. The data is pulled from a local JSON constant. I implemented a few bonus features here:"
  * "First, a dynamic search and filter system by status."
  * "Second, a dark mode toggle in the navbar that persists the user's preference."
  * "And as requested, the entire layout is strictly mobile-first. If I resize the window to mobile width, the grid collapses into a single column with no horizontal scrolling."

**Step C: The DPR (Daily Progress Report) Form**
* **Action:** Click on a project card to open the form. Point out that the project dropdown is already selected. Fill out the form. Upload a couple of images. Submit the form to show the success toast.
* **What to say:** "Clicking a card dynamically routes us to the DPR form and passes the project ID, pre-selecting it in the dropdown."
* "This form handles complex state. The date picker is restricted to today or past dates. The description has a character counter."
* "For the photo requirement, I built a custom `PhotoUpload` component that handles file selection, generates live thumbnail previews using `URL.createObjectURL`, and caps the upload at 3 images."
* "All inputs have strict validation before submission. Upon success, the form resets and a Toast notification appears."

### 4. Code Deep Dive (5:00 - 7:00)
**Action:** Switch back to VS Code. Show 1 or 2 files you are proud of. 

**Highlight 1: AuthContext (`src/context/AuthContext.jsx`)**
* **What to say:** "To manage the user session without prop-drilling, I wrapped the app in an `AuthProvider`. It initializes state by checking `localStorage`, which means if the user refreshes the page, they don't get logged out immediately. The `ProtectedRoute` component then consumes this context to guard the `/projects` and `/dpr` routes."

**Highlight 2: Validation Logic (`src/utils/validation.js`)**
* **What to say:** "Another architectural decision I made was extracting validation logic away from the UI components. In `validation.js`, I have pure functions taking the form objects and returning error objects. This makes the components much cleaner and makes the validation logic highly testable."

### 5. Conclusion (7:00 - 7:30)
**Action:** Switch back to the browser showing the app in Dark Mode.
**What to say:** 
* "To summarize, I've delivered a responsive, component-driven React application that fulfills all core requirements, including the bonus dark mode and filtering implementations."
* "The code is clean, modular, and ready to be connected to a real backend API."
* "Thank you for reviewing my submission, and I look forward to your feedback!"

---

## 💡 Quick Recording Tips
* **Pacing:** Don't rush. Speak clearly.
* **Mistakes:** If you stumble over a word, just keep going. It doesn't need to be perfect.
* **Preparation:** Have all apps (Browser with app running, VS Code) open and ready before you hit record.
* **Tool:** Use Loom (loom.com). It allows you to record your screen and webcam simultaneously, which adds a nice personal touch.
