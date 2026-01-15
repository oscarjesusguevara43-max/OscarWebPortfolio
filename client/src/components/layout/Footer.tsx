import { Monitor, Heart, CreditCard, DollarSign } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4 text-white">
              <Monitor size={24} className="text-primary-foreground" />
              <span className="text-xl font-bold font-heading">Oscar Web Studio</span>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Designs that convert visitors into customers. Your digital partner for local business growth.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Accepted Payments</h3>
            <div className="flex flex-col gap-3 text-slate-400">
              <div className="flex items-center gap-2">
                <CreditCard size={20} />
                <span className="text-sm font-medium">PayPal</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign size={20} />
                <span className="text-sm font-medium">Binance</span>
              </div>
               <span className="text-xs text-slate-500 italic mt-1">Bank Transfer & Cash also accepted</span>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; 2026 Oscar Guevara – All rights reserved</p>
          <p className="flex items-center gap-1 mt-2 md:mt-0">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> for local businesses
          </p>
        </div>
      </div>
    </footer>
  );
}
