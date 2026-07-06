import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Shankar Two Wheeler Service & Spare Centre",
  description: "Find answers to frequently asked questions about our Honda two-wheeler service, repair options, and genuine spare parts.",
};

export default function FAQPage() {
  const faqs = [
    {
      question: "Why choose Shankar Two Wheeler Service & Spare Centre?",
      answer: "We have over 17 years of Honda technical expertise and have been serving Pondicherry since 2009 with honest service and professional repairs."
    },
    {
      question: "Do you repair Honda scooters?",
      answer: "Yes, we service all models of Honda scooters including Activa, Dio, Grazia, and Aviator."
    },
    {
      question: "Do you repair Honda motorcycles?",
      answer: "Yes, we repair all Honda commuter and premium motorcycles including Shine, Unicorn, Hornet, and more."
    },
    {
      question: "Do you service Honda BigWing motorcycles?",
      answer: "Yes, we provide servicing and repairs for Honda BigWing motorcycles, including routine maintenance, diagnostics, and mechanical repairs based on our technical expertise."
    },
    {
      question: "Do you repair Honda CBR bikes?",
      answer: "Yes, our technicians are highly experienced in servicing the Honda CBR series."
    },
    {
      question: "Do you use genuine spare parts?",
      answer: "Yes, we strictly use 100% genuine Honda spare parts for all replacements and repairs to ensure quality and longevity."
    },
    {
      question: "Can I book through WhatsApp?",
      answer: "Yes, you can easily book your service or ask any queries via WhatsApp."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-4 sm:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-slate-600">
            Everything you need to know about our services and expertise.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-medium text-slate-800 hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
