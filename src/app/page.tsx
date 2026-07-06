import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, Calendar, Star, Wrench, ShieldCheck, MapPin } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent z-10" />
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img 
            src="/images/user-bike.jpg" 
            alt="My Honda H'ness CB350" 
            className="w-full h-full object-cover object-center opacity-40"
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 sm:px-8 pt-4 pb-20 md:pt-8 md:pb-28 lg:pt-10 flex flex-col justify-start">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6 text-sm font-medium">
              <Star className="h-4 w-4 fill-primary" />
              <span>Best Honda Two Wheeler Service Centre in Pondicherry</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Trusted Honda Specialists <br className="hidden md:block" />
              <span className="text-primary">Serving Since 2009</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-xl">
              With over 17 years of Honda technical expertise, we provide professional servicing, diagnostics, repairs, and genuine spare parts for your Honda.
            </p>
            
              <a
                href="https://wa.me/919345425790"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 h-12 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold text-base transition-colors w-fit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp Us
              </a>
            </div>
          </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-900">17+ Years</h3>
              <p className="text-sm text-slate-500">Honda Experience</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-900">Genuine Parts</h3>
              <p className="text-sm text-slate-500">100% Genuine</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Wrench className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-900">HMSI Achieved Technician</h3>
              <p className="text-sm text-slate-500">Since 2005</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-900">National Level</h3>
              <p className="text-sm text-slate-500">Skill Contest</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section Snippet */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Honest Service, Quality Workmanship since 2009.
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Led by Shankar (Managing Director), our workshop brings over 17 years of technical excellence to every repair. We don't just fix bikes; we ensure they run perfectly and safely.
              </p>
              <ul className="space-y-3">
                {[
                  "Zonal & National Level Honda Skill Contest Participant",
                  "Expert Diagnostics & Engine Repair",
                  "Transparent Pricing & Honest Advice"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className={buttonVariants({ className: "mt-4" })}>
                Our Story <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-slate-200">
               <img src="/images/Workshop%20Garage.png" alt="Workshop Garage" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Professional Honda Services</h2>
            <p className="text-lg text-slate-600">From periodic maintenance to complete engine rebuilding, we handle it all with precision.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "General Service", desc: "Periodic maintenance, oil changes, and full vehicle health checks." },
              { title: "Engine Repair", desc: "Complete engine overhaul, rebuilding, and diagnostics." },
              { title: "PGM-FI Diagnostics", desc: "Advanced fuel injection cleaning and ECU diagnostics." }
            ].map((srv, idx) => (
              <Card key={idx} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{srv.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6">{srv.desc}</p>
                  <Link href="/services" className="text-primary font-semibold hover:underline inline-flex items-center">
                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg" })}>
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Mobile Sticky (Handled in Layout or via CSS if needed, but we use floating WA and fixed footer for mobile usually. Here we add a section) */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-8 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Keep Your Honda Running Like New</h2>
          <p className="text-xl opacity-90 mb-8">
            Experience trusted Honda servicing backed by over 17 years of technical expertise. Book your service today with complete peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className={buttonVariants({ size: "lg", variant: "secondary", className: "text-primary font-bold h-14 px-8" })}>
              Book Your Service
            </Link>
            <Link href="tel:+919345425790" className={buttonVariants({ size: "lg", className: "bg-slate-900 text-white hover:bg-slate-800 border-0 h-14 px-8" })}>
              <Phone className="mr-2 h-5 w-5"/> Call Us Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
