"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
const services = [
  {
    number: "01",
    title: "Birthday Parties",
    text: "Celebrate your birthday with live hibachi cooking, entertainment, and a memorable dining experience.",
  },
  {
    number: "02",
    title: "Private Events",
    text: "We bring the complete teppanyaki experience directly to your home, backyard, or private venue.",
  },
  {
    number: "03",
    title: "Corporate Events",
    text: "Create an interactive and exciting dining experience for employees, clients, and company celebrations.",
  },
];

const benefits = [
  "Professional private hibachi chef",
  "Live cooking and entertainment",
  "Exciting Hibachi Fire Show",
  "Interactive games and guest participation",
  "Fresh ingredients",
  "Custom protein selections",
  "Birthday and celebration experience",
  "Service at your home or venue",
];

const steps = [
  {
    number: "1",
    title: "Choose Your Date & Menu",
    text: "Select your event date, time, occasion, guest count, menu, and add-ons.",
  },
  {
    number: "2",
    title: "Choose How to Book",
    text: "Book directly with a deposit, or submit a free booking inquiry and discuss your event with our team.",
  },
  {
    number: "3",
    title: "Confirm Your Booking",
    text: "For direct bookings, your reservation is confirmed after the deposit is paid. For inquiries, pay the deposit after our team confirms availability and event details.",
  },
  {
    number: "4",
    title: "Enjoy Your Hibachi Experience",
    text: "Our chef arrives at your location and creates an unforgettable private hibachi experience.",
  },
];

const reviews = [
  {
    name: "Birthday Celebration",
    text: "The food was delicious and the chef made the entire party exciting. Everyone had a wonderful time.",
  },
  {
    name: "Family Party",
    text: "A fun and memorable experience for both adults and children. The fire show was amazing.",
  },
  {
    name: "Private Event",
    text: "Professional service, fresh food, and great entertainment. We would definitely book again.",
  },
];

const faqs = [
  {
    question: "What is the minimum booking charge?",
    answer:
      "The minimum booking charge is $600 per event. Add-ons and travel fees are charged separately.",
  },
  {
    question: "How many protein portions are included?",
    answer:
      "Each paying guest includes two protein portions. For parties with fewer than 10 paying guests, each unused minimum guest slot includes two additional protein portions.",
  },
  {
    question: "Do you travel to the customer’s location?",
    answer:
      "Yes. Travel is free within 20 driving miles of 9083 Arcadia Ave, San Gabriel, CA 91775. Each additional mile is charged at $2.",
  },
  {
    question: "Can you accommodate food allergies?",
    answer:
      "Yes. Customers can list allergies and dietary preferences during booking. Serious allergies should also be explained in the special requests section.",
  },
  {
    question: "Does submitting the form confirm the booking?",
    answer:
      "Yes. Your booking is confirmed once you submit the booking form and complete the required deposit payment. You will receive a confirmation of your reservation.",
  },
];

const galleryImages = [
  { src: "/gallery/gallery-1.jpg", alt: "Song Teppanyaki Event 1" },
  { src: "/gallery/gallery-2.jpg", alt: "Song Teppanyaki Event 2" },
  { src: "/gallery/gallery-3.jpg", alt: "Song Teppanyaki Event 3" },
  { src: "/gallery/gallery-4.jpg", alt: "Song Teppanyaki Event 4" },
  { src: "/gallery/gallery-5.jpg", alt: "Song Teppanyaki Event 5" },
  { src: "/gallery/gallery-6.jpg", alt: "Song Teppanyaki Event 6" },
  { src: "/gallery/gallery-7.png", alt: "Song Teppanyaki Event 7" },
  { src: "/gallery/gallery-8.jpg", alt: "Song Teppanyaki Event 8" },
  { src: "/gallery/gallery-9.jpg", alt: "Song Teppanyaki Event 9" },
  { src: "/gallery/gallery-10.jpg", alt: "Song Teppanyaki Event 10" },
  { src: "/gallery/gallery-11.jpg", alt: "Song Teppanyaki Event 11" },
  { src: "/gallery/gallery-12.jpg", alt: "Song Teppanyaki Event 12" },
  { src: "/gallery/gallery-13.jpg", alt: "Song Teppanyaki Event 13" },
  { src: "/gallery/gallery-14.jpg", alt: "Song Teppanyaki Event 14" },
  { src: "/gallery/gallery-15.jpg", alt: "Song Teppanyaki Event 15" },
];

