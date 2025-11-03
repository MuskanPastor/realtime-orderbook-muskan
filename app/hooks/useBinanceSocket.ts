"use client";
import { useEffect } from "react";
import { useOrderBookStore } from "@/app/store/orderBookStore";

const DEPTH_URL = "wss://stream.binance.com:9443/ws/btcusdt@depth20@100ms";
const TRADE_URL = "wss://stream.binance.com:9443/ws/btcusdt@trade";

export function useBinanceSocket() {
  const { updateOrderBook, addTrade } = useOrderBookStore();

  useEffect(() => {
    // --- Order Book Stream ---
    const depthSocket = new WebSocket(DEPTH_URL);

    depthSocket.onopen = () =>
      console.log("✅ Connected to Binance Depth Stream");

    depthSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      // Binance sometimes sends keys as bids/asks instead of b/a
      const bids = data.b || data.bids;
      const asks = data.a || data.asks;

      if (Array.isArray(bids) && Array.isArray(asks)) {
        updateOrderBook(bids, asks);
      } else {
        console.warn("⚠️ Depth data missing:", data);
      }
    };

    depthSocket.onerror = (err) =>
      console.error("❌ Depth WebSocket error:", err);
    depthSocket.onclose = () =>
      console.warn("⚠️ Depth WebSocket closed, reconnecting...");

    // --- Trade Stream ---
    const tradeSocket = new WebSocket(TRADE_URL);

    tradeSocket.onopen = () =>
      console.log("✅ Connected to Binance Trade Stream");

    tradeSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.e === "trade") {
        const trade = {
          price: parseFloat(data.p),
          qty: parseFloat(data.q),
          isBuyerMaker: data.m,
          time: new Date(data.T).toLocaleTimeString(),
        };
        addTrade(trade);
      }
    };

    tradeSocket.onerror = (err) =>
      console.error("❌ Trade WebSocket error:", err);
    tradeSocket.onclose = () =>
      console.warn("⚠️ Trade WebSocket closed, reconnecting...");

    return () => {
      depthSocket.close();
      tradeSocket.close();
    };
  }, [updateOrderBook, addTrade]);
}
