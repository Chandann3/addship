import React from 'react';
import { AboutSection } from '../components/AboutSection';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  return <AboutSection onOpenBooking={onOpenBooking} />;
};

