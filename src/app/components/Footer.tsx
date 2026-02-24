import { Link } from "react-router";
import { ShieldCheck, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
             <Link to="/" className="flex items-center space-x-2 text-white hover:text-emerald-400 transition-colors">
              <ShieldCheck className="h-8 w-8 text-emerald-500" />
              <span className="font-bold text-2xl tracking-tight">
                विमा<span className="text-emerald-500">मित्र</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-slate-400">
              आपल्या भविष्याची सुरक्षा, आमची जबाबदारी. विश्वासार्ह आणि पारदर्शक विमा सेवा.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">जलद लिंक्स</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/health" className="hover:text-emerald-400 transition-colors">आरोग्य विमा</Link></li>
              <li><Link to="/term" className="hover:text-emerald-400 transition-colors">जीवन विमा</Link></li>
              <li><Link to="/car" className="hover:text-emerald-400 transition-colors">वाहन विमा</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">संपर्क साधा</Link></li>
            </ul>
          </div>

           {/* Contact Info */}
           <div>
            <h3 className="text-white font-semibold text-lg mb-4">संपर्क</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>123, शिवाजी नगर, पुणे - 411005<br/>महाराष्ट्र, भारत</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-emerald-500 shrink-0" />
                <a href="mailto:info@vimamitra.com" className="hover:text-white transition-colors">info@vimamitra.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} विमामित्र. सर्व हक्क राखीव.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <Link to="/privacy" className="hover:text-slate-300">गोपनीयता धोरण</Link>
             <Link to="/terms" className="hover:text-slate-300">अटी आणि शर्ती</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
