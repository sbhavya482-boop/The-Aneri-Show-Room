# The Aneri Show Room

Responsive React + Node.js single-page showroom website for sarees and chaniya choli.

## Run locally

### 1. Start the Node.js backend
```bash
cd server
npm install
cp .env.example .env
npm run dev
```
Windows PowerShell alternative to `cp .env.example .env`:
```powershell
Copy-Item .env.example .env
```
API health check: `http://localhost:5000/api/health`

### 2. Start the React frontend (new terminal)
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Ordering behaviour
- Product WhatsApp links open `https://wa.me/919638960444` with product, price and quantity prefilled.
- Product Gmail buttons open a Gmail compose window addressed to `Sbhavya482@gmail.com`.
- The order form creates a prefilled WhatsApp or Gmail message with product, price, quantity, total, customer name, mobile, city, pincode and notes.
- The Node API accepts `POST /api/orders` and stores order requests in `server/orders.json`.

**Important:** WhatsApp and Gmail require the customer to press Send. A website cannot silently send a WhatsApp message or Gmail email from a visitor's device. When a customer clicks either order-form button, the React app also posts the order details to `POST http://localhost:5000/api/orders`; the Node server saves them in `server/orders.json`. Set `VITE_API_URL` in `client/.env` to your deployed backend URL when publishing. For automatic email notifications, configure an email provider/SMTP credentials on the backend. For automatic WhatsApp delivery, use the official WhatsApp Business Platform API.

## Customise before publishing
- Update the showroom's full street address and actual opening hours in `client/src/App.jsx`.
- Replace sample product names, prices and Unsplash sample photos with real catalogue details and approved product images.
- Update the contact details if they change.
- Deploy `client` to Vercel/Netlify and `server` to a Node hosting provider; configure `CLIENT_URL` to your deployed frontend URL.
