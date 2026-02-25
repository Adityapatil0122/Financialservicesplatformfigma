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
          ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg shadow-sm border-b border-slate-200/50 dark:border-slate-800/50"
          : "bg-transparent py-2"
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
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
              Insurance<span className="text-emerald-600 dark:text-emerald-500">Majha</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink to="/" label="मुख्यपृष्ठ" />
            <NavLink to="/health" label="आरोग्य" />
            <NavLink to="/term" label="जीवन" />
            <NavLink to="/car" label="वाहन" />
            <NavLink to="/contact" label="संपर्क" />
            
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-slate-200 dark:border-slate-800">
              <ThemeToggle />
              <motion.a 
                href="tel:+919970753038"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-emerald-600 dark:bg-emerald-500 text-white px-5 py-2.5 rounded-full hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-all font-semibold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40"
              >
                <Phone className="h-4 w-4" />
                <span>99707 53038</span>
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
            className="md:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
               <MobileNavLink to="/" label="मुख्यपृष्ठ (Home)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/health" label="आरोग्य विमा (Health)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/term" label="जीवन विमा (Term)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/car" label="वाहन विमा (Car)" onClick={() => setIsOpen(false)} />
               <MobileNavLink to="/contact" label="संपर्क (Contact)" onClick={() => setIsOpen(false)} />
               <motion.a 
                 href="tel:+919970753038"
                 whileTap={{ scale: 0.98 }}
                 className="flex items-center justify-center gap-2 w-full text-center mt-6 bg-emerald-600 dark:bg-emerald-500 text-white px-4 py-3 rounded-xl font-bold hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20"
               >
                 <Phone className="h-4 w-4" /> Call 99707 53038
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
      className="relative text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors text-sm uppercase tracking-wide group py-2"
    >
      {label}
      <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-emerald-600 dark:bg-emerald-400 transition-all duration-300 ease-out group-hover:w-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
    </Link>
  );
}

function MobileNavLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/50"
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
