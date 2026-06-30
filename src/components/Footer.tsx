import Link from 'next/link';
import Image from 'next/image'; // <-- Don't forget to import this!

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C0004] py-8 border-t border-white/10">
      <div className="px-6 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo */}
        <Link href="/" className="relative w-32 h-10 flex items-center">
          <Image 
            src="https://res.cloudinary.com/di04amjly/image/upload/v1776195577/Livelyflint_Studios_logo_design_1_cwgf8p.png" 
            alt="Livelyflint Studios Logo"
            fill
            className="object-contain object-center md:object-left" 
          />
        </Link>

        {/* Brand / Copyright */}
        <div className="text-white/50 text-xs font-medium tracking-wide text-center">
          © {currentYear} Livelyflint Studios. All rights reserved.
        </div>

        {/* Legal Links */}
        <div className="flex gap-8 text-white/50 text-xs font-medium tracking-wide uppercase">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>

      </div>
    </footer>
  );
}