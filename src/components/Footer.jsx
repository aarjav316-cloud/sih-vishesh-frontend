import { Link } from 'react-router-dom';

export default function Footer() {
  const footerLinks = {
    'Accommodation': [
      { label: 'PG', path: '/find-stay' },
      { label: 'Flats', path: '/find-stay' },
      { label: 'Hostels', path: '/find-stay' },
      { label: 'Rooms', path: '/find-stay' },
    ],
    'Food': [
      { label: 'Tiffin Service', path: '/food' },
      { label: 'Mess', path: '/food' },
      { label: 'Home Food', path: '/food' },
      { label: 'Monthly Plans', path: '/food' },
    ],
    'Services': [
      { label: 'Brokers', path: '/services' },
      { label: 'Medical', path: '/services' },
      { label: 'Daily Needs', path: '/services' },
      { label: 'Emergency', path: '/emergency' },
    ],
    'Company': [
      { label: 'About Us', path: '#' },
      { label: 'Contact', path: '#' },
      { label: 'Privacy Policy', path: '#' },
      { label: 'Terms of Service', path: '#' },
    ],
  };

  return (
    <footer className="bg-neutral-900 text-neutral-400 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Bachelor<span className="text-primary-400">Hub</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-neutral-500">
              Everything a bachelor needs to live comfortably in a new city.
            </p>
            <div className="flex gap-3 mt-4">
              {['X', 'In', 'Ig'].map((social) => (
                <div key={social} className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center text-xs text-neutral-400 hover:bg-neutral-700 hover:text-white transition-colors cursor-pointer">
                  {social}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-neutral-200 mb-3">{heading}</h4>
              <ul className="space-y-2 list-none p-0 m-0">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors no-underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-600">© 2026 BachelorHub. All rights reserved. This is a demo product.</p>
          <div className="flex items-center gap-1 text-xs text-neutral-600">
            <span>🇮🇳</span>
            <span>Made with ♥ in Indore</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
