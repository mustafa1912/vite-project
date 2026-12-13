import React from 'react';
import { Metadata } from 'next';
import { siteConfig } from '../../config/site';

const pageDescription =
  'Featured Front-End Developer portfolio projects by Mostafa Wahba, including Dar Al-Omran, Tashteeb, Insider Menofia, and Al-Motamizon.';

export const metadata: Metadata = {
  title: 'Portfolio — Front-End Developer',
  description: pageDescription,
  alternates: {
    canonical: 'https://mostafa-wahba.vercel.app/portfolio',
  },
  openGraph: {
    title: `Portfolio | ${siteConfig.name} - ${siteConfig.role}`,
    description: pageDescription,
    url: 'https://mostafa-wahba.vercel.app/portfolio',
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Portfolio | ${siteConfig.name} - ${siteConfig.role}`,
    description: pageDescription,
    images: ['/logo.png'],
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
