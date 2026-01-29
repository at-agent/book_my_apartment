import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

export type BookingStatus = "pending" | "approved" | "rejected" | "cancelled";

export interface Booking {
  id: string;
  checkIn: string;
  checkOut: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

// Simple file-based storage for development
// In production, use a proper database
const BOOKINGS_FILE = join(process.cwd(), "data", "bookings.json");

function ensureDataDir() {
  const dataDir = join(process.cwd(), "data");
  if (!existsSync(dataDir)) {
    const { mkdirSync } = require("fs");
    mkdirSync(dataDir, { recursive: true });
  }
}

export function getBookings(): Booking[] {
  try {
    ensureDataDir();
    if (!existsSync(BOOKINGS_FILE)) {
      return [];
    }
    const data = readFileSync(BOOKINGS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading bookings:", error);
    return [];
  }
}

export function saveBookings(bookings: Booking[]): void {
  try {
    ensureDataDir();
    writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
  } catch (error) {
    console.error("Error saving bookings:", error);
  }
}

export function addBooking(booking: Omit<Booking, "id" | "status" | "createdAt" | "updatedAt">): Booking {
  const bookings = getBookings();
  
  const newBooking: Booking = {
    ...booking,
    id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  bookings.push(newBooking);
  saveBookings(bookings);
  
  return newBooking;
}

export function updateBookingStatus(id: string, status: BookingStatus): Booking | null {
  const bookings = getBookings();
  const bookingIndex = bookings.findIndex((b) => b.id === id);
  
  if (bookingIndex === -1) {
    return null;
  }
  
  bookings[bookingIndex] = {
    ...bookings[bookingIndex],
    status,
    updatedAt: new Date().toISOString(),
  };
  
  saveBookings(bookings);
  return bookings[bookingIndex];
}

export function getBookingById(id: string): Booking | null {
  const bookings = getBookings();
  return bookings.find((b) => b.id === id) || null;
}

export function getBookingsByStatus(status: BookingStatus): Booking[] {
  const bookings = getBookings();
  return bookings.filter((b) => b.status === status);
}

export function deleteBooking(id: string): boolean {
  const bookings = getBookings();
  const filteredBookings = bookings.filter((b) => b.id !== id);
  
  if (filteredBookings.length === bookings.length) {
    return false;
  }
  
  saveBookings(filteredBookings);
  return true;
}
