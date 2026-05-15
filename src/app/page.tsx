"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmall"
        background="aurora"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Rooms",
          id: "rooms",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="HOTEL IVY"
      button={{
        text: "Book Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      title="Escape to Elegance at Hotel Ivy"
      description="Discover a sanctuary of refined comfort and exceptional service. Experience the timeless charm of Hotel Ivy, where every detail is crafted for your perfect stay."
      testimonials={[
        {
          name: "Eleanor Vance",
          handle: "@eleanorv",
          testimonial: "An unforgettable experience, truly the pinnacle of comfort and luxury.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/excited-blonde-woman-trendy-silver-wristwatch-posing-with-pleasure-her-birthday-holding-wineglass-charming-girl-with-tanned-skin-drinking-champagne-having-fun-weekend_197531-4296.jpg",
        },
        {
          name: "James Sterling",
          handle: "@jsterling",
          testimonial: "The attention to detail in every aspect of the service is astounding.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-sitting-armchair_1368-9055.jpg",
        },
        {
          name: "Sofia Rossi",
          handle: "@srossi",
          testimonial: "A perfect blend of modern comfort and classic heritage hospitality.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-laptop-bed-talking-phone_23-2148751556.jpg",
        },
        {
          name: "Marcus Thorne",
          handle: "@mthorne",
          testimonial: "The absolute best stay in the city, the staff is world-class.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-attractive-blonde-woman-plaid-shirt-stylish-brunette-man-sunglasses-smiles-takes-selfie-portrait-couple-travelers-near-airport_197531-27045.jpg",
        },
        {
          name: "Julianne Reed",
          handle: "@jreed",
          testimonial: "Exquisite dining and beautifully maintained rooms, five stars all the way.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-talking-phone_23-2148404354.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/decorated-front-door_23-2150562486.jpg"
      imageAlt="Hotel Ivy exterior"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/magnificent-young-woman-with-elegant-hairstyle-looking-away-smiling-standing-outdoor-portrait-inspired-fair-haired-lady-with-red-manicure-holding-wineglass_197531-4295.jpg",
          alt: "Guest Portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-bride-posing-medium-shot_23-2149860841.jpg",
          alt: "Guest Portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-brunette-woman-smiling-urban-background_1139-891.jpg",
          alt: "Guest Portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/brunette-girl-casual-warm-sweater-clothes-gray-with-evening-makeup-colorful-lips_158538-10994.jpg",
          alt: "Guest Portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-happy-cheerful-bearded-man-black-suit-lying-back-with-laptop-computer-cellphone-near-him-with-relaxed-expression-after-completing-all-tasks_176420-14613.jpg",
          alt: "Guest Portrait",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Forbes 5-Star Rated",
        },
        {
          type: "text",
          text: "Heritage Landmark",
        },
        {
          type: "text",
          text: "Concierge Service",
        },
        {
          type: "text",
          text: "Gourmet Dining",
        },
        {
          type: "text",
          text: "Wellness Spa",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="A Legacy of Refinement"
      description="At Hotel Ivy, we believe in the art of hospitality. Our historic property has been meticulously restored to offer a contemporary luxury experience while preserving the architectural integrity of our cherished landmark."
      imageSrc="http://img.b2bpic.net/free-photo/older-people-talk-about-holiday-plans_482257-76640.jpg"
      imageAlt="Our beautiful suites"
    />
  </div>

  <div id="amenities" data-section="amenities">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Experience Exceptional Amenities"
      description="We offer a curated selection of world-class facilities to ensure your stay with us is relaxing, productive, and memorable."
      accordionItems={[
        {
          id: "spa",
          title: "Wellness Spa & Fitness",
          content: "Our full-service spa offers rejuvenating treatments and a state-of-the-art fitness center.",
        },
        {
          id: "dining",
          title: "Gourmet Dining",
          content: "Experience exquisite seasonal cuisine crafted by our award-winning culinary team.",
        },
        {
          id: "concierge",
          title: "24/7 Personal Concierge",
          content: "From transportation to curated city experiences, our team is always ready to assist.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/closeup-bottles-with-dispensers-liquid-soap_169016-23684.jpg"
      imageAlt="Wellness amenities"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="rooms" data-section="rooms">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "r1",
          brand: "Ivy Collection",
          name: "Classic Queen Room",
          price: "$299/night",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-beautiful-comtemporary-luxury-bedroom-suite-hotel-with-tv_105762-2058.jpg",
        },
        {
          id: "r2",
          brand: "Ivy Collection",
          name: "Deluxe King Room",
          price: "$349/night",
          rating: 5,
          reviewCount: "98",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-sitting-bed-hotel-stylish-evening-dress-sensual-mood-talking-phone-smiling-flirty-looking-sexy_285396-6173.jpg",
        },
        {
          id: "r3",
          brand: "Ivy Collection",
          name: "Signature Suite",
          price: "$599/night",
          rating: 5,
          reviewCount: "84",
          imageSrc: "http://img.b2bpic.net/free-photo/bed-arrangements-still-life_23-2150532982.jpg",
        },
        {
          id: "r4",
          brand: "Ivy Collection",
          name: "Garden View Suite",
          price: "$649/night",
          rating: 5,
          reviewCount: "67",
          imageSrc: "http://img.b2bpic.net/free-photo/realistic-interior-design-with-furniture_23-2151439795.jpg",
        },
        {
          id: "r5",
          brand: "Ivy Collection",
          name: "Family Haven Suite",
          price: "$749/night",
          rating: 5,
          reviewCount: "42",
          imageSrc: "http://img.b2bpic.net/free-photo/family-celebrating-christmas-southern-hemisphere_23-2149172594.jpg",
        },
        {
          id: "r6",
          brand: "Ivy Collection",
          name: "Ivy Penthouse",
          price: "$1,299/night",
          rating: 5,
          reviewCount: "35",
          imageSrc: "http://img.b2bpic.net/free-photo/relaxed-businessman-sitting-bed-besides-luggage-bag_1163-5498.jpg",
        },
      ]}
      title="Choose Your Sanctuary"
      description="From sophisticated rooms to sprawling suites, find the perfect space for your getaway at Hotel Ivy."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "150+",
          title: "Years of Heritage",
          items: [
            "Established 1874",
            "Landmark restoration",
          ],
        },
        {
          id: "m2",
          value: "4.9/5",
          title: "Guest Satisfaction",
          items: [
            "Over 50,000 stays",
            "Consistently rated top tier",
          ],
        },
        {
          id: "m3",
          value: "20+",
          title: "Industry Awards",
          items: [
            "Forbes 5-Star rated",
            "Best Service Award",
          ],
        },
      ]}
      title="A Tradition of Excellence"
      description="Our commitment to quality hospitality has made us a premier destination for travelers worldwide."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          handle: "@sarahmill",
          testimonial: "The perfect stay for our anniversary.",
          imageSrc: "http://img.b2bpic.net/free-photo/old-woman-uses-phone-photo-hotel_482257-103236.jpg",
        },
        {
          id: "t2",
          name: "David Wu",
          handle: "@dwu",
          testimonial: "Everything was seamless from check-in to check-out.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-young-couple-lazy-lying-bed-weekend-with-amazing-landscape-young-long-haired-woman-with-tanned-legs-sitting-with-laptop-her-handsome-boyfriend_197531-3203.jpg",
        },
        {
          id: "t3",
          name: "Elena Gomez",
          handle: "@egomez",
          testimonial: "I loved the blend of history and modern luxury.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-women-paying-shoppings_23-2148312175.jpg",
        },
        {
          id: "t4",
          name: "Thomas Wright",
          handle: "@twright",
          testimonial: "Best service in the city, hands down.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-headphones_1157-18565.jpg",
        },
        {
          id: "t5",
          name: "Lydia Bennett",
          handle: "@lbennett",
          testimonial: "A quiet escape right in the heart of the city.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-stylish-caucasian-man-with-backpack-travel-rice-plantation-making-self-portrai-memories_273443-3007.jpg",
        },
      ]}
      title="Voices of Ivy Guests"
      description="Discover what our esteemed guests are saying about their stay with us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "What are your check-in and check-out times?",
          content: "Check-in begins at 3:00 PM and check-out is at 11:00 AM.",
        },
        {
          id: "f2",
          title: "Do you offer airport transportation?",
          content: "Yes, our concierge can arrange private airport transfers upon request.",
        },
        {
          id: "f3",
          title: "Is your property pet friendly?",
          content: "We welcome well-behaved pets in select rooms with prior notification.",
        },
      ]}
      title="Planning Your Stay"
      description="Frequently asked questions to help you make the most of your time at Hotel Ivy."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/businessman-provides-information-front-desk-check-procedure-travelling-work-purposes-attend-official-conference-receptionist-greeting-professional-client-lobby_482257-65299.jpg"
      imageAlt="Front desk reception"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Reservations"
      title="Start Your Ivy Journey"
      description="Sign up for exclusive offers and seasonal packages curated by our hospitality team."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="HOTEL IVY"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
