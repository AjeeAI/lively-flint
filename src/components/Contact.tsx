export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-16 lg:px-24 bg-[#140003]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Side: Contact Info */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">Let's Build the<br/>Future</h2>
          
          <div className="mb-8">
            <h4 className="text-[#FFD167] text-xs font-bold tracking-widest uppercase mb-2">Location</h4>
            <p className="text-white/80">No. 9a, Ferrano Court Estate,<br/>Ifako Bus Stop, Lagos</p>
          </div>

          <div className="flex gap-12">
            <div>
              <h4 className="text-[#FFD167] text-xs font-bold tracking-widest uppercase mb-2">Contact</h4>
              <p className="text-white/80">(+234) 816 513 0473<br/>(+234) 903 089 5625</p>
            </div>
            <div>
              <h4 className="text-[#FFD167] text-xs font-bold tracking-widest uppercase mb-2">Follow</h4>
              <div className="flex gap-4 text-white/80">
                <a href="#" className="hover:text-white">Instagram</a>
                <a href="#" className="hover:text-white">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <form className="flex flex-col gap-8">
          <input 
            type="text" 
            placeholder="FULL NAME" 
            className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder-white/40 focus:outline-none focus:border-[#DB3B53] transition-colors"
          />
          <input 
            type="email" 
            placeholder="EMAIL ADDRESS" 
            className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder-white/40 focus:outline-none focus:border-[#DB3B53] transition-colors"
          />
          <textarea 
            placeholder="PROJECT BRIEF" 
            rows={4}
            className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder-white/40 focus:outline-none focus:border-[#DB3B53] transition-colors resize-none"
          ></textarea>
          
          <button 
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-[#FFD167] to-[#DB3B53] text-[#1C0004] font-bold tracking-wider uppercase text-sm rounded-sm hover:opacity-90 transition-opacity mt-4"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}