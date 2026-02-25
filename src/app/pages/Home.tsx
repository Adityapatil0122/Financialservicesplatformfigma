import { Link } from "react-router";
import { ArrowRight, Shield, Heart, Car, CheckCircle, Users, Clock, Award, Star, Zap } from "lucide-react";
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
    <div className="overflow-hidden bg-[#0f172a] text-slate-100 font-sans selection:bg-emerald-500/30">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/20 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-blue-500/20 rounded-full blur-[100px] animate-pulse delay-2000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-emerald-300 text-sm font-medium mb-8">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]"></span>
                विश्वसनीय विमा भागीदार
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
                तुमच्या कुटुंबाचे भविष्य <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 filter drop-shadow-lg">
                  सुरक्षित करा
                </span>
              </h1>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-lg font-light">
                आरोग्य, जीवन आणि वाहन विम्यासाठी एकच विश्वासार्ह ठिकाण. 
                सोपी प्रक्रिया, जलद क्लेम सेटलमेंट आणि तुमच्या भाषेत मदत.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/contact" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-bold text-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all border border-emerald-400/20"
                  >
                    कोट मिळवा (Get Quote)
                  </motion.button>
                </Link>
                <Link to="/health" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-8 py-4 rounded-xl border border-white/20 text-white font-bold text-lg hover:border-emerald-400/50 hover:text-emerald-300 transition-all bg-white/5 backdrop-blur-sm"
                  >
                    अधिक माहिती
                  </motion.button>
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-emerald-500/30 transition-colors">
                    <Users className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">10k+</p>
                    <p className="text-sm text-slate-400">आनंदी ग्राहक</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-blue-500/30 transition-colors">
                    <Clock className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">24/7</p>
                    <p className="text-sm text-slate-400">ग्राहक सेवा</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative perspective-1000"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 glass-card transform rotate-y-12 hover:rotate-y-0 transition-transform duration-700 ease-out">
                 <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-blue-500/10 mix-blend-overlay z-10 pointer-events-none"></div>
                 <img 
                   src="https://images.unsplash.com/photo-1580471260026-2a8acbc7c7a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIYXBweSUyMEluZGlhbiUyMEZhbWlseSUyMFBvcnRyYWl0fGVufDF8fHx8MTc3MTkxMDE0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                   alt="Happy Indian Family" 
                   className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80 z-10"></div>
                 <div className="absolute bottom-8 left-8 right-8 z-20">
                    <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-lg">
                      <p className="text-base font-semibold text-white italic">"विमामित्र मुळे आमचे भविष्य सुरक्षित आहे."</p>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex text-amber-400 space-x-1">
                          {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                        </div>
                        <span className="text-sm font-medium text-slate-300">- पाटील कुटुंब</span>
                      </div>
                    </div>
                 </div>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 bg-white/10 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/20 hidden sm:block z-30"
              >
                <Shield className="h-10 w-10 text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 bg-white/10 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/20 hidden sm:block z-30"
              >
                <Heart className="h-10 w-10 text-rose-400 drop-shadow-[0_0_10px_rgba(251,113,133,0.5)]" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="text-emerald-400 font-bold tracking-wider uppercase text-sm mb-2 block">Our Expertise</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">आमच्या <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">सेवा</span></h2>
            <p className="text-xl text-slate-400 font-light">आम्ही तुमच्या सर्व गरजांसाठी सर्वोत्तम विमा योजना पुरवतो.</p>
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
              icon={<Heart className="h-10 w-10 text-rose-400" />}
              title="आरोग्य विमा"
              subtitle="Health Insurance"
              description="कॅशलेस हॉस्पिटलायझेशन आणि सर्व आजारांचे कव्हरेज. तुमच्या आरोग्याची काळजी."
              color="rose"
            />
            <ServiceCard 
              to="/term"
              icon={<Shield className="h-10 w-10 text-blue-400" />}
              title="जीवन विमा"
              subtitle="Term Insurance"
              description="तुमच्या पश्चात तुमच्या कुटुंबाची आर्थिक सुरक्षा. कमी हप्त्यात जास्त कव्हर."
              color="blue"
            />
            <ServiceCard 
              to="/car"
              icon={<Car className="h-10 w-10 text-amber-400" />}
              title="वाहन विमा"
              subtitle="Car Insurance"
              description="अपघात, चोरी आणि नुकसानीपासून संरक्षण. थर्ड पार्टी आणि कॉम्प्रिहेन्सिव्ह प्लॅन्स."
              color="amber"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/50 skew-y-3 transform origin-bottom-right"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
             <motion.div
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
             >
               <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-2xl transform translate-x-4 translate-y-4 opacity-50 blur-lg group-hover:opacity-75 transition-opacity duration-500"></div>
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 glass-card">
                    <img
                      src="https://images.unsplash.com/photo-1667382137969-a11fd256717d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDdXN0b21lciUyMHN1cHBvcnQlMjBzbWlsaW5nJTIwaW5kaWFuJTIwd29tYW58ZW58MXx8fHwxNzcxOTEwMDgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Customer Support"
                      className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-60"></div>
                  </div>
               </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="mt-16 lg:mt-0"
             >
               <div className="inline-block p-2 rounded-lg bg-emerald-500/10 mb-4">
                 <Award className="h-6 w-6 text-emerald-400" />
               </div>
               <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 leading-tight">विमामित्र का <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">निवडावे?</span></h2>
               <div className="space-y-6">
                 <FeatureItem 
                   title="विश्वासार्ह सल्ला (Trusted Advice)" 
                   desc="आम्ही तुम्हाला फक्त पॉलिसी विकत नाही, तर योग्य सल्ला देतो."
                   delay={0.1}
                   icon={<Shield className="h-5 w-5" />}
                 />
                 <FeatureItem 
                   title="सुलभ क्लेम प्रोसेस (Easy Claims)" 
                   desc="संकटाच्या वेळी आम्ही तुमच्या पाठीशी उभे राहतो."
                   delay={0.2}
                   icon={<Zap className="h-5 w-5" />}
                 />
                 <FeatureItem 
                   title="मराठीत संवाद (Support in Marathi)" 
                   desc="भाषेची अडचण नको, तुमच्या हक्काच्या माणसांशी बोला."
                   delay={0.3}
                   icon={<Users className="h-5 w-5" />}
                 />
               </div>
             </motion.div>
           </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/40 to-slate-900/40 backdrop-blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="max-w-4xl mx-auto glass-card p-12 rounded-[3rem] border border-white/10 bg-white/5 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              तुमचे भविष्य सुरक्षित करण्यास तयार आहात?
            </h2>
            <p className="text-slate-300 text-xl mb-10 max-w-2xl mx-auto font-light">
              आजच आमच्याशी संपर्क साधा आणि तुमच्या गरजांनुसार सर्वोत्तम विमा योजना मिळवा.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 rounded-full bg-emerald-500 text-white font-bold text-lg shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:bg-emerald-400 transition-all"
                >
                  संपर्क साधा
                </motion.button>
              </Link>
              <Link to="/health">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-md"
                >
                  आणखी एक्सप्लोर करा
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ to, icon, title, subtitle, description, color }: any) {
  const colorClasses = {
    rose: "group-hover:border-rose-500/50",
    blue: "group-hover:border-blue-500/50",
    amber: "group-hover:border-amber-500/50",
  };

  const iconBgClasses = {
    rose: "bg-rose-500/20 text-rose-400 group-hover:bg-rose-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(244,63,94,0.4)]",
    blue: "bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]",
    amber: "bg-amber-500/20 text-amber-400 group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]",
  };

  return (
    <motion.div variants={fadeIn} className="h-full">
      <Link to={to} className={`block h-full group relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-8 transition-all hover:-translate-y-2 hover:shadow-2xl hover:bg-white/10 backdrop-blur-sm ${colorClasses[color as keyof typeof colorClasses] || ""}`}>
        <div className={`mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl transition-all duration-300 ${iconBgClasses[color as keyof typeof iconBgClasses]}`}>
          {icon}
        </div>
        <h3 className="text-3xl font-bold text-white mb-2">{title}</h3>
        <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">{subtitle}</p>
        <p className="text-slate-400 mb-8 leading-relaxed font-light text-lg">{description}</p>

        <div className="flex items-center text-emerald-400 font-bold group-hover:translate-x-2 transition-transform">
          अधिक वाचा <ArrowRight className="ml-2 h-5 w-5" />
        </div>

        {/* Gradient Glow Effect */}
        <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-gradient-to-br from-white/5 to-white/0 blur-2xl group-hover:from-emerald-500/20 transition-all duration-500"></div>
      </Link>
    </motion.div>
  )
}

function FeatureItem({ title, desc, delay, icon }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex items-start gap-5 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all backdrop-blur-sm group"
    >
      <div className="flex-shrink-0 mt-1">
        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-500/20 text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-lg shadow-emerald-500/10">
          {icon}
        </div>
      </div>
      <div>
        <h4 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{title}</h4>
        <p className="mt-2 text-slate-400 font-light leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}
