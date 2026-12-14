import React from "react";
import { getWebsiteSettings } from "@/lib/data-service";
import ContactForm from "@/components/ContactForm";
import FadeIn from "@/components/animations/FadeIn";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  ShieldCheck,
  Navigation
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Business Inquiries",
  description: "Get in touch with Ceylon Aquatic Plants (Pvt) Ltd. Inquire about live aquarium plant varieties, wholesale export schedules, and greenhouse nursery visits in Sri Lanka.",
  alternates: {
    canonical: "/contact",
  },
};

export const revalidate = 60;

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: { plant?: string };
}) {
  const settings = await getWebsiteSettings();
  const plantReference = searchParams?.plant || "";

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header Banner - Fresh Light Blue & Green Theme */}
      <section className="bg-gradient-to-r from-[#EFF6FF] via-[#F0FDF4]/70 to-[#EFF6FF] py-10 sm:py-16 md:py-20 border-b border-[#34C759]/25">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#34C759]/30 text-[#0B7A0B] text-xs font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Customer & Wholesale Communications</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#0A2D5B] font-display">
              Contact Ceylon Aquatic Plants
            </h1>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-[#6B7280] leading-relaxed">
              Have questions regarding botanical availability, packing specifications, or export quarantine? Our nursery specialists are ready to assist.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Form & Contact Information Grid */}
      <section className="bg-[#F0FDF4]/50 border-t border-[#34C759]/15 py-8 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">

            {/* Left Column: Direct Contact Details & Working Hours */}
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
              <div className="bg-white rounded-2xl p-4 xs:p-6 sm:p-8 border-2 border-[#34C759]/40 shadow-md hover:shadow-xl hover:border-[#0B7A0B] transition-all duration-300 ease-out space-y-5 sm:space-y-6">
                <h2 className="text-xl font-bold text-[#0A2D5B] font-display border-b border-[#E5E7EB] pb-4">
                  Official Business Channels
                </h2>

                <ul className="space-y-5 text-sm">
                  {/* Telephone */}
                  <li className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#F0FDF4] text-[#0B7A0B] shrink-0 mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Telephone Support
                      </span>
                      <a
                        href={`tel:${settings.phone.startsWith("+") ? settings.phone.replace(/\s+/g, "") : `+94${settings.phone.replace(/^0/, "").replace(/\s+/g, "")}`}`}
                        className="text-sm sm:text-base font-bold text-[#0A2D5B] hover:text-[#0B7A0B] transition-colors break-words"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </li>

                  {/* WhatsApp */}
                  <li className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-[#25D366] shrink-0 mt-0.5">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Direct WhatsApp
                      </span>
                      <a
                        href={`https://wa.me/${settings.whatsapp.trim().startsWith("+") ? settings.whatsapp.replace(/[^0-9]/g, "") : settings.whatsapp.trim().startsWith("0") ? `94${settings.whatsapp.trim().slice(1).replace(/[^0-9]/g, "")}` : settings.whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm sm:text-base font-bold text-[#0A2D5B] hover:text-[#25D366] transition-colors break-words"
                      >
                        {settings.whatsapp}
                      </a>
                    </div>
                  </li>

                  {/* Email */}
                  <li className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#F0FDF4] text-[#0B7A0B] shrink-0 mt-0.5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Official Email
                      </span>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-sm sm:text-base font-bold text-[#0A2D5B] hover:text-[#0B7A0B] transition-colors break-all"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </li>

                  {/* Address */}
                  <li className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] text-[#0A2D5B] shrink-0 mt-0.5 border border-[#E5E7EB]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Nursery & Headquarters
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-[#0A2D5B] leading-snug break-words">
                        {settings.address}
                      </p>
                    </div>
                  </li>

                  {/* Working Hours */}
                  <li className="flex items-start gap-3.5 pt-3 border-t border-[#E5E7EB]">
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] text-[#6B7280] shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                        Nursery Operating Hours
                      </span>
                      <p className="text-xs text-[#6B7280] mt-0.5 leading-relaxed">
                        Monday &ndash; Friday: 8:00 AM &ndash; 5:30 PM (IST)<br />
                        Saturday: 8:00 AM &ndash; 1:00 PM (IST)
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social Media Links Card */}
              <div className="bg-[#F8FAFC] rounded-2xl p-6 border-2 border-[#34C759]/30 hover:border-[#34C759]/60 shadow-md hover:shadow-lg transition-all duration-300 ease-out space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A2D5B]">
                  Connect Across Networks
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Follow our official accounts for recent nursery harvest updates and new aquatic varieties.
                </p>
                <div className="flex items-center flex-wrap gap-3 pt-2">
                  <a
                    href={settings.facebook_url || "https://www.facebook.com/share/193MN65SYH/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-300 ease-out min-h-[40px] min-w-[40px]"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" fill="currentColor" />
                  </a>
                  <a
                    href={settings.instagram_url || "https://www.instagram.com/ceylonaquaplants?dmpr=MXN4amhxZXgycWRwbA=="}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-300 ease-out min-h-[40px] min-w-[40px]"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={settings.youtube_url || "https://youtube.com/@ceylonaquaticplants"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#FF0000] text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-300 ease-out min-h-[40px] min-w-[40px]"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href={settings.linkedin_url || "https://linkedin.com/company/ceylonaquaticplants"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-300 ease-out min-h-[40px] min-w-[40px]"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" fill="currentColor" />
                  </a>
                </div>
              </div>

              {/* Verification Notice */}
              <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#0B7A0B]/20 text-[#0A2D5B] text-xs flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0B7A0B] shrink-0" />
                <span>We do not process credit card transactions or store financial details online.</span>
              </div>
            </div>

            {/* Right Column: Contact Inquiry Form */}
            {/* Right Column: Contact Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm initialPlantReference={plantReference} />
            </div>
          </div>

          {/* Embedded Map Section */}
          <div className="mt-12 sm:mt-16 bg-white rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#0E7CDB]/35 hover:border-[#0E7CDB] shadow-md hover:shadow-xl transition-all duration-300 ease-out">
            <div className="p-4 sm:p-6 border-b border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B7A0B] uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-[#0B7A0B]" />
                  <span>Google Maps Location</span>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#0A2D5B] font-display">
                  Ceylon Aqua Plants (Aquarium Plants Export Company)
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span>{settings.address}</span>
                  <span className="hidden sm:inline text-[#E5E7EB]">•</span>
                  <span className="text-[#0E7CDB] font-medium">Lat: 6.859114, Long: 80.0393925</span>
                </p>
              </div>

              <div className="shrink-0 pt-1 sm:pt-0">
                <a
                  href="https://maps.app.goo.gl/o5HdAJhoVHZA7LqC8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-[#F7C600] hover:bg-[#E5B700] text-[#0A2D5B] shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 fill-current" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            <div className="relative w-full h-[260px] xs:h-[320px] sm:h-[420px] md:h-[500px] bg-[#EFF6FF]/30">
              <iframe
                src={settings.map_embed_url || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.2721869871183!2d80.0368176!3d6.859114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2524cefa2cf93%3A0x1cecfffdbf82a3f9!2sCeylon%20Aqua%20Plants%20(%20Aquarium%20Plants%20Export%20Company%20)!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"}
                title="Ceylon Aqua Plants (Aquarium Plants Export Company) Google Map Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
