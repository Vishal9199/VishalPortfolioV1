import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { PROFILE } from '../data/portfolioData';

const SEO = ({
  title = `${PROFILE.name} | Oracle Cloud Consultant, OIC & VBCS Developer, AI Engineer`,
  description = 'Portfolio of Vishal Kumar Mahatha — Custom Software Engineering Analyst at Accenture specializing in Oracle Integration Cloud (OIC Gen 3/2), VBCS, Redwood, MCP, RAG, and AI Voice Agents.',
  image = '/assets/OCI_2025_Certificate.png',
  url = PROFILE.portfolio,
}) => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={url} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Helmet>
    </HelmetProvider>
  );
};

export default SEO;
