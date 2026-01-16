'use client';

import dynamic from 'next/dynamic';

// Dynamically import the Chatbot component with SSR turned off
const Chatbot = dynamic(
  () => import('@/components/shared/Chatbot').then((mod) => mod.Chatbot),
  { ssr: false }
);

// This component simply returns the dynamically imported Chatbot
export function DynamicChatbot() {
  return <Chatbot />;
}
