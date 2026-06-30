const services = [
  { title: "Architectural Design", desc: "Concept-driven spaces that harmonize with their surroundings and intended purpose." },
  { title: "Construction Documentation", desc: "Precise blueprints and technical specifications that guide flawless execution." },
  { title: "3D Visualization", desc: "Photorealistic renders and walkthroughs to experience the project before ground breaks." },
  { title: "Project Management", desc: "Comprehensive oversight ensuring timelines, budgets, and quality standards are met." },
  { title: "Site Supervision", desc: "Real-time monitoring of site progress to guarantee adherence to design integrity." },
  { title: "Renovation & Remodeling", desc: "Transforming existing structures with modern interventions and architectural upgrades." }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-16 lg:px-24 bg-[#1C0004]">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Capabilities</h2>
        <p className="text-white/60">Integrated solutions across the entire construction lifecycle.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 border-t border-white/10 pt-12">
        {services.map((service, index) => (
          <div key={index} className="group p-6 hover:bg-white/5 transition-colors duration-300 rounded-lg cursor-pointer">
            <div className="w-8 h-8 mb-6 bg-gradient-to-br from-[#FFD167] to-[#DB3B53] opacity-50 group-hover:opacity-100 transition-opacity clip-path-polygon-[50%_0%,_100%_50%,_50%_100%,_0%_50%]" />
            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
            <p className="text-sm text-white/60 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}