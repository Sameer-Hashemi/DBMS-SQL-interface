# 🍔 DBMS SQL Interface - Food Ordering App

A beautifully crafted, fully functional in-browser SQL database interface simulating a Food Ordering application. Built with **React**, **Tailwind CSS**, and **AlaSQL**, this application allows developers and students to write, execute, and visualize SQL queries without the need for a live backend.

---

## ✨ Key Features

- **🚀 Live In-Browser SQL Execution**: Powered by `alasql`, executing real SQL queries (SELECT, INSERT, UPDATE, DELETE, JOINs) against a simulated local database state.
- **🎨 Live Syntax Highlighting**: Dynamic, real-time color rendering of SQL keywords, strings, variables, and numbers using `prismjs` and `react-simple-code-editor`.
- **⚡ Schema Auto-Complete**: Start typing and hit \`Tab\` to intelligently complete SQL keywords, table names, and column names derived dynamically from the active schema.
- **👆 Click-to-Insert Schema**: Browse the database schema in the sidebar and click on any table name or column to instantly insert it at your cursor's current position in the editor.
- **🪄 Query Formatter**: Automatically format and indent messy SQL queries into a clean, readable structure with the click of a button (powered by `sql-formatter`).
- **🕒 Query History**: Keeps track of your successfully executed queries during your session, allowing you to easily click and re-run past SQL commands.
- **💾 Export Results**: Easily download the output of any `SELECT` query directly to a CSV file.
- **💅 Modern UI/UX**: Designed with a sleek, dark-themed interface, utilizing Tailwind CSS for responsive, pixel-perfect design and smooth interactions.

---

## 🛠️ Technology Stack

- **Frontend Framework**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **In-Memory Database**: [AlaSQL](https://github.com/agershun/alasql) - A fast JavaScript SQL database for browser and Node.js.
- **Syntax Highlighting**: [PrismJS](https://prismjs.com/) & [react-simple-code-editor](https://github.com/satya164/react-simple-code-editor)
- **SQL Formatting**: [sql-formatter](https://github.com/sql-formatter-org/sql-formatter)
- **Type Checking**: TypeScript

---

## 📦 Included Mock Database Schema

The application comes pre-loaded with a mock relational database representing a Food Ordering platform. The schema includes:

1. **`Users`**: (`user_id` [PK], `name`, `email`, `phone`, `address`, `created_at`)
2. **`Restaurants`**: (`restaurant_id` [PK], `name`, `cuisine_type`, `rating`, `address`)
3. **`Menu_Items`**: (`item_id` [PK], `restaurant_id` [FK], `name`, `description`, `price`, `is_available`)
4. **`Orders`**: (`order_id` [PK], `user_id` [FK], `restaurant_id` [FK], `order_date`, `total_amount`, `status`)
5. **`Order_Items`**: (`order_item_id` [PK], `order_id` [FK], `item_id` [FK], `quantity`, `subtotal`)

---

## 🚀 Getting Started

To run this project locally:

### 1. Clone & Install
Ensure you have Node.js installed, then run the following commands:
```bash
# Install dependencies
npm install
```

### 2. Start the Development Server
```bash
# Start the Vite development server
npm run dev
```

### 3. Build for Production
```bash
# Build the application
npm run build
```

---

## 💡 How to Use

1. **Explore the Schema**: Look at the left sidebar to understand the available tables, primary keys (🔑 yellow icon), and foreign keys (🔗 blue icon).
2. **Write Queries**: Type your SQL query in the main editor. You can try queries like:
   - \`SELECT * FROM Users;\`
   - \`SELECT Menu_Items.name, Restaurants.name FROM Menu_Items INNER JOIN Restaurants ON Menu_Items.restaurant_id = Restaurants.restaurant_id WHERE Restaurants.rating > 4.5;\`
   - \`UPDATE Users SET phone = '+1-555-9999' WHERE user_id = 1;\`
3. **Use Shortcuts**: Use the Auto-format button (left of the Eraser icon) to beautify your query. Hover over columns in the left sidebar to reveal the "Insert" cursor tracker.
4. **View Results**: Click "Run Query". Your data output or status messages will appear instantly in the lower panel.
5. **Download CSV**: If your query returns rows, use the "Download CSV" button to export the grid data.

---

## 🔒 State Management Note
This application runs **entirely in the browser**. When you use `INSERT`, `UPDATE`, or `DELETE`, it successfully mutates the local memory state of the AlaSQL session instance. This means you can insert a row and subsequently `SELECT` to see your new data. However, **all data resets to the default mock dataset when you refresh the page**.

Enjoy querying! 🎉
