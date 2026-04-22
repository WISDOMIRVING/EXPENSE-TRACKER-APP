# Sovereign Ledger - Premium Expense Tracker

Sovereign Ledger is a powerful, pixel-perfect expense tracking application built with **React Native** and **Expo**. It follows a sophisticated "Sovereign Dark" design language, providing a premium experience for managing personal finances, setting budgets, and securing data with biometric liveness.

## ✨ Features

### 💰 Financial Management
- **Transaction Logs**: Easily track income and expenses with detailed categorisation (Food, Transport, Salary, etc.).
- **Real-time Balance**: Visualise your total net worth and cash flow instantly.
- **Budgeting System**: Set monthly spending limits for specific categories and track progress with interactive bars and status badges.
- **Recurring Transactions**: Automate your monthly bills (Netlix, Rent) and income sources (Salary) with ease.

### 🔒 Security & Biometrics
- **Facial Liveness Verification**: A secure identity check using the device camera (`expo-camera`) to lock/unlock your financial dashboard.
- **Biometric Identity**: Visual "Verified" status for confirmed users.

### 📊 Data & Insights
- **Analytics Dashboard**: Beautifully rendered spending trends using bar charts and category breakdowns.
- **CSV Data Export**: Export your entire transaction history as a CSV file directly to your device for accounting or records.
- **Multi-Currency Support**: Switch globally between **USD ($)**, **GBP (£)**, **EUR (€)**, and **NGN (₦)** with proper formatting.

### 🏗 Technical Stack
- **Framework**: React Native + Expo SDK 54
- **Navigation**: Expo Router (File-based routing)
- **Persistence**: AsyncStorage (Secure local-only storage)
- **Styling**: Custom Design System with Dark Mode support
- **Animations**: React Native Reanimated & Expo Haptics

---

## 🚀 How to Run

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) and [Git](https://git-scm.com/) installed.

### 2. Installation
Clone the repository and install dependencies:

```bash
cd EXPENSE-TRACKER-APP
npm install
```

### 3. Start the Application
Run the Expo development server:

```bash
npx expo start
```

- **Mobile**: Scan the QR code using the [Expo Go](https://expo.dev/go) app (Android) or the Camera app (iOS).
- **Web**: Press `w` to open the application in your browser.
- **Android/iOS Emulators**: Press `a` or `i` respectively.

---

## 📱 Project Structure

- `/app`: Routing and Screens (index, analytics, budget, profile, liveness, etc.)
- `/src/components`: Reusable UI components (BalanceCard, TransactionItem, etc.)
- `/src/context`: Global State Management (`DataContext`)
- `/src/constants`: Theme tokens and category definitions
- `/src/utils`: Export logic, formatters, and storage helpers
- `/src/data`: Seed data for the "Sovereign" demo experience

---

## 🎨 Design Reference
This app is meticulously crafted to match the [Sovereign Ledger Figma Design](https://www.figma.com/community/file/1628277359475428326).

---

## 📄 License
This project is for demonstration purposes. Developed with ❤️ for Advanced Agentic Coding.
