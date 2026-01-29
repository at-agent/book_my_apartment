"use client";

import { useState } from "react";
import { DateRange } from "react-day-picker";
import { format, differenceInDays } from "date-fns";
import Header from "@/components/Header";
import Calendar from "@/components/Calendar";
import DateDisplay from "@/components/DateDisplay";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { apartmentInfo } from "@/lib/spots";
import { Check, Loader2, Calendar as CalendarIcon, Home, ArrowLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

type BookingStep = "dates" | "confirm";

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState<BookingStep>("dates");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nights = dateRange?.from && dateRange?.to ? differenceInDays(dateRange.to, dateRange.from) : 0;

  const canProceedFromDates = dateRange?.from && dateRange?.to;
  const canSubmit = name && email;

  const handleSubmit = async () => {
    if (!dateRange?.from || !dateRange?.to) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkIn: dateRange.from.toISOString(),
          checkOut: dateRange.to.toISOString(),
          name,
          email,
          phone,
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit booking request");
      }

      setIsSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success State
  if (isSuccess) {
    return (
      <main className="min-h-screen bg-background">
        {/* Mobile Header */}
        <div className="lg:hidden">
          <Header showBack title="Booking Sent!" />
        </div>

        {/* Desktop Header - Anthropic style */}
        <header className="hidden lg:block sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
          <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-dark flex items-center justify-center">
                <Home size={18} className="text-white" />
              </div>
              <span className="font-semibold text-base font-[family-name:var(--font-display)]">{apartmentInfo.name}</span>
            </Link>
          </div>
        </header>

        <div className="max-w-2xl mx-auto px-4 lg:px-8 py-10 lg:py-16 text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6 animate-scale-in">
            <Check size={40} className="text-emerald-600" />
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold font-[family-name:var(--font-display)] mb-3 tracking-tight">
            Request Sent!
          </h1>
          <p className="text-text-secondary mb-8">
            Your booking request has been sent. You&apos;ll hear back soon via text or email to confirm your stay.
          </p>

          <Card className="text-left mb-6" variant="bordered">
            <h3 className="font-semibold text-base mb-4 font-[family-name:var(--font-display)]">Booking Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-text-secondary">Dates</span>
                <span className="font-medium">
                  {dateRange?.from && format(dateRange.from, "MMM d")} - {dateRange?.to && format(dateRange.to, "MMM d, yyyy")}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-text-secondary">Nights</span>
                <span className="font-medium">{nights}</span>
              </div>
            </div>
          </Card>

          <Button size="lg" onClick={() => window.location.href = "/"} className="px-12">
            Back to Home
          </Button>
        </div>
      </main>
    );
  }

  // Step Progress Component - Anthropic style
  const StepProgress = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center justify-center ${className}`}>
      {(["dates", "confirm"] as BookingStep[]).map((step, index) => {
        const isActive = step === currentStep;
        const isPast = ["dates", "confirm"].indexOf(currentStep) > index;
        const icons = [CalendarIcon, Check];
        const labels = ["Dates", "Confirm"];
        const Icon = icons[index];

        return (
          <div key={step} className="flex items-center">
            <button
              onClick={() => isPast && setCurrentStep(step)}
              disabled={!isPast}
              className="flex flex-col items-center gap-1.5"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                  isActive
                    ? "bg-dark text-white"
                    : isPast
                    ? "bg-primary-light text-dark cursor-pointer hover:bg-primary/20"
                    : "bg-border/50 text-text-secondary"
                }`}
              >
                <Icon size={18} />
              </div>
              <span className={`text-xs font-medium hidden lg:block ${isActive ? "text-dark" : "text-text-secondary"}`}>
                {labels[index]}
              </span>
            </button>
            {index < 1 && (
              <div
                className={`w-12 lg:w-20 h-0.5 mx-2 rounded ${
                  isPast ? "bg-primary/30" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <main className="min-h-screen pb-32 lg:pb-8">
      {/* Mobile Header */}
      <div className="lg:hidden">
        <Header showBack title="Book Your Stay" />
      </div>

      {/* Desktop Header - Anthropic style */}
      <header className="hidden lg:block sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center">
              <ArrowLeft size={16} className="text-text" />
            </div>
            <div>
              <p className="text-xs text-text-secondary">Back to</p>
              <p className="font-medium text-sm">{apartmentInfo.name}</p>
            </div>
          </Link>
          <h1 className="text-lg font-semibold font-[family-name:var(--font-display)]">Book Your Stay</h1>
          <div className="w-40"></div>
        </div>
      </header>

      {/* DESKTOP LAYOUT */}
      <div className="hidden lg:block">
        <div className="max-w-6xl mx-auto px-8 py-8">
          {/* Progress Steps */}
          <StepProgress className="mb-12" />

          <div className="grid grid-cols-3 gap-8">
            {/* Main Content - Left Side */}
            <div className="col-span-2">
              {/* Step: Dates */}
              {currentStep === "dates" && (
                <div className="animate-fade-in-up">
                  <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] mb-2">
                    When are you visiting?
                  </h2>
                  <p className="text-text-secondary mb-8">
                    Select your check-in and check-out dates
                  </p>

                  <div className="grid grid-cols-2 gap-8">
                    <Calendar selected={dateRange} onSelect={setDateRange} />
                    <div className="space-y-6">
                      <DateDisplay dateRange={dateRange} />
                      {nights > 0 && (
                        <Card className="bg-primary-light border-primary/20">
                          <p className="text-primary font-medium">
                            {nights} night{nights !== 1 && "s"} selected
                          </p>
                        </Card>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step: Confirm */}
              {currentStep === "confirm" && (
                <div className="animate-fade-in-up">
                  <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] mb-2">
                    Confirm Your Booking
                  </h2>
                  <p className="text-text-secondary mb-8">
                    Enter your details and confirm your stay
                  </p>

                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <Card variant="elevated">
                        <h3 className="font-bold text-lg mb-6 font-[family-name:var(--font-display)]">Stay Details</h3>
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center">
                            <CalendarIcon size={28} className="text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-lg">{nights} Night{nights !== 1 && "s"}</p>
                            <p className="text-text-secondary">
                              {dateRange?.from && format(dateRange.from, "EEE, MMM d")} → {dateRange?.to && format(dateRange.to, "EEE, MMM d, yyyy")}
                            </p>
                          </div>
                        </div>
                      </Card>

                      <Card className="bg-primary-light border-primary/20">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-lg">Total Cost</span>
                          <span className="text-2xl font-bold text-primary">Free! 🎉</span>
                        </div>
                        <p className="text-sm text-primary/80 mt-2">
                          For friends only. Just be cool!
                        </p>
                      </Card>
                    </div>

                    <div>
                      <Card>
                        <h3 className="font-bold text-lg mb-4">Contact Info</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">Your Name *</label>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                              placeholder="John Doe"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Email *</label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                              placeholder="john@example.com"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Phone (optional)</label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                              placeholder="(555) 123-4567"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Notes (optional)</label>
                            <textarea
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                              rows={3}
                              placeholder="Anything I should know?"
                            />
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-800 mt-6">
                      ❌ {error}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sidebar - Right Side */}
            <div>
              <div className="sticky top-24 space-y-6">
                {/* Summary Card */}
                <Card variant="elevated">
                  <h3 className="font-bold text-lg mb-4 font-[family-name:var(--font-display)]">Booking Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    {dateRange?.from && dateRange?.to ? (
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Dates</span>
                        <span className="font-medium">{format(dateRange.from, "MMM d")} - {format(dateRange.to, "MMM d")}</span>
                      </div>
                    ) : (
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Dates</span>
                        <span className="text-text-secondary italic">Not selected</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-border pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Total</span>
                      <span className="text-xl font-bold text-primary">Free</span>
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="space-y-3">
                    {currentStep === "dates" && (
                      <Button
                        fullWidth
                        disabled={!canProceedFromDates}
                        onClick={() => setCurrentStep("confirm")}
                      >
                        Continue
                        <ChevronRight size={18} className="ml-2" />
                      </Button>
                    )}

                    {currentStep === "confirm" && (
                      <>
                        <Button
                          fullWidth
                          disabled={isSubmitting || !canSubmit}
                          onClick={handleSubmit}
                          size="lg"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 size={18} className="animate-spin mr-2" />
                              Sending...
                            </>
                          ) : (
                            "Confirm Booking Request"
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          fullWidth
                          onClick={() => setCurrentStep("guests")}
                        >
                          Back to Guests
                        </Button>
                      </>
                    )}
                  </div>
                </Card>

                {/* Help Card */}
                <Card className="bg-primary-light/50">
                  <h4 className="font-semibold mb-2">Need help?</h4>
                  <p className="text-sm text-text-secondary">
                    This is a booking request only. I&apos;ll reach out to confirm your stay!
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE LAYOUT */}
      <div className="lg:hidden">
        <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
          {/* Progress Steps */}
          <StepProgress className="mb-4" />

          {/* Step: Dates */}
          {currentStep === "dates" && (
            <div className="space-y-6 animate-fade-in-up">
              <div>
                <h2 className="text-xl font-bold font-[family-name:var(--font-display)] mb-2">
                  Select Dates
                </h2>
                <p className="text-text-secondary">
                  Choose your check-in and check-out dates
                </p>
              </div>

              <Calendar selected={dateRange} onSelect={setDateRange} />
              <DateDisplay dateRange={dateRange} />
            </div>
          )}

          {/* Step: Confirm */}
          {currentStep === "confirm" && (
            <div className="space-y-6 animate-fade-in-up">
              <div>
                <h2 className="text-xl font-bold font-[family-name:var(--font-display)] mb-2">
                  Confirm Your Booking
                </h2>
                <p className="text-text-secondary">
                  Enter your details and confirm your stay
                </p>
              </div>

              <Card variant="elevated">
                <div className="flex items-center gap-4 pb-4 border-b border-border">
                  <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
                    <CalendarIcon size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{nights} Night{nights !== 1 && "s"}</p>
                    <p className="text-sm text-text-secondary">
                      {dateRange?.from && format(dateRange.from, "EEE, MMM d")} → {dateRange?.to && format(dateRange.to, "EEE, MMM d, yyyy")}
                    </p>
                  </div>
                </div>
                <div className="pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total Cost</span>
                    <span className="font-bold text-primary">Free! 🎉</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">
                    For friends only. Just be cool!
                  </p>
                </div>
              </Card>

              <Card>
                <h3 className="font-semibold mb-4">Contact Info</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone (optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Notes (optional)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                      rows={3}
                      placeholder="Anything I should know?"
                    />
                  </div>
                </div>
              </Card>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 text-sm">
                  ❌ {error}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Fixed Bottom Navigation - Mobile Only - Anthropic style */}
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border p-3">
          <div className="max-w-lg mx-auto flex gap-2">
            {currentStep !== "dates" && (
              <Button
                variant="outline"
                onClick={() => {
                  const steps: BookingStep[] = ["dates", "confirm"];
                  const currentIndex = steps.indexOf(currentStep);
                  if (currentIndex > 0) setCurrentStep(steps[currentIndex - 1]);
                }}
                className="flex-1"
              >
                Back
              </Button>
            )}

            {currentStep === "dates" && (
              <Button
                fullWidth
                disabled={!canProceedFromDates}
                onClick={() => setCurrentStep("confirm")}
              >
                Continue
              </Button>
            )}

            {currentStep === "confirm" && (
              <Button
                fullWidth
                disabled={isSubmitting || !canSubmit}
                onClick={handleSubmit}
                className="flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  "Confirm Booking Request"
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
