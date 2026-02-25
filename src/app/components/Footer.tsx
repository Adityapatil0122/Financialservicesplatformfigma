import { Link } from "react-router";
import { ShieldCheck, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-300 pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
             <Link to="/" className="flex items-center space-x-2 text-white hover:text-emerald-400 transition-colors group">
              <div className="bg-emerald-500/10 p-2 rounded-xl group-hover:bg-emerald-500/20 transition-colors">
                <ShieldCheck className="h-8 w-8 text-emerald-500" />
              </div>
              <span className="font-bold text-2xl tracking-tight">
                विमा<span className="text-emerald-500">मित्र</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 font-light">
              आपल्या भविष्याची सुरक्षा, आमची जबाबदारी. विश्वासार्ह आणि पारदर्शक विमा सेवा.
            </p>
            <div className="flex space-x-4">
              <SocialLink href="#" icon={<Facebook className="h-5 w-5" />} />
              <SocialLink href="#" icon={<Twitter className="h-5 w-5" />} />
              <SocialLink href="#" icon={<Instagram className="h-5 w-5" />} />
              <SocialLink href="#" icon={<Linkedin className="h-5 w-5" />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-emerald-500 after:rounded-full">जलद लिंक्स</h3>
            <ul className="space-y-4 text-sm">
              <FooterLink to="/health">आरोग्य विमा</FooterLink>
              <FooterLink to="/term">जीवन विमा</FooterLink>
              <FooterLink to="/car">वाहन विमा</FooterLink>
              <FooterLink to="/contact">संपर्क साधा</FooterLink>
            </ul>
          </div>

           {/* Contact Info */}
           <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-emerald-500 after:rounded-full">संपर्क</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <ul className="space-y-4 text-sm">
                <li className="flex items-start space-x-3 group">
                  <div className="bg-white/5 p-2 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
                    <MapPin className="h-5 w-5 text-emerald-500 shrink-0" />
                  </div>
                  <span className="text-slate-400 group-hover:text-slate-200 transition-colors">123, शिवाजी नगर, पुणे - 411005<br/>महाराष्ट्र, भारत</span>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="bg-white/5 p-2 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
                    <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                  </div>
                  <a href="tel:+919876543210" className="text-slate-400 hover:text-white transition-colors font-medium">+91 98765 43210</a>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="bg-white/5 p-2 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
                    <Mail className="h-5 w-5 text-emerald-500 shrink-0" />
                  </div>
                  <a href="mailto:info@vimamitra.com" className="text-slate-400 hover:text-white transition-colors">info@vimamitra.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} विमामित्र. सर्व हक्क राखीव.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
             <Link to="/privacy" className="hover:text-emerald-400 transition-colors">गोपनीयता धोरण</Link>
             <Link to="/terms" className="hover:text-emerald-400 transition-colors">अटी आणि शर्ती</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-emerald-500 hover:text-white text-slate-400 transition-all duration-300 hover:-translate-y-1"
    >
      {icon}
    </a>
  )
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="flex items-center text-slate-400 hover:text-emerald-400 transition-all group">
        <span className="w-0 group-hover:w-2 h-0.5 bg-emerald-500 mr-0 group-hover:mr-2 transition-all duration-300"></span>
        {children}
      </Link>
    </li>
  )
}
