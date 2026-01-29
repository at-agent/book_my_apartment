# 🏠 Book My Apartment

A beautiful, mobile-first web application that lets your friends book stays at your apartment like a hotel. Built with Next.js and designed for easy hosting on Vercel.

![Book My Apartment](./preview.png)

## ✨ Features

- **Beautiful UI** - Luxury hotel-style design that's responsive on all devices
- **Sleeping Spot Selection** - Choose from beds, air mattresses, or couch spots
- **Calendar Booking** - Pick check-in and check-out dates with an intuitive calendar
- **Guest Management** - Track adults and children
- **SMS Notifications** - Get a text when someone wants to book
- **Google Calendar Sync** - Bookings sync to your Google Calendar

## 🛏️ Available Spots

- **Guest Bedroom** - Queen-size guest bed
- **Main Bedroom** - Your bed (when you're traveling)
- **Air Mattress #1** - Queen air mattress in living room
- **Air Mattress #2** - Queen air mattress, flexible location
- **Couch Spot #1** - Sectional couch with blankets
- **Couch Spot #2** - Other end of the sectional

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` with your actual credentials.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## 📱 SMS Notifications (Twilio)

To receive text messages when someone books:

1. Sign up for a [Twilio account](https://www.twilio.com/)
2. Get a phone number from Twilio
3. Find your Account SID and Auth Token in the dashboard
4. Add these to your `.env.local`:

```env
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890
OWNER_PHONE_NUMBER=7086546213
```

## 📅 Google Calendar Sync

To sync bookings to your Google Calendar:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or use existing)
3. Enable the **Google Calendar API**
4. Go to **Credentials** → **Create Credentials** → **Service Account**
5. Download the JSON key file
6. Share your Google Calendar with the service account email (give "Make changes to events" permission)
7. Add to your `.env.local`:

```env
GOOGLE_CALENDAR_ID=your_calendar_id@group.calendar.google.com
GOOGLE_CLIENT_EMAIL=service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

## 🌐 Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and import your repository
3. Add your environment variables in the Vercel dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 🎨 Customization

### Update Apartment Info

Edit `src/lib/spots.ts` to customize:

- Apartment name and description
- Available sleeping spots
- Amenities
- House rules
- Check-in/check-out times

### Add Your Photos

Replace the placeholder images in `public/images/`:

- `living-room.jpg`
- `kitchen.jpg`
- `guest-bed.jpg`
- `main-bed.jpg`
- `air-mattress.jpg`
- `couch.jpg`
- `bathroom.jpg`
- `view.jpg`

### Update Location

Change the location in `src/components/Header.tsx` and `src/lib/spots.ts`.

## 📁 Project Structure

```
apartment-booking/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── book/         # Booking API (SMS + Calendar)
│   │   │   └── calendar/     # Calendar fetch API
│   │   ├── book/             # Booking page
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── icons/            # Custom icon components
│   │   ├── ui/               # Reusable UI components
│   │   └── ...               # Feature components
│   └── lib/
│       └── spots.ts          # Spot data and configuration
├── public/
│   └── images/               # Your apartment photos
└── ...
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Calendar**: react-day-picker
- **SMS**: Twilio
- **Calendar Sync**: Google Calendar API
- **Icons**: Lucide React
- **Fonts**: Playfair Display + DM Sans

## 📝 License

MIT - Feel free to use this for your own apartment!

---

Made with ❤️ for friends who need a place to crash