export default function HomePage() {
  const [currentGallery, setCurrentGallery] = useState(0);
  const [currentHeroVideo, setCurrentHeroVideo] = useState(0);
const [cloudinaryGallery, setCloudinaryGallery] = useState<
  { url: string; type: string }[]
>([]);
useEffect(() => {
  fetch("/api/gallery")
    .then((res) => res.json())
    .then((data) => {
      if (data.items?.length) {
        setCloudinaryGallery(data.items);
      }
    })
    .catch((error) => {
      console.error("Failed to load gallery:", error);
    });
}, []);
const allGallery = [
  ...cloudinaryGallery,
  ...galleryImages.map((item) => ({
    url: item.src,
    type: "image",
  })),
];
const galleryVideos = cloudinaryGallery.filter(
  (item) => item.type === "video"
);

const heroVideoUrl =
  galleryVideos[currentHeroVideo]?.url ?? "/videos/hibachi-bg.mp4";
useEffect(() => {
  if (galleryVideos.length === 0) return;

  if (galleryVideos.length === 1) {
    setCurrentHeroVideo(0);
    return;
  }

  const key = "songteppanyaki-home-video";
  const previous = localStorage.getItem(key);
  const previousIndex = previous === null ? -1 : Number(previous);

  const choices = galleryVideos
    .map((_, index) => index)
    .filter((index) => index !== previousIndex);

  const nextIndex = choices[Math.floor(Math.random() * choices.length)];

  setCurrentHeroVideo(nextIndex);
  localStorage.setItem(key, String(nextIndex));
}, [galleryVideos.length]); 
const prevGallery = () => {
  const galleryLength = allGallery.length;

  setCurrentGallery((prev) =>
    prev === 0 ? galleryLength - 1 : prev - 1
  );
};

const nextGallery = () => {
  const galleryLength = allGallery.length;

  setCurrentGallery((prev) =>
    prev === galleryLength - 1 ? 0 : prev + 1
  );
};

  return (
    <main className="min-h-screen overflow-hidden bg-neutral-950 text-white">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
  <div className="mx-auto flex max-w-7xl flex-col px-5 py-4">

    {/* 第一行：Logo + 导航 + BOOK NOW */}
    <div className="flex items-center justify-between">

      {/* Logo */}
      <Link href="/" className="group shrink-0">
        <p className="text-lg md:text-3xl font-black tracking-[0.15em] md:tracking-[0.25em]">
  SONG
</p>

<p className="text-[8px] md:text-xs font-semibold tracking-[0.22em] md:tracking-[0.35em] text-amber-400">
  TEPPANYAKI
</p>
      </Link>

      {/* Navigation */}
      <nav className="hidden items-center gap-8 text-2xl font-bold md:flex">
        <a
          className="transition hover:text-amber-400"
          href="#services"
        >
          Services
        </a>

        <a
          className="transition hover:text-amber-400"
          href="#gallery"
        >
          Gallery
        </a>


<Link
  href="/#pricing"
  className="transition hover:text-amber-400"
>
  Pricing
</Link>
<a
  href="/menu.webp"
  target="_blank"
  rel="noopener noreferrer"
  className="transition hover:text-amber-400"
>
  MENU
</a>
<Link
  href="/estimate"
  className="transition hover:text-amber-400"
>
  Estimate
</Link>

        <a
          className="transition hover:text-amber-400"
          href="#reviews"
        >
          Reviews
        </a>

        <a
          className="transition hover:text-amber-400"
          href="#faq"
        >
          FAQ
        </a>
      </nav>

       {/* Booking Buttons */}
      <div className="flex items-center gap-2">
          {/* Mobile Menu */}
  <a
    href="/menu.webp"
    target="_blank"
    rel="noopener noreferrer"
    className="md:hidden text-sm font-bold text-amber-400"
  >
    MENU
  </a>

        <Link
          href="/booking"
          className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-amber-300"
        >
          BOOK NOW
        </Link>
<Link
  href="/quick-deposit"
  className="rounded-full border border-amber-400 bg-black px-4 py-2.5 text-sm font-bold text-amber-400 transition hover:bg-amber-400 hover:text-black"
>
  QUICK DEPOSIT
</Link>
        <Link
          href="/booking/inquiry"
          className="rounded-full border border-amber-400 px-4 py-2.5 text-sm font-bold text-amber-400 transition hover:bg-amber-400 hover:text-black"
        >
          BOOKING INQUIRY
        </Link>
      </div>
    </div>

{/* 联系方式 + Reviews */}
<div className="hidden md:flex flex-col items-center justify-center gap-3 py-2 text-neutral-300 lg:flex-row lg:flex-nowrap lg:gap-6">

  {/* Google Reviews */}
  <a
    href="https://g.page/r/CdUNYsNFeVrDEBM/review"
    target="_blank"
    rel="noopener noreferrer"
    className="text-lg font-bold text-amber-400 transition hover:text-amber-300 lg:text-xl"
  >
    Google Reviews
  </a>

  {/* Yelp Reviews */}
  <a
    href="https://www.yelp.com/writeareview/biz/GrlEPFSJ9j_mQsvL02ONDA?return_url=%2Fbiz%2FGrlEPFSJ9j_mQsvL02ONDA&review_origin=biz-details-war-button"
    target="_blank"
    rel="noopener noreferrer"
    className="text-lg font-bold transition hover:text-amber-400 lg:text-xl"
  >
    Yelp Reviews
  </a>

 {/* 电话 1 */}
<a
  href="tel:6266498696"
  className="text-lg font-bold transition hover:text-amber-400"
>
  📞 626-649-8696
</a>

{/* 电话 2 */}
<a
  href="tel:6268302267"
  className="text-lg font-bold transition hover:text-amber-400"
>
  📞 626-830-2267
</a>

  {/* Email */}
  <a
    href="mailto:songsteppanyaki@gmail.com"
    className="text-lg font-bold transition hover:text-amber-400 lg:text-xl"
  >
    ✉ songsteppanyaki@gmail.com
  </a>

</div>

  </div>
</header>

      <section
     className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24">
 <video
  key={heroVideoUrl}
  src={heroVideoUrl}
  autoPlay
  muted
  loop={galleryVideos.length <= 1}
  playsInline
  onEnded={() => {
  if (galleryVideos.length > 1) {
    setCurrentHeroVideo(
      (current) => (current + 1) % galleryVideos.length
    );
  }
}}
  className="absolute inset-0 z-0 h-full w-full object-contain object-[50%_30%] md:object-contain md:object-center"
/>

<div className="absolute inset-0 z-10 bg-black/10" />
<div className="absolute inset-0 z-10 bg-gradient-to-r from-black/40 via-black/10to-transparent" />

<div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
  <p className="text-sm font-bold tracking-[0.4em] text-amber-400">
    PRIVATE HIBACHI EXPERIENCE
  </p>
            <h1 className="mt-6 hidden text-5xl font-black leading-[0.95] sm:text-6xl md:block md:text-7xl lg:text-8xl">
              SONG
              <br />
              <span className="text-amber-400">TEPPANYAKI</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-neutral-200 md:text-xl">
              Authentic Japanese Teppanyaki brought directly to your home,
              backyard, office, or private event venue.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/booking"
                className="hidden rounded-full bg-amber-400 px-8 py-4 text-center font-black text-black transition hover:bg-amber-300 md:block"
              >
                BOOK YOUR EVENT
              </Link>

              <a
                href="#gallery"
                className="rounded-full border border-white/40 bg-black/20 px-8 py-4 text-center font-black backdrop-blur transition hover:border-amber-400 hover:text-amber-400"
              >
                VIEW GALLERY
              </a>
            </div>

            <div className="hidden md:block mt-6 max-w-2xl space-y-4 text-3xl font-black leading-relaxed text-amber-400">
  <p>
    * New York Steak, Chicken, Shrimp, Tuna and Tofu — No Additional Charge.
  </p>

  <p>
   * Every Meal Comes with Organic Salad, Organic Chicken Fried Rice, and Organic Hibachi Vegetables for Every Guest.
  </p>
</div>
          </div>

          <div className="block w-full mt-[210px] md:mt-0">
            <div className="rounded-[2.5rem] border border-white/20 bg-black/50 p-5 shadow-2xl backdrop-blur-md">
              <p className="text-xs font-bold tracking-[0.3em] text-amber-400">
                THE EXPERIENCE
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight">
                Dinner.
                <br />
                Entertainment.
                <br />
                Celebration.
              </h2>

              <div className="mt-8 space-y-4">
              
{benefits.map((benefit) => (
  <div
    key={benefit}
    className="flex items-start gap-3 border-b border-white/10 pb-4"
  >
    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-black">
      ✓
    </span>

    <span className="min-w-0 flex-1 break-words text-sm leading-6 text-neutral-200 sm:text-base">
      {benefit}
    </span>
  </div>
))}

              </div>
            </div>
          </div>
        </div>
      </section>
{/* Mobile Food Introduction */}
            <div className="mx-auto mb-10 grid max-w-7xl grid-cols-3 gap-5 border-t border-white/20 px-5 pt-7">
              <div>
                <p className="text-2xl font-black text-white md:text-4xl">$60</p>
                <p className="mt-1 text-sm text-white md:text-2xl">Per Adult</p>
              </div>

              <div>
                <p className="text-2xl font-black text-white md:text-4xl">$30</p>
                <p className="mt-1 text-sm text-white md:text-2xl">Ages 5-13</p>
               </div>

              <div>
                <p className="text-2xl font-black text-white md:text-4xl">$600</p>
                <p className="mt-1 text-sm text-white md:text-2xl">Minimum Event Spend</p>
              </div>
            </div>
<div className="md:hidden px-5 py-8">
  <div className="space-y-6 text-2xl font-black leading-relaxed text-amber-400">
    <p>
      * New York Steak, Chicken, Shrimp, Tuna and Tofu — No Additional Charge.
    </p>

    <p>
      * Every Meal Comes with Organic Salad, Organic Chicken Fried Rice, and Organic Hibachi Vegetables for Every Guest.
    </p>
  </div>
</div>
<div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
{/* TRADITIONAL */}
<div className="order-1 rounded-2xl border border-amber-400/60 bg-zinc-900 p-8 text-center">
  <p className="text-xl font-bold uppercase tracking-widest text-amber-400">
    Traditional Hibachi
  </p>

  <p className="mt-4 text-xl font-black text-white">
    $60 <span className="text-lg font-medium">/ person</span>
  </p>

  <p className="mt-4 text-sm leading-6 text-gray-300">
    Traditional Private Hibachi Experience
  </p>

  <a
    href="/booking"
    className="mt-6 inline-block rounded-full bg-amber-400 px-8 py-3 font-bold text-black transition hover:bg-amber-300"
  >
    Book Traditional Experience
  </a>
</div>
  {/* HALAL */}
  <div className="order-3 rounded-2xl border border-amber-400/40 bg-zinc-900 p-8 text-center">
    <p className="text-xl font-bold uppercase tracking-widest text-amber-400">
      Full Halal Upgrade
    </p>

    <p className="mt-4 text-xl font-black text-white">
      $259 <span className="text-lg font-medium">/ person</span>
    </p>

    <p className="mt-4 text-sm leading-6 text-gray-300">
      Full Halal Dining Experience
    </p>

    <a
      href="/booking"
      className="mt-6 inline-block rounded-full bg-amber-400 px-8 py-3 font-bold text-black transition hover:bg-amber-300"
    >
      Book Halal Experience
    </a>
  </div>

  {/* BUFFET - CENTER */}
  <div className="order-1 rounded-2xl border border-amber-400/60 bg-zinc-900 p-8 text-center">
    <p className="text-xl font-bold uppercase tracking-widest text-amber-400">
      Buffet-Style Hibachi
    </p>

    <p className="mt-4 text-xl font-black text-white">
      $35 <span className="text-lg font-medium">/ person</span>
    </p>

    <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-300">
      <li>● Hibachi Vegetables</li>
      <li>● 2 Protein Choices</li>
     <li>● 1 Choice of Fried Rice or Hibachi Noodles</li>
      <li>● Signature Sauce</li>
    </ul>

    <a
      href="/booking"
      className="mt-6 inline-block rounded-full bg-amber-400 px-8 py-3 font-bold text-black transition hover:bg-amber-300"
    >
      Book Buffet Experience
    </a>
  </div>

  {/* KOSHER */}
  <div className="order-2 rounded-2xl border border-amber-400/40 bg-zinc-900 p-8 text-center">
    <p className="text-xl font-bold uppercase tracking-widest text-amber-400">
      Full Kosher Upgrade
    </p>

    <p className="mt-4 text-xl font-black text-white">
      $199 <span className="text-lg font-medium">/ person</span>
    </p>

    <p className="mt-4 text-sm leading-6 text-gray-300">
      Full Kosher Dining Experience
    </p>

    <a
      href="/booking"
      className="mt-6 inline-block rounded-full bg-amber-400 px-8 py-3 font-bold text-black transition hover:bg-amber-300"
    >
      Book Kosher Experience
    </a>
  </div>

</div>

{/* Monthly Promotion Banner */}
<section className="px-5 pb-12">
  <div className="mx-auto max-w-7xl">
    <div className="rounded-2xl border border-amber-400/50 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 px-6 py-8 text-center shadow-lg shadow-amber-400/5 md:px-12 md:py-10">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
        Monthly Special
      </p>

      <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
        20% OFF FOOD
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-amber-300 sm:text-lg">
        Only for the first 8 paid orders each month!
      </p>

      <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-zinc-300 sm:text-base">
        Orders are ranked by successful payment time. The discount applies to
        food charges only; other fees are excluded. Our customer service team
        will email you to confirm eligibility and the final discount amount.
      </p>

      <a
        href="/booking"
        className="mt-6 inline-flex rounded-full bg-amber-400 px-8 py-3 font-bold text-black transition hover:bg-amber-300"
      >
        Book Now
      </a>
    </div>
  </div>
</section>
      <section id="services" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.35em] text-amber-400">
            OUR SERVICES
          </p>

          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-3xl text-4xl font-black leading-tight md:text-5xl">
              Unforgettable Teppanyaki Moments
            </h2>

            <p className="max-w-lg leading-7 text-neutral-400">
              Song Teppanyaki brings delicious food, live cooking, and
              entertainment directly to your event location.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-400/70"
              >
                <p className="text-sm font-black text-amber-400">
                  {service.number}
                </p>
                <h3 className="mt-6 text-2xl font-black">{service.title}</h3>
                <p className="mt-4 leading-7 text-neutral-400">
                  {service.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-white px-5 py-24 text-neutral-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.35em] text-amber-600">
              EVENT GALLERY
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Experience Song Teppanyaki
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-neutral-600">
              Private parties, family celebrations, live cooking, and memorable
              hibachi experiences.
            </p>
          </div>
            <div className="mt-8 text-center">
              <Link
                href="/gallery"
                className="inline-block rounded-full bg-amber-400 px-8 py-3 font-black text-black transition hover:bg-amber-300"
              >
                VIEW ALL PHOTOS &amp; VIDEOS
              </Link>
            </div>
        <div className="relative mx-auto mt-12 w-full max-w-5xl">
  <div className="relative overflow-hidden rounded-3xl bg-black">

  
  {allGallery[currentGallery]?.type === "video" ? (
  <video
    src={allGallery[currentGallery].url}
    controls
    autoPlay
    muted
    loop
    playsInline
    className="h-[520px] w-full object-cover"
  />
) : (
  <img
    src={allGallery[currentGallery]?.url}
    alt="Song Teppanyaki Experience"
    className="h-[520px] w-full object-cover"
  />
)}
      

<button
  type="button"
  onClick={prevGallery}
  aria-label="Previous photo"
  style={{
    position: "absolute",
    left: "20px",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 999,
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#fbbf24",
    color: "#000",
    fontSize: "32px",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
  }}
>
  ←
</button>

<button
  type="button"
  onClick={nextGallery}
  aria-label="Next photo"
  style={{
    position: "absolute",
    right: "20px",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 999,
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#fbbf24",
    color: "#000",
    fontSize: "32px",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
  }}
>
  →
</button>

    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-sm font-bold text-white">
     {currentGallery + 1} / {allGallery.length}
    </div>

  </div>
</div>
</div>
      </section>
{/* FOOD GALLERY */}
<section className="bg-neutral-950 px-5 py-24 text-white">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <p className="text-sm font-bold tracking-[0.35em] text-amber-400">
        OUR FOOD
      </p>

      <h2 className="mt-4 text-4xl font-black md:text-5xl">
        Fresh From The Grill
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-neutral-400">
        Fresh ingredients prepared live on the hibachi grill.
      </p>
    </div>

    <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
      {[
        { name: "Fresh Garden Salad", src: "/food/food-1.jpg" },
        { name: "Gyoza", src: "/food/food-2.jpg" },
        { name: "Yakisoba Noodles", src: "/food/food-3.jpg" },
        { name: "Sushi Rolls", src: "/food/food-4.jpg" },
        { name: "Hibachi Tofu", src: "/food/food-5.jpg"},
        { name: "Edamame", src: "/food/food-6.jpg" },
        { name: "Hibachi Fried Rice", src: "/food/food-7.png" },
        { name: "Hibachi Vegetables", src: "/food/food-8.png" },
        { name: "New York Steak", src: "/food/food-9.jpg" },
        { name: "Hibachi Chicken", src: "/food/food-10.jpg"},
        { name: "Hibachi Shrimp", src: "/food/food-11.jpg"},
        { name: "Hibachi Scallops", src: "/food/food-12.jpg" },
        { name: "Grilled Salmon", src: "/food/food-13.png" },
        { name: "Lobster Tail", src: "/food/food-14.png" },
        { name: "Calamari", src: "/food/food-15.jpg" },
        { name: "Lamb Chops", src: "/food/food-16.jpg" },
{ name: "Wagyu Rib Eye", src: "/food/food-17.jpg" },
{ name: "Tuna", src: "/food/food-18.jpg" },
{ name: "Ginger Dressing", src: "/food/food-19.jpg" },
{ name: "Garlic Ginger Soy Sauce", src: "/food/food-20.jpg" },
      ].map((food) => (
        <div key={food.name} className="group">

          <div className="h-56 overflow-hidden rounded-3xl">
  <img
    src={food.src}
    alt={food.name}
    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
  />
</div>
          <h3 className="mt-3 text-center text-base font-bold text-white">
  {food.name}
</h3>

{food.name === "Hibachi Tofu" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    Fresh homemade tofu grilled on the teppanyaki, lightly seasoned.
  </p>
)}
{food.name === "Hibachi Shrimp" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    Hibachi Shrimp grilled to perfection with lemon and garlic butter.
  </p>
)}
{food.name === "Lobster Tail" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    Mouth-watering Maine Lobster Tails cooked in butter and lemon juice.
  </p>
)}
{food.name === "Hibachi Scallops" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    Grilled scallops lightly seasoned and served with the sides of your choice.
  </p>
)}
{food.name === "Lamb Chops" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    Roasted rack of lamb seasoned with rosemary, salt and pepper and grilled tableside.
  </p>
)}
{food.name === "New York Steak" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    New York steak, lightly seasoned.
  </p>
)}
{food.name === "Wagyu Rib Eye" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    Imported tender rib eye lightly seasoned, cooked in butter.
  </p>
)}
{food.name === "Tuna" && (
  <p className="mt-2 text-center text-sm leading-6 text-neutral-400">
    Delicious tuna sliced and grilled on the teppanyaki, seasoned with salt and pepper.
  </p>
)}
        </div>
      ))}
    </div>

  </div>
