import { NextRequest, NextResponse } from "next/server";
import { format } from "date-fns";
import { addBooking } from "@/lib/bookings";

// Twilio configuration
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER;
const OWNER_PHONE_NUMBER = process.env.OWNER_PHONE_NUMBER || "7086546213";

// Google Calendar configuration
const GOOGLE_CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID;
const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY;

interface BookingRequest {
  checkIn: string;
  checkOut: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
}

async function sendSMS(message: string): Promise<boolean> {
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
    console.log("Twilio not configured, skipping SMS");
    console.log("Would send SMS:", message);
    return false;
  }

  try {
    const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`;
    
    const response = await fetch(twilioUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString("base64")}`,
      },
      body: new URLSearchParams({
        From: TWILIO_PHONE_NUMBER,
        To: `+1${OWNER_PHONE_NUMBER.replace(/\D/g, "")}`,
        Body: message,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Twilio error:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Failed to send SMS:", error);
    return false;
  }
}

async function addToGoogleCalendar(booking: BookingRequest): Promise<boolean> {
  if (!GOOGLE_CALENDAR_ID || !GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY) {
    console.log("Google Calendar not configured, skipping");
    return false;
  }

  try {
    // Dynamic import to avoid issues if googleapis isn't available
    const { google } = await import("googleapis");
    
    const auth = new google.auth.JWT({
      email: GOOGLE_CLIENT_EMAIL,
      key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/calendar.events"],
    });

    const calendar = google.calendar({ version: "v3", auth });

    const event = {
      summary: `🏠 Booking Request: ${booking.name}`,
      description: `
Booking Request (Pending Confirmation)

Guest: ${booking.name}
Email: ${booking.email}
Phone: ${booking.phone || "Not provided"}

Notes: ${booking.notes || "None"}
      `.trim(),
      start: {
        date: format(new Date(booking.checkIn), "yyyy-MM-dd"),
      },
      end: {
        date: format(new Date(booking.checkOut), "yyyy-MM-dd"),
      },
      colorId: "5", // Yellow - pending
    };

    await calendar.events.insert({
      calendarId: GOOGLE_CALENDAR_ID,
      requestBody: event,
    });

    return true;
  } catch (error) {
    console.error("Failed to add to Google Calendar:", error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const booking: BookingRequest = await request.json();

    // Validate required fields
    if (!booking.checkIn || !booking.checkOut || !booking.name || !booking.email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Format dates
    const checkInDate = new Date(booking.checkIn);
    const checkOutDate = new Date(booking.checkOut);
    const checkInFormatted = format(checkInDate, "EEE, MMM d");
    const checkOutFormatted = format(checkOutDate, "EEE, MMM d, yyyy");

    // Create SMS message
    const smsMessage = `🏠 New Booking Request!

${booking.name} wants to stay:
📅 ${checkInFormatted} → ${checkOutFormatted}
📧 ${booking.email}
${booking.phone ? `📱 ${booking.phone}` : ""}
${booking.notes ? `📝 ${booking.notes}` : ""}

Reply to confirm or reach out to them!`;

    // Send SMS notification
    const smsSent = await sendSMS(smsMessage);

    // Add to Google Calendar
    const calendarAdded = await addToGoogleCalendar(booking);

    // Store booking in database
    const savedBooking = addBooking({
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      name: booking.name,
      email: booking.email,
      phone: booking.phone,
      notes: booking.notes,
    });

    console.log("Booking request received:", {
      ...savedBooking,
      smsSent,
      calendarAdded,
    });

    return NextResponse.json({
      success: true,
      message: "Booking request submitted successfully",
      bookingId: savedBooking.id,
      notifications: {
        sms: smsSent,
        calendar: calendarAdded,
      },
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Failed to process booking request" },
      { status: 500 }
    );
  }
}
