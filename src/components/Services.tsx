import image_c3955a8986ac1728c340229c8999aae3a104ba6e from 'figma:asset/c3955a8986ac1728c340229c8999aae3a104ba6e.png';
import image_acc8be6057a060d0d29d4d4b1c7777130ed07944 from 'figma:asset/acc8be6057a060d0d29d4d4b1c7777130ed07944.png';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import {
  Snowflake,
  Flame,
  Fan,
  Settings,
  CheckCircle,
  Zap,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import firstCardImage from "figma:asset/4bfbaefbe1cc7edb7921e69bd5d448ecb8689815.png";
import secondCardImage from "figma:asset/f192e7b27b88854fc24d57a2a2566284384e2cc9.png";
import thirdCardImage from "figma:asset/c3955a8986ac1728c340229c8999aae3a104ba6e.png";
const services = [
  {
    icon: Flame,
    title: "Fire Shield LSZH | ZHFR Compounds",
    description:
      "ITakkar Polychem Pvt. Ltd. is among the pioneers in India manufacturing Low Smoke Zero Halogen (LSZH) and Zero Halogen Flame Retardant (ZHFR) compounds. Our advanced range is engineered to meet stringent fire safety and environmental standards, trusted by leading Indian and global cable manufacturers.",
    features: [
      "Halogen-Free & Low Smoke Density ",
      "Minimal Toxic & Corrosive Gas Emissions",
      "High Insulation & Mechanical Strength",
      "Delayed Burning & Low Heat Generation",
    ],
  },
  {
    icon: Flame,
    title: "Eco-Safe PVC Compounds",
    description:
      "Takkar Polychem Pvt. Ltd. is among India’s leading manufacturers of RoHS and RoHS 3.0-compliant PVC compounds, trusted by top wire and cable manufacturers across domestic and international markets.",
    features: [
      "100% RoHS & RoHS 3.0-compliant PVC compounds",
      "HRFR Grades (85 °C & 105 °C)",
      "Excellent flame retardancy and mechanical stability",
      "HR, HRFR, AV / AVS / AVSS grades",
      "FLRY-B / FLRY-C (-40 °C & -50 °C)",
    ],
  },
  {
    icon: Fan,
    title: "Eco-Safe PVC Masterbatches",
    description:
      "Takkar Polychem Pvt. Ltd. is a leading manufacturer of RoHS and RoHS 3.0-compliant PVC masterbatches, trusted by leading cable manufacturers across India and international markets. Our masterbatches are engineered for precision, consistency, and performance, serving key sectors such as automotive, electrical, consumer, medical, and appliances.",
    features: [
      "Automotive and electrical cables",
      "House wiring and power cords",
      "Medical consumables and tubing",
      "Appliance and consumer product insulation",
    ],
  },
  {
    icon: Settings,
    title: "Poly Kolor Specialised Masterbatche",
    description:
      "Takkar Polychem Pvt. Ltd. manufactures high-performance masterbatches engineered for XLPE, XLPO, and E-Beam cable extrusion. Our Poly Kolor range is trusted for colour precision, low dosage efficiency, and superior dispersion, ensuring consistent performance in demanding wire, cable, and polymer applications.",
    features: [
      "LSZH/ZHFR cable applications",
      "XLPE and XLPO insulation and sheathing",
      "Power and communication cables",
      " Pipe extrusion, injection moulding, and multilayer films",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">
            Compounds and Masterbaches
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A leading manufacturer of high-quality Compounds and
            Master Batches, made for national and international
            usage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <ImageWithFallback
                  src={
                    index < 2
                      ? index === 0
                        ? firstCardImage
                        : secondCardImage
                      : index === 2
                      ? thirdCardImage
                      : image_acc8be6057a060d0d29d4d4b1c7777130ed07944
                  }
                  alt={service.title}
                  className="h-48 w-full object-cover mb-4 rounded-md"
                />
                <CardTitle className="text-xl">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map(
                    (feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-sm text-gray-600"
                      >
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ),
                  )}
                </ul>
                <Button
                  variant="outline"
                  className="w-full mt-6 border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}