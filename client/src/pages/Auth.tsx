import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Checkbox } from '@/components/Checkbox';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Form, FormGroup, FormLabel, FormHelperText } from '@/components/Form';

type AuthMode = 'login' | 'signup';

export default function Auth() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: 'demo@cashchain.io',
    username: 'demo',
    password: 'password123',
    confirmPassword: 'password123',
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (mode === 'signup') {
      if (!formData.username) {
        newErrors.username = 'Username is required';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }

      if (!formData.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to the terms';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
      } else {
        await register(formData.email, formData.username, formData.password);
      }
    } catch (error: any) {
      setErrors({ submit: error.message || 'Authentication failed' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </h1>
              <p className="text-sm text-muted-foreground">
                {mode === 'login'
                  ? 'Enter your credentials to access CashChain Indexer'
                  : 'Create a new account to get started'}
              </p>
            </div>
          </CardHeader>

          <CardContent>
            {errors.submit && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                {errors.submit}
              </div>
            )}

            <Form onSubmit={handleSubmit}>
              {/* Email Field */}
              <FormGroup>
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={errors.email}
                  required
                />
              </FormGroup>

              {/* Username Field (Signup only) */}
              {mode === 'signup' && (
                <FormGroup>
                  <Input
                    label="Username"
                    type="text"
                    name="username"
                    placeholder="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    error={errors.username}
                    required
                  />
                </FormGroup>
              )}

              {/* Password Field */}
              <FormGroup>
                <Input
                  label="Password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                  error={errors.password}
                  helperText={
                    mode === 'signup' ? 'At least 8 characters' : undefined
                  }
                  required
                />
              </FormGroup>

              {/* Confirm Password Field (Signup only) */}
              {mode === 'signup' && (
                <FormGroup>
                  <Input
                    label="Confirm Password"
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    error={errors.confirmPassword}
                    required
                  />
                </FormGroup>
              )}

              {/* Terms */}
              {mode === 'signup' && (
                <FormGroup>
                  <Checkbox
                    name="agreeToTerms"
                    label="I agree to the Terms of Service and Privacy Policy"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    error={errors.agreeToTerms}
                  />
                </FormGroup>
              )}

              {/* Submit Button */}
              <FormGroup className="mb-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? 'Loading...' : (mode === 'login' ? 'Sign In' : 'Create Account')}
                </Button>
              </FormGroup>

              {/* Toggle Mode */}
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {mode === 'login'
                    ? "Don't have an account? "
                    : 'Already have an account? '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode(mode === 'login' ? 'signup' : 'login');
                      setErrors({});
                      setFormData({
                        email: 'demo@cashchain.io',
                        username: 'demo',
                        password: 'password123',
                        confirmPassword: 'password123',
                        agreeToTerms: false,
                      });
                    }}
                    className="text-primary font-semibold hover:underline"
                  >
                    {mode === 'login' ? 'Sign Up' : 'Sign In'}
                  </button>
                </p>
              </div>
            </Form>

            {/* Demo Credentials */}
            {mode === 'login' && (
              <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded text-sm">
                <p className="font-medium text-gray-900 mb-1">Demo Credentials:</p>
                <p className="text-gray-700">Email: demo@cashchain.io</p>
                <p className="text-gray-700">Password: password123</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
