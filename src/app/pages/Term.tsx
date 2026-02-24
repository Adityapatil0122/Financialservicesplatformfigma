import { Link } from "react-router";
import { Check, Shield, TrendingUp, Users, Clock, ArrowRight, HelpCircle } from "lucide-react";
import { motion } from "motion/react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function Term() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-blue-50 dark:bg-blue-950/20 py-16 lg:py-24 overflow-hidden">
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-200 dark:bg-blue-900/30 rounded-full blur-3xl opacity-50"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 text-sm font-bold tracking-wide uppercase mb-4">
                <Shield className="h-4 w-4 mr-2" /> Term Insurance
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                जीवन विमा <br/>
                <span className="text-blue-600 dark:text-blue-500">(Term Insurance)</span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                तुमच्या पश्चात तुमच्या कुटुंबाची आर्थिक सुरक्षा. कमीत कमी हप्त्यात जास्तीत जास्त कव्हर मिळवा. मुलांचे शिक्षण आणि लग्नासाठी तरतूद.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all"
                  >
                    कोट मिळवा (Get Quote)
                  </motion.button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
               <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 transform hover:-rotate-1 transition-transform duration-500">
                 <img 
                   src="https://images.unsplash.com/photo-1664101606938-e664f5852fac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBidXNpbmVzcyUyMG1hbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NzE5MTAwODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                   alt="Secure Future" 
                   className="w-full h-auto object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-xl shadow-lg flex items-center gap-4">
                      <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full text-blue-600 dark:text-blue-400">
                        <TrendingUp className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">कमी हप्ता, मोठे कव्हर</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">आजच गुंतवणूक सुरू करा</p>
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
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">जीवन विम्याचे फायदे</h2>
            <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full"></div>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <BenefitCard 
              icon={<TrendingUp className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
              title="कमी हप्ता (Low Premium)"
              desc="तरुण वयात विमा घेतल्यास अत्यंत कमी हप्त्यात मोठे कव्हर मिळते."
              delay={0.1}
            />
            <BenefitCard 
              icon={<Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
              title="सुरक्षित भविष्य"
              desc="अनपेक्षित घटना घडल्यास कुटुंबाला मोठी आर्थिक मदत."
              delay={0.2}
            />
            <BenefitCard 
              icon={<Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
              title="दीर्घकालीन कव्हर"
              desc="वयाच्या ८५ ते ९९ वर्षांपर्यंत कव्हरेज मिळवा."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12"
          >
            नेहमी विचारले जाणारे प्रश्न (FAQ)
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
             <Accordion type="single" collapsible className="w-full">
              <FAQItem 
                value="item-1"
                question="टर्म इन्शुरन्स म्हणजे काय?"
                answer="टर्म इन्शुरन्स हा शुद्ध जीवन विमा आहे. यात विमाधारकाचा मृत्यू झाल्यास नॉमिनीला विम्याची रक्कम मिळते. हे सर्वात स्वस्त प्रकारचे जीवन विमा संरक्षण आहे."
              />
              <FAQItem 
                value="item-2"
                question="किती कव्हर असावे?"
                answer="साधारणपणे तुमच्या वार्षिक उत्पन्नाच्या १५ ते २० पट कव्हर असावे. तसेच तुमची सध्याची कर्जे आणि भविष्यातील गरजा विचारात घेणे आवश्यक आहे."
              />
              <FAQItem 
                value="item-3"
                question="वैद्यकीय तपासणी आवश्यक आहे का?"
                answer="होय, बहुतेक मोठ्या कव्हरसाठी वैद्यकीय तपासणी आवश्यक असते. हे तुमच्या आरोग्याच्या स्थितीनुसार हप्ता ठरवण्यासाठी मदत करते."
              />
              <FAQItem 
                value="item-4"
                question="क्लेम सेटलमेंट रेशो महत्त्वाचा आहे का?"
                answer="होय, क्लेम सेटलमेंट रेशो म्हणजे कंपनीने किती क्लेम मंजूर केले. हा रेशो जास्त असणे (९५% पेक्षा जास्त) चांगले मानले जाते."
              />
            </Accordion>
          </motion.div>
          
          <div className="mt-10 text-center">
             <Link to="/contact" className="inline-flex items-center text-blue-600 dark:text-blue-400 font-bold hover:text-blue-700 dark:hover:text-blue-300 transition-colors group">
              आणखी प्रश्न आहेत? आमच्याशी बोला <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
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
      className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900 hover:shadow-lg dark:hover:shadow-blue-900/20 transition-all group"
    >
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl w-fit mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
    </motion.div>
  )
}

function FAQItem({ value, question, answer }: any) {
  return (
    <AccordionItem value={value} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 mb-4">
      <AccordionTrigger className="text-left text-lg font-bold text-slate-900 dark:text-white hover:no-underline hover:text-blue-600 dark:hover:text-blue-400">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-slate-600 dark:text-slate-300 text-base pb-4">
        {answer}
      </AccordionContent>
    </AccordionItem>
  )
}
