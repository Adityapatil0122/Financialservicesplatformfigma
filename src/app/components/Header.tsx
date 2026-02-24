import { Link } from "react-router";
import { ShieldCheck, Menu, X, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { ThemeToggle } from "./theme-toggle";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={clsx(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled 
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800" 
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors group"
          >
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <ShieldCheck className="h-8 w-8" />
            </motion.div>
            <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-slate-100">
              विमा<span className="text-emerald-600 dark:text-emerald-500">मित्र</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink to="/" label="मुख्यपृष्ठ" />
            <NavLink to="/health" label="आरोग्य" />
            <NavLink to="/term" label="जीवन" />
            <NavLink to="/car" label="वाहन" />
            <NavLink to="/contact" label="संपर्क" />
            
            <div className="flex items-center space-x-3 ml-2">
              <ThemeToggle />
              <motion.a 
                href="tel:+919876543210" 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-1 bg-emerald-600 dark:bg-emerald-500 text-white px-4 py-2 rounded-full hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-colors font-medium text-sm shadow-sm hover:shadow-md"
              >
                <Phone className="h-4 w-4" />
                <span>98765 43210</span>
              </motion.a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-4 md:hidden">
            <ThemeToggle />
            <button
              className="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
               <MobileNavLink to="/" label="मुख्यपृष्ठ (Home)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/health" label="आरोग्य विमा (Health)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/term" label="जीवन विमा (Term)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/car" label="वाहन विमा (Car)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/contact" label="संपर्क (Contact)" onClick={() => setIsOpen(false)} />
               <motion.a 
                 href="tel:+919876543210" 
                 whileTap={{ scale: 0.98 }}
                 className="block w-full text-center mt-6 bg-emerald-600 dark:bg-emerald-500 text-white px-4 py-3 rounded-md font-medium hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-colors"
               >
                 Call 98765 43210
               </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link 
      to={to} 
      className="relative text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors text-sm uppercase tracking-wide group"
    >
      {label}
      <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-emerald-600 dark:bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );
}

function MobileNavLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors border-l-4 border-transparent hover:border-emerald-500"
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
