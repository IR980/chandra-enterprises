# 🍌 Chandra Enterprises — Farm Fresh E-Commerce Website

> **Fresh From Farms To Your Doorstep** — Premium Quality Fruits & Grocery Products at Wholesale and Retail Prices

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=flat&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)
![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=flat)

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Live Demo](#live-demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Pages & Sections](#pages--sections)
- [Deployment](#deployment)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)
- [Contact](#contact)

---

## 🌿 About the Project

**Chandra Enterprises** is a full-featured e-commerce web application built for a farm-fresh produce business based in Nohjheel, Mathura, Uttar Pradesh. The company specializes in premium Cavendish bananas, fresh fruits, vegetables, and wholesale farm produce.

This website serves both retail customers and B2B wholesale buyers, offering a seamless shopping experience with modern UI/UX, smooth animations, and mobile-responsive design.

---

## 🌐 Live Demo

🔗 **[chandraenterprises.vercel.app](https://chandraenterprises.vercel.app)**

---

## ✨ Features

### 🛍️ Shopping

- Product listing with search, filter by category, and sort options
- Product detail pages with nutritional info, quantity selector
- Add to Cart and Buy Now functionality
- Shopping cart drawer with quantity management
- Wishlist to save favourite products
- Order placement with confirmation modal

### 🏪 Business

- Wholesale / Bulk Order inquiry form
- B2B pricing and partnership information
- WhatsApp ordering support
- Carton supply details for retailers and exporters

### 👤 User Experience

- Login / Register modal with Google sign-in option
- Dark / Light mode toggle
- Animated counters (stats section)
- Smooth hover effects and page transitions
- Toast notifications for all actions
- Floating WhatsApp chat button

### 📱 Design

- Fully responsive — works on mobile, tablet, and desktop
- Fresh green, yellow, and orange color palette
- Hero banner slider with auto-rotation
- Product badges (Bestseller, Premium, Wholesale, Rare, etc.)
- Stock availability indicators

---

## 🛠️ Tech Stack

| Technology           | Purpose                                        |
| -------------------- | ---------------------------------------------- |
| **React 18**         | Frontend UI library                            |
| **Vite**             | Build tool and dev server                      |
| **Tailwind CSS**     | Utility-first styling                          |
| **React Hooks**      | State management (useState, useEffect, useRef) |
| **Vercel / Netlify** | Deployment and hosting                         |

### Planned Backend (Future)

| Technology        | Purpose         |
| ----------------- | --------------- |
| Node.js + Express | REST API server |
| MongoDB           | Database        |
| JWT / Firebase    | Authentication  |
| Razorpay / Stripe | Payment gateway |

---

## 📁 Project Structure

```
chandra-enterprises/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── (images, icons)
│   ├── App.jsx                    # Root component
│   ├── ChandraEnterprises.jsx     # Main application file
│   ├── App.css                    # Global styles
│   ├── index.css                  # Base CSS
│   └── main.jsx                   # Entry point
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed on your system:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (v9 or higher)
- [VS Code](https://code.visualstudio.com/) (recommended editor)

### Installation

**1. Clone the repository:**

```bash
git clone https://github.com/YOUR_USERNAME/chandra-enterprises.git
cd chandra-enterprises
```

**2. Install dependencies:**

```bash
npm install
```

**3. Start the development server:**

```bash
npm run dev
```

**4. Open in browser:**

```
http://localhost:5173
```

---

## 📜 Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start local development server       |
| `npm run build`   | Build the project for production     |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint to check code quality     |

---

## 📄 Pages & Sections

### 🏠 Home Page

- Hero banner slider with tagline and CTA buttons
- Animated statistics counter (customers, products, cities, years)
- Shop by Category grid
- Featured Products section
- Why Choose Us cards
- Wholesale supply banner
- Customer testimonials

### 🛒 Shop Page

- Search bar with live filtering
- Category filter buttons (All, Bananas, Mangoes, Apples, Vegetables, Seasonal Fruits)
- Sort by: Popular, Top Rated, Price Low–High, Price High–Low
- Product cards with image, name, price, rating, stock badge, Add to Cart

### 📦 Product Detail Page

- Product emoji display with gallery preview
- Nutritional information table (Calories, Carbs, Protein, Fiber)
- Quantity selector
- Add to Cart and Buy Now buttons
- Delivery information badges

### 🌿 About Us Page

- Company story and history (founded 2012)
- Mission and Vision statements
- Key statistics (customers, cities, years, products)
- Quality assurance process steps

### 📋 Wholesale / Bulk Orders Page

- Bulk pricing cards (Bananas, Mangoes, Apples, Vegetables)
- Bulk order inquiry form
- B2B partnership benefits
- WhatsApp quick order button

### 📞 Contact Page

- Contact form (Name, Email, Phone, Subject, Message)
- Contact information (Address, Phone, Email, Hours)
- Google Maps placeholder
- WhatsApp chat button

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Build the project
npm run build

# Deploy
vercel
```

### Deploy to Netlify (Drag & Drop)

```bash
# Build the project
npm run build
```

Then drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### Deploy via GitHub + Vercel (Auto-deploy)

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/chandra-enterprises.git
git push -u origin main
```

Then connect the GitHub repo on [vercel.com](https://vercel.com) for automatic deployments.

---

## 🔐 Environment Variables

For future backend integration, create a `.env` file in the root:

```env
VITE_API_URL=https://api.chandraenterprises.in
VITE_RAZORPAY_KEY=your_razorpay_key_here
VITE_FIREBASE_API_KEY=your_firebase_key_here
VITE_WHATSAPP_NUMBER=919876543210
```

> ⚠️ Never commit `.env` to GitHub. It is already listed in `.gitignore`.

---

## 🗺️ Roadmap

- [x] Home page with hero slider
- [x] Shop page with filters and search
- [x] Product detail page
- [x] Shopping cart and wishlist
- [x] Wholesale inquiry form
- [x] Contact page
- [x] Dark / Light mode
- [x] Login / Register modal
- [ ] Backend API with Node.js + Express
- [ ] MongoDB database integration
- [ ] JWT authentication
- [ ] Razorpay payment gateway
- [ ] Admin dashboard
- [ ] Order tracking system
- [ ] AI chatbot for customer support
- [ ] Push notifications
- [ ] PWA (Progressive Web App) support

---

## 🤝 Contributing

Contributions are welcome! Follow these steps:

1. Fork the project
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---
<!-- 
## 📞 Contact

**Chandra Enterprises**

- 📍 Address: Nohjheel, Mathura, Uttar Pradesh — 281001
- 📞 Phone: +91 98765 43210
- 📧 Email: info@chandraenterprises.in
- 💬 WhatsApp: +91 98765 43210
- 🌐 Website: [chandraenterprises.in](https://chandraenterprises.in) -->

**Developer Contact:**

- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- Email: your@email.com

---

## 📃 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ for **Chandra Enterprises** · Mathura, Uttar Pradesh 🇮🇳

⭐ Star this repo if you found it helpful!

</div>
