"use client";
import React, { useEffect } from "react";
import { useOrderBookStore } from "../store/orderBookStore";
import { useBinanceSocket } from "../hooks/useBinanceSocket";

export default function OrderBook() {
  useBinanceSocket(); // Start WebSocket connection

  const { bids, asks } = useOrderBookStore();

  const sortedBids = [...bids].sort((a, b) => b[0] - a[0]);
  const sortedAsks = [...asks].sort((a, b) => a[0] - b[0]);

  const highestBid = sortedBids[0]?.[0] || 0;
  const lowestAsk = sortedAsks[0]?.[0] || 0;
  const spread =
    highestBid && lowestAsk ? (lowestAsk - highestBid).toFixed(2) : "Loading...";

  const maxBidQty = Math.max(...sortedBids.map(([, q]) => q), 1);
  const maxAskQty = Math.max(...sortedAsks.map(([, q]) => q), 1);

  useEffect(() => {
    console.log("Bids:", sortedBids);
    console.log("Asks:", sortedAsks);
    console.log("Spread:", spread);
  }, [sortedBids, sortedAsks, spread]);

  return (
    <div className="bg-zinc-900 text-white p-4 rounded-lg w-full max-w-2xl mx-auto mt-6 shadow-lg border border-zinc-800">
      <h2 className="text-xl font-bold text-center mb-3 text-yellow-300">
        Order Book (BTC/USDT)
      </h2>

      <div className="flex justify-between mb-3 text-sm text-gray-400">
        <span>Bids</span>
        <span className="font-semibold text-white">
          Spread: <span className="text-yellow-400">{spread}</span>
        </span>
        <span>Asks</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="bg-green-900/10 rounded p-2 space-y-1">
          {sortedBids.slice(0, 20).map(([price, qty], i) => {
            const intensity = Math.min(qty / maxBidQty, 1);
            return (
              <div
                key={i}
                className="flex justify-between text-green-400 text-sm relative"
              >
                <div
                  className="absolute inset-0 bg-green-500 opacity-20 rounded-sm"
                  style={{ width: `${intensity * 100}%` }}
                ></div>
                <span className="z-10">{price.toFixed(2)}</span>
                <span className="z-10">{qty.toFixed(4)}</span>
              </div>
            );
          })}
        </div>

        <div className="bg-red-900/10 rounded p-2 space-y-1">
          {sortedAsks.slice(0, 20).map(([price, qty], i) => {
            const intensity = Math.min(qty / maxAskQty, 1);
            return (
              <div
                key={i}
                className="flex justify-between text-red-400 text-sm relative"
              >
                <div
                  className="absolute inset-0 bg-red-500 opacity-20 rounded-sm"
                  style={{ width: `${intensity * 100}%` }}
                ></div>
                <span className="z-10">{price.toFixed(2)}</span>
                <span className="z-10">{qty.toFixed(4)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
