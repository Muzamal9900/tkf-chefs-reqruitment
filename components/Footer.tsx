import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">TKO Chefs</h3>
            <p className="text-gray-400 text-sm">
              Your trusted partner in chef recruitment across the UK. Connecting top culinary talent with exceptional opportunities.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-orange-500 transition-colors">Services</Link></li>
              <li><Link href="/careers" className="hover:text-orange-500 transition-colors">Careers</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/services#chef-recruitment" className="hover:text-orange-500 transition-colors">Chef Recruitment</Link></li>
              <li><Link href="/services#consultancy" className="hover:text-orange-500 transition-colors">Hospitality Consultancy</Link></li>
              <li><Link href="/services#film-tv" className="hover:text-orange-500 transition-colors">Film & TV Catering</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="tel:07985434959" className="hover:text-orange-500 transition-colors">
                  📞 07985434959
                </a>
              </li>
              <li>
                <a href="mailto:office@tkochefsrecruitment.com" className="hover:text-orange-500 transition-colors">
                  ✉️ office@tkochefsrecruitment.com
                </a>
              </li>
              <li className="text-gray-400">
                71-75 Shelton Street,<br />
                Covent Garden, London, WC2H 9JQ
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} TKO Chefs Recruitment Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