</section>

      <section className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.35em] text-amber-400">
              HOW IT WORKS
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Four Simple Steps
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-lg font-black text-black">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-black">{step.title}</h3>
                <p className="mt-4 leading-7 text-neutral-400">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-neutral-900 px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.35em] text-amber-400">
              SIMPLE PRICING
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Private Hibachi at Your Location
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <PriceCard
              title="Adults"
              price="$60"
              note="Per adult guest"
              featured
            />

            <PriceCard
              title="Ages 5-13"
              price="$30"
              note="Per child guest"
            />

            <PriceCard
              title="Under 5"
              price="Free"
              note="No guest charge"
            />
          </div>

          <div className="mt-8 rounded-3xl border border-amber-400/30 bg-amber-400/10 p-6 text-center">
<p className="text-xl font-black">$600 Minimum Event Spend</p>

<div className="mt-5 space-y-3 text-lg md:text-xl leading-8 text-neutral-300">
  <p>A $600 minimum event spend applies to every booking.</p>
  <p>Only $100 to reserve your date.</p>
  <p>Remaining balance is due at the end of service on the event date.</p>
  <p>2 protein selections per paid guest</p>
  <p>Choose from Steak, Chicken, and Shrimp</p>
  <p>Salad included</p>
  <p>Hibachi fried rice included</p>
  <p>Hibachi vegetables included</p>
