import React from 'react';
import Layout from './layout/Layout';
import Hero from './components/Hero';
import Features from './components/Features';
import Stats from './components/Stats';

function App() {
  return (
    <Layout>
      <Hero />
      <Stats />
      <Features />
    </Layout>
  );
}

export default App;
