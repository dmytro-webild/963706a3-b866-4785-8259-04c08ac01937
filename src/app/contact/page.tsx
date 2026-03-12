"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Phone, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Contact Info",
      items: [
        { label: "Phone: (856) 430-2540", href: "tel:8564302540" },
        { label: "Email: support@landzilla.org", href: "mailto:support@landzilla.org" },
        { label: "Text: (856) 430-2540", href: "sms:8564302540" },
      ],
    },
    {
      title: "Social Media",
      items: [
        { label: "Instagram", href: "https://instagram.com/landzillallc" },
        { label: "Facebook", href: "https://www.facebook.com/share/1Fche1MPMy/" },
        { label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=8564302540" },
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
          button={{ text: "Get a Free Quote", href: "/quote" }}
          brandName="Landzilla LLC"
        />
      </div>

      <div id="contact-form" data-section="contact-form">
        <ContactFaq
          faqs={[
            {
              id: "1",
              title: "What's the best way to contact you?",
              content:
                "You can reach us by phone at (856) 430-2540, email at support@landzilla.org, or use our contact form above. We respond to all inquiries within 24 hours.",
            },
            {
              id: "2",
              title: "Are you available for emergency services?",
              content:
                "For storm cleanup and emergency property maintenance, call us directly at (856) 430-2540. We handle urgent situations with priority service.",
            },
            {
              id: "3",
              title: "Do you offer free consultations?",
              content:
                "Yes! We provide free on-site consultations for most services. Contact us to schedule a time that works for you.",
            },
            {
              id: "4",
              title: "What is your service area?",
              content:
                "We serve Gloucester County and surrounding South Jersey areas. Contact us to confirm service availability for your specific location.",
            },
            {
              id: "5",
              title: "How quickly can you start service?",
              content:
                "We typically begin service within 1-2 weeks, depending on current schedule. Seasonal services may have longer wait times, so book early.",
            },
            {
              id: "6",
              title: "Do you handle commercial properties?",
              content:
                "Yes, we service both residential and commercial properties. Contact us to discuss your specific commercial maintenance needs.",
            },
          ]}
          ctaTitle="Connect With Us"
          ctaDescription="Have questions? Get in touch with our team at (856) 430-2540 or support@landzilla.org"
          ctaButton={{
            text: "Contact Us",
            href: "tel:8564302540",
          }}
          ctaIcon={MessageCircle}
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="footer-contact" data-section="footer-contact">
        <FooterBaseReveal
          columns={footerColumns}
          copyrightText="© Landzilla LLC 2026. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}