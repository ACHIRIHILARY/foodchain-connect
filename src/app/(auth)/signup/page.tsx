'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Logo from '@/components/logo';
import { useToast } from '@/hooks/use-toast';
import { Github } from 'lucide-react';

export default function SignupPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleSignup = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    toast({
      title: 'Account Created!',
      description: "Welcome to FoodChain Connect. You're all set.",
    });
    // Simulate API call and redirect
    setTimeout(() => {
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <Card className="mx-auto max-w-sm w-full">
      <CardHeader className="space-y-1 text-center">
        <div className="inline-block mx-auto mb-4">
          <Logo />
        </div>
        <CardTitle className="text-2xl font-bold font-headline">Join the Mission</CardTitle>
        <CardDescription>Create an account to start donating or receiving food.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first-name">First name</Label>
              <Input id="first-name" placeholder="Lee" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last-name">Last name</Label>
              <Input id="last-name" placeholder="Robinson" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
          <div className="space-y-2">
            <Label>I am a...</Label>
            <RadioGroup defaultValue="donor" className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="donor" id="role-donor" />
                <Label htmlFor="role-donor">Donor</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="receiver" id="role-receiver" />
                <Label htmlFor="role-receiver">Receiver</Label>
              </div>
            </RadioGroup>
          </div>
          <Button type="submit" className="w-full" onClick={handleSignup}>
            Create an account
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
           <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="w-full">
              Sign up with Google
            </Button>
             <Button variant="outline" className="w-full">
              <Github className="mr-2 h-4 w-4" />
              Sign up with GitHub
            </Button>
          </div>
        </div>
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline" prefetch={false}>
            Login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
