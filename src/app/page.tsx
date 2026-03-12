"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import FeatureCardEight from "@/components/sections/feature/FeatureCardEight";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { MapPin, Shield, Leaf, Phone } from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const heroCarouselItems = [
    {
      id: "1",
      imageSrc: "http://img.b2bpic.net/free-photo/lawn-mower-man-working-backyard-with-sons_1157-37438.jpg",
      imageAlt: "professional lawn mowing service landscaper",
    },
    {
      id: "2",
      imageSrc: "http://img.b2bpic.net/free-photo/scattering-dry-autumn-oak-leaves-grass-lawn-sunny-day-close-up-colorful-fallen-leaves_7502-10279.jpg",
      imageAlt: "fall leaf cleanup blowing autumn leaves",
    },
    {
      id: "3",
      imageSrc: "http://img.b2bpic.net/free-photo/parents-pushing-sleigh-with-daughter_23-2147765622.jpg",
      imageAlt: "snow removal service winter landscaping",
    },
    {
      id: "4",
      imageSrc: "http://img.b2bpic.net/free-photo/legs-skateboarder-preparing-ride_23-2147678296.jpg",
      imageAlt: "pressure washing driveway cleaning service",
    },
    {
      id: "5",
      imageSrc: "http://img.b2bpic.net/free-photo/recycling-truck-picking-up-bin-city_1398-4392.jpg",
      imageAlt: "junk removal service clutter cleanup",
    },
    {
      id: "6",
      imageSrc: "http://img.b2bpic.net/free-photo/people-operating-heavy-duty-leaf-blower_1153-7263.jpg",
      imageAlt: "spring garden cleanup landscaping maintenance",
    },
  ];

  const whyLandzillaFeatures = [
    {
      id: 1,
      title: "Locally Owned & Operated",
      description: "We're your neighbors, invested in keeping South Jersey beautiful",
      imageSrc: "http://img.b2bpic.net/free-photo/tech-people-trying-achieve-ambitious-sustainability-goals_23-2150950183.jpg",
      imageAlt: "local business owner small company South Jersey",
    },
    {
      id: 2,
      title: "Fully Insured",
      description: "Complete coverage for your peace of mind on every job",
      imageSrc: "http://img.b2bpic.net/free-photo/standard-quality-control-collage-concept_23-2149595842.jpg",
      imageAlt: "insurance protection business coverage certificate",
    },
    {
      id: 3,
      title: "Reliable Scheduling",
      description: "Consistent service on your preferred days, rain or shine",
      imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-colleagues-being-inclusive_23-2149759010.jpg",
      imageAlt: "reliable service professional consistent schedule",
    },
  ];

  const serviceProducts = [
    {
      id: "1",
      name: "Lawn Mowing",
      price: "Starting at $40",
      imageSrc: "http://img.b2bpic.net/free-photo/people-helping-neighbors-with-grass-lawn_23-2149139732.jpg",
      imageAlt: "lawn mowing service healthy grass",
    },
    {
      id: "2",
      name: "Leaf Removal",
      price: "Full Property",
      imageSrc: "http://img.b2bpic.net/free-photo/kids-playing-golf-photorealistic-environment_23-2151489703.jpg",
      imageAlt: "fall leaf removal cleanup autumn",
    },
    {
      id: "3",
      name: "Snow Removal",
      price: "Call for Quote",
      imageSrc: "http://img.b2bpic.net/free-photo/piece-barrier-tape-snowy-forest-blocking-entry_181624-42573.jpg",
      imageAlt: "snow removal winter service driveway",
    },
    {
      id: "4",
      name: "Junk Removal",
      price: "Custom Pricing",
      imageSrc: "http://img.b2bpic.net/free-photo/full-shot-people-garage-sale_23-2150661438.jpg",
      imageAlt: "junk removal debris cleanup service",
    },
    {
      id: "5",
      name: "Pressure Washing",
      price: "Call for Quote",
      imageSrc: "http://img.b2bpic.net/free-photo/man-doing-household-tasks_23-2151733211.jpg",
      imageAlt: "pressure washing driveway cleaning",
    },
    {
      id: "6",
      name: "Spring Clean Ups",
      price: "Custom Pricing",
      imageSrc: "http://img.b2bpic.net/free-photo/community-people-working-together-agriculture-grow-food_23-2151205677.jpg",
      imageAlt: "spring garden cleanup landscaping",
    },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Lawn Mowing", href: "/services" },
        { label: "Snow Removal", href: "/services" },
        { label: "Junk Removal", href: "/services" },
        { label: "Pressure Washing", href: "/services" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Phone: (856) 430-2540", href: "tel:8564302540" },
        { label: "Email: support@landzilla.org", href: "mailto:support@landzilla.org" },
        { label: "Instagram", href: "https://instagram.com/landzillallc" },
        { label: "Facebook", href: "https://www.facebook.com/share/1Fche1MPMy/" },
      ],
    },
    {
      title: "Service Area",
      items: [
        { label: "Gloucester County", href: "#" },
        { label: "South Jersey", href: "#" },
        { label: "Surrounding Areas", href: "#" },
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

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="South Jersey's Property Maintenance Experts"
          description="Serving Gloucester County & Surrounding Areas. Mowing • Cleanups • Snow Removal • Junk Removal"
          background={{ variant: "plain" }}
          buttons={[
            { text: "Get a Free Quote", href: "/quote" },
            { text: "Call Us: (856) 430-2540", href: "tel:8564302540" },
          ]}
          carouselItems={heroCarouselItems}
          autoPlay={true}
          autoPlayInterval={5000}
        />
      </div>

      <div id="why-landzilla" data-section="why-landzilla">
        <FeatureCardEight
          title="Why Landzilla?"
          description="Trusted by South Jersey homeowners and businesses for professional, reliable property maintenance"
          features={whyLandzillaFeatures}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="services-preview" data-section="services-preview">
        <ProductCardThree
          title="Our Services"
          description="Complete property maintenance solutions for your home or business"
          products={serviceProducts}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer-home" data-section="footer-home">
        <FooterBaseReveal
          columns={footerColumns}
          copyrightText="© Landzilla LLC 2026. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}