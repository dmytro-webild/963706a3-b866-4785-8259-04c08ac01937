"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";

export default function ServicesPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const servicesHeroCarouselItems = [
    {
      id: "1",
      imageSrc: "http://img.b2bpic.net/free-photo/close-up-strong-man-gloves-cutting-leaves-his-garden-farmer-spending-summer-morning-working-garden-near-countryside-house_176420-19902.jpg",
      imageAlt: "professional lawn mowing maintenance",
    },
    {
      id: "2",
      imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-choosing-christmas-tree-greenhouse_1303-19524.jpg",
      imageAlt: "winter snow removal professional service",
    },
    {
      id: "3",
      imageSrc: "http://img.b2bpic.net/free-photo/workman-applying-road-sweeper-construction-site_259150-60509.jpg",
      imageAlt: "pressure washing exterior cleaning",
    },
    {
      id: "4",
      imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-hispanic-woman-unpacking-cardboard-box-new-home_839833-33657.jpg",
      imageAlt: "junk removal debris cleanup",
    },
    {
      id: "5",
      imageSrc: "http://img.b2bpic.net/free-photo/people-collecting-food-from-forest_23-2150167923.jpg",
      imageAlt: "leaf removal autumn cleanup",
    },
    {
      id: "6",
      imageSrc: "http://img.b2bpic.net/free-photo/young-man-cutting-flowers_107420-29996.jpg",
      imageAlt: "spring garden cleanup landscape",
    },
  ];

  const allServiceProducts = [
    {
      id: "1",
      name: "Lawn Mowing / Lawn Management",
      price: "Starting at $40",
      imageSrc: "http://img.b2bpic.net/free-photo/slices-fruits-green-grass_23-2148131222.jpg",
      imageAlt: "lawn mowing residential service",
    },
    {
      id: "2",
      name: "Leaf Removal / Blow Off",
      price: "Full Property Cleanup",
      imageSrc: "http://img.b2bpic.net/free-vector/watercolor-autumn-leaves-collection_23-2149038931.jpg",
      imageAlt: "leaf removal fall cleanup",
    },
    {
      id: "3",
      name: "Mulch Installation",
      price: "Custom Pricing",
      imageSrc: "http://img.b2bpic.net/free-photo/crop-hand-turning-soil_23-2147828875.jpg",
      imageAlt: "mulch installation landscaping",
    },
    {
      id: "4",
      name: "Spring Clean Ups",
      price: "Post-Winter Revival",
      imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-s-hand-using-hand-shovel-while-planting-plant-pot_23-2147948262.jpg",
      imageAlt: "spring garden cleanup",
    },
    {
      id: "5",
      name: "Pressure Washing",
      price: "Surfaces & Siding",
      imageSrc: "http://img.b2bpic.net/free-photo/professional-cleaning-service-person-cleaning-office-window_23-2150520595.jpg",
      imageAlt: "pressure washing service",
    },
    {
      id: "6",
      name: "Junk Removal",
      price: "Interior & Exterior",
      imageSrc: "http://img.b2bpic.net/free-photo/young-couple-moving-new-home-together-african-american-couple-with-cardboard-boxes_1157-40331.jpg",
      imageAlt: "junk removal service",
    },
    {
      id: "7",
      name: "Small Land Clearing",
      price: "Overgrown Areas",
      imageSrc: "http://img.b2bpic.net/free-photo/crop-siblings-tending-scallion_23-2147828857.jpg",
      imageAlt: "land clearing overgrown area",
    },
    {
      id: "8",
      name: "Gardening Services",
      price: "Seasonal Plants",
      imageSrc: "http://img.b2bpic.net/free-photo/gardening_23-2148020427.jpg",
      imageAlt: "gardening service seasonal flowers",
    },
    {
      id: "9",
      name: "Gutter Cleaning",
      price: "Inspection Included",
      imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-wearing-protection-helmet-outdoors_23-2149343635.jpg",
      imageAlt: "gutter cleaning maintenance service",
    },
    {
      id: "10",
      name: "Snow Removal",
      price: "Book Early - Limited Spots",
      imageSrc: "http://img.b2bpic.net/free-photo/male-wearing-red-winter-jacket-holding-snow-shovel-while-smiling_181624-8506.jpg",
      imageAlt: "snow removal winter service",
    },
    {
      id: "11",
      name: "Pesticide Application",
      price: "Coming Soon",
      imageSrc: "http://img.b2bpic.net/free-photo/young-bearded-farmer-worker-spraying-plants-with-pesticides-protect-against-disease_342744-1388.jpg",
      imageAlt: "lawn treatment pesticide application",
    },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Lawn Mowing", href: "#" },
        { label: "Snow Removal", href: "#" },
        { label: "Junk Removal", href: "#" },
        { label: "Pressure Washing", href: "#" },
        { label: "All Services", href: "/services" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Phone: (856) 430-2540", href: "tel:8564302540" },
        { label: "Email: support@landzilla.org", href: "mailto:support@landzilla.org" },
        { label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=8564302540" },
        { label: "Text: (856) 430-2540", href: "sms:8564302540" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Get a Quote", href: "/quote" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="mediumLarge"
      background="none"
      cardStyle="gradient-bordered"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={navItems}
          brandName="Landzilla LLC"
          button={{ text: "Get a Free Quote", href: "/quote" }}
        />
      </div>

      <div id="services-hero" data-section="services-hero">
        <HeroBillboardRotatedCarousel
          title="Complete Property Maintenance Services"
          description="Professional lawn care and property maintenance solutions for Gloucester County and surrounding South Jersey areas"
          background={{ variant: "plain" }}
          buttons={[{ text: "Get a Free Quote", href: "/quote" }]}
          carouselItems={servicesHeroCarouselItems}
          autoPlay={true}
          autoPlayInterval={5000}
        />
      </div>

      <div id="services-grid" data-section="services-grid">
        <ProductCardThree
          title="All Services"
          description="Explore our full range of property maintenance offerings"
          products={allServiceProducts}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer-services" data-section="footer-services">
        <FooterBaseReveal
          columns={footerColumns}
          copyrightText="© Landzilla LLC 2026. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}