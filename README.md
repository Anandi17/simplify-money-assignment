# Simplify Money Assignment Reference Document

# 📘 **Frontend Intern Assignment – Detailed Reference Guide**

## 🧠 **What You Are Building (In Simple Words)**

You are creating a **mobile app** using **React Native** that shows **live prices of metals** like:

- Gold
- Silver
- Platinum
- Palladium

This app should behave like a **real financial app**, where:

- Users see prices on the home screen
- Users can click on any metal
- Then they see detailed information about it

---

# 🎯 **Final Goal**

By the end of this assignment, your app should:

✅ Show metal prices on the home screen

✅ Load each metal’s data separately

✅ Navigate to a details screen on click

✅ Handle loading & errors properly

✅ Be uploaded to GitHub

---

# 🏗️ **Step-by-Step Implementation Guide**

---

## 🪜 **Step 1: Setup React Native Project**

### Option 1 (Recommended for beginners)

Use Expo:

```bash
npx create-expo-app MetalPricesApp
cd MetalPricesApp
npm start
```

### Option 2 (Advanced)

React Native CLI

---

## 📦 **Step 2: Install Required Libraries**

```bash
npm install @react-navigation/native
npm install react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack
```

---

## 🧭 **Step 3: Setup Navigation**

You need **2 screens**:

1. **Home Screen**
2. **Details Screen**

### Basic Navigation Structure:

```jsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();
```

---

## 🌐 **Step 4: Fetch Data (API / Mock)**

### Option A: Use API (Example)

- https://www.goldapi.io/

### Option B (Recommended if API is confusing)

Create mock data like:

```jsx
const metals = [
  { name: "Gold", price: 6000, timestamp: "10:30 AM" },
  { name: "Silver", price: 75, timestamp: "10:31 AM" },
  { name: "Platinum", price: 2500, timestamp: "10:32 AM" },
  { name: "Palladium", price: 3000, timestamp: "10:33 AM" }
];
```

---

## 🏠 **Step 5: Build Home Screen**

### What to show:

Each **tile/card** should display:

- Metal Name
- Price (example: ₹6000 / gram)
- Last updated time

### UI Example:

```
[ Gold ]
Price: ₹6000
Updated: 10:30 AM

[ Silver ]
Price: ₹75
Updated: 10:31 AM
```

---

## ⏳ **Step 6: Add Loading State (VERY IMPORTANT)**

Each metal should load **independently**

Example:

```jsx
const [loading, setLoading] = useState(true);
```

Show:

- "Loading..." OR
- Activity Indicator

---

## ❌ **Step 7: Error Handling**

If API fails:

```jsx
setError("Failed to fetch data");
```

Show message:

```
Something went wrong. Please try again.
```

---

## 🔘 **Step 8: Click → Navigate to Details Screen**

When user clicks a metal:

```jsx
navigation.navigate("Details", { metalData });
```

---

## 📄 **Step 9: Build Details Screen**

### Show:

- Metal Name
- Current Price
- Previous Open Price
- Previous Close Price
- Current Date
- Current Time

### Example:

```
Gold Details

Price: ₹6000
Previous Open: ₹5900
Previous Close: ₹5950
Date: 12 March 2026
Time: 10:30 AM
```

---

## 🎨 **Step 10: UI Expectations**

You don’t need fancy design, but:

✔ Use clean spacing

✔ Use readable fonts

✔ Keep layout simple

✔ Cards should look separate

---

## 🧹 **Step 11: Code Structure (Recommended)**

```
/src
  /screens
    HomeScreen.js
    DetailsScreen.js
  /components
    MetalCard.js
  /services
    api.js
```

---

## 📤 **Step 12: Push to GitHub**

### Steps:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-link>
git push -u origin main
```

---

## 📄 **Step 13: Add README File**

Include:

- Project name
- How to run
- Screenshots (optional)

Example:

```
npm install
npm start
```

---

# 🧪 **Evaluation Criteria**

| Area | What Matters |
| --- | --- |
| Functionality | App works correctly |
| Code Quality | Clean & readable |
| UI | Simple but clear |
| Navigation | Smooth transitions |
| API Handling | Correct fetch logic |
| Error Handling | Proper messages |
| Loading State | User-friendly |

---

# 🚀 **Bonus (Optional but Impressive)**

- Add refresh button
- Add animations
- Add currency formatting
- Add dark mode

---

# ⚠️ **Common Mistakes to Avoid**

❌ Fetch all data together (should be separate loaders)

❌ No error handling

❌ Hardcoding everything without structure

❌ No navigation

❌ Messy UI

---

# 🧩 **Final Checklist**

Before submission:

✅ App runs without errors

✅ Home screen shows all metals

✅ Each tile loads separately

✅ Navigation works

✅ Details screen shows extra info

✅ Error + loading handled

# Simplify Money Assignment Question

Assignment : https://youtube.com/shorts/Nj8RCPbs9rQ 

### 📌 **Frontend Intern Assignment – React Native App**

**Objective:**

Build a React Native application that displays live prices of precious metals and mimics a real-world financial product experience.

---

### 🧩 **Assignment Requirements**

1. **App Setup**
    - Create a React Native application.
    - Use **React Navigation** for handling navigation between screens.
2. **Data Source**
    - Fetch live prices for the following metals:
        - Gold
        - Silver
        - Platinum
        - Palladium
    - You may:
        - Use a public API (e.g., goldapi.io), OR
        - Create a mock API/service.
3. **Landing Screen**
    - Display tiles/cards for each metal.
    - Each tile should include:
        - Metal name
        - Current price (e.g., 24K for gold)
        - Timestamp of the latest price update
    - Each metal’s data should be fetched **independently with separate loaders**.
4. **Navigation**
    - On clicking a metal tile, navigate to a **Details Screen**.
5. **Details Screen**
    - Show additional information such as:
        - Current price
        - Previous open price
        - Previous close price
        - Current date and time
        - Any other relevant details
6. **State Handling**
    - Implement:
        - Loading states (per metal and screen)
        - Error handling (API failure, network issues, etc.)

---

### 📦 **Submission Requirements**

- Push your code to a **GitHub repository**.
- Share the **repository link**.
- Ensure the app runs correctly with clear setup instructions (README).

---

### 🎯 **Evaluation Criteria**

- UI clarity and structure
- Proper use of React Native components
- Navigation implementation
- API handling and state management
- Error & loading state handling
- Code readability and organization
✅ GitHub repo shared

---
