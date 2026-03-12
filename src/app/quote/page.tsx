"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Phone } from "lucide-react";
import { useState } from "react";

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: "",    email: "",    phone: "",    address: "",    city: "",    state: "",    zipCode: "",    serviceType: "",    message: ""});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Services",      items: [
        { label: "Lawn Mowing", href: "/services" },
        { label: "Snow Removal", href: "/services" },
        { label: "All Services", href: "/services" },
      ],
    },
    {
      title: "Contact",      items: [
        { label: "Phone: (856) 430-2540", href: "tel:8564302540" },
        { label: "Email: support@landzilla.org", href: "mailto:support@landzilla.org" },
        { label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=8564302540" },
      ],
    },
    {
      title: "Quick Links",      items: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const response = await fetch("https://formspree.io/f/xyzgrvqg", {
        method: "POST",        headers: {
          "Content-Type": "application/json"},
        body: JSON.stringify({
          ...formData,
          _subject: `New Quote Request from ${formData.name}`,
          _replyto: formData.email,
          _to: "support@landzilla.org"}),
      });

      if (response.ok) {
        setSubmitMessage("Thank you! Your quote request has been sent successfully. We'll contact you soon.");
        setFormData({
          name: "",          email: "",          phone: "",          address: "",          city: "",          state: "",          zipCode: "",          serviceType: "",          message: ""});
      } else {
        setSubmitMessage("Error sending form. Please try again or call us at (856) 430-2540.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitMessage("Error sending form. Please try again or call us at (856) 430-2540.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
            text: "Get a Free Quote",            href: "/quote"}}
          brandName="Landzilla LLC"
        />
      </div>

      <div id="quote-form" data-section="quote-form" className="py-20">
        <div className="flex flex-col items-center justify-center max-w-2xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Get Your Free Quote</h1>
          <p className="text-lg text-center mb-12 text-gray-600">Fill out the form below with your property details and service needs. We'll contact you within 24 hours with a free, no-obligation estimate.</p>

          <form onSubmit={handleSubmit} className="w-full bg-white rounded-lg shadow-lg p-8 space-y-6">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Phone Row */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="(856) 430-2540"
              />
            </div>

            {/* Address Row */}
            <div>
              <label htmlFor="address" className="block text-sm font-medium mb-2">
                Street Address *
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="123 Main Street"
              />
            </div>

            {/* City, State, Zip Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium mb-2">
                  City *
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="Gloucester"
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-sm font-medium mb-2">
                  State *
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="NJ"
                />
              </div>
              <div>
                <label htmlFor="zipCode" className="block text-sm font-medium mb-2">
                  Zip Code *
                </label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="08030"
                />
              </div>
            </div>

            {/* Service Type Row */}
            <div>
              <label htmlFor="serviceType" className="block text-sm font-medium mb-2">
                Service Type *
              </label>
              <select
                id="serviceType"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="">Select a service</option>
                <option value="Lawn Mowing">Lawn Mowing</option>
                <option value="Leaf Removal">Leaf Removal</option>
                <option value="Snow Removal">Snow Removal</option>
                <option value="Junk Removal">Junk Removal</option>
                <option value="Pressure Washing">Pressure Washing</option>
                <option value="Spring Clean Up">Spring Clean Up</option>
                <option value="Mulch Installation">Mulch Installation</option>
                <option value="Gutter Cleaning">Gutter Cleaning</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message Row */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Additional Details
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 h-24 resize-none"
                placeholder="Tell us more about your property and what services you need..."
              />
            </div>

            {/* Submit Message */}
            {submitMessage && (
              <div className={`p-4 rounded-lg text-center ${
                submitMessage.includes("successfully")
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}>
                {submitMessage}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
            >
              {isSubmitting ? "Sending..." : "Get Your Free Quote"}
            </button>

            <p className="text-sm text-gray-600 text-center">
              All submissions are sent directly to support@landzilla.org
            </p>
          </form>
        </div>
      </div>

      <div id="quote-faq" data-section="quote-faq">
        <ContactFaq
          faqs={[
            {
              id: "1",              title: "How do I get a free estimate?",              content:
                "Fill out the form above with your property details and services needed. We'll contact you within 24 hours with a free, no-obligation estimate."},
            {
              id: "2",              title: "What areas do you service?",              content:
                "We serve Gloucester County and surrounding areas throughout South Jersey. Contact us to confirm service availability for your location."},
            {
              id: "3",              title: "Do you offer seasonal services?",              content:
                "Yes! We provide seasonal services including spring cleanups, summer lawn care, fall leaf removal, and winter snow removal. Book early for best availability."},
            {
              id: "4",              title: "Are you insured and licensed?",              content:
                "Yes, Landzilla LLC is fully insured and licensed for all our services. Your property and peace of mind are fully protected."},
            {
              id: "5",              title: "Can I schedule recurring service?",              content:
                "Absolutely! We offer weekly and bi-weekly lawn mowing and can arrange recurring schedules for other services as needed."},
            {
              id: "6",              title: "What payment methods do you accept?",              content:
                "Contact us directly for payment options and invoicing. We work with residential and commercial clients to find convenient arrangements."},
          ]}
          ctaTitle="Prefer to reach us directly?"
          ctaDescription="Call or text (856) 430-2540 anytime. We respond quickly to inquiries and are happy to answer your questions."
          ctaButton={{
            text: "Call (856) 430-2540",            href: "tel:8564302540"}}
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
