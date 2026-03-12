"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import SplitAbout from "@/components/sections/about/SplitAbout";
import FeatureCardEight from "@/components/sections/feature/FeatureCardEight";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";
import { MapPin, Shield, Leaf } from "lucide-react";

export default function AboutPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "About",
      items: [
        { label: "Our Story", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Business: support@landzilla.org", href: "mailto:support@landzilla.org" },
        { label: "Phone: (856) 430-2540", href: "tel:8564302540" },
        { label: "Service Area: Gloucester County, South Jersey", href: "#" },
      ],
    },
    {
      title: "Follow Us",
      items: [
        { label: "Instagram", href: "https://instagram.com/landzillallc" },
        { label: "Facebook", href: "https://www.facebook.com/share/1Fche1MPMy/" },
        { label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=8564302540" },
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
          button={{
            text: "Get a Free Quote",
            href: "/quote",
          }}
          brandName="Landzilla LLC"
        />
      </div>

      <div id="about-story" data-section="about-story">
        <SplitAbout
          title="Our Story"
          description="Landzilla started as a weekend passion project and grew into a professional property maintenance company. We combine modern equipment with hands-on expertise to bring every property to life."
          bulletPoints={[
            {
              title: "Locally Owned",
              description: "Founded and operated by South Jersey residents who care about our community",
              icon: MapPin,
            },
            {
              title: "Fully Insured",
              description: "Complete coverage and protection for every project we undertake",
              icon: Shield,
            },
            {
              title: "South Jersey Based",
              description: "Deep roots in Gloucester County and surrounding areas",
              icon: Leaf,
            },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/smiling-business-owner-her-nursery-standing-holding-hands-two-pots-with-red-white-flowers-greenhouse_158595-7117.jpg"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about-cta" data-section="about-cta">
        <FeatureCardEight
          title="Ready to Transform Your Property?"
          description="Let Landzilla bring your outdoor space to life with professional, reliable service"
          features={[
            {
              id: 1,
              title: "Get a Free Quote",
              description: "Contact us today for a no-obligation estimate tailored to your needs",
              imageSrc: "http://img.b2bpic.net/free-photo/confident-businessman-working-his-laptop_273609-12795.jpg",
            },
            {
              id: 2,
              title: "Call Us Directly",
              description: "Speak with our team: (856) 430-2540 or email support@landzilla.org",
              imageSrc: "http://img.b2bpic.net/free-photo/colleagues-working-together-call-center-office_23-2149256115.jpg",
            },
            {
              id: 3,
              title: "Visit Our Social Media",
              description: "Follow us on Instagram and Facebook for updates and before/after transformations",
              imageSrc: "http://img.b2bpic.net/free-photo/real-estate-agent-customer-face-mask-looking-new-project_53876-97516.jpg",
            },
          ]}
          buttons={[
            {
              text: "Request a Quote",
              href: "/quote",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer-about" data-section="footer-about">
        <FooterBaseReveal
          columns={footerColumns}
          copyrightText="© Landzilla LLC 2026. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}