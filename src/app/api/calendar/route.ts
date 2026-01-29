import { NextRequest, NextResponse } from "next/server";

// Google Calendar configuration
const GOOGLE_CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID;
const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY;

export async function GET(request: NextRequest) {
  // Get booked dates from Google Calendar
  if (!GOOGLE_CALENDAR_ID || !GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY) {
    return NextResponse.json({ 
      bookedDates: [],
      message: "Google Calendar not configured" 
    });
  }

  try {
    const { google } = await import("googleapis");

    const auth = new google.auth.JWT({
      email: GOOGLE_CLIENT_EMAIL,
      key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/calendar.readonly"],
    });

    const calendar = google.calendar({ version: "v3", auth });

    const now = new Date();
    const oneYearFromNow = new Date();
    oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);

    const response = await calendar.events.list({
      calendarId: GOOGLE_CALENDAR_ID,
      timeMin: now.toISOString(),
      timeMax: oneYearFromNow.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
    });

    const events = response.data.items || [];
    
    // Extract all booked dates
    const bookedDates: string[] = [];
    
    for (const event of events) {
      // Skip cancelled events
      if (event.status === "cancelled") continue;
      
      // Check if it's a confirmed booking (not just a request)
      // You could use color coding or title prefixes to distinguish
      const isConfirmed = event.summary?.includes("✅") || 
                          event.colorId === "10"; // Green color
      
      if (isConfirmed && event.start?.date && event.end?.date) {
        // Add all dates in the range
        const startDate = new Date(event.start.date);
        const endDate = new Date(event.end.date);
        
        let currentDate = new Date(startDate);
        while (currentDate < endDate) {
          bookedDates.push(currentDate.toISOString().split("T")[0]);
          currentDate.setDate(currentDate.getDate() + 1);
        }
      }
    }

    return NextResponse.json({ 
      bookedDates,
      events: events.map(e => ({
        id: e.id,
        summary: e.summary,
        start: e.start,
        end: e.end,
        status: e.status,
      }))
    });
  } catch (error) {
    console.error("Calendar fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch calendar", bookedDates: [] },
      { status: 500 }
    );
  }
}
