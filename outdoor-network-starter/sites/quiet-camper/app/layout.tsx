import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Quiet Camper',
  description: 'Practical Aussie camping reviews, tips & destinations.'
};

export default function RootLayout({ children }:{children:React.ReactNode}){
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-beige/50">
          <div className="container py-4 flex items-center justify-between">
            <a href="/" className="font-bold">Quiet Camper</a>
            <nav className="space-x-4 text-sm">
              <a href="/blog">Blog</a>
              <a href="#">Reviews</a>
              <a href="#">Destinations</a>
              <a href="#">Disclosure</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="border-t mt-12">
          <div className="container py-6 text-sm">© {new Date().getFullYear()} Quiet Camper</div>
        </footer>
      </body>
    </html>
  );
}
