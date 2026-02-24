import { Link } from "react-router";
import { Car, Wrench, AlertTriangle, BatteryCharging, ShieldCheck, ArrowRight, Zap } from "lucide-react";
import { motion } from "motion/react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function CarInsurance() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-amber-50 dark:bg-amber-950/20 py-16 lg:py-24 overflow-hidden">
        <div className="absolute top-20 right-20 w-80 h-80 bg-amber-200 dark:bg-amber-900/30 rounded-full blur-3xl opacity-50"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300 text-sm font-bold tracking-wide uppercase mb-4">
                <Car className="h-4 w-4 mr-2" /> Car Insurance
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                वाहन विमा <br/>
                <span className="text-amber-600 dark:text-amber-500">(Car Insurance)</span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                अपघात, चोरी आणि नुकसानीपासून आपल्या वाहनाचे संरक्षण करा. थर्ड पार्टी आणि कॉम्प्रिहेन्सिव्ह प्लॅन्स उपलब्ध. 24x7 रोडसाईड असिस्टन्स.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg shadow-lg hover:shadow-amber-500/30 transition-all"
                  >
                    कोट मिळवा (Get Quote)
                  </motion.button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
               <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
                 <img 
                   src="https://images.unsplash.com/photo-1761884344185-68ad639c9d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYXIlMjBvbiUyMHJvYWQlMjBpbmRpYSUyMHNjZW5pY3xlbnwxfHx8fDE3NzE5MTAwODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                   alt="Car on Road" 
                   className="w-full h-auto object-cover transform hover:scale-110 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-xl shadow-lg flex items-center gap-4">
                      <div className="bg-amber-100 dark:bg-amber-900/50 p-3 rounded-full text-amber-600 dark:text-amber-400">
                        <Zap className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">जलद क्लेम प्रोसेस</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">व्हिडिओ अपलोड करून क्लेम करा</p>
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
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">वाहन विम्याचे फायदे</h2>
            <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full"></div>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <BenefitCard 
              icon={<Wrench className="h-8 w-8 text-amber-600 dark:text-amber-400" />}
              title="कॅशलेस गॅरेज नेटवर्क"
              desc="हजारोंच्या संख्येने गॅरेज नेटवर्क, जिथे तुम्हाला पैशांची चिंता करण्याची गरज नाही."
              delay={0.1}
            />
            <BenefitCard 
              icon={<AlertTriangle className="h-8 w-8 text-amber-600 dark:text-amber-400" />}
              title="अपघात संरक्षण"
              desc="स्वतःच्या आणि दुसऱ्याच्या वाहनाच्या नुकसानीची भरपाई."
              delay={0.2}
            />
            <BenefitCard 
              icon={<BatteryCharging className="h-8 w-8 text-amber-600 dark:text-amber-400" />}
              title="रोडसाईड असिस्टन्स (RSA)"
              desc="वाहन बंद पडल्यास २४ तास मदतीची सोय."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Plan Types */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12"
          >
            विम्याचे प्रकार
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               whileHover={{ y: -5 }}
               className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md hover:shadow-xl border-t-4 border-amber-500 dark:border-amber-400 transition-all"
             >
               <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">थर्ड पार्टी इन्शुरन्स (Third Party)</h3>
               <p className="text-slate-600 dark:text-slate-300 mb-6">हा कायद्याने बंधनकारक आहे. यात तुमच्या वाहनाचे नुकसान भरून मिळत नाही, फक्त दुसऱ्या व्यक्तीचे किंवा वाहनाचे नुकसान भरून मिळते.</p>
               <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                 <li className="flex gap-2 items-center"><ShieldCheck className="w-5 h-5 text-emerald-500"/> स्वस्त प्रीमियम</li>
                 <li className="flex gap-2 items-center"><ShieldCheck className="w-5 h-5 text-emerald-500"/> कायदेशीर संरक्षण</li>
                 <li className="flex gap-2 items-center text-slate-400"><Wrench className="w-5 h-5"/> स्वतःच्या वाहनाचे संरक्षण नाही</li>
               </ul>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               whileHover={{ y: -5 }}
               className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md hover:shadow-xl border-t-4 border-emerald-500 dark:border-emerald-400 transition-all relative overflow-hidden"
             >
               <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Recommended</div>
               <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">कॉम्प्रीहेन्सिव्ह इन्शुरन्स (Comprehensive)</h3>
               <p className="text-slate-600 dark:text-slate-300 mb-6">यात तुमच्या स्वतःच्या आणि दुसऱ्याच्या वाहनाचे नुकसान भरून मिळते. तसेच चोरी, आग आणि नैसर्गिक आपत्ती कव्हर होतात.</p>
               <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                 <li className="flex gap-2 items-center"><ShieldCheck className="w-5 h-5 text-emerald-500"/> पूर्ण संरक्षण</li>
                 <li className="flex gap-2 items-center"><ShieldCheck className="w-5 h-5 text-emerald-500"/> ऍड-ऑन कव्हर्स उपलब्ध (Zero Dep, Engine Protect)</li>
                 <li className="flex gap-2 items-center"><ShieldCheck className="w-5 h-5 text-emerald-500"/> चोरी आणि नैसर्गिक आपत्ती कव्हर</li>
               </ul>
             </motion.div>
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold shadow-lg hover:shadow-xl transition-all"
              >
                आत्ताच विमा काढा <ArrowRight className="ml-2 h-5 w-5" />
              </motion.button>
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
      className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-amber-200 dark:hover:border-amber-900 hover:shadow-lg dark:hover:shadow-amber-900/20 transition-all group"
    >
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl w-fit mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
    </motion.div>
  )
}
