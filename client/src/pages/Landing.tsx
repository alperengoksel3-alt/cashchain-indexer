import React from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { TrendingUp, Zap, Lock } from 'lucide-react';

export default function Landing() {
  const features = [
    {
      icon: Zap,
      title: 'Real-Time Indexing',
      description: 'Access blockchain data instantly with WebSocket updates and live streaming.',
    },
    {
      icon: TrendingUp,
      title: 'Fast & Reliable',
      description: 'Built for performance with optimized queries and caching strategies.',
    },
    {
      icon: Lock,
      title: 'Secure & Decentralized',
      description: 'Open-source infrastructure aligned with Bitcoin Cash principles.',
    },
  ];

  const stats = [
    { label: 'Blocks Indexed', value: '850,000+' },
    { label: 'Tokens Tracked', value: '2,500+' },
    { label: 'API Requests/Day', value: '10M+' },
    { label: 'Uptime', value: '99.9%' },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Real-Time Blockchain Indexing for Bitcoin Cash
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              CashChain Indexer provides instant access to Bitcoin Cash blockchain data,
              token transfers, and on-chain analytics through a simple, powerful API.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Get Started Free
              </Button>
              <Button variant="outline" size="lg">
                View Documentation
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Choose CashChain?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Built specifically for Bitcoin Cash, with features designed for developers
                and builders in the ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title}>
                    <div className="flex flex-col h-full">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground flex-1">
                        {feature.description}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="container py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Trusted by Builders
            </h2>
            <p className="text-muted-foreground">
              Powering the Bitcoin Cash ecosystem
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <Card key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-muted py-20">
          <div className="container text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join developers building on Bitcoin Cash. Start indexing blockchain data today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Create Free Account
              </Button>
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
