import { Link } from "react-router";
import { ShieldCheck, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="space-y-6">
             <Link to="/" className="flex items-center space-x-2 text-white hover:text-emerald-400 transition-colors group">
              <motion.div whileHover={{ rotate: 10 }} transition={{ type: "spring", stiffness: 300 }}>
                <ShieldCheck className="h-10 w-10 text-emerald-500" />
              </motion.div>
              <span className="font-bold text-2xl tracking-tight">
                Insurance<span className="text-emerald-500">Majha</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-slate-400">
              Insurance सोबत एक विश्वासाचं नातं.. Simplicity and Trust.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<Facebook className="h-5 w-5" />} href="#" />
              <SocialIcon icon={<Twitter className="h-5 w-5" />} href="#" />
              <SocialIcon icon={<Instagram className="h-5 w-5" />} href="#" />
              <SocialIcon icon={<Linkedin className="h-5 w-5" />} href="#" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="h-1 w-6 bg-emerald-500 rounded-full"></span>
              जलद लिंक्स
            </h3>
            <ul className="space-y-4 text-sm">
              <FooterLink to="/health" label="आरोग्य विमा (Health)" />
              <FooterLink to="/term" label="जीवन विमा (Term)" />
              <FooterLink to="/car" label="वाहन विमा (Car)" />
              <FooterLink to="/contact" label="संपर्क साधा (Contact)" />
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="h-1 w-6 bg-emerald-500 rounded-full"></span>
              माहिती
            </h3>
            <ul className="space-y-4 text-sm">
              <FooterLink to="/about" label="आमच्याबद्दल (About Us)" />
              <FooterLink to="/privacy" label="गोपनीयता धोरण (Privacy)" />
              <FooterLink to="/terms" label="अटी आणि शर्ती (Terms)" />
              <FooterLink to="/faq" label="नेहमी विचारले जाणारे प्रश्न (FAQ)" />
            </ul>
          </div>

           {/* Contact Info */}
           <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="h-1 w-6 bg-emerald-500 rounded-full"></span>
              संपर्क
            </h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-4 group">
                <div className="p-2 bg-slate-900 rounded-lg group-hover:bg-emerald-500/10 transition-colors">
                  <MapPin className="h-5 w-5 text-emerald-500 shrink-0" />
                </div>
                <span className="group-hover:text-white transition-colors">123, शिवाजी नगर, पुणे - 411005<br/>महाराष्ट्र, भारत</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="p-2 bg-slate-900 rounded-lg group-hover:bg-emerald-500/10 transition-colors">
                  <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                </div>
                <a href="tel:+919970753038" className="hover:text-white transition-colors group-hover:translate-x-1 duration-300">+91 99707 53038</a>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="p-2 bg-slate-900 rounded-lg group-hover:bg-emerald-500/10 transition-colors">
                  <Mail className="h-5 w-5 text-emerald-500 shrink-0" />
                </div>
                <a href="mailto:info@insurancemajha.com" className="hover:text-white transition-colors group-hover:translate-x-1 duration-300">info@insurancemajha.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Insurance Majha. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <span className="hover:text-emerald-500 cursor-pointer transition-colors">Privacy Policy</span>
             <span className="hover:text-emerald-500 cursor-pointer transition-colors">Terms of Service</span>
             <span className="hover:text-emerald-500 cursor-pointer transition-colors">Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, label }: { to: string, label: string }) {
  return (
    <li>
      <Link to={to} className="flex items-center group hover:text-emerald-400 transition-colors">
        <span className="w-0 group-hover:w-2 h-[2px] bg-emerald-500 mr-0 group-hover:mr-2 transition-all duration-300"></span>
        {label}
      </Link>
    </li>
  )
}

function SocialIcon({ icon, href }: { icon: any, href: string }) {
  return (
    <a
      href={href}
      className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-emerald-600 transition-all duration-300 transform hover:-translate-y-1"
    >
      {icon}
    </a>
  )
}
