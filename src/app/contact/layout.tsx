import React from 'react';
import { Metadata } from 'next';
import { siteConfig } from '../../config/site';

const pageDescription =
  'Contact Mostafa Wahba, Front-End Developer based in Cairo, Egypt. Open to Gulf relocation and remote opportunities.';

export const metadata: Metadata = {
  title: 'Contact — Front-End Developer',
  description: pageDescription,
  alternates: {
    canonical: 'https://mostafa-wahba.vercel.app/contact',
  },
  openGraph: {
    title: `Contact | ${siteConfig.name} - ${siteConfig.role}`,
    description: pageDescription,
    url: 'https://mostafa-wahba.vercel.app/contact',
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
    title: `Contact | ${siteConfig.name} - ${siteConfig.role}`,
    description: pageDescription,
    images: ['/logo.png'],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
