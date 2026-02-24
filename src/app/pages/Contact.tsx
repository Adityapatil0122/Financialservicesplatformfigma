import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Send, Loader2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
// @ts-ignore
import { projectId, publicAnonKey } from "/utils/supabase/info";

export default function Contact() {
  const { register, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-f6a873c0/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to submit");

      toast.success("तुमची माहिती मिळाली आहे! आम्ही लवकरच संपर्क करू.");
      reset();
    } catch (error) {
      console.error(error);
      toast.error("माहिती पाठवण्यात त्रुटी आली. कृपया पुन्हा प्रयत्न करा.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">आमच्याशी संपर्क साधा</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            विम्याबद्दल अधिक माहिती हवी आहे? खालील फॉर्म भरा आणि आम्ही तुम्हाला मदत करू.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-emerald-700 dark:bg-emerald-900 rounded-3xl p-10 text-white flex flex-col justify-between shadow-xl relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-teal-500 rounded-full blur-3xl opacity-20"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-8">संपर्क माहिती</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-5 group">
                  <div className="bg-emerald-600/50 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <Phone className="h-6 w-6 text-emerald-100" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">फोन</h3>
                    <a href="tel:+919876543210" className="text-emerald-100 hover:text-white transition-colors block text-lg">+91 98765 43210</a>
                    <p className="text-emerald-200/70 text-sm mt-1">सोम-शनि: सकाळी ९ ते सायं ६</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-5 group">
                  <div className="bg-emerald-600/50 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <Mail className="h-6 w-6 text-emerald-100" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">ईमेल</h3>
                    <a href="mailto:info@vimamitra.com" className="text-emerald-100 hover:text-white transition-colors block text-lg">info@vimamitra.com</a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-5 group">
                  <div className="bg-emerald-600/50 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <MapPin className="h-6 w-6 text-emerald-100" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">पत्ता</h3>
                    <p className="text-emerald-100 leading-relaxed">
                      १२३, शिवाजी नगर,<br/>
                      पुणे - ४११००५,<br/>
                      महाराष्ट्र, भारत
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 relative z-10">
               <div className="bg-emerald-800/50 dark:bg-emerald-950/30 p-6 rounded-xl border border-emerald-600/30 backdrop-blur-sm">
                 <p className="text-emerald-100 italic font-medium text-center">
                   "विमा हा केवळ खर्च नाही, तर ती तुमच्या आणि तुमच्या कुटुंबाच्या उज्ज्वल भविष्याची गुंतवणूक आहे."
                 </p>
               </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 dark:border-slate-700"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">चौकशी फॉर्म</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8">खालील माहिती भरा (Fill the details below)</p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">पूर्ण नाव (Full Name)</label>
                <input 
                  {...register("name", { required: true })}
                  type="text" 
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 px-5 py-3 border transition-all outline-none focus:shadow-emerald-500/10 dark:text-white"
                  placeholder="उदा. अमित पाटील"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">मोबाईल नंबर</label>
                  <input 
                    {...register("phone", { required: true })}
                    type="tel" 
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 px-5 py-3 border transition-all outline-none focus:shadow-emerald-500/10 dark:text-white"
                    placeholder="9876543210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">ईमेल (Optional)</label>
                  <input 
                    {...register("email")}
                    type="email" 
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 px-5 py-3 border transition-all outline-none focus:shadow-emerald-500/10 dark:text-white"
                    placeholder="amit@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">कशासाठी चौकशी करायची आहे?</label>
                <div className="relative">
                  <select 
                    {...register("service", { required: true })}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 px-5 py-3 border appearance-none transition-all outline-none focus:shadow-emerald-500/10 dark:text-white"
                  >
                    <option value="">निवडा (Select)</option>
                    <option value="health">आरोग्य विमा (Health Insurance)</option>
                    <option value="term">जीवन विमा (Term Insurance)</option>
                    <option value="car">वाहन विमा (Car Insurance)</option>
                    <option value="other">इतर (Other)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">तुमचा प्रश्न / संदेश</label>
                <textarea 
                  {...register("message")}
                  rows={4}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 px-5 py-3 border transition-all outline-none focus:shadow-emerald-500/10 dark:text-white resize-none"
                  placeholder="तुम्हाला काय विचारायचे आहे..."
                ></textarea>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-emerald-500/30 disabled:opacity-70 disabled:cursor-not-allowed disabled:shadow-none"
              >
                {isSubmitting ? <Loader2 className="animate-spin h-6 w-6" /> : (
                  <>
                    पाठवा (Submit) <Send className="ml-2 h-5 w-5" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
