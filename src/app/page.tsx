import Hero from "@/components/Hero";

const services = [
  { title: "Executive Protection", desc: "Personal security details for high-profile individuals and corporate executives.", icon: "🛡️" },
  { title: "Surveillance Systems", desc: "State-of-the-art CCTV, motion detection, and remote monitoring solutions.", icon: "📹" },
  { title: "Access Control", desc: "Biometric, keycard, and multi-factor entry systems for secure facilities.", icon: "🔐" },
  { title: "Cybersecurity", desc: "Network security audits, penetration testing, and threat mitigation.", icon: "💻" },
  { title: "Event Security", desc: "Crowd management, VIP protection, and venue security for any scale.", icon: "🎪" },
  { title: "24/7 Monitoring", desc: "Round-the-clock alarm response and real-time security operations center.", icon: "⏰" },
];

const stats = [
  { value: "500+", label: "Clients Protected" },
  { value: "99.9%", label: "Incident Prevention" },
  { value: "24/7", label: "Active Monitoring" },
  { value: "15+", label: "Years Experience" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="bg-red-700 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-bold text-white">{s.value}</div>
              <div className="text-red-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Our Services</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">Comprehensive security solutions tailored to your unique threat profile.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-red-600 transition-colors">
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-red-800 to-red-600 py-16 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Secure Your World Today</h2>
        <p className="text-red-100 mb-8 max-w-xl mx-auto">Don&apos;t wait for a breach. Get a free security assessment from our expert team.</p>
        <a href="#" className="inline-block bg-white text-red-700 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition">Request Assessment</a>
      </section>
    </>
  );
}
