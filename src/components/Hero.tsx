import { Button } from "./ui/button";
import { Shield, Clock, Wrench } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import heroImage from "figma:asset/5cf0c6650e8937d43ce60510e38250764369126a.png";


export function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="bg-gradient-to-r from-blue-50 to-blue-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl text-gray-900 mb-6">
            Overview <span className="text-blue-600">Takkar Polychem</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
             30+ Years of Expertise
With over three decades of excellence, Takkar Polychem Pvt. Ltd. has become a trusted partner to leading multinational companies across automotive, electrical, consumer, medical, and wire & cable industries. Our legacy is built on an unwavering commitment to quality, innovation, and reliability - delivering high-performance compounds and masterbatches that meet diverse customer needs. Each product undergoes rigorous testing, continuous improvement, and process optimization, ensuring consistent performance and long-term partnerships.
            </p>
            
            <p className="text-xl text-gray-600 mb-8">
              <strong>Global Compliance Partner</strong><br />
              As a compliance-first organization, we adhere to stringent national and international standards to ensure safety, reliability, and environmental responsibility in every product we manufacture. We produce 100% RoHS 3.0-compliant and phthalate-free compounds and masterbatches for leading global brands across industries.
              Our ISO 9001:2015, ISO 14001:2015, and CE certifications stand as a testament to our dedication to quality, consistency, and customer trust.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" onClick={scrollToAbout}>
               Know More
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Licensed & Insured</p>
              </div>
              <div className="text-center">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">On Time Dilivery</p>
              </div>
              
            </div>
          </div>

          <div className="lg:text-center">
            <ImageWithFallback
              src={heroImage}
              alt="Takkar Polychem factory building"
              className="rounded-lg shadow-xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}