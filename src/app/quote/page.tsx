"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function QuotePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Lawn Mowing", href: "/services" },
        { label: "Snow Removal", href: "/services" },
        { label: "All Services", href: "/services" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Phone: (856) 430-2540", href: "tel:8564302540" },
        { label: "Email: support@landzilla.org", href: "mailto:support@landzilla.org" },
        { label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=8564302540" },
      ],
    },
    {
      title: "Quick Links",
      items: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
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
          button={{
            text: "Get a Free Quote",
            href: "/quote",
          }}
          brandName="Landzilla LLC"
        />
      </div>

      <div id="quote-form" data-section="quote-form">
        <ContactFaq
          faqs={[
            {
              id: "1",
              title: "How do I get a free estimate?",
              content:
                "Fill out the form above with your property details and services needed. We'll contact you within 24 hours with a free, no-obligation estimate.",
            },
            {
              id: "2",
              title: "What areas do you service?",
              content:
                "We serve Gloucester County and surrounding areas throughout South Jersey. Contact us to confirm service availability for your location.",
            },
            {
              id: "3",
              title: "Do you offer seasonal services?",
              content:
                "Yes! We provide seasonal services including spring cleanups, summer lawn care, fall leaf removal, and winter snow removal. Book early for best availability.",
            },
            {
              id: "4",
              title: "Are you insured and licensed?",
              content:
                "Yes, Landzilla LLC is fully insured and licensed for all our services. Your property and peace of mind are fully protected.",
            },
            {
              id: "5",
              title: "Can I schedule recurring service?",
              content:
                "Absolutely! We offer weekly and bi-weekly lawn mowing and can arrange recurring schedules for other services as needed.",
            },
            {
              id: "6",
              title: "What payment methods do you accept?",
              content:
                "Contact us directly for payment options and invoicing. We work with residential and commercial clients to find convenient arrangements.",
            },
          ]}
          ctaTitle="Prefer to reach us directly?"
          ctaDescription="Call or text (856) 430-2540 anytime. We respond quickly to inquiries and are happy to answer your questions."
          ctaButton={{
            text: "Call (856) 430-2540",
            href: "tel:8564302540",
          }}
          ctaIcon={Phone}
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="footer-quote" data-section="footer-quote">
        <FooterBaseReveal
          columns={footerColumns}
          copyrightText="© Landzilla LLC 2026. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}