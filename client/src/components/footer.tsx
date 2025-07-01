import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-solei-navy border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center">
          <h3 className="text-3xl font-serif font-bold text-white mb-4">Soléi</h3>
          <p className="text-white/60 mb-6">Discover Egypt's Hidden Treasures</p>
          <div className="flex justify-center space-x-8 text-white/40 text-sm">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <Link href="/terms-of-service" className="hover:text-white transition-colors duration-300">Terms of Service</Link>
            <a href="#" className="hover:text-white transition-colors duration-300">About Us</a>
            <a href="#contact" className="hover:text-white transition-colors duration-300">Contact</a>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-white/40 text-sm">
            <div className="mb-4 space-y-1">
              <div>Email: <a href="mailto:hello@soléi.com" className="text-solei-gold hover:text-yellow-400 transition-colors duration-300">hello@soléi.com</a></div>
              <div>Phone: <a href="tel:+201206887575" className="text-solei-gold hover:text-yellow-400 transition-colors duration-300">+20 120 688 7575</a></div>
            </div>
            <div className="mb-2">© 2024 Soléi Travel. All rights reserved.</div>
            <div>
              Powered and Polished by{' '}
              <a 
                href="https://traveldigitalera.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-solei-gold hover:text-yellow-400 transition-colors duration-300"
              >
                Travel Digital Era
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
