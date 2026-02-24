import { Link } from "react-router";
import { ShieldAlert, Home } from "lucide-react";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-emerald-100 dark:bg-emerald-900/30 p-8 rounded-full mb-8"
      >
        <ShieldAlert className="h-20 w-20 text-emerald-600 dark:text-emerald-400" />
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-6xl font-extrabold text-emerald-600 dark:text-emerald-500"
      >
        404
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-2xl font-bold text-slate-800 dark:text-slate-100"
      >
        Page Not Found
      </motion.p>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-2 text-slate-600 dark:text-slate-400 mb-8"
      >
        तुम्ही शोधत असलेली पेज सापडले नाही.
      </motion.p>
      <Link to="/">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-colors"
        >
          <Home className="mr-2 h-5 w-5" /> मुख्यपृष्ठावर जा (Go Home)
        </motion.button>
      </Link>
    </div>
  );
}
