'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DonationMap from '@/components/dashboard/map';
import { donations } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

export default function DonationFeedPage() {
  const { toast } = useToast();
  const availableDonations = donations.filter(d => d.status === 'Available');

  const handleClaim = (food_name: string) => {
    toast({
      title: "Donation Claimed!",
      description: `You have successfully claimed the ${food_name}.`,
    });
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Donation Feed</h1>
      </div>
      <Tabs defaultValue="list" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>
        <TabsContent value="list">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {availableDonations.map((donation) => (
              <Card key={donation.id}>
                <CardHeader className="p-0">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
                    <Image
                      src={donation.imageUrl}
                      alt={donation.food_name}
                      fill
                      className="object-cover"
                      data-ai-hint={donation.imageHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4 grid gap-1">
                  <CardTitle className="text-base">{donation.food_name}</CardTitle>
                  <CardDescription>{donation.donor_info.name}</CardDescription>
                  <p className="text-sm text-muted-foreground">{donation.quantity}</p>
                  <p className="text-sm font-medium">
                    Best before: {formatDistanceToNow(new Date(donation.best_before_date), { addSuffix: true })}
                  </p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button className="w-full" onClick={() => handleClaim(donation.food_name)}>Claim Donation</Button>
                </CardFooter>
              </Card>
            ))}
             {availableDonations.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No available donations right now. Check back soon!</p>
              </div>
            )}
          </div>
        </TabsContent>
        <TabsContent value="map">
          <Card>
            <CardContent className="p-0">
              <div className="w-full h-[60vh] rounded-lg overflow-hidden">
                <DonationMap />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
