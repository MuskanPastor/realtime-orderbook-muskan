"use client";
import React from "react";
import { useOrderBookStore } from "../store/orderBookStore";

export default function RecentTrades() {
  const { trades } = useOrderBookStore();

  return (
    <div className="bg-zinc-900 text-white p-4 rounded-lg w-full max-w-2xl mx-auto mt-6">
      <h2 className="text-xl font-bold text-center mb-2">Recent Trades</h2>
      <div className="max-h-80 overflow-y-auto space-y-1">
        {trades.slice(0, 50).map((trade, i) => (
          <div
            key={i}
            className={`flex justify-between text-sm animate-flash ${
              trade.isBuyerMaker ? "text-red-400" : "text-green-400"
            }`}
          >
            <span>{new Date(trade.time).toLocaleTimeString()}</span>
            <span>{trade.price.toFixed(2)}</span>
            <span>{trade.qty.toFixed(4)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
