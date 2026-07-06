import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact & Book Service | Shankar Two Wheeler Service & Spare Centre",
  description: "Book your Honda two-wheeler service today. Located in Kuyavarpalayam, Pondicherry. Call or WhatsApp us to schedule an appointment.",
};

export default function ContactPage() {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Contact & Book Service</h1>
          <p className="text-xl text-slate-600">
            Schedule an appointment or reach out to us for any queries. We are here to help keep your Honda running perfectly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          <Card className="border-slate-200 hover:shadow-md transition-shadow">
            <a 
              href="https://maps.app.goo.gl/1TFmdLnrmkFj3dWdA" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-8 flex flex-col items-center text-center group h-full justify-between"
            >
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Visit Workshop</h3>
                <p className="text-slate-600">
                  No:9/A, Karunakara Pillai St,<br />
                  Kuyavarpalayam, Puducherry,<br />
                  605013, Pondicherry, India
                </p>
              </div>
              <span className="text-primary font-semibold text-sm hover:underline mt-4 inline-flex items-center gap-1">
                Get Directions &rarr;
              </span>
            </a>
          </Card>
          
          <Card className="border-slate-200">
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Call or WhatsApp</h3>
              <div className="w-full space-y-6 text-center">
                {/* Shankar */}
                <div className="pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Managing Director</p>
                  <p className="font-bold text-slate-900 mt-1">Shankar</p>
                  <a href="tel:+919345425790" className="block text-slate-700 hover:text-primary transition-colors mt-1 font-medium">
                    +91 93454 25790
                  </a>
                  <a 
                    href="https://wa.me/919345425790" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 text-sm text-green-600 hover:text-green-700 font-semibold mt-2 transition-colors"
                  >
                    Message on WhatsApp
                  </a>
                </div>
                {/* Ramanan */}
                <div className="pt-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Business Development Manager</p>
                  <p className="font-bold text-slate-900 mt-1">Ramanan</p>
                  <a href="tel:+916374496188" className="block text-slate-700 hover:text-primary transition-colors mt-1 font-medium">
                    +91 63744 96188
                  </a>
                  <a 
                    href="https://wa.me/916374496188" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 text-sm text-green-600 hover:text-green-700 font-semibold mt-2 transition-colors"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
 
          <Card className="border-slate-200">
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Working Hours</h3>
              <p className="text-slate-600">
                Monday - Saturday<br />
                7:30 AM – 8:30 PM<br />
                Sunday: Closed
              </p>
            </CardContent>
          </Card>
        </div>
 
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Book an Appointment</h2>
            <ContactForm />
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-sm border border-slate-100 h-full min-h-[450px] bg-slate-200">
            {/* Google Maps Embed */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15599.81207741773!2d77.9624!3d12.1836!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53613987c6fcd3%3A0xd116ef66348be9df!2sShankar%20Two-Wheeler%20Service%20and%20Spare%20Centre%20(Specialist%20in%20HONDA)!5e0!3m2!1sen!2sin!4v1783305554115!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '450px' }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Google Maps Location"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
