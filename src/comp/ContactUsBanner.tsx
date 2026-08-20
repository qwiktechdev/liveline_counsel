import React from 'react';
import PageHero from './PageHero';

const ContactUsBanner: React.FC = () => {
  return (
    <PageHero
      title="Contact Us"
      subtitle="Reach out for a confidential consultation. We're here to help you navigate your legal options."
      breadcrumb="Contact"
      image="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1600&q=80"
    />
  );
};

export default ContactUsBanner;
