# 🍎 Fruit-Shop

A simple, lightweight e-commerce storefront built during my early journey into web development. This project was my first deep dive into **React** and **TypeScript**, focusing on frontend state management and UI components before I moved into backend and database engineering.

## 🚀 Overview
Fruit-Shop is a functional frontend application that simulates an online shopping experience. Since this was developed as a frontend-first project, it utilizes a local **JSON file** to manage product data, mimicking how an API would eventually serve a database.

## 🛠️ Tech Stack
* **Frontend:** React.js
* **Language:** TypeScript (for type-safety)
* **Data Handling:** Mock JSON Data
* **Build Tool:** Vite (or Create React App)

## 📦 Features
* **Product Gallery:** Displays a curated list of fruits (currently 3 products).
* **Responsive Design:** Optimized for viewing on different screen sizes.
* **Type Safety:** Built with TypeScript to ensure robust component props and data structures.
* **State Management:** Demonstrates early handling of local component state.

## 📂 Project Structure
```text
fruit-shop/
├── src/
│   ├── data/
│   │   └── products.json  <-- My "Mock Database"
│   ├── components/        <-- Reusable UI components
│   ├── App.tsx            <-- Main application logic
│   └── main.tsx
└── tsconfig.json