
import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t mt-12">
      <div className="container mx-auto py-8 px-6">
        <div className="flex justify-between items-center">
          <p className="text-muted-foreground">&copy; {new Date().getFullYear()} Appscrip Store. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
