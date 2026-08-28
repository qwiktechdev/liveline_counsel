import React from 'react';
import PageHero from './PageHero';

const WhoWeAreBanner: React.FC = () => {
  return (
    <PageHero
      title="About Lifeline Consult"
      subtitle="A full-service law firm committed to justice, integrity, and the people we serve."
      breadcrumb="About"
      image="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=80"
    />
  );
};

export default WhoWeAreBanner;
