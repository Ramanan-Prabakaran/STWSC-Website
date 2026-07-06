import Link from "next/link";
import { Phone, MapPin, Wrench, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12 md:py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {/* Brand & Intro */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 text-white">
            <Wrench className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl leading-tight tracking-tight">
              Shankar <br /> Two Wheeler
            </span>
          </Link>
          <div className="text-sm leading-relaxed text-slate-400 mt-2 flex flex-col gap-3">
            <p>Serving Pondicherry since 2009. 17+ Years of Honda Technical Expertise.</p>
            <p>Specialists in Honda Scooters, Motorcycles, CBR Series, H'ness CB350, CB350, CB350RS, NX500, and all Honda BigWing Models.</p>
            <p className="text-primary font-semibold text-xs">Honda Electric Scooter Service – Coming Soon.</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-white text-lg">Quick Links</h3>
          <nav className="flex flex-col gap-3 text-sm">
            <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
            <Link href="/services" className="hover:text-primary transition-colors">Our Services</Link>
            <Link href="/models" className="hover:text-primary transition-colors">Honda Models</Link>
            <Link href="/achievements" className="hover:text-primary transition-colors">Achievements</Link>
            <Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link>
            <Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link>
          </nav>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-white text-lg">Our Services</h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-400">
            <li>Complete Engine Repair</li>
            <li>Periodic Maintenance</li>
            <li>PGM-FI Diagnostics</li>
            <li>Genuine Spare Parts</li>
            <li>Honda Scooters & Bike Service</li>
            <li>Honda Hness & NX500 Service</li>
            <li className="text-primary/95 font-medium">Electric Scooter Service (Soon)</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-white text-lg">Contact Us</h3>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <a 
              href="https://maps.app.goo.gl/1TFmdLnrmkFj3dWdA" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-start gap-3 hover:text-primary transition-colors group"
            >
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
              <p>No:9/A, Karunakara Pillai St,<br/>Kuyavarpalayam, Puducherry, 605013<br/>Pondicherry, India</p>
            </a>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <a href="tel:+919345425790" className="hover:text-primary transition-colors">+91 93454 25790 (Shankar - MD)</a>
                <a href="tel:+916374496188" className="hover:text-primary transition-colors">+91 63744 96188 (Ramanan - BDM)</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary shrink-0" />
              <p>Mon - Sat: 7:30 AM – 8:30 PM</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Shankar Two Wheeler Service & Spare Centre. All rights reserved.</p>
        <p>Built with technical excellence.</p>
      </div>
    </footer>
  );
}
