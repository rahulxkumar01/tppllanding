import { Phone, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";

export function MobileBottomNav() {
  const handleCall = () => {
    window.location.href = "tel:+919810001837";
  };

  const handleEnquiry = () => {
    // Scroll to contact form
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg md:hidden">
      <div className="grid grid-cols-2 gap-2 p-3">
        <Button
          onClick={handleEnquiry}
          className="bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2 py-6"
        >
          <MessageSquare className="h-5 w-5" />
          <span>Enquiry</span>
        </Button>
        <Button
          onClick={handleCall}
          className="bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2 py-6"
        >
          <Phone className="h-5 w-5" />
          <span>Call Us</span>
        </Button>
      </div>
    </div>
  );
}
