import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h3 className="text-3xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Olivia Rose Photography
          </h3>
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="w-4 h-4 fill-current text-rose-400" />
            <p className="text-sm" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Capturing love stories since 2014
            </p>
          </div>
          <p className="text-sm text-gray-400" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
            © 2026 Olivia Rose Photography. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
