import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Honda Models We Service | Shankar Two Wheeler Service & Spare Centre",
  description: "We service a wide range of Honda two-wheelers including Activa, Dio, Shine, Unicorn, CBR series, and Honda BigWing premium motorcycles.",
};

export default function ModelsPage() {
  const models = [
    {
      category: "Honda Scooters",
      list: ["Activa", "Activa 125", "Activa 6G", "Activa Smart", "Dio", "Dio 125", "Grazia", "Aviator", "Navi"]
    },
    {
      category: "Honda Motorcycles",
      list: ["Shine", "SP125", "Livo", "Unicorn", "Hornet 2.0", "CB Shine", "Dream Neo", "Dream Yuga", "CD110 Dream", "CB Trigger", "CB Twister"]
    },
    {
      category: "Honda CBR Series",
      list: ["CBR150R", "CBR250R", "CBR250RR", "CBR650R", "CBR1000RR Fireblade"]
    },
    {
      category: "Honda BigWing",
      list: ["CB350", "H'ness CB350", "CB350RS", "CB300R", "CB300F", "CB500X", "NX500", "CB650R", "CBR650R", "XL750 Transalp", "Africa Twin", "Rebel 500", "Gold Wing (Service Support)"]
    }
  ];

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Honda Models We Service</h1>
          <p className="text-xl text-slate-600">
            From daily commuters to premium superbikes, our technicians have the expertise to service the complete Honda lineup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {models.map((section, idx) => (
            <Card key={idx} className="border-slate-200 shadow-sm">
              <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                <CardTitle className="text-2xl text-slate-900">{section.category}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                  {section.list.map((model, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-slate-700">{model}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
