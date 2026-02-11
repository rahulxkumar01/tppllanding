import { Card, CardContent } from "./ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mandeep Singh",
    location: "(Managing Director) ",
    company:"Griptronics India Wires & Cables Private Limited",
    rating: 5,
    text: "Takkar Polychem’s RoHS 3.0 and ZHFR compounds deliver excellent performance, durability, and fire resistance. Their tailored solutions make them a truly dependable partner."
  },
  {
    name: "Bimal Sharma",
    location: "(Director) ",
    company:"Victor Pushin Cords Pvt Ltd.",
    rating: 5,
    text: "At Victor Pushin Cords Pvt. Ltd., we prioritize quality, compliance, and reliability, and Takkar Polychem Pvt. Ltd. consistently delivers on all three. Their RoHS 3.0-compliant PVC compounds and masterbatches, along with other certified products, fully meet industry standards and keep us aligned with global regulations. We deeply value our partnership with Takkar Polychem for their expertise, responsiveness, and commitment"
  },
  {
    name: "Hitesh Aggarwal",
    location: "(Director)",
    company:"G. K. Enterprises Pvt Ltd.",
    rating: 5,
    text: "Takkar Polychem Pvt Ltd thoroughly understands our specific requirements and provides customized RoHS 3.0 PVC compounds and masterbatches, as well as ZHFR compounds and masterbatches, that align perfectly with our technical specifications. Their innovative approach and ability to develop tailored solutions have significantly enhanced our product quality and manufacturing efficiency. As a trusted partner, their commitment to delivering sustainable products reinforces our confidence in their expertise. We highly appreciate their dedication to quality, innovation, and long-term collaboration."
  },
  
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">
            What Our Customers Say
          </h2>
         
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-blue-600 mr-3" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, starIndex) => (
                      <Star key={starIndex} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t pt-4">
                  <p className="text-primary">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                  <p className="text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}