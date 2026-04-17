OVERVIEW

This document defines how AI agents (and developers) should build, test, and maintain the project.

The system is a mobile-first, real-time jeepney tracking platform using a BLE beacon model and Firebase backend.

🧱 Project Structure
/apps
  /driver-app        # React Native (Expo)
  /passenger-app     # React Native (Expo)
  /admin-dashboard   # Next.js (Web)

/packages
  /ui                # Shared UI components
  /utils             # Utility functions
  /firebase          # Firebase config + services
⚙️ Build & Run Commands
Root (Monorepo)
npm install
npm run dev
Driver App
cd apps/driver-app
npm install
npx expo start
Passenger App
cd apps/passenger-app
npm install
npx expo start
Admin Dashboard
cd apps/admin-dashboard
npm install
npm run dev
Firebase (Functions)
cd packages/firebase
firebase deploy
🧪 Testing Instructions
General Rules
Test on real Android device (no emulator for low-spec machines)
Test BLE features with at least 2 devices
Always test:
Online mode
Poor connection scenarios
Manual Test Cases
Driver App
Login
Start trip
GPS updates every few seconds
BLE broadcast starts/stops correctly
Passenger App
Detect nearby jeep beacon
Send detection to backend
Display:
Jeep location
Estimated passengers
Status (Full / Not Full)
Backend (Firebase)
Verify Firestore writes:
trips
detections
Check real-time updates
Validate estimation logic
Expected Behavior
No crashes
Real-time updates < 3 seconds delay
No duplicate detections spam
🎨 Code Style Rules
General
Use ES6+ syntax
Prefer async/await
No unused variables
Keep functions small and focused
Naming Conventions
Variables → camelCase
Components → PascalCase
Files → kebab-case
React Native Rules
Use functional components only
Use hooks (no class components)
Keep components under ~150 lines
Extract reusable logic into /packages/utils
State Management
Use Zustand only
Avoid global state unless necessary
Keep state minimal
Firebase Rules
Flat collections (avoid deep nesting)
Always validate data before write
Use timestamps
Secure with rules early
BLE Rules
Stop scanning when not needed
Avoid continuous scanning loops
Handle permissions explicitly
🔄 Git Workflow
Branching Strategy
main        # production-ready
dev         # integration branch
feature/*   # new features
fix/*       # bug fixes
Workflow Steps
Create branch:
git checkout -b feature/feature-name
Commit changes:
git add .
git commit -m "feat: add beacon scanning logic"
Push:
git push origin feature/feature-name
Create Pull Request → merge to dev
Commit Message Format
feat: new feature
fix: bug fix
refactor: code cleanup
docs: documentation
🧠 Development Workflow (Agent Rules)
1. Understand Task
Identify:
App (driver / passenger / admin)
Feature
Required services (BLE, Firebase, Maps)
2. Implement
Provide:
File location
Code snippet
Integration steps
3. Validate
Must run on low-spec device
Must not block UI thread
Must not over-fetch data
4. Optimize
Reduce re-renders
Use memoization when needed
Debounce frequent updates
🚧 Boundaries (STRICT)
Do NOT:
Add heavy frameworks (e.g., Spring Boot, Django)
Introduce Redux
Use local SQL databases
Add unnecessary dependencies
Overengineer solutions
MUST:
Use Firebase as backend
Use React Native (Expo)
Use real-time listeners (no polling)
Keep architecture simple
Prioritize working MVP over perfection
🔐 Security Guidelines
Never expose API keys
Use environment variables
Validate all inputs
Apply Firebase security rules
⚡ Performance Guidelines
Avoid large lists without pagination
Optimize map markers
Minimize BLE scanning frequency
Avoid unnecessary re-renders
🧭 Core Principle

Build simple → Make it work → Optimize → Scale