
import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
  return (
    <header className="bg-card border-b shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-20 px-6">
        <Link href="/" className="text-3xl font-bold text-foreground">
          Appscrip Store
        </Link>
        <nav>
          <ul className="flex items-center space-x-8">
            <li><Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link></li>
            <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
            <li><Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
