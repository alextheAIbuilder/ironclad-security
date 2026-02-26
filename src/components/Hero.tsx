export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-black via-gray-900 to-black py-28 px-6">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-block bg-red-600/20 text-red-400 text-sm font-medium px-4 py-1 rounded-full mb-6">Trusted by Fortune 500 Companies</div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Unyielding <span className="text-red-600">Protection</span> for a Dangerous World
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          From physical security to cyber defense, Ironclad delivers comprehensive protection that never sleeps.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="bg-red-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-red-700 transition text-lg">Schedule Consultation</a>
          <a href="#" className="border border-gray-600 text-gray-300 font-bold px-8 py-4 rounded-lg hover:border-red-600 hover:text-white transition text-lg">View Case Studies</a>
        </div>
      </div>
    </section>
  );
}
