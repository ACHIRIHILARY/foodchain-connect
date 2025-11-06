'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Upload } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

export default function PostDonationPage() {
  const [date, setDate] = useState<Date | undefined>();
  const { toast } = useToast();

  const handlePostDonation = () => {
    toast({
      title: "Donation Posted!",
      description: "Your food donation has been successfully listed on the feed.",
    });
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Post a New Donation</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Donation Details</CardTitle>
          <CardDescription>Fill out the form below to list your surplus food.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="food_name">Food Name</Label>
                <Input id="food_name" placeholder="e.g., Artisan Sourdough Loaves" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" placeholder="e.g., 15 loaves" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="produce">Produce</SelectItem>
                    <SelectItem value="baked-goods">Baked Goods</SelectItem>
                    <SelectItem value="dairy">Dairy</SelectItem>
                    <SelectItem value="canned-goods">Canned Goods</SelectItem>
                    <SelectItem value="prepared-meal">Prepared Meal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="best_before_date">Best Before Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full justify-start text-left font-normal',
                        !date && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, 'PPP') : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
             <div className="grid gap-2">
              <Label>Photo of Food</Label>
              <div className="w-full h-32 border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-muted-foreground cursor-pointer hover:bg-muted/50">
                <Upload className="h-8 w-8 mb-2" />
                <span>Click or drag to upload an image</span>
                 <Input type="file" className="sr-only" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Additional Notes (optional)</Label>
              <Textarea id="description" placeholder="Any specific instructions for pickup or storage." />
            </div>
            <div className="flex justify-end gap-2">
               <Button variant="outline">Cancel</Button>
               <Button onClick={handlePostDonation}>Post Donation</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
