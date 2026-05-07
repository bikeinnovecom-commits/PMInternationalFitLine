import { useNavigate } from '@tanstack/react-router';
import { SiFacebook, SiInstagram, SiYoutube } from 'react-icons/si';
import { Heart } from 'lucide-react';

const footerLinks = {
  Products: [
    { label: 'FitLine Basics', path: '/products' },
    { label: 'Sport & Performance', path: '/products' },
    { label: 'Beauty & Wellness', path: '/products' },
    { label: 'Bestsellers', path: '/products' },
    { label: 'New Arrivals', path: '/products' },
  ],
  Company: [
    { label: 'About PM International', path: '/' },
    { label: 'Our Story', path: '/' },
    { label: 'Athletes', path: '/' },
    { label: 'Careers', path: '/' },
    { label: 'Press', path: '/' },
  ],
  Support: [
    { label: 'Contact Us', path: '/' },
    { label: 'FAQ', path: '/' },
    { label: 'Shipping & Returns', path: '/' },
    { label: 'Privacy Policy', path: '/' },
    { label: 'Terms & Conditions', path: '/' },
  ],
};

export default function Footer() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'fitline-clone');

  return (
    <footer className="bg-brand-dark text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <button onClick={() => navigate({ to: '/' })} className="mb-4 block">
              <img
                src="/assets/generated/logo.dim_200x60.png"
                alt="FitLine Logo"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </button>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              PM International AG — a global leader in direct sales of premium nutritional supplements and beauty products. Trusted by over 1,000 athletes worldwide.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/fitline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <SiFacebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/fitline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <SiInstagram size={16} />
              </a>
              <a
                href="https://www.youtube.com/fitline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors duration-200"
                aria-label="YouTube"
              >
                <SiYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5 pb-2 border-b border-white/10">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => navigate({ to: link.path as '/' | '/products' })}
                      className="text-white/55 hover:text-white text-sm transition-colors duration-150 text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} PM International AG · FitLine®. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={12} className="text-brand-red fill-brand-red" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
