import type { Metadata } from "next";
import { Wrench, Settings, Search, CheckCircle2, Battery, Disc, PenTool, Zap, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Our Services | Shankar Two Wheeler Service & Spare Centre",
  description: "Comprehensive Honda two-wheeler services including general maintenance, complete engine repair, PGM-FI diagnostics, ABS brake service, and genuine spare parts.",
};

export default function ServicesPage() {
  const services = [
    { title: "General Service", icon: <Wrench className="h-6 w-6" />, desc: "Periodic maintenance, oil change, and full vehicle health check." },
    { title: "Complete Engine Repair", icon: <Settings className="h-6 w-6" />, desc: "Engine rebuilding, complete overhaul, and performance tuning." },
    { title: "PGM-FI Diagnostics", icon: <Search className="h-6 w-6" />, desc: "Fuel injection cleaning, ECU diagnostics, and sensor checks." },
    { title: "Brake Service", icon: <Disc className="h-6 w-6" />, desc: "Brake pad replacement, ABS brake service, and fluid top-up." },
    { title: "Electrical Repairs", icon: <Zap className="h-6 w-6" />, desc: "Battery replacement, starter motor repair, and alternator repair." },
    { title: "Clutch & Drive", icon: <PenTool className="h-6 w-6" />, desc: "Clutch repair, clutch plate replacement, chain & sprocket replacement." },
    { title: "Suspension & Steering", icon: <Wrench className="h-6 w-6" />, desc: "Front fork repair, suspension tuning, and steering service." },
    { title: "Genuine Spare Parts", icon: <CheckCircle2 className="h-6 w-6" />, desc: "We use only 100% genuine Honda spare parts for all repairs." },
    { title: "Accident Repairs", icon: <ShieldAlert className="h-6 w-6" />, desc: "Accident repairs and insurance repair assistance." },
  ];

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Professional Honda Services</h1>
          <p className="text-xl text-slate-600">
            From routine maintenance to complex engine repairs, your Honda is serviced with precision, care, and technical excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <Card key={idx} className="border-none shadow-md hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {srv.icon}
                </div>
                <CardTitle className="text-xl">{srv.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed pt-2">{srv.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-primary rounded-3xl p-8 md:p-12 text-center text-white max-w-4xl mx-auto shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Honda Scooter & Bike Service Experts</h2>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            Serving Pondicherry since 2009 — 17+ years of Honda technical expertise. Specialists in Honda Scooters, Motorcycles, and the CBR Series, H'ness CB350, CB350, CB350RS, NX500, and all Honda BigWing models.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium mb-8">
            <span className="bg-white/20 px-4 py-2 rounded-full">Scooters & Motorcycles</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">CBR Series</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">BigWing Models (CB350, CB350RS, NX500)</span>
          </div>
          <div className="border-t border-white/20 pt-6 mt-6">
            <p className="text-sm font-semibold tracking-wide text-white/90 flex items-center justify-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Honda Electric Scooter Service – Coming Soon
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
