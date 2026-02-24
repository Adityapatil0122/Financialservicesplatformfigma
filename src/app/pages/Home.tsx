import { Link } from "react-router";
import { ArrowRight, Shield, Heart, Car, CheckCircle, Users, Clock, Award } from "lucide-react";
import { motion } from "motion/react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-emerald-50 dark:bg-slate-900 pt-10 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              y: [0, -20, 0], 
              opacity: [0.3, 0.5, 0.3] 
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-emerald-200 dark:bg-emerald-900/20 rounded-full blur-3xl opacity-30" 
          />
          <motion.div 
            animate={{ 
              y: [0, 30, 0], 
              opacity: [0.2, 0.4, 0.2] 
            }}
            transition={{ 
              duration: 7, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1 
            }}
            className="absolute top-40 -left-20 w-72 h-72 bg-blue-200 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" 
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-sm font-medium mb-6">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                विश्वसनीय विमा भागीदार
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                तुमच्या कुटुंबाचे भविष्य <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">
                  सुरक्षित करा
                </span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-lg">
                आरोग्य, जीवन आणि वाहन विम्यासाठी एकच विश्वासार्ह ठिकाण. 
                सोपी प्रक्रिया, जलद क्लेम सेटलमेंट आणि तुमच्या भाषेत मदत.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow-lg hover:shadow-emerald-500/30 transition-all"
                  >
                    कोट मिळवा (Get Quote)
                  </motion.button>
                </Link>
                <Link to="/health">
                  <motion.button 
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-lg hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all bg-white dark:bg-slate-800"
                  >
                    अधिक माहिती
                  </motion.button>
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">10k+</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">आनंदी ग्राहक</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">24/7</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">ग्राहक सेवा</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
                 <img 
                   src="https://images.unsplash.com/photo-1580471260026-2a8acbc7c7a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIYXBweSUyMEluZGlhbiUyMEZhbWlseSUyMFBvcnRyYWl0fGVufDF8fHx8MTc3MTkxMDE0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                   alt="Happy Indian Family" 
                   className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">"विमामित्र मुळे आमचे भविष्य सुरक्षित आहे."</p>
                      <div className="flex items-center mt-2">
                        <div className="flex text-amber-400">
                          {[1,2,3,4,5].map(i => <Award key={i} className="h-3 w-3 fill-current" />)}
                        </div>
                        <span className="text-xs ml-2 text-slate-500">- पाटील कुटुंब</span>
                      </div>
                    </div>
                 </div>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 hidden sm:block"
              >
                <Shield className="h-8 w-8 text-emerald-500" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 hidden sm:block"
              >
                <Heart className="h-8 w-8 text-rose-500" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">आमच्या सेवा (Our Services)</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">आम्ही तुमच्या सर्व गरजांसाठी सर्वोत्तम विमा योजना पुरवतो.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <ServiceCard 
              to="/health"
              icon={<Heart className="h-10 w-10 text-rose-500" />}
              title="आरोग्य विमा"
              subtitle="Health Insurance"
              description="कॅशलेस हॉस्पिटलायझेशन आणि सर्व आजारांचे कव्हरेज. तुमच्या आरोग्याची काळजी."
              color="rose"
            />
            <ServiceCard 
              to="/term"
              icon={<Shield className="h-10 w-10 text-blue-500" />}
              title="जीवन विमा"
              subtitle="Term Insurance"
              description="तुमच्या पश्चात तुमच्या कुटुंबाची आर्थिक सुरक्षा. कमी हप्त्यात जास्त कव्हर."
              color="blue"
            />
            <ServiceCard 
              to="/car"
              icon={<Car className="h-10 w-10 text-amber-500" />}
              title="वाहन विमा"
              subtitle="Car Insurance"
              description="अपघात, चोरी आणि नुकसानीपासून संरक्षण. थर्ड पार्टी आणि कॉम्प्रिहेन्सिव्ह प्लॅन्स."
              color="amber"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
             <motion.div
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
             >
               <div className="relative">
                  <div className="absolute inset-0 bg-emerald-600 rounded-lg transform translate-x-4 translate-y-4"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1667382137969-a11fd256717d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDdXN0b21lciUyMHN1cHBvcnQlMjBzbWlsaW5nJTIwaW5kaWFuJTIwd29tYW58ZW58MXx8fHwxNzcxOTEwMDgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                    alt="Customer Support" 
                    className="relative rounded-lg shadow-xl w-full"
                  />
               </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="mt-12 lg:mt-0"
             >
               <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8">विमामित्र का निवडावे?</h2>
               <div className="space-y-8">
                 <FeatureItem 
                   title="विश्वासार्ह सल्ला (Trusted Advice)" 
                   desc="आम्ही तुम्हाला फक्त पॉलिसी विकत नाही, तर योग्य सल्ला देतो."
                   delay={0.1}
                 />
                 <FeatureItem 
                   title="सुलभ क्लेम प्रोसेस (Easy Claims)" 
                   desc="संकटाच्या वेळी आम्ही तुमच्या पाठीशी उभे राहतो."
                   delay={0.2}
                 />
                 <FeatureItem 
                   title="मराठीत संवाद (Support in Marathi)" 
                   desc="भाषेची अडचण नको, तुमच्या हक्काच्या माणसांशी बोला."
                   delay={0.3}
                 />
               </div>
             </motion.div>
           </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-emerald-600 dark:bg-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-dots"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-white mb-6"
          >
            तुमचे भविष्य सुरक्षित करण्यास तयार आहात?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto"
          >
            आजच आमच्याशी संपर्क साधा आणि तुमच्या गरजांनुसार सर्वोत्तम विमा योजना मिळवा.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact" className="inline-block bg-white text-emerald-600 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl hover:bg-emerald-50 transition-all transform hover:scale-105">
              संपर्क साधा
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ to, icon, title, subtitle, description, color }: any) {
  const colorClasses = {
    rose: "group-hover:text-rose-600 dark:group-hover:text-rose-400 group-hover:border-rose-200 dark:group-hover:border-rose-800",
    blue: "group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:border-blue-200 dark:group-hover:border-blue-800",
    amber: "group-hover:text-amber-600 dark:group-hover:text-amber-400 group-hover:border-amber-200 dark:group-hover:border-amber-800",
  };

  return (
    <motion.div variants={fadeIn}>
      <Link to={to} className={`block h-full group bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700 ${colorClasses[color as keyof typeof colorClasses] || ""}`}>
        <div className="mb-6 bg-slate-50 dark:bg-slate-700/50 w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 transition-colors">{title}</h3>
        <p className={`text-sm font-medium mb-4 uppercase tracking-wide text-slate-500 dark:text-slate-400`}>{subtitle}</p>
        <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">{description}</p>
        <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-semibold group-hover:translate-x-2 transition-transform">
          अधिक वाचा <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </Link>
    </motion.div>
  )
}

function FeatureItem({ title, desc, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex gap-4 group"
    >
      <div className="flex-shrink-0">
        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
          <CheckCircle className="h-6 w-6" />
        </div>
      </div>
      <div>
        <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{title}</h4>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{desc}</p>
      </div>
    </motion.div>
  )
}
