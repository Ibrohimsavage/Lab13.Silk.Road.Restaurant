import React, { createContext, useContext, useState } from 'react';
import { MenuItem } from './menu';

export type Booking = {
  id: string;
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
  status: 'confirmed';
  items: { item: MenuItem; quantity: number }[];
  totalUZS: number;
};

type BookingContextType = {
  draftDate: string;
  setDraftDate: (v: string) => void;
  draftTime: string;
  setDraftTime: (v: string) => void;
  draftGuests: number;
  setDraftGuests: (v: number) => void;
  cart: Record<string, number>;
  changeQuantity: (id: string, amount: number) => void;
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
};

const BookingContext = createContext<BookingContextType | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [draftDate, setDraftDate] = useState('Friday');
  const [draftTime, setDraftTime] = useState('19:00');
  const [draftGuests, setDraftGuests] = useState(4);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [bookings, setBookings] = useState<Booking[]>([]);

  function changeQuantity(id: string, amount: number) {
    setCart(current => {
      const next = { ...current, [id]: Math.max(0, (current[id] || 0) + amount) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }

  function addBooking(booking: Booking) {
    setBookings(current => [booking, ...current]);
    setCart({});
  }

  return (
    <BookingContext.Provider value={{
      draftDate, setDraftDate, draftTime, setDraftTime,
      draftGuests, setDraftGuests, cart, changeQuantity, bookings, addBooking
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const value = useContext(BookingContext);
  if (!value) throw new Error('useBooking must be used inside BookingProvider');
  return value;
}
