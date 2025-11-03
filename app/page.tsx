"use client";
import { useBinanceSocket } from "./hooks/useBinanceSocket";
import OrderBook from "./components/OrderBook";
import RecentTrades from "./components/RecentTrades";

export default function Home() {
  useBinanceSocket();

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">🚀 Real-Time Order Book Visualizer</h1>
      <OrderBook />
      <RecentTrades />
    </main>
  );
}
