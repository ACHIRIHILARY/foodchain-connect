import { Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function SubscriptionPage() {
  const proPrice = 10; // This would come from a backend in a real app

  return (
    <>
      <div className="flex flex-col items-center text-center">
        <h1 className="text-lg font-semibold md:text-3xl font-headline">Subscription Plans</h1>
        <p className="max-w-2xl text-muted-foreground mt-2">Choose the plan that's right for you. Upgrade to Pro to unlock powerful features for frequent donors.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-8">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Basic</CardTitle>
            <CardDescription>Perfect for getting started and occasional donations.</CardDescription>
            <div className="text-4xl font-bold pt-4">Free</div>
          </CardHeader>
          <CardContent className="grid gap-4 flex-1">
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-500"/>
              <span>Unlimited one-time donations</span>
            </div>
             <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-500"/>
              <span>Real-time claim alerts</span>
            </div>
             <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-500"/>
              <span>Basic donation analytics</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>
              Your Current Plan
            </Button>
          </CardFooter>
        </Card>
        <Card className="border-accent ring-2 ring-accent flex flex-col">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pro</CardTitle>
              <div className="flex items-center gap-2 text-accent font-semibold">
                <Star className="h-5 w-5"/>
                Most Popular
              </div>
            </div>
            <CardDescription>For power donors who want to save time and schedule posts.</CardDescription>
            <div>
              <span className="text-4xl font-bold">${proPrice}</span>
              <span className="text-muted-foreground">/month</span>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 flex-1">
            <div className="flex items-center gap-2 font-semibold">
              <Check className="h-5 w-5 text-accent"/>
              <span>All features in Basic, plus:</span>
            </div>
            <div className="flex items-center gap-2 pl-7">
              <Star className="h-5 w-5 text-accent"/>
              <span>Scheduled Recurring Postings</span>
            </div>
             <div className="flex items-center gap-2 pl-7">
              <Star className="h-5 w-5 text-accent"/>
              <span>Advanced analytics & reports</span>
            </div>
             <div className="flex items-center gap-2 pl-7">
              <Star className="h-5 w-5 text-accent"/>
              <span>Priority support</span>
            </div>
          </CardContent>
          <CardFooter>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full bg-accent hover:bg-accent/90">Upgrade to Pro</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Unlock Pro Features</DialogTitle>
                  <DialogDescription>
                    This is a Pro Feature. Please download the mobile app to subscribe and unlock recurring posts. Payments are handled securely through the App Store and Google Play.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
