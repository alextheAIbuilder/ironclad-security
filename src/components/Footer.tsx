export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-3"><span className="text-red-600">IRONCLAD</span> SECURITY</h3>
          <p className="text-gray-500 text-sm">Professional protection services since 2009. Licensed, bonded, and insured.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-gray-300">Services</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#" className="hover:text-red-500">Executive Protection</a></li>
            <li><a href="#" className="hover:text-red-500">Surveillance</a></li>
            <li><a href="#" className="hover:text-red-500">Cybersecurity</a></li>
            <li><a href="#" className="hover:text-red-500">Event Security</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-gray-300">Company</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#" className="hover:text-red-500">About Us</a></li>
            <li><a href="#" className="hover:text-red-500">Careers</a></li>
            <li><a href="#" className="hover:text-red-500">Case Studies</a></li>
            <li><a href="#" className="hover:text-red-500">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-gray-300">Emergency</h4>
          <p className="text-red-500 font-bold text-lg">1-800-IRONCLAD</p>
          <p className="text-gray-500 text-sm mt-2">24/7 Emergency Response</p>
          <p className="text-gray-500 text-sm">info@ironcladsecurity.com</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Ironclad Security. All rights reserved.
      </div>
    </footer>
  );
}
