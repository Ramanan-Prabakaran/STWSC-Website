import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Shankar Two Wheeler Service & Spare Centre",
  description: "Learn about Shankar's 17+ years of Honda technical expertise and the history of our Pondicherry workshop established in 2009.",
};

export default function AboutPage() {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">About Our Workshop</h1>
          <p className="text-xl text-slate-600">
            Since 2009, Shankar Two Wheeler Service & Spare Centre has been a trusted destination for Honda motorcycle and scooter owners across Pondicherry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <div className="rounded-2xl overflow-hidden border border-slate-150 shadow-md bg-white">
               {/* Replace with founder image or workshop image */}
               <img src="/images/Shankar%20Honda%20Certificate.png" alt="Shankar Honda Certificate" className="w-full h-auto" />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Our Founder & Expertise</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Led by Shankar (Managing Director), who brings over 17 years of Honda technical expertise, our workshop is built on honesty, precision, and a passion for delivering reliable repairs.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our founder participated in the prestigious Honda Technician Skill Contest, qualifying for both Zonal and National Level competitions in 2004 and 2005, reflecting a commitment to technical excellence and continuous improvement.
            </p>
            <ul className="space-y-3 mt-4">
              {[
                "17+ Years of Honda Technical Expertise",
                "Honda Technician Skill Contest – National Level Participant",
                "Honda Technician Skill Contest – Zonal Level Participant",
                "Serving Pondicherry Since 2009"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto border border-slate-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story & Mission</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            Every successful journey starts with passion. With over 17 years of experience, Shankar has dedicated his career to understanding Honda engineering and delivering dependable repairs.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Inspired by years of technical expertise and recognition in Honda Technician Skill Contests, our workshop was established in 2009 to offer professional, affordable, and trustworthy Honda servicing.
          </p>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 inline-block">
            <h3 className="text-xl font-bold text-primary mb-2">Our Promise</h3>
            <p className="text-slate-700 font-medium">Deliver honest service, quality workmanship, and long-lasting customer satisfaction.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