</div>

<p className="mx-auto mt-2 max-w-3xl text-neutral-300">
  Travel is free within 20 miles of San Gabriel. Each additional mile is $2.
</p>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/booking"
              className="inline-block rounded-full bg-amber-400 px-9 py-4 font-black text-black transition hover:bg-amber-300"
            >
              CALCULATE YOUR PRICE
            </Link>
          </div>
        </div>
      </section>

      <section id="faq" className="px-5 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.35em] text-amber-400">
              FREQUENTLY ASKED QUESTIONS
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Before You Book
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <summary className="cursor-pointer list-none text-lg font-bold">
                  <div className="flex items-center justify-between gap-5">
                    <span>{faq.question}</span>
                    <span className="text-2xl text-amber-400 transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>

                <p className="mt-4 max-w-3xl leading-7 text-neutral-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-amber-400 p-8 text-center text-black md:p-14">
          <p className="text-sm font-black tracking-[0.35em]">
            YOUR EVENT STARTS HERE
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Ready for the Hibachi Experience?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8">
            Select your date, guest count, proteins, add-ons, allergies, and
            event address. Your estimated total updates automatically.
          </p>

          <Link
            href="/booking"
            className="mt-8 inline-block rounded-full bg-black px-9 py-4 font-black text-white transition hover:bg-neutral-800"
          >
            BOOK YOUR EVENT
          </Link>
        </div>
      </section>
 <section id="reviews" className="bg-white px-5 py-24 text-neutral-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.35em] text-amber-600">
              CUSTOMER REVIEWS
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              We&apos;d Love to Hear From You
            </h2>
          </div><div className="mt-12 grid gap-6 md:grid-cols-2">
  <a
    href="https://g.page/r/CdUNYsNFeVrDEBM/review"
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
  >
    <p className="text-3xl tracking-widest text-amber-500">★★★★★</p>

    <h3 className="mt-5 text-2xl font-black">
      Leave us a review on Google
    </h3>

    <p className="mt-3 text-neutral-600">
      Had a great experience with us? We&apos;d Love to Hear From You.
    </p>

    <span className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">
      Review us on Google
    </span>
  </a>

  <a
    href="https://www.yelp.com/writeareview/biz/GrlEPFSJ9j_mQsvL02ONDA?return_url=%2Fbiz%2FGrlEPFSJ9j_mQsvL02ONDA&review_origin=biz-details-war-button"
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
  >
    <p className="text-3xl tracking-widest text-amber-500">★★★★★</p>

    <h3 className="mt-5 text-2xl font-black">
      Leave us a review on Yelp
    </h3>

    <p className="mt-3 text-neutral-600">
      Had a great experience with us? We&apos;d Love to Hear From You.
    </p>

    <span className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">
      Review us on Yelp
    </span>
  </a>
