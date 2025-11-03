'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { initiateEmailSignUp, initiateEmailSignIn } from '@/firebase/non-blocking-login';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const signUpSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

const signInSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

function AuthForm({ type }: { type: 'signin' | 'signup' }) {
  const auth = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm({
    resolver: zodResolver(type === 'signup' ? signUpSchema : signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: z.infer<typeof signUpSchema | typeof signInSchema>) => {
    setIsSubmitting(true);
    try {
      if (type === 'signup') {
        initiateEmailSignUp(auth, values.email, values.password);
        toast({
          title: 'Account Created',
          description: 'Please check your email for verification and sign in.',
        });
        form.reset();
      } else {
        initiateEmailSignIn(auth, values.email, values.password);
        // The onAuthStateChanged listener will handle the UI update
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: error.message || `Could not ${type === 'signup' ? 'create account' : 'sign in'}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Processing...' : type === 'signup' ? 'Create Account' : 'Sign In'}
        </Button>
      </form>
    </Form>
  );
}

export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Signed Out',
        description: 'You have been successfully signed out.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Sign Out Failed',
        description: error.message || 'There was a problem signing out.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Account Status</CardTitle>
          <CardDescription>View your current authentication status and manage your session.</CardDescription>
        </CardHeader>
        <CardContent>
          {isUserLoading ? (
            <p>Loading user information...</p>
          ) : user ? (
            <div className="flex flex-col items-start gap-4">
              <p>
                You are currently signed in as: <strong>{user.isAnonymous ? 'Anonymous User' : user.email}</strong>
              </p>
              <Button onClick={handleSignOut} variant="destructive">
                Sign Out
              </Button>
            </div>
          ) : (
            <p>You are not signed in.</p>
          )}
        </CardContent>
      </Card>

      {!isUserLoading && (!user || user.isAnonymous) && (
         <Card>
            <CardHeader>
                <CardTitle>Manage Account</CardTitle>
                <CardDescription>Sign in to an existing account or create a new one to save your data.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="signin">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="signin">Sign In</TabsTrigger>
                        <TabsTrigger value="signup">Sign Up</TabsTrigger>
                    </TabsList>
                    <TabsContent value="signin">
                        <AuthForm type="signin" />
                    </TabsContent>
                    <TabsContent value="signup">
                        <AuthForm type="signup" />
                    </TabsContent>
                </Tabs>
            </CardContent>
         </Card>
      )}
    </div>
  );
}
