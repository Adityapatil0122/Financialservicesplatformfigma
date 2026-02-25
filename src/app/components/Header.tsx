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
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out flex justify-center",
          scrolled ? "py-4" : "py-6"
        )}
      >
        <div
          className={clsx(
            "w-full max-w-7xl mx-4 transition-all duration-500 rounded-2xl border flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20",
            scrolled
              ? "bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-lg"
              : "bg-transparent border-transparent"
          )}
        >
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors group"
          >
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="bg-emerald-500/10 dark:bg-emerald-400/10 p-2 rounded-xl"
            >
              <ShieldCheck className="h-8 w-8" />
            </motion.div>
            <span className="font-bold text-2xl tracking-tight text-slate-800 dark:text-slate-100 hidden sm:block">
              विमा<span className="text-emerald-600 dark:text-emerald-400">मित्र</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 p-1 bg-white/5 dark:bg-black/5 rounded-full border border-white/10 dark:border-white/5 backdrop-blur-sm">
            <NavLink to="/" label="मुख्यपृष्ठ" />
            <NavLink to="/health" label="आरोग्य" />
            <NavLink to="/term" label="जीवन" />
            <NavLink to="/car" label="वाहन" />
            <NavLink to="/contact" label="संपर्क" />
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-5 py-2.5 rounded-full hover:shadow-lg hover:shadow-emerald-500/30 transition-all font-semibold text-sm border border-emerald-400/20"
            >
              <Phone className="h-4 w-4" />
              <span>98765 43210</span>
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-4 md:hidden">
            <ThemeToggle />
            <button
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100/50 dark:bg-slate-800/50 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/50 focus:outline-none transition-colors backdrop-blur-sm"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl md:hidden pt-32 px-6"
          >
            <div className="flex flex-col space-y-4 max-w-sm mx-auto">
               <MobileNavLink to="/" label="मुख्यपृष्ठ (Home)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/health" label="आरोग्य विमा (Health)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/term" label="जीवन विमा (Term)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/car" label="वाहन विमा (Car)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/contact" label="संपर्क (Contact)" onClick={() => setIsOpen(false)} />

               <div className="pt-6 border-t border-slate-200 dark:border-slate-800 mt-6">
                 <motion.a
                   href="tel:+919876543210"
                   whileTap={{ scale: 0.98 }}
                   className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-4 rounded-xl font-bold shadow-lg"
                 >
                   <Phone className="h-5 w-5" />
                   <span>Call 98765 43210</span>
                 </motion.a>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link 
      to={to} 
      className="relative px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium transition-all text-sm group overflow-hidden"
    >
      <span className="relative z-10">{label}</span>
      <span className="absolute inset-0 bg-white dark:bg-white/10 opacity-0 group-hover:opacity-100 rounded-full transition-opacity duration-300"></span>
    </Link>
  );
}

function MobileNavLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      className="block px-6 py-4 rounded-2xl text-lg font-bold text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-900/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 border border-transparent hover:border-emerald-500/30 transition-all shadow-sm"
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
