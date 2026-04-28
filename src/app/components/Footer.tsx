import { Link } from 'react-router';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
  const footerLinks = {
    Shop: [
      { label: 'New Arrivals', path: '/products' },
      { label: 'Men', path: '/products?category=Men' },
      { label: 'Women', path: '/products?category=Women' },
      { label: 'Accessories', path: '/products?category=Accessories' },
    ],
    Company: [
      { label: 'About Us', path: '#' },
      { label: 'Careers', path: '#' },
      { label: 'Store Locator', path: '#' },
    ],
    Help: [
      { label: 'Customer Service', path: '#' },
      { label: 'My Account', path: '#' },
      { label: 'Shipping & Returns', path: '#' },
      { label: 'Contact Us', path: '#' },
    ],
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4">SHOP</h3>
            <p className="text-gray-600 text-sm">
              Premium clothing for the modern lifestyle. Quality, style, and comfort combined.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-medium mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-gray-600 hover:text-black transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
          <p>© 2026 SHOP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
