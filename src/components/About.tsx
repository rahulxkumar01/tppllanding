import { Card, CardContent } from "./ui/card";
import { Users, Award, MapPin, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const stats = [
    { icon: Users, number: "30+", label: "Years of Expertise" },
    { icon: Award, number: "18,000", label: "MTPA" },
    { icon: MapPin, number: "1,000+", label: "RAL & Pantone Shades" },
    { icon: Clock, number: "100%", label: "RoHS & RoHS 3.0 Compliant Products" }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-6">
              About Takkar Polychem
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Takkar Polychem Pvt. Ltd. is a system-driven, compliance-first manufacturer specializing in high-performance compounds and masterbatches for the global wire & cable industry.
Innovation has been at the heart of our journey - built on the trust of our clients and a legacy of technical excellence.
            </p>
            <p className="text-lg text-gray-600 mb-8">
             Our compounds are designed to safeguard high-risk environments such as electrical, automotive, industrial, and medical applications - combining regulatory compliance, superior performance, and eco-safe chemistry.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl text-primary mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Professional HVAC technicians at work"
              className="rounded-lg shadow-xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}