import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import { Copy, Check } from 'lucide-react';

export default function ApiDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  const codeExamples: Record<string, string> = {
    javascript: `const response = await fetch('https://api.cashchain.io/v1/blocks/latest', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});
const data = await response.json();
console.log(data);`,
    python: `import requests

headers = {
    'Authorization': 'Bearer YOUR_API_KEY'
}

response = requests.get(
    'https://api.cashchain.io/v1/blocks/latest',
    headers=headers
)
data = response.json()
print(data)`,
    curl: `curl -X GET 'https://api.cashchain.io/v1/blocks/latest' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`,
  };

  const endpoints = [
    {
      method: 'GET',
      path: '/v1/blocks/latest',
      description: 'Get the latest indexed block',
      params: [],
    },
    {
      method: 'GET',
      path: '/v1/blocks/:height',
      description: 'Get a specific block by height',
      params: ['height (number)'],
    },
    {
      method: 'GET',
      path: '/v1/tokens',
      description: 'Get list of all tokens',
      params: ['limit (number)', 'offset (number)'],
    },
    {
      method: 'GET',
      path: '/v1/tokens/:id',
      description: 'Get token details',
      params: ['id (string)'],
    },
    {
      method: 'GET',
      path: '/v1/addresses/:address',
      description: 'Get address details',
      params: ['address (string)'],
    },
    {
      method: 'GET',
      path: '/v1/transactions/:hash',
      description: 'Get transaction details',
      params: ['hash (string)'],
    },
  ];

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            API Documentation
          </h1>
          <p className="text-muted-foreground">
            Real-time blockchain indexing API for Bitcoin Cash
          </p>
        </div>

        {/* Getting Started */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-foreground">Getting Started</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                1. Get Your API Key
              </h3>
              <p className="text-muted-foreground mb-3">
                Sign up for a free account to get your API key. No credit card required.
              </p>
              <Button variant="primary">Get Free API Key</Button>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="font-semibold text-foreground mb-2">
                2. Base URL
              </h3>
              <code className="block bg-muted p-3 rounded text-sm text-foreground">
                https://api.cashchain.io/v1
              </code>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="font-semibold text-foreground mb-2">
                3. Authentication
              </h3>
              <p className="text-muted-foreground mb-2">
                Include your API key in the Authorization header:
              </p>
              <code className="block bg-muted p-3 rounded text-sm text-foreground">
                Authorization: Bearer YOUR_API_KEY
              </code>
            </div>
          </CardContent>
        </Card>

        {/* Code Examples */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-foreground">Code Examples</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              label="Language"
              options={[
                { value: 'javascript', label: 'JavaScript' },
                { value: 'python', label: 'Python' },
                { value: 'curl', label: 'cURL' },
              ]}
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
            />

            <div className="relative">
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm text-foreground">
                <code>{codeExamples[selectedLanguage]}</code>
              </pre>
              <Button
                variant="secondary"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() =>
                  copyToClipboard(codeExamples[selectedLanguage], 'code-example')
                }
              >
                {copiedCode === 'code-example' ? (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Endpoints */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Endpoints</h2>

          <div className="space-y-4">
            {endpoints.map((endpoint, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`px-3 py-1 rounded text-xs font-bold text-white ${
                        endpoint.method === 'GET'
                          ? 'bg-blue-600'
                          : endpoint.method === 'POST'
                            ? 'bg-green-600'
                            : 'bg-orange-600'
                      }`}
                    >
                      {endpoint.method}
                    </span>
                    <code className="text-sm font-mono text-primary">
                      {endpoint.path}
                    </code>
                  </div>
                  <p className="text-muted-foreground">{endpoint.description}</p>
                </CardHeader>

                {endpoint.params.length > 0 && (
                  <CardContent>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 text-sm">
                        Parameters:
                      </h4>
                      <ul className="space-y-1">
                        {endpoint.params.map((param, pidx) => (
                          <li key={pidx} className="text-sm text-muted-foreground">
                            • {param}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Rate Limiting */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-foreground">Rate Limiting</h2>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Free Plan</p>
                <p className="text-lg font-bold text-foreground">100 req/min</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Pro Plan</p>
                <p className="text-lg font-bold text-foreground">1,000 req/min</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Enterprise</p>
                <p className="text-lg font-bold text-foreground">Custom</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-foreground">Need Help?</h2>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Check our documentation or reach out to our support team.
            </p>
            <div className="flex gap-3">
              <Button variant="primary">View Full Docs</Button>
              <Button variant="secondary">Contact Support</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
