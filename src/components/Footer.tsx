import { SocialLink } from '@/types';

interface FooterProps {
  socialLinks?: SocialLink[];
}

export default function Footer({ socialLinks }: FooterProps) {
  const defaultLinks: SocialLink[] = [
    { name: 'Twitter/X', url: 'https://twitter.com/yourhandle' },
    { name: 'TikTok', url: 'https://tiktok.com/@yourhandle' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile' },
    { name: 'Github', url: 'https://github.com/yourusername' }
  ];

  const links = socialLinks || defaultLinks;

  return (
    <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">
            © {new Date().getFullYear()} MyPortfolio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {links.map((link) => (
              <a 
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label={`Visit ${link.name} profile`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
