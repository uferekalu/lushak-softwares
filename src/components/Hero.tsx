"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Parallax, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/parallax";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const slides = [
  {
    image: "/images/innovativeweb2.png",
    title: "Innovative Web & App Solutions for Your Business",
    desc: "At LUSHAK DATA SYSTEMS, we craft custom websites and cross-platform apps that drive growth. From scalable e-commerce platforms to secure banking systems.",
  },
  {
    image: "/images/ecommerce.png",
    title: "E-Commerce Web Development",
    desc: "Build powerful online stores with seamless user experiences, integrated payments, and inventory management for retail success.",
  },
  {
    image: "/images/fintech.png",
    title: "Fintech & Banking Applications",
    desc: "Secure, compliant apps for financial services – mobile banking, transactions, and data analytics tailored to your needs.",
  },
  {
    image: "/images/logistics.png",
    title: "Logistics & Supply Chain Software",
    desc: "Optimize operations with real-time tracking, inventory, and automation tools for efficient logistics management.",
  },
  {
    image: "/images/realestate.jpg",
    title: "Real Estate Web & App Platforms",
    desc: "Interactive property listings, virtual tours, and management systems to elevate your real estate business.",
  },
  {
    image: "/images/crossplatform.png",
    title: "Cross-Platform Mobile App Development",
    desc: "Build apps for iOS and Android with React Native or Flutter – fast, responsive, and cost-effective.",
  },
];

const navButtonClasses =
  "absolute top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-surface-elevated/70 hover:bg-surface-elevated/90 backdrop-blur-sm text-content shadow-lg transition-colors duration-200";

export default function Hero() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    // Theme-reactive: light veil + dark text in light mode, dark veil +
    // white text in dark mode. The photo itself doesn't change.
    <section className="relative h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay, Parallax, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        parallax={true}
        pagination={{ clickable: true, dynamicBullets: true }}
        onSwiper={setSwiperInstance}
        loop={true}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
              data-swiper-parallax="-15%"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/55 to-white/80 dark:from-black/30 dark:via-black/50 dark:to-black/70" />

            <div className="relative z-10 container mx-auto h-full flex flex-col justify-center items-center text-center text-ink-900 dark:text-white px-16 sm:px-10 md:px-12 lg:px-16">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-5 md:mb-6 leading-tight dark:drop-shadow-xl"
              >
                {slide.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.3 }}
                className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-xl lg:max-w-3xl mb-8 md:mb-12 dark:drop-shadow-lg"
              >
                {slide.desc}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.6 }}
              >
                <Button href="/contact" size="lg">
                  Get Started Today
                </Button>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        onClick={() => swiperInstance?.slidePrev()}
        aria-label="Previous slide"
        className={cn(navButtonClasses, "left-3 sm:left-6")}
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        type="button"
        onClick={() => swiperInstance?.slideNext()}
        aria-label="Next slide"
        className={cn(navButtonClasses, "right-3 sm:right-6")}
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </section>
  );
}
