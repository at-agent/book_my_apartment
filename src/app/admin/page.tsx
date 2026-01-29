"use client";

import { useUser } from "@clerk/nextjs";
import { useState, useEffect } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, parseISO } from "date-fns";
import { ChevronLeft, ChevronRight, Calendar, Users, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Link from "next/link";

interface Booking {
  id: string;
  checkIn: string;
  checkOut: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
  status: "pending" | "approved" | "rejected" | "cancelled";
  createdAt: string;
}

export default function AdminPage() {
  const { user, isLoaded } = useUser();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const isAdmin = user?.publicMetadata?.isAdmin === "true";

  useEffect(() => {
    if (isLoaded && isAdmin) {
      fetchBookings();
    } else if (isLoaded) {
      setLoading(false);
    }
  }, [isLoaded, isAdmin]);

  const fetchBookings = async () => {
    try {
      const response = await fetch("/api/admin/bookings");
      if (response.ok) {
        const data = await response.json();
        setBookings(data.bookings);
      }
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const response = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (response.ok) {
        fetchBookings();
      }
    } catch (error) {
      console.error("Failed to update booking:", error);
    }
  };

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md text-center">
          <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-text-secondary mb-6">
            You don&apos;t have permission to access this page.
          </p>
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
        </Card>
      </div>
    );
  }

  // Calendar logic
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get the day of week the month starts on (0 = Sunday)
  const startDay = monthStart.getDay();
  const paddingDays = Array(startDay).fill(null);

  const getBookingsForDate = (date: Date) => {
    return bookings.filter((booking) => {
      const checkIn = parseISO(booking.checkIn);
      const checkOut = parseISO(booking.checkOut);
      return date >= checkIn && date < checkOut;
    });
  };

  const selectedDateBookings = selectedDate ? getBookingsForDate(selectedDate) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "cancelled": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle size={14} />;
      case "pending": return <Clock size={14} />;
      case "rejected": return <XCircle size={14} />;
      default: return <AlertCircle size={14} />;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-[family-name:var(--font-display)]">
              Admin Dashboard
            </h1>
            <p className="text-text-secondary">Manage bookings and view calendar</p>
          </div>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card variant="elevated">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold font-[family-name:var(--font-display)]">
                  {format(currentMonth, "MMMM yyyy")}
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => setCurrentMonth(new Date())}
                    className="px-3 py-1 text-sm rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Today
                  </button>
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* Days of week header */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-text-secondary py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {paddingDays.map((_, i) => (
                  <div key={`pad-${i}`} className="aspect-square" />
                ))}
                {daysInMonth.map((day) => {
                  const dayBookings = getBookingsForDate(day);
                  const isToday = isSameDay(day, new Date());
                  const isSelected = selectedDate && isSameDay(day, selectedDate);

                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => setSelectedDate(day)}
                      className={`aspect-square p-1 rounded-lg transition-all relative ${
                        isSelected
                          ? "bg-primary text-white"
                          : isToday
                          ? "bg-primary-light"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <span className={`text-sm ${!isSameMonth(day, currentMonth) ? "text-gray-400" : ""}`}>
                        {format(day, "d")}
                      </span>
                      {dayBookings.length > 0 && (
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                          {dayBookings.slice(0, 3).map((booking, i) => (
                            <div
                              key={i}
                              className={`w-1.5 h-1.5 rounded-full ${
                                booking.status === "approved"
                                  ? "bg-green-500"
                                  : booking.status === "pending"
                                  ? "bg-yellow-500"
                                  : "bg-gray-400"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Sidebar - Selected date bookings or all bookings */}
          <div className="space-y-4">
            <Card variant="elevated">
              <div className="flex items-center gap-2 mb-4">
                <Calendar size={20} className="text-primary" />
                <h3 className="font-semibold">
                  {selectedDate
                    ? format(selectedDate, "EEEE, MMM d")
                    : "All Bookings"}
                </h3>
              </div>

              {selectedDate ? (
                selectedDateBookings.length > 0 ? (
                  <div className="space-y-3">
                    {selectedDateBookings.map((booking) => (
                      <div key={booking.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{booking.name}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${getStatusColor(booking.status)}`}>
                            {getStatusIcon(booking.status)}
                            {booking.status}
                          </span>
                        </div>
                        <p className="text-sm text-text-secondary">{booking.email}</p>
                        <p className="text-xs text-text-secondary mt-1">
                          {format(parseISO(booking.checkIn), "MMM d")} - {format(parseISO(booking.checkOut), "MMM d")}
                        </p>
                        {booking.status === "pending" && (
                          <div className="flex gap-2 mt-3">
                            <button
                              onClick={() => updateBookingStatus(booking.id, "approved")}
                              className="flex-1 text-xs py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateBookingStatus(booking.id, "rejected")}
                              className="flex-1 text-xs py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-text-secondary text-sm">No bookings for this date</p>
                )
              ) : (
                <p className="text-text-secondary text-sm">Select a date to view bookings</p>
              )}
            </Card>

            {/* Stats */}
            <Card>
              <h3 className="font-semibold mb-4">Overview</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Total Bookings</span>
                  <span className="font-semibold">{bookings.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Pending</span>
                  <span className="font-semibold text-yellow-600">
                    {bookings.filter((b) => b.status === "pending").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Approved</span>
                  <span className="font-semibold text-green-600">
                    {bookings.filter((b) => b.status === "approved").length}
                  </span>
                </div>
              </div>
            </Card>

            {/* Recent bookings list */}
            <Card>
              <h3 className="font-semibold mb-4">Recent Bookings</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {bookings.slice(0, 10).map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                    onClick={() => {
                      setSelectedDate(parseISO(booking.checkIn));
                      setCurrentMonth(parseISO(booking.checkIn));
                    }}
                  >
                    <div>
                      <p className="font-medium text-sm">{booking.name}</p>
                      <p className="text-xs text-text-secondary">
                        {format(parseISO(booking.checkIn), "MMM d")} - {format(parseISO(booking.checkOut), "MMM d")}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <p className="text-text-secondary text-sm text-center py-4">No bookings yet</p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
