# Real-Time Order Book Visualizer

A live cryptocurrency **Order Book and Trades Visualizer** for the BTC/USDT pair using the **Binance WebSocket API**.

This app streams real-time order book (bids & asks) data and recent trade activity, updating the UI instantly with smooth animations.

---

## Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/realtime-orderbook.git
cd realtime-orderbook
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Run the development server
```bash
npm run dev
```

### 4️⃣ Open in your browser
```
http://localhost:3000
```

---

##  Design Choices

- **Next.js 14 + TypeScript**  
  Used for a scalable, modern React environment with type safety.

- **Tailwind CSS**  
  For rapid UI styling with a minimal and responsive design.

- **Zustand**  
  A lightweight state management library chosen for its simplicity.  
  It efficiently manages order book and trade data without boilerplate code.

- **Binance WebSocket API**  
  Provides live updates for both the **order book (depth)** and **recent trades**, allowing real-time visualization without polling.

- **UX Enhancements**
  - Recent trades flash **green** (buy) or **red** (sell).
  - New trades are added **at the top** of the list.
  - Order book spread updates dynamically.

---

##  Features

✅ Real-time BTC/USDT Order Book  
✅ 50 Most Recent Trades  
✅ Flash animation for buy/sell trades  
✅ Responsive, minimal UI  
✅ Powered by Zustand global state  
✅ Fast and reactive performance  

---

## Technologies Used

- **Next.js 14 (App Router)**
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Zustand**
- **Binance WebSocket API**

---

## Live Demo

👉 Hosted on **Vercel**:  
[https://your-vercel-link.vercel.app](https://realtime-orderbook.netlify.app/)

_(Replace this link after deployment)_

---

## Folder Structure

```
.
├── app/
│   ├── components/
│   │   ├── OrderBook.tsx
│   │   ├── RecentTrades.tsx
│   ├── hooks/
│   │   ├── useBinanceSocket.ts
│   ├── store/
│   │   ├── orderBookStore.ts
│   ├── globals.css
│   ├── page.tsx
├── package.json
├── README.md
```

---

## Notes

- The app uses Binance’s **btcusdt@depth20@100ms** and **btcusdt@trade** streams.
- Order book updates every 100 ms.
- The spread is calculated dynamically.
- The trades list is limited to 50 most recent for better performance.


