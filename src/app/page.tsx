"use client";

import { useState } from "react";
import { UserButton } from '@clerk/nextjs';
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import ApartmentHero from "@/components/ApartmentHero";
import SpotCard from "@/components/SpotCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import AmenityIcon from "@/components/icons/AmenityIcon";
import { apartmentInfo, spots, SpotType } from "@/lib/spots";
import { ChevronRight, ChevronLeft, Clock, Info, Star, Users, Calendar, MapPin, Home, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 }
};

const filterOptions = ["All Spots", "Beds", "Air Mattress", "Couch"];

export default function HomePage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All Spots");
  const [selectedSpot, setSelectedSpot] = useState<SpotType | null>(null);

  // Get current spot index and navigation functions
  const currentSpotIndex = selectedSpot ? spots.findIndex(s => s.id === selectedSpot.id) : -1;
  
  const goToPrevSpot = () => {
    if (currentSpotIndex > 0) {
      setSelectedSpot(spots[currentSpotIndex - 1]);
    } else {
      setSelectedSpot(spots[spots.length - 1]); // Loop to last
    }
  };
  
  const goToNextSpot = () => {
    if (currentSpotIndex < spots.length - 1) {
      setSelectedSpot(spots[currentSpotIndex + 1]);
    } else {
      setSelectedSpot(spots[0]); // Loop to first
    }
  };

  const filteredSpots = spots.filter((spot) => {
    if (activeFilter === "All Spots") return true;
    if (activeFilter === "Beds") return spot.id.includes("bed");
    if (activeFilter === "Air Mattress") return spot.id.includes("air");
    if (activeFilter === "Couch") return spot.id.includes("couch");
    return true;
  });

  return (
    <motion.main 
      className="min-h-screen pb-24 lg:pb-8"
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      transition={{ duration: 0.3 }}
    >
      {/* Image Modal */}
      <AnimatePresence>
        {selectedSpot && (
        <motion.div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-16 bg-background/80 backdrop-blur-sm"
          onClick={() => setSelectedSpot(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Close button - outside modal */}
          <button 
            className="absolute top-4 right-4 lg:top-6 lg:right-6 z-10 w-10 h-10 rounded-full bg-dark text-white hover:bg-dark/80 flex items-center justify-center transition-colors shadow-lg"
            onClick={() => setSelectedSpot(null)}
          >
            <X size={20} />
          </button>

          {/* Left arrow - previous spot */}
          <button 
            className="absolute left-2 lg:left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors shadow-lg border border-border"
            onClick={(e) => { e.stopPropagation(); goToPrevSpot(); }}
          >
            <ChevronLeft size={24} className="text-text" />
          </button>

          {/* Right arrow - next spot */}
          <button 
            className="absolute right-2 lg:right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors shadow-lg border border-border"
            onClick={(e) => { e.stopPropagation(); goToNextSpot(); }}
          >
            <ChevronRight size={24} className="text-text" />
          </button>

          {/* Spot indicator dots */}
          <div className="absolute bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {spots.map((spot, i) => (
              <button
                key={spot.id}
                onClick={(e) => { e.stopPropagation(); setSelectedSpot(spot); }}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  spot.id === selectedSpot.id ? 'bg-dark' : 'bg-dark/30 hover:bg-dark/50'
                }`}
              />
            ))}
          </div>

          {/* Modal content - side by side layout */}
          <motion.div 
            className="relative flex flex-col lg:flex-row max-w-5xl w-full max-h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Left side - Image */}
            <div className="relative lg:w-3/5 flex-shrink-0">
              <div className="relative aspect-[3/4] w-full h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedSpot.image}
                  alt={selectedSpot.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right side - Booking info */}
            <div className="lg:w-2/5 p-6 lg:p-8 flex flex-col justify-center overflow-y-auto">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-semibold text-text font-[family-name:var(--font-display)]">
                  {selectedSpot.name}
                </h3>
                <Badge variant={selectedSpot.comfortLevel >= 4 ? "dark" : "outline"}>
                  <Star size={10} className="mr-1" />
                  {selectedSpot.comfortLevel >= 4 ? "Premium" : "Standard"}
                </Badge>
              </div>
              
              <p className="text-text-secondary text-base mb-4 leading-relaxed">{selectedSpot.description}</p>
              
              <div className="flex items-center gap-2 text-text mb-5">
                <Users size={18} />
                <span className="font-medium">Sleeps {selectedSpot.capacity} {selectedSpot.capacity === 1 ? 'guest' : 'guests'}</span>
              </div>

              <div className="mb-6">
                <p className="text-sm font-medium text-text mb-2">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {selectedSpot.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="text-sm bg-primary-light text-text px-3 py-1.5 rounded-lg border border-border"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <p className="text-2xl font-semibold text-text mb-1 font-[family-name:var(--font-display)]">Free</p>
                <p className="text-text-secondary text-sm mb-4">For friends only</p>
                <Button 
                  fullWidth 
                  size="lg" 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    router.push('/book'); 
                  }}
                >
                  <Calendar size={16} className="mr-2" />
                  Book This Spot
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Desktop Header - Anthropic style */}
      <header className="hidden lg:block sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-dark flex items-center justify-center">
              <Home size={18} className="text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-base font-[family-name:var(--font-display)]">{apartmentInfo.name}</h1>
              <div className="flex items-center gap-1 text-xs text-text-secondary">
                <MapPin size={11} />
                <span>{apartmentInfo.neighborhood}</span>
              </div>
            </div>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#about" className="text-sm text-text-secondary hover:text-text transition-colors">About</a>
            <a href="#amenities" className="text-sm text-text-secondary hover:text-text transition-colors">Amenities</a>
            <a href="#spots" className="text-sm text-text-secondary hover:text-text transition-colors">Sleeping Spots</a>
            <a href="#rules" className="text-sm text-text-secondary hover:text-text transition-colors">House Rules</a>
            
            {/* User profile */}
            <UserButton 
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9"
                }
              }}
            />

            <Link href="/book">
              <Button>
                <Calendar size={14} className="mr-1.5" />
                Book Now
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Header */}
      <div className="lg:hidden">
        <Header />
      </div>

      {/* DESKTOP LAYOUT */}
      <div className="hidden lg:block">
        {/* Hero Section - 5 Sleeping Spots */}
        <motion.section 
          className="bg-background py-12"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <div className="max-w-7xl mx-auto px-8">
            {/* Header */}
            <motion.div className="text-center mb-8" variants={fadeInUp} transition={{ duration: 0.5 }}>
              <Badge variant="secondary" className="mb-3">Friend&apos;s Place • Free Stay</Badge>
              <h1 className="text-4xl font-semibold text-text font-[family-name:var(--font-display)] mb-2 tracking-tight">
                {apartmentInfo.name}
              </h1>
              <p className="text-lg text-text-secondary mb-4">{apartmentInfo.tagline}</p>
              <div className="flex items-center justify-center gap-5">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(apartmentInfo.rating) ? "text-primary fill-primary" : "text-border"}
                      />
                    ))}
                  </div>
                  <span className="font-medium text-sm">{apartmentInfo.rating}</span>
                  <span className="text-text-secondary text-sm">({apartmentInfo.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5 text-text-secondary text-sm">
                  <Users size={15} />
                  <span>Up to {apartmentInfo.maxGuests} guests</span>
                </div>
              </div>
            </motion.div>

            {/* 5 Sleeping Spots Grid */}
            <motion.div 
              className="grid grid-cols-5 gap-4 mb-8"
              variants={staggerContainer}
            >
              {spots.map((spot, index) => (
                <motion.button 
                  key={spot.id} 
                  onClick={() => setSelectedSpot(spot)} 
                  className="group text-left"
                  variants={scaleIn}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary-light border border-border hover:border-primary/50 transition-all hover:shadow-lg cursor-pointer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={spot.image}
                      alt={spot.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent"></div>
                    
                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-semibold text-base mb-1 font-[family-name:var(--font-display)]">
                        {spot.name}
                      </h3>
                      <div className="flex items-center gap-2 text-white/80 text-sm">
                        <Users size={13} />
                        <span>{spot.capacity} {spot.capacity === 1 ? 'guest' : 'guests'}</span>
                      </div>
                      <Badge 
                        variant={spot.comfortLevel >= 4 ? "dark" : "outline"} 
                        className="mt-2 text-xs"
                      >
                        <Star size={10} className="mr-1" />
                        {spot.comfortLevel >= 4 ? "Premium" : "Standard"}
                      </Badge>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div 
              className="text-center"
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link href="/book">
                <Button size="lg">
                  <Calendar size={16} className="mr-2" />
                  Book Your Stay
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.section>

        {/* Main Content */}
        <motion.div 
          className="max-w-7xl mx-auto px-8 py-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <div className="grid grid-cols-3 gap-10">
            {/* Left Column - Main Content */}
            <div className="col-span-2 space-y-10">
              {/* Quick Stats - Anthropic minimal style */}
              <motion.div 
                className="grid grid-cols-4 gap-3"
                variants={staggerContainer}
              >
                <motion.div variants={fadeInUp} transition={{ duration: 0.4 }}>
                  <Card variant="bordered" className="text-center p-5">
                    <Clock size={22} className="text-primary mx-auto mb-2" />
                    <p className="text-xs text-text-secondary mb-0.5">Check-in</p>
                    <p className="font-semibold text-base">{apartmentInfo.checkInTime}</p>
                  </Card>
                </motion.div>
                <motion.div variants={fadeInUp} transition={{ duration: 0.4, delay: 0.1 }}>
                  <Card variant="bordered" className="text-center p-5">
                    <Clock size={22} className="text-primary mx-auto mb-2" />
                    <p className="text-xs text-text-secondary mb-0.5">Check-out</p>
                    <p className="font-semibold text-base">{apartmentInfo.checkOutTime}</p>
                  </Card>
                </motion.div>
                <motion.div variants={fadeInUp} transition={{ duration: 0.4, delay: 0.2 }}>
                  <Card variant="bordered" className="text-center p-5">
                    <Users size={22} className="text-primary mx-auto mb-2" />
                    <p className="text-xs text-text-secondary mb-0.5">Max Guests</p>
                    <p className="font-semibold text-base">{apartmentInfo.maxGuests}</p>
                  </Card>
                </motion.div>
                <motion.div variants={fadeInUp} transition={{ duration: 0.4, delay: 0.3 }}>
                  <Card variant="bordered" className="text-center p-5">
                    <Star size={22} className="text-primary mx-auto mb-2" />
                    <p className="text-xs text-text-secondary mb-0.5">Rating</p>
                    <p className="font-semibold text-base">{apartmentInfo.rating}/5.0</p>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Description */}
              <motion.section 
                id="about"
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-xl font-semibold font-[family-name:var(--font-display)] mb-3 tracking-tight">
                  About This Place
                </h2>
                <p className="text-text-secondary leading-relaxed whitespace-pre-line">
                  {apartmentInfo.description}
                </p>
              </motion.section>

              {/* Amenities */}
              <motion.section 
                id="amenities"
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-xl font-semibold font-[family-name:var(--font-display)] mb-5 tracking-tight">
                  What This Place Offers
                </h2>
                <motion.div 
                  className="grid grid-cols-2 gap-3"
                  variants={staggerContainer}
                >
                  {apartmentInfo.amenities.map((amenity, index) => (
                    <motion.div 
                      key={amenity.label} 
                      className="flex items-center gap-3 p-4 rounded-lg bg-surface border border-border"
                      variants={fadeInUp}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                        <AmenityIcon icon={amenity.icon} size={20} />
                      </div>
                      <span className="font-medium text-sm">{amenity.label}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Building Amenities */}
                <h3 className="text-lg font-semibold font-[family-name:var(--font-display)] mt-6 mb-3 tracking-tight">
                  Building Amenities
                </h3>
                <motion.div 
                  className="grid grid-cols-3 gap-2"
                  variants={staggerContainer}
                >
                  {apartmentInfo.buildingAmenities.map((amenity, index) => (
                    <motion.div 
                      key={amenity} 
                      className="flex items-center gap-2 p-2.5 rounded-md bg-primary-light/50 border border-primary/10"
                      variants={fadeInUp}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                    >
                      <span className="text-primary text-sm">✓</span>
                      <span className="text-sm text-text-secondary">{amenity}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>

              {/* Nearby Attractions */}
              <motion.section
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-xl font-semibold font-[family-name:var(--font-display)] mb-5 tracking-tight">
                  What&apos;s Nearby
                </h2>
                <motion.div 
                  className="grid grid-cols-2 gap-3"
                  variants={staggerContainer}
                >
                  {apartmentInfo.nearbyAttractions.map((attraction, index) => (
                    <motion.div 
                      key={attraction} 
                      className="flex items-center gap-2.5 p-3 rounded-lg bg-surface border border-border"
                      variants={fadeInUp}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <MapPin size={15} className="text-primary flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{attraction}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>

              {/* Sleeping Spots */}
              <motion.section 
                id="spots"
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-5">
                  <h2 className="text-xl font-semibold font-[family-name:var(--font-display)] tracking-tight">
                    Where You&apos;ll Sleep
                  </h2>
                  <Badge variant="outline">
                    <Star size={10} className="mr-1 text-primary" />
                    {spots.length} spots available
                  </Badge>
                </div>

                {/* Filter Pills - Anthropic style */}
                <div className="flex gap-2 mb-5">
                  {filterOptions.map((filter) => (
                    <motion.button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeFilter === filter
                          ? "bg-dark text-white"
                          : "bg-surface text-text-secondary hover:bg-primary-light border border-border"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {filter}
                    </motion.button>
                  ))}
                </div>

                {/* Spots Grid */}
                <motion.div 
                  className="grid grid-cols-2 gap-4"
                  layout
                >
                  <AnimatePresence mode="popLayout">
                    {filteredSpots.map((spot, index) => (
                      <motion.div
                        key={spot.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        layout
                      >
                        <SpotCard spot={spot} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </motion.section>
            </div>

            {/* Right Column - Sidebar */}
            <motion.div 
              className="space-y-4"
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Booking Card - Sticky */}
              <div className="sticky top-24">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Card variant="bordered" className="p-5">
                    <div className="text-center mb-5">
                      <p className="text-3xl font-semibold text-text font-[family-name:var(--font-display)]">
                        Free
                      </p>
                      <p className="text-text-secondary text-sm">per night • for friends</p>
                    </div>
                    
                    <Link href="/book" className="block mb-4">
                      <Button fullWidth size="lg">
                        <Calendar size={16} className="mr-2" />
                        Check Availability
                      </Button>
                    </Link>

                    <div className="text-center text-xs text-text-secondary">
                      You won&apos;t be charged. This is for friends only!
                    </div>
                  </Card>
                </motion.div>

                {/* House Rules */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Card variant="bordered" className="mt-4" id="rules">
                    <h3 className="font-semibold text-base mb-3 font-[family-name:var(--font-display)]">
                      House Rules
                    </h3>
                    <ul className="space-y-2.5">
                      {apartmentInfo.houseRules.map((rule, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <Info size={14} className="text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-text-secondary text-sm leading-relaxed">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <Card variant="bordered" className="mt-4">
                    <h3 className="font-semibold text-base mb-3 font-[family-name:var(--font-display)]">
                      Location
                    </h3>
                    <div className="aspect-video bg-gradient-to-br from-primary-light to-primary/10 rounded-lg flex items-center justify-center mb-3 relative overflow-hidden">
                      <MapPin size={32} className="text-primary/30" />
                      <div className="absolute bottom-2 left-2 right-2 text-center">
                        <span className="text-xs bg-surface/95 px-2 py-1 rounded text-text font-medium border border-border">
                          San Francisco
                        </span>
                      </div>
                    </div>
                    <p className="font-medium text-text text-sm mb-2">{apartmentInfo.neighborhood}</p>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      Great location with easy access to public transit, restaurants, and nightlife.
                    </p>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* MOBILE LAYOUT */}
      <div className="lg:hidden">
        <motion.div 
          className="max-w-lg mx-auto px-4 py-6 space-y-8"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* Hero Section */}
          <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
            <ApartmentHero onSpotClick={setSelectedSpot} />
          </motion.div>

          {/* Quick Info - Anthropic minimal style */}
          <motion.div 
            className="grid grid-cols-3 gap-2"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} transition={{ duration: 0.4 }}>
              <Card variant="bordered" padding="sm" className="text-center">
                <Clock size={20} className="text-primary mx-auto mb-1" />
                <p className="text-xs text-text-secondary">Check-in</p>
                <p className="font-medium text-sm">{apartmentInfo.checkInTime}</p>
              </Card>
            </motion.div>
            <motion.div variants={fadeInUp} transition={{ duration: 0.4, delay: 0.1 }}>
              <Card variant="bordered" padding="sm" className="text-center">
                <Clock size={20} className="text-primary mx-auto mb-1" />
                <p className="text-xs text-text-secondary">Check-out</p>
                <p className="font-medium text-sm">{apartmentInfo.checkOutTime}</p>
              </Card>
            </motion.div>
            <motion.div variants={fadeInUp} transition={{ duration: 0.4, delay: 0.2 }}>
              <Card variant="bordered" padding="sm" className="text-center">
                <Users size={20} className="text-primary mx-auto mb-1" />
                <p className="text-xs text-text-secondary">Max Guests</p>
                <p className="font-medium text-sm">{apartmentInfo.maxGuests}</p>
              </Card>
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.section variants={fadeInUp} transition={{ duration: 0.5 }}>
            <h3 className="text-base font-semibold font-[family-name:var(--font-display)] mb-2.5">
              Description
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-line">
              {apartmentInfo.description}
            </p>
          </motion.section>

          {/* Amenities */}
          <motion.section variants={fadeInUp} transition={{ duration: 0.5 }}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-semibold font-[family-name:var(--font-display)]">
                Amenities
              </h3>
              <button className="text-text text-sm font-medium flex items-center gap-0.5 hover:text-primary transition-colors">
                See all <ChevronRight size={14} />
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
              {apartmentInfo.amenities.map((amenity) => (
                <Card key={amenity.label} variant="bordered" padding="sm" className="flex-shrink-0 flex items-center gap-2 min-w-fit">
                  <AmenityIcon icon={amenity.icon} size={16} />
                  <span className="text-sm text-text-secondary whitespace-nowrap">{amenity.label}</span>
                </Card>
              ))}
            </div>
          </motion.section>

          {/* Sleeping Spots */}
          <motion.section variants={fadeInUp} transition={{ duration: 0.5 }}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-semibold font-[family-name:var(--font-display)]">
                Sleeping Spots
              </h3>
              <Badge variant="outline">
                <Star size={10} className="mr-1 text-primary" />
                {spots.length} available
              </Badge>
            </div>

            {/* Filter Pills - Anthropic style */}
            <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide">
              {filterOptions.map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    activeFilter === filter
                      ? "bg-dark text-white"
                      : "bg-surface text-text-secondary border border-border hover:bg-primary-light"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {filter}
                </motion.button>
              ))}
            </div>

            {/* Spots Grid */}
            <motion.div className="grid gap-3 mt-1" layout>
              <AnimatePresence mode="popLayout">
                {filteredSpots.map((spot, index) => (
                  <motion.div
                    key={spot.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    layout
                  >
                    <SpotCard spot={spot} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.section>

          {/* House Rules */}
          <motion.section variants={fadeInUp} transition={{ duration: 0.5 }}>
            <h3 className="text-base font-semibold font-[family-name:var(--font-display)] mb-2.5">
              House Rules
            </h3>
            <Card variant="bordered">
              <ul className="space-y-2.5">
                {apartmentInfo.houseRules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <Info size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary text-sm leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.section>
        </motion.div>

        {/* Fixed Bottom CTA - Mobile Only - Anthropic style */}
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border p-3">
          <div className="max-w-lg mx-auto flex items-center justify-between">
            <div>
              <p className="text-xl font-semibold font-[family-name:var(--font-display)] text-text">
                Free
                <span className="text-sm font-normal text-text-secondary ml-1">/ night</span>
              </p>
              <p className="text-xs text-text-secondary">For friends only</p>
            </div>
            <Link href="/book">
              <Button size="lg" className="px-6">
                <Calendar size={16} className="mr-1.5" />
                Book Now
              </Button>
            </Link>
          </div>
        </div>
        </div>
      </motion.main>
  );
}
