🚀 PHASE 0 — Project Setup (Day 1–2)
Goal: Make everything run
Task 0.1 – Create Monorepo
Create root folder
Initialize project:
npm init -y
Task 0.2 – Setup Structure

Create folders:

/apps
  /driver-app
  /passenger-app
  /admin-dashboard

/packages
  /firebase
  /utils
Task 0.3 – Setup Driver App
cd apps
npx create-expo-app driver-app

Run:

cd driver-app
npx expo start

✅ Checkpoint: App runs on your phone

Task 0.4 – Setup Passenger App

Same as driver:

npx create-expo-app passenger-app

✅ Checkpoint: Both apps run

Task 0.5 – Setup Admin Dashboard
npx create-next-app admin-dashboard

Run:

npm run dev
Task 0.6 – Setup Firebase
Go to Firebase
Create project
Enable:
Authentication (Email)
Firestore

Install:

npm install firebase
🔐 PHASE 1 — Authentication (Day 3–4)
Goal: Users can login
Task 1.1 – Firebase Config
Create /packages/firebase/config.js
Add Firebase config
Task 1.2 – Driver Login Screen
Email + Password input
Login button
Task 1.3 – Connect Auth
Use Firebase Auth:
signInWithEmailAndPassword()
Task 1.4 – Save User Session
Store user in state (Zustand)

✅ Checkpoint:

Driver can login successfully
📍 PHASE 2 — GPS Tracking (Day 5–6)
Goal: Track jeep location
Task 2.1 – Install Location API
npx expo install expo-location
Task 2.2 – Get Location
Request permission
Get current GPS
Task 2.3 – Send to Firebase

Create collection:

trips/{tripId}

Update:

lat
lng
timestamp
Task 2.4 – Real-Time Updates
Update location every 3–5 seconds

✅ Checkpoint:

Driver location updates in Firebase
🗺️ PHASE 3 — Map Display (Day 7–8)
Goal: See jeep on map
Task 3.1 – Install Maps
npm install react-native-maps
Task 3.2 – Show Map (Passenger App)
Display map
Center on user location
Task 3.3 – Fetch Jeep Location
Read from Firestore
Task 3.4 – Display Marker
Show jeep on map

✅ Checkpoint:

Passenger sees moving jeep
📡 PHASE 4 — Beacon Detection (Core Feature) (Day 9–12)
Goal: Detect jeep via BLE
Task 4.1 – Install BLE Library

(If Expo supported)

npx expo install expo-bluetooth

OR:

npm install react-native-ble-plx
Task 4.2 – Driver Broadcast
Start BLE advertising
Broadcast:
jeepId
tripId
Task 4.3 – Passenger Scan
Scan nearby BLE devices
Detect jeep signal
Task 4.4 – Send Detection

Write to Firestore:

detections/
  - jeepId
  - timestamp
Task 4.5 – Prevent Spam
Add cooldown (e.g. 10 seconds per device)

✅ Checkpoint:

Passenger detects jeep signal
🧮 PHASE 5 — Passenger Estimation (Day 13–14)
Goal: Estimate occupancy
Task 5.1 – Count Detections
Count detections per jeep (last X seconds)
Task 5.2 – Apply Formula
estimatedPassengers = detections * 1.7
Task 5.3 – Save Result

Update:

trips/{tripId}/passengerCount
Task 5.4 – Show in App

Passenger sees:

“12 / 20 seats”
“FULL” or “AVAILABLE”

✅ Checkpoint:

Occupancy visible in real-time
🚗 PHASE 6 — Start/Stop Trip (Day 15)
Goal: Control trip lifecycle
Task 6.1 – Start Trip Button
Creates new trip document
Task 6.2 – Stop Trip Button
Ends updates
Stops BLE
Task 6.3 – Status Field
status: active | ended

✅ Checkpoint:

Trips properly start/stop
📊 PHASE 7 — Admin Dashboard (Day 16–18)
Goal: View system data
Task 7.1 – Fetch Trips
Show active jeepneys
Task 7.2 – Show Data
Location
Passenger count
Status
Task 7.3 – Add Charts
Trips per day
Peak hours
⚡ PHASE 8 — Optimization (Day 19–20)
Goal: Make it smooth
Task 8.1 – Reduce Updates
Throttle GPS updates
Task 8.2 – Optimize BLE
Limit scan frequency
Task 8.3 – Improve UI
Loading states
Error handling
🧪 PHASE 9 — Testing (Day 21+)
Goal: Real-world validation
Task 9.1 – Multi-Device Test
1 driver
2–3 passengers
Task 9.2 – Edge Cases
No internet
Weak signal
GPS delay
Task 9.3 – Adjust Multiplier
Tune estimation accuracy
🧠 FINAL RULE (IMPORTANT)

Do NOT jump phases.

Always:

Finish task
Test
Move forward