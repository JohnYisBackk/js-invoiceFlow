# 🧾 InvoiceFlow

A modern and responsive invoice generator built with HTML, CSS, and Vanilla JavaScript. Create customized invoices, manage dynamic line items, calculate totals automatically, and preview your invoice in real time.

## 🌐 Live Demo

[View InvoiceFlow](https://johnyisbackk.github.io/js-invoiceFlow/)

## 📸 Preview

![InvoiceFlow Preview](./assets/preview.png)

## ✨ Features

- Real-time invoice preview
- Custom invoice number
- Issue date and due date selection
- Sender and recipient information
- Dynamic line item management
- Add, remove, and update invoice items
- Automatic individual price calculations
- Automatic invoice total calculation
- EUR currency formatting
- Date formatting
- Form input validation for quantities and prices
- Dark and light mode
- Theme persistence using LocalStorage
- Reset invoice functionality
- Print and save invoices as PDF
- Dedicated A4 print styles
- Fully responsive design
- Modern glassmorphism interface

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- LocalStorage
- FormData API
- Internationalization API (Intl)
- Lucide Icons
- Google Fonts

## 🧠 JavaScript Concepts Practiced

- DOM manipulation
- Event handling
- Event delegation
- State management
- Dynamic element creation
- Dynamic form inputs
- Updating objects inside arrays
- Array methods: `find()`, `filter()`, `forEach()`, `reduce()` and `push()`
- Spread operator
- Dataset attributes
- FormData API
- Input validity checking
- Currency and date formatting
- Table row and cell manipulation
- Synchronizing application state with the UI
- LocalStorage
- Browser print functionality

## ⚙️ How It Works

1. Enter the invoice number and dates.
2. Fill in the sender and recipient information.
3. Add services or products using dynamic line items.
4. Enter quantities and unit prices.
5. View automatically calculated totals and the live invoice preview.
6. Print the invoice or save it as a PDF.

Invoice data is processed locally in the browser. Only the selected color theme is stored in LocalStorage.

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/JohnYisBackk/js-invoiceFlow
```

Open `index.html` in your browser or use the Live Server extension in Visual Studio Code.

No backend, API key, or additional installation is required.

## 📱 Responsive Design

InvoiceFlow is designed for desktop, tablet, and mobile devices.

The desktop layout features a side-by-side invoice editor and live preview, while smaller screens use a stacked layout.

## 📄 Print & PDF Export

The application uses `window.print()` and dedicated CSS print styles to display only the invoice document when printing or saving it as a PDF.

## 🎯 Project Purpose

This project was created to improve my Vanilla JavaScript skills, particularly dynamic form handling, object manipulation, real-time calculations, input validation, and DOM synchronization.

InvoiceFlow is an educational frontend project, not a complete accounting or tax-compliant invoicing system.

## 👨‍💻 Author

**Samuel Jahn**

- GitHub: [JohnyIsBackk](https://github.com/JohnyIsBackk)
- Portfolio: [samueljahn.sk](https://samueljahn.sk)
- Online CV: [Frontend Developer CV](https://johnyisbackk.github.io/frontend-developer-cv/)

## 📜 License

This project is licensed under the MIT License.
