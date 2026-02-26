import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RentalHub – Equipment Rental Management',
  description: 'Manage equipment rentals for universities, labs, and organizations',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