</div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-9">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-black tracking-[0.2em] text-white">
              SONG TEPPANYAKI
            </p>

            <p className="mt-1">
              Authentic Japanese Teppanyaki Brought To Your Home
            </p>

<p className="mt-3">
   Phone:{" "}
  <a href="tel:6266498696" className="hover:text-white underline">
    626-649-8696
  </a>
</p>

<p>
 Email:{" "}
  <a
    href="mailto:songsteppanyaki@gmail.com"
    className="hover:text-white underline"
  >
    songsteppanyaki@gmail.com
  </a>
</p>
          </div>

          <div className="flex gap-6">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#gallery" className="hover:text-white">
              Gallery
            </a>
            <Link href="/booking" className="hover:text-white">
              Booking
            </Link>
          </div>

          <p>© 2026 Song Teppanyaki.</p>
        </div>
      </footer>

     
```tsx
<div className="fixed bottom-5 left-5 right-5 z-50 flex items-center justify-between gap-2 sm:left-auto sm:right-5 sm:justify-end">
  <Link
    href="/estimate"
    className="whitespace-nowrap rounded-full border border-amber-400 bg-black px-4 py-4 text-sm font-black text-amber-400 shadow-2xl transition hover:bg-amber-400 hover:text-black"
  >
    ESTIMATE
  </Link>

  <Link
    href="/booking"
    className="whitespace-nowrap rounded-full bg-amber-400 px-4 py-4 text-sm font-black text-black shadow-2xl transition hover:scale-105 hover:bg-amber-300"
  >
    BOOK NOW
  </Link>

  <Link
    href="/booking/inquiry"
    className="whitespace-nowrap rounded-full border border-amber-400 bg-black px-4 py-4 text-sm font-black text-amber-400 shadow-2xl transition hover:scale-105 hover:bg-amber-400 hover:text-black"
  >
    INQUIRY
  </Link>
</div>
```
    </main>
  );
}

function PriceCard({
  title,
  price,
  note,
  featured = false,
}: {
  title: string;
  price: string;
  note: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl border p-7 text-center ${
        featured
          ? "border-amber-400 bg-amber-400 text-black"
          : "border-white/10 bg-white/[0.04]"
      }`}
    >
      <h3 className="text-xl font-black">{title}</h3>

      <p className="mt-5 text-5xl font-black">{price}</p>

      <p
        className={`mt-3 ${
          featured ? "text-black/70" : "text-neutral-400"
        }`}
      >
        {note}
      </p>
    </div>
  );
}