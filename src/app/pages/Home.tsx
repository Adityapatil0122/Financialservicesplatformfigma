import { Link } from "react-router";
import { ArrowRight, Shield, Heart, Car, CheckCircle, Users, Clock, Award, Star, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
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
    <div className="overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Modern Gradient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100 via-slate-50 to-white dark:from-emerald-950/30 dark:via-slate-950 dark:to-slate-950 -z-10"></div>

        {/* Animated Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
          <motion.div 
            animate={{ 
              x: [0, 50, 0],
              y: [0, -30, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-300/30 dark:bg-emerald-600/10 rounded-full blur-[100px]"
          />
          <motion.div 
            animate={{ 
              x: [0, -40, 0],
              y: [0, 40, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-blue-300/30 dark:bg-blue-600/10 rounded-full blur-[120px]"
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100/50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm font-semibold mb-8 backdrop-blur-sm">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 mr-2.5 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
                Insurance सोबत एक विश्वासाचं नातं
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-8 tracking-tight">
                Simplicity and <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">
                  Trust
                </span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed max-w-lg font-medium">
                Insurance क्षेत्रात परिवर्तन आणण्याची आवश्यकता आहे, आणि हे परिवर्तन पारदर्शकता आणि विश्वासावर आधारित असावं.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/contact">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-lg shadow-xl shadow-emerald-500/20 transition-all border border-emerald-500/20"
                  >
                    कोट मिळवा (Get Quote)
                  </motion.button>
                </Link>
                <Link to="/health">
                  <motion.button 
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 backdrop-blur-sm text-slate-700 dark:text-slate-200 font-bold text-lg hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all shadow-lg shadow-slate-200/20 dark:shadow-black/20"
                  >
                    अधिक माहिती
                  </motion.button>
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-8">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-900 overflow-hidden">
                       <img src={`https://randomuser.me/api/portraits/men/${i*10}.jpg`} alt="User" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">10k+</span> आनंदी ग्राहक
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, type: "spring" }}
              className="lg:w-1/2 relative perspective-1000"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800 group">
                 <img 
                   src="https://images.unsplash.com/photo-1580471260026-2a8acbc7c7a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIYXBweSUyMEluZGlhbiUyMEZhbWlseSUyMFBvcnRyYWl0fGVufDF8fHx8MTc3MTkxMDE0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                   alt="Happy Indian Family" 
                   className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-in-out"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                 {/* Floating Card */}
                 <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-8 left-8 right-8"
                 >
                    <div className="bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-xl">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-emerald-500 rounded-xl text-white shadow-lg shadow-emerald-500/30">
                          <Shield className="h-6 w-6" />
                        </div>
                        <div>
                           <p className="text-lg font-bold text-white mb-1">"Insurance Majha मुळे आमचे भविष्य सुरक्षित आहे."</p>
                           <p className="text-sm text-slate-300">- पाटील कुटुंब, पुणे</p>
                        </div>
                      </div>
                    </div>
                 </motion.div>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-700 hidden sm:block z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-rose-100 dark:bg-rose-900/30 p-3 rounded-2xl text-rose-500">
                    <Heart className="h-8 w-8 fill-rose-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Health First</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">100% Care</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 -z-20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-emerald-500 uppercase bg-emerald-100/50 dark:bg-emerald-900/20 rounded-full border border-emerald-200 dark:border-emerald-800">
              Our Services
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">आमच्या सेवा (Our Services)</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">आम्ही तुमच्या सर्व गरजांसाठी सर्वोत्तम आणि परवडणाऱ्या विमा योजना पुरवतो.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            <ServiceCard 
              to="/health"
              icon={<Heart className="h-8 w-8 text-white" />}
              title="आरोग्य विमा"
              subtitle="Health Insurance"
              description="आजारी पडणं अनपेक्षित असतं, उपचारांचा खर्च कसा सांभाळणार?"
              color="rose"
              gradient="from-rose-500 to-pink-600"
            />
            <ServiceCard 
              to="/term"
              icon={<Shield className="h-8 w-8 text-white" />}
              title="जीवन विमा"
              subtitle="Term Insurance"
              description="आयुष्य अनिश्चित असतं, तुमचं कुटुंब सुरक्षित कसं ठेवणार?"
              color="blue"
              gradient="from-blue-500 to-indigo-600"
            />
            <ServiceCard 
              to="/car"
              icon={<Car className="h-8 w-8 text-white" />}
              title="वाहन विमा"
              subtitle="Car Insurance"
              description="अपघात कधीही होऊ शकतो, तुमचं वाहन सुरक्षित कसं ठेवणार?"
              color="amber"
              gradient="from-amber-500 to-orange-600"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-white dark:bg-slate-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#4b5563_1px,transparent_1px)] [background-size:20px_20px]"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
             <motion.div
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative"
             >
               <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-teal-500 rounded-[2rem] transform rotate-3 scale-105 opacity-20 blur-lg"></div>
               <img
                  src="https://images.unsplash.com/photo-1667382137969-a11fd256717d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDdXN0b21lciUyMHN1cHBvcnQlMjBzbWlsaW5nJTIwaW5kaWFuJTIwd29tYW58ZW58MXx8fHwxNzcxOTEwMDgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Customer Support"
                  className="relative rounded-[2rem] shadow-2xl w-full border-4 border-white dark:border-slate-800"
               />

               <div className="absolute -bottom-10 -right-10 bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-xl border border-slate-100 dark:border-slate-700 max-w-xs hidden md:block">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-600">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-lg">24/7 Support</p>
                      <p className="text-xs text-slate-500">Always here for you</p>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">आम्ही कधीही, कुठेही तुमच्या मदतीसाठी तयार आहोत.</p>
               </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="mt-16 lg:mt-0"
             >
               <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-10">Insurance Majha का निवडावे?</h2>
               <div className="space-y-8">
                 <FeatureItem 
                   title="तुमची काळजी, आमची प्राथमिकता"
                   desc="तुमच्या कुटुंबाच्या आणि भविष्यातील सुरक्षेसाठी, आम्ही सर्वोत्तम इन्शुरन्स योजनांची माहिती प्रदान करतो."
                   icon={<Heart className="w-6 h-6" />}
                   delay={0.1}
                 />
                 <FeatureItem 
                   title="विश्वासार्ह तज्ञ मार्गदर्शन"
                   desc="आमच्या तज्ञ टीमच्या मदतीने तुम्हाला योग्य निर्णय घेण्यास मदत मिळेल."
                   icon={<ShieldCheck className="w-6 h-6" />}
                   delay={0.2}
                 />
                 <FeatureItem 
                   title="सर्व प्रकारचे इन्शुरन्स"
                   desc="तुमच्या गरजेनुसार सर्व प्रकारच्या इन्शुरन्स योजना उपलब्ध."
                   icon={<CheckCircle className="w-6 h-6" />}
                   delay={0.3}
                 />
               </div>
             </motion.div>
           </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-600 dark:bg-emerald-900">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-8 tracking-tight">
              तुमचे भविष्य सुरक्षित करण्यास तयार आहात?
            </h2>
            <p className="text-emerald-100 text-xl mb-12 max-w-2xl mx-auto font-medium">
              Insurance विषयी अधिक माहिती साठी आजच आम्हाला संपर्क करा.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-emerald-600 font-bold py-5 px-12 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.3)] transition-all text-lg"
              >
                संपर्क साधा (Contact Us)
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ to, icon, title, subtitle, description, color, gradient }: any) {
  const borderClasses = {
    rose: "hover:border-rose-200 dark:hover:border-rose-800",
    blue: "hover:border-blue-200 dark:hover:border-blue-800",
    amber: "hover:border-amber-200 dark:hover:border-amber-800",
  };

  const textClasses = {
    rose: "group-hover:text-rose-600 dark:group-hover:text-rose-400",
    blue: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
    amber: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
  };

  const shadowClasses = {
    rose: "shadow-rose-500/30",
    blue: "shadow-blue-500/30",
    amber: "shadow-amber-500/30",
  };

  return (
    <motion.div variants={fadeIn} className="h-full">
      <Link to={to} className={`block h-full group relative bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 dark:border-slate-800 hover:-translate-y-2 ${borderClasses[color as keyof typeof borderClasses] || ""}`}>
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-5 rounded-bl-[100px] rounded-tr-[2rem] transition-opacity group-hover:opacity-10`}></div>

        <div className={`mb-8 w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${gradient} shadow-lg ${shadowClasses[color as keyof typeof shadowClasses]} group-hover:scale-110 transition-transform duration-500`}>
          {icon}
        </div>

        <h3 className={`text-2xl font-bold text-slate-900 dark:text-white mb-2 transition-colors ${textClasses[color as keyof typeof textClasses]}`}>{title}</h3>
        <p className={`text-xs font-bold mb-4 uppercase tracking-widest text-slate-400`}>{subtitle}</p>
        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed font-medium">{description}</p>

        <div className={`inline-flex items-center font-bold text-sm ${textClasses[color as keyof typeof textClasses]} opacity-80 group-hover:opacity-100 group-hover:translate-x-2 transition-all`}>
          अधिक वाचा <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </Link>
    </motion.div>
  )
}

function FeatureItem({ title, desc, icon, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex gap-6 p-6 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800"
    >
      <div className="flex-shrink-0">
        <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 shadow-sm">
          {icon}
        </div>
      </div>
      <div>
        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h4>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}
