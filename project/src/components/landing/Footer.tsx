import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { APP_NAME } from '@/constants';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Live Demo', href: '/#demo' },
    { label: 'Pricing', href: '/#pricing' },
  ],
  Company: [
    { label: 'About', href: '/' },
    { label: 'Blog', href: '/' },
    { label: 'Careers', href: '/' },
    { label: 'Contact', href: '/' },
  ],
  Resources: [
    { label: 'Documentation', href: '/' },
    { label: 'API Reference', href: '/' },
    { label: 'Help Center', href: '/' },
    { label: 'Status', href: '/' },
  ],
  Legal: [
    { label: 'Privacy', href: '/' },
    { label: 'Terms', href: '/' },
    { label: 'Security', href: '/' },
    { label: 'Cookies', href: '/' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="container-px py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Intelligent dynamic size and fit recommendations for the apparel industry.
            </p>
            <div className="mt-6 flex gap-3">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-colors hover:border-primary-300 hover:text-primary-500 dark:border-slate-800 dark:hover:border-primary-500/50"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {category}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-primary-500 dark:text-slate-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:flex-row">
          <p className="text-sm text-slate-400">
            (c) {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p className="text-sm text-slate-400">
            Built for the future of fashion.
          </p>
        </div>
      </div>
    </footer>
  );
}
