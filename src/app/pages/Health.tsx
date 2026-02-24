import { Link } from "react-router";
import { Check, Heart, ShieldPlus, Stethoscope, Banknote, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function Health() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-rose-50 dark:bg-rose-950/20 py-16 lg:py-24 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-rose-200 dark:bg-rose-900/30 rounded-full blur-3xl opacity-50"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-300 text-sm font-bold tracking-wide uppercase mb-4">
                <Heart className="h-4 w-4 mr-2" /> Health Insurance
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                आरोग्य विमा <br/>
                <span className="text-rose-600 dark:text-rose-500">(Health Insurance)</span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                वाढत्या वैद्यकीय खर्चाची चिंता सोडा. तुमच्या कुटुंबाला द्या सर्वोत्तम आरोग्य सुरक्षा. कॅशलेस उपचार आणि करात सवलत.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-lg shadow-lg hover:shadow-rose-500/30 transition-all"
                  >
                    कोट मिळवा (Get Quote)
                  </motion.button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
               <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 transform hover:rotate-2 transition-transform duration-500">
                 <img 
                   src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGRvY3RvciUyMHRlYW18ZW58MXx8fHwxNzcxOTEwMTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                   alt="Medical Team" 
                   className="w-full h-auto object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-xl shadow-lg flex items-center gap-4">
                      <div className="bg-rose-100 dark:bg-rose-900/50 p-3 rounded-full text-rose-600 dark:text-rose-400">
                        <ShieldPlus className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">100% क्लेम सेटलमेंट</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">जलद आणि पारदर्शक प्रक्रिया</p>
                      </div>
                    </div>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">आरोग्य विम्याचे फायदे</h2>
            <div className="h-1 w-20 bg-rose-500 mx-auto rounded-full"></div>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <BenefitCard 
              icon={<Banknote className="h-8 w-8 text-rose-600 dark:text-rose-400" />}
              title="कॅशलेस हॉस्पिटलायझेशन"
              desc="नेटवर्क हॉस्पिटलमध्ये पैशांची चिंता न करता उपचार घ्या."
              delay={0.1}
            />
            <BenefitCard 
              icon={<ShieldPlus className="h-8 w-8 text-rose-600 dark:text-rose-400" />}
              title="कर सवलत (Tax Benefit)"
              desc="कलम 80D अंतर्गत करात सवलत मिळवा."
              delay={0.2}
            />
            <BenefitCard 
              icon={<Stethoscope className="h-8 w-8 text-rose-600 dark:text-rose-400" />}
              title="मोफत आरोग्य तपासणी"
              desc="दरवर्षी मोफत हेल्थ चेकअपची सुविधा."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Plans Table */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12"
          >
            लोकप्रिय प्लॅन्स
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800"
          >
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white dark:bg-slate-800">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-700/50">
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Features</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Silver Plan</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">Gold Plan (Best)</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Platinum Plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <TableRow label="Sum Insured (कव्हर)" v1="₹5 Lakh" v2="₹10 Lakh" v3="₹25 Lakh+" />
                  <TableRow label="Room Rent" v1="Capped" v2="No Limit" v3="No Limit (Suite)" highlight />
                  <TableRow label="Waiting Period" v1="4 Years" v2="2 Years" v3="1 Year" />
                  <TableRow label="Bonus" v1="5%" v2="10%" v3="20%" highlight />
                  <TableRow label="Health Checkup" v1="No" v2="Yes" v3="Yes" />
                </tbody>
              </table>
            </div>
          </motion.div>
          
          <div className="mt-10 text-center">
            <Link to="/contact" className="inline-flex items-center text-rose-600 dark:text-rose-400 font-bold hover:text-rose-700 dark:hover:text-rose-300 transition-colors group">
              अधिक माहितीसाठी संपर्क साधा <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function BenefitCard({ icon, title, desc, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-rose-200 dark:hover:border-rose-900 hover:shadow-lg dark:hover:shadow-rose-900/20 transition-all group"
    >
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl w-fit mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
    </motion.div>
  )
}

function TableRow({ label, v1, v2, v3, highlight }: any) {
  return (
    <tr className={`hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${highlight ? 'bg-slate-50/50 dark:bg-slate-800/50' : ''}`}>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{label}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">{v1}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-rose-600 dark:text-rose-400">{v2}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">{v3}</td>
    </tr>
  )
}
