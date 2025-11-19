import React from 'react';
import { Mail, Twitter, Instagram } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-cream relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-charcoal/20 to-transparent"></div>
      <div className="absolute -right-20 top-40 w-80 h-80 bg-mint/20 rounded-full blur-[60px]"></div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-7xl mb-6">Let's Create Together</h2>
          <p className="text-charcoal/60 text-lg max-w-lg mx-auto">
            Have a project in mind or just want to say hello? 
            I am currently open for select commissions in Q4 2024.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl border border-charcoal/10 shadow-neobold relative">
           <form className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex flex-col space-y-2">
                 <label htmlFor="name" className="text-sm uppercase tracking-widest font-bold text-charcoal/70">Name</label>
                 <input 
                    type="text" 
                    id="name" 
                    className="bg-cream border border-charcoal/20 rounded-xl p-4 focus:outline-none focus:border-lavender focus:ring-2 focus:ring-lavender/20 transition-all"
                    placeholder="Jane Doe"
                 />
               </div>
               <div className="flex flex-col space-y-2">
                 <label htmlFor="email" className="text-sm uppercase tracking-widest font-bold text-charcoal/70">Email</label>
                 <input 
                    type="email" 
                    id="email" 
                    className="bg-cream border border-charcoal/20 rounded-xl p-4 focus:outline-none focus:border-lavender focus:ring-2 focus:ring-lavender/20 transition-all"
                    placeholder="jane@example.com"
                 />
               </div>
             </div>

             <div className="flex flex-col space-y-2">
               <label htmlFor="message" className="text-sm uppercase tracking-widest font-bold text-charcoal/70">Message</label>
               <textarea 
                  id="message" 
                  rows={4}
                  className="bg-cream border border-charcoal/20 rounded-xl p-4 focus:outline-none focus:border-lavender focus:ring-2 focus:ring-lavender/20 transition-all resize-none"
                  placeholder="Tell me about your vision..."
               ></textarea>
             </div>

             <div className="pt-4 text-center md:text-left">
               <button type="button" className="w-full md:w-auto bg-charcoal text-cream px-10 py-4 rounded-xl font-medium hover:bg-lavender hover:text-charcoal transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
                 Send Message
               </button>
             </div>
           </form>

           {/* Social Links */}
           <div className="mt-12 pt-8 border-t border-charcoal/10 flex justify-center md:justify-start gap-8">
              <a href="#" className="text-charcoal/60 hover:text-charcoal hover:bg-lavender/50 p-2 rounded-full transition-all">
                <Mail size={24} />
              </a>
              <a href="#" className="text-charcoal/60 hover:text-charcoal hover:bg-lavender/50 p-2 rounded-full transition-all">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-charcoal/60 hover:text-charcoal hover:bg-lavender/50 p-2 rounded-full transition-all">
                <Instagram size={24} />
              </a>
           </div>
        </div>
      </div>
    </section>
  );
};