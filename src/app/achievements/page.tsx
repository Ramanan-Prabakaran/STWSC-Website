import type { Metadata } from "next";
import { Trophy, Award, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Achievements | Shankar Two Wheeler Service & Spare Centre",
  description: "View the achievements and recognitions of Shankar, including participation in the Honda Technician Skill Contests at the Zonal and National levels.",
};

export default function AchievementsPage() {
  const achievements = [
    {
      year: "2005",
      title: "Honda Technician Skill Contest",
      level: "National Level Participant",
      location: "HMSI, Manesar",
      icon: <Trophy className="h-8 w-8 text-yellow-500" />
    },
    {
      year: "2005",
      title: "Honda Technician Skill Contest",
      level: "Zonal Level Participant",
      location: "HMSI, Bangalore",
      icon: <Award className="h-8 w-8 text-slate-400" />
    },
    {
      year: "2004",
      title: "Honda Technician Skill Contest",
      level: "National Level Participant",
      location: "HMSI",
      icon: <Trophy className="h-8 w-8 text-yellow-500" />
    },
    {
      year: "2004",
      title: "Honda Technician Skill Contest",
      level: "Zonal Level Participant",
      location: "HMSI",
      icon: <Award className="h-8 w-8 text-slate-400" />
    }
  ];

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Our Achievements</h1>
          <p className="text-xl text-slate-600">
            A track record of technical excellence recognized by Honda Motorcycle & Scooter India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20">
          <Card className="text-center p-6 border-slate-200">
            <h3 className="text-4xl font-bold text-primary mb-2">17+</h3>
            <p className="text-slate-600 font-medium">Years Experience</p>
          </Card>
          <Card className="text-center p-6 border-slate-200">
            <h3 className="text-4xl font-bold text-primary mb-2">2009</h3>
            <p className="text-slate-600 font-medium">Serving Since</p>
          </Card>
          <Card className="text-center p-6 border-slate-200">
            <h3 className="text-4xl font-bold text-primary mb-2">4</h3>
            <p className="text-slate-600 font-medium">Contest Recognitions</p>
          </Card>
          <Card className="text-center p-6 border-slate-200">
            <h3 className="text-4xl font-bold text-primary mb-2">100%</h3>
            <p className="text-slate-600 font-medium">Customer Commitment</p>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Honda Technician Skill Contests</h2>
          
          <div className="space-y-8">
            {achievements.map((item, idx) => (
              <Card key={idx} className="border-slate-200 overflow-hidden">
                <CardContent className="p-0 flex flex-col md:flex-row">
                  <div className="bg-slate-100 p-8 flex flex-col items-center justify-center md:w-48 border-b md:border-b-0 md:border-r border-slate-200">
                    {item.icon}
                    <span className="text-2xl font-bold text-slate-900 mt-2">{item.year}</span>
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                      <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-100">
                        <Users className="h-4 w-4 text-primary" />
                        <span className="font-medium">{item.level}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-100">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="font-medium">{item.location}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
