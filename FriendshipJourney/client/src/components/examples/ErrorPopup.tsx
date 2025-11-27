import { useState } from "react";
import ErrorPopup from "../ErrorPopup";
import { Button } from "@/components/ui/button";

export default function ErrorPopupExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative w-full h-[500px] bg-gradient-to-br from-pink-100 via-purple-50 to-yellow-50 flex items-center justify-center">
      <Button onClick={() => setIsOpen(true)}>Show Error Popup</Button>
      <ErrorPopup isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
