import React from 'react';

const NewsletterForm = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
    
      <div className="bg-white border border-gray-300 shadow-sm p-8 md:p-12 rounded-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          
          <div>
            <h2 className="text-3xl font-bold text-[#0f1111] mb-2">Get the best Holiday deals!</h2>
            <p className="text-gray-600 mb-6 text-lg">
              Sign up for our newsletter to receive exclusive tech offers and early access to Black Friday sales.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 border border-gray-400 p-3 rounded-sm outline-none focus:ring-1 focus:ring-[#1a9fb4] focus:border-[#1a9fb4]"
                required
              />
              <button className="bg-[#1a9fb4] hover:bg-[#158091] text-white font-bold px-6 py-3 rounded-sm transition-colors uppercase tracking-wider text-sm">
                Subscribe
              </button>
            </form>
            <p className="text-[11px] text-gray-500 mt-3 italic">
              By subscribing, you agree to our Terms of Use and Privacy Policy.
            </p>
          </div>

          
          <div className="bg-gray-50 p-6 border-l-4 border-[#1a9fb4]">
            <h3 className="font-bold text-gray-800 mb-4">Have a question?</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full bg-white border border-gray-300 p-2 text-sm outline-none focus:border-[#1a9fb4]"
              />
              <textarea 
                placeholder="How can we help you today?" 
                rows="3" 
                className="w-full bg-white border border-gray-300 p-2 text-sm outline-none focus:border-[#1a9fb4]"
              ></textarea>
              <button className="w-full bg-[#232f3e] hover:bg-black text-white font-bold py-2 text-sm transition-all">
                Send Message
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NewsletterForm;