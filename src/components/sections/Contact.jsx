import React, { useState, useRef } from "react";
import emailjs from "emailjs-com";
import { toast } from "react-hot-toast";
import { 
  FaEnvelope, 
  FaGlobe, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaWhatsapp, 
  FaGithub, 
  FaLinkedin,
  FaPaperPlane,
  FaTerminal
} from "react-icons/fa";

export const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceId = import.meta.env.VITE_SERVICE_ID;
    const templateId = import.meta.env.VITE_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_PUBLIC_KEY;

    // Check if EmailJS keys exist in environment
    if (!serviceId || !templateId || !publicKey) {
      console.warn(
        "EmailJS keys missing in .env. Please configure VITE_SERVICE_ID, VITE_TEMPLATE_ID, and VITE_PUBLIC_KEY."
      );
      
      const mailtoUrl = `mailto:sandunsameera250@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;

      toast(
        (t) => (
          <div className="text-xs font-space py-1">
            <p className="font-bold text-white mb-1">Local Testing Mode</p>
            <p className="text-gray-300 mb-2">
              EmailJS keys not found in local <code className="text-red-400">.env</code> file.
            </p>
            <a
              href={mailtoUrl}
              className="inline-block px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded font-mono uppercase text-[10px] transition-colors"
              onClick={() => toast.dismiss(t.id)}
            >
              Open Email App
            </a>
          </div>
        ),
        { duration: 7000 }
      );

      setIsSubmitting(false);
      return;
    }

    const loadingToast = toast.loading("Sending message...");

    emailjs
      .sendForm(serviceId, templateId, formRef.current || e.target, publicKey)
      .then((res) => {
        console.log("EmailJS Success:", res);
        toast.success("Thank you! Message sent successfully.", { id: loadingToast });
        if (formRef.current) formRef.current.reset();
        setFormData({ name: "", email: "", message: "" });
        setIsSubmitting(false);
      })
      .catch((error) => {
        console.error("EmailJS error details:", error);
        const errorDetail = error?.text || error?.message || (typeof error === "string" ? error : "Unknown error");
        
        const mailtoUrl = `mailto:sandunsameera250@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
          formData.name
        )}&body=${encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;

        toast(
          (t) => (
            <div className="text-xs font-space py-1">
              <p className="font-bold text-red-400 mb-1">EmailJS Error:</p>
              <p className="text-gray-200 mb-2 font-mono text-[11px] break-words">
                {errorDetail}
              </p>
              <a
                href={mailtoUrl}
                className="inline-block px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded font-mono uppercase text-[10px] transition-colors"
                onClick={() => toast.dismiss(t.id)}
              >
                Send via Email App
              </a>
            </div>
          ),
          { id: loadingToast, duration: 8000 }
        );

        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#070709] border-t border-white/5 relative overflow-hidden">
      {/* Background ambient red lighting */}
      <div className="absolute bottom-0 right-10 w-[500px] h-[350px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Matching Reference Image Info */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div>
              {/* Heading with Red Sparkle */}
              <div className="flex items-center gap-3 mb-4">
                <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white tracking-wider uppercase leading-none">
                  LET'S WORK <br /> TOGETHER
                </h2>
                <span className="text-red-500 text-2xl font-bold -mt-8">✦</span>
              </div>

              <p className="text-gray-300 text-sm sm:text-base font-space max-w-md leading-relaxed">
                I'm currently open for new projects, full-time positions, and collaborations. Let's create something amazing that drives results and delivers seamless experiences.
              </p>
            </div>

            {/* Contact Details List with Red Outlined Circular Icons */}
            <div className="space-y-5">
              {/* Email */}
              <a
                href="mailto:sandunsameera250@gmail.com"
                className="flex items-center gap-4 group text-left"
              >
                <div className="w-11 h-11 rounded-full border border-red-500/50 group-hover:border-red-500 group-hover:bg-red-600/10 flex items-center justify-center text-red-500 flex-shrink-0 transition-all shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                  <FaEnvelope className="text-sm" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    Email Address
                  </span>
                  <span className="text-sm sm:text-base text-gray-200 group-hover:text-white font-mono transition-colors">
                    sandunsameera250@gmail.com
                  </span>
                </div>
              </a>

              {/* GitHub / Website */}
              <a
                href="https://github.com/sandun440"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group text-left"
              >
                <div className="w-11 h-11 rounded-full border border-red-500/50 group-hover:border-red-500 group-hover:bg-red-600/10 flex items-center justify-center text-red-500 flex-shrink-0 transition-all shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                  <FaGlobe className="text-sm" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    GitHub / Portfolio
                  </span>
                  <span className="text-sm sm:text-base text-gray-200 group-hover:text-white font-mono transition-colors">
                    github.com/sandun440
                  </span>
                </div>
              </a>

              {/* Phone / WhatsApp */}
              <a
                href="https://wa.me/94715764250"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group text-left"
              >
                <div className="w-11 h-11 rounded-full border border-red-500/50 group-hover:border-red-500 group-hover:bg-red-600/10 flex items-center justify-center text-red-500 flex-shrink-0 transition-all shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                  <FaWhatsapp className="text-sm" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    Phone & WhatsApp
                  </span>
                  <span className="text-sm sm:text-base text-gray-200 group-hover:text-white font-mono transition-colors">
                    +94 71 576 4250
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 text-left">
                <div className="w-11 h-11 rounded-full border border-red-500/50 flex items-center justify-center text-red-500 flex-shrink-0 shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                  <FaMapMarkerAlt className="text-sm" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    Location
                  </span>
                  <span className="text-sm sm:text-base text-gray-200 font-mono">
                    Nawala / Colombo, Sri Lanka
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Status Button */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-red-950/30 border border-red-500/40 text-red-400 text-xs font-mono uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span>AVAILABLE FOR FREELANCE & HYBRID ROLES</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Functional Interactive Message Form & Terminal Graphic */}
          <div className="lg:col-span-6">
            <div className="bg-[#0e0d13] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
              {/* Top Bar of Form/Mockup */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-3 font-mono text-xs text-gray-400">
                    message_terminal.sh
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-red-400">
                  <FaTerminal className="text-[10px]" />
                  <span>ONLINE</span>
                </div>
              </div>

              {/* The Functional Email Form */}
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-[#14131a] border border-white/10 focus:border-red-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <input type="hidden" name="from_name" value={formData.name} />
                <input type="hidden" name="title" value={formData.name} />

                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="alex@example.com"
                    className="w-full bg-[#14131a] border border-white/10 focus:border-red-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Project Details / Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your project, idea, or questions..."
                    className="w-full bg-[#14131a] border border-white/10 focus:border-red-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-red-600 hover:bg-red-700 disabled:bg-red-800/50 text-white font-bold uppercase tracking-wider text-xs rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(220,38,38,0.4)] hover:shadow-[0_0_35px_rgba(220,38,38,0.6)] cursor-pointer"
                >
                  <FaPaperPlane className="text-xs" />
                  <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
