"use client";
import { create } from "zustand";

type BidAsk = [number, number];

interface Trade {
  price: number;
  qty: number;
  isBuyerMaker: boolean;
  time: string;
}

interface OrderBookState {
  bids: BidAsk[];
  asks: BidAsk[];
  trades: Trade[];
  updateOrderBook: (bids?: string[][], asks?: string[][]) => void;
  addTrade: (trade: Trade) => void;
}

export const useOrderBookStore = create<OrderBookState>((set) => ({
  bids: [],
  asks: [],
  trades: [],

  updateOrderBook: (bids, asks) =>
    set(() => {
      const validBids: BidAsk[] = Array.isArray(bids)
        ? bids.map(([p, q]) => [parseFloat(p), parseFloat(q)] as BidAsk)
        : [];
      const validAsks: BidAsk[] = Array.isArray(asks)
        ? asks.map(([p, q]) => [parseFloat(p), parseFloat(q)] as BidAsk)
        : [];
      return { bids: validBids, asks: validAsks };
    }),

  addTrade: (trade) =>
    set((state) => {
      const updated = [trade, ...state.trades].slice(0, 50);
      return { trades: updated };
    }),
}));
