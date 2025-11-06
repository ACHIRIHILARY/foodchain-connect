'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { allUsers as initialUsers, donations as initialDonations, sampleUser } from '@/lib/data';
import { format } from 'date-fns';
import { Check, Shield, X, Trash2, ShieldOff, MoreHorizontal, Star, Settings, DollarSign } from 'lucide-react';
import { useState, Suspense } from 'react';
import type { User, Donation } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSearchParams, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';


function AdminDashboard() {
  const [allUsers, setAllUsers] = useState<User[]>(initialUsers);
  const [donations, setDonations] = useState<Donation[]>(initialDonations);
  const [proPrice, setProPrice] = useState<number>(10);
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  const tab = searchParams.get('tab') || 'users';

  // This represents the currently logged-in user. In a real app, this would come from an auth context.
  const loggedInUser = sampleUser;
  const isMainAdmin = loggedInUser.role === 'Main Admin';

  const toggleVerification = (userId: string) => {
    setAllUsers(prevUsers =>
      prevUsers.map(user => {
        if (user.id === userId) {
          const updatedUser = { ...user, isVerified: !user.isVerified };
          toast({
            title: `User ${updatedUser.isVerified ? 'Verified' : 'Unverified'}`,
            description: `${updatedUser.name} has been successfully ${updatedUser.isVerified ? 'verified' : 'unverified'}.`,
          });
          return updatedUser;
        }
        return user;
      })
    );
  };
  
  const toggleSubscription = (userId: string) => {
    setAllUsers(prevUsers =>
      prevUsers.map(user => {
        if (user.id === userId) {
          const newStatus = user.subscriptionStatus === 'Basic' ? 'Pro' : 'Basic';
          const updatedUser = { ...user, subscriptionStatus: newStatus };
          toast({
            title: 'Subscription Updated',
            description: `${updatedUser.name}'s plan has been changed to ${newStatus}.`,
          });
          return updatedUser;
        }
        return user;
      })
    );
  };


  const deleteUser = (userId: string) => {
    const userToDelete = allUsers.find(user => user.id === userId);
    if (userToDelete) {
      setAllUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
      toast({
        variant: 'destructive',
        title: 'User Deleted',
        description: `${userToDelete.name} has been removed from the platform.`,
      });
    }
  };

  const deleteDonation = (donationId: string) => {
    const donationToDelete = donations.find(d => d.id === donationId);
    if (donationToDelete) {
      setDonations(prevDonations => prevDonations.filter(d => d.id !== donationId));
      toast({
        variant: 'destructive',
        title: 'Donation Deleted',
        description: `The donation "${donationToDelete.food_name}" has been removed.`,
      });
    }
  };

  const handleTabChange = (value: string) => {
    router.push(`/dashboard/admin?tab=${value}`);
  }

  const handlePriceSave = () => {
    toast({
      title: "Pricing Updated",
      description: `The Pro plan price has been set to $${proPrice}/month.`,
    });
  }


  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Admin Dashboard</h1>
      </div>
      <Tabs value={tab} onValueChange={handleTabChange} className="w-full">
        <TabsList className={cn("grid w-full", isMainAdmin ? "grid-cols-4" : "grid-cols-3")}>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="donations">Donation Management</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscription Management</TabsTrigger>
          {isMainAdmin && <TabsTrigger value="settings">Platform Settings</TabsTrigger>}
        </TabsList>
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>All Users</CardTitle>
              <CardDescription>View, manage, and verify all users on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="hidden md:table-cell">Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allUsers.map((user) => {
                    const isUserAdmin = user.role === 'Admin' || user.role === 'Main Admin';
                    const canManageAdmins = loggedInUser.role === 'Main Admin';
                    
                    // An admin cannot manage themselves. A regular admin cannot manage another admin.
                    const canPerformAction = user.id !== loggedInUser.id && (canManageAdmins || !isUserAdmin);

                    return (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.role.includes('Admin') ? 'destructive' : 'secondary'}>{user.role}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{user.phone}</TableCell>
                        <TableCell>
                          {user.isVerified ? (
                            <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                              <Check className="mr-1 h-3 w-3" /> Verified
                            </Badge>
                          ) : (
                            <Badge variant="secondary">
                              <X className="mr-1 h-3 w-3" /> Not Verified
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          {canPerformAction ? (
                            <AlertDialog>
                              <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <span className="sr-only">Open menu</span>
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem onClick={() => toggleVerification(user.id)}>
                                  {user.isVerified ? (
                                    <><ShieldOff className="mr-2 h-4 w-4" /> Unverify User</>
                                  ) : (
                                    <><Shield className="mr-2 h-4 w-4" /> Verify User</>
                                  )}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                      <Trash2 className="mr-2 h-4 w-4" /> Delete User
                                    </DropdownMenuItem>
                                  </AlertDialogTrigger>
                              </DropdownMenuContent>
                            </DropdownMenu>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will permanently delete the user account
                                  and remove their data from our servers.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-destructive hover:bg-destructive/90"
                                  onClick={() => deleteUser(user.id)}
                                >
                                  Yes, delete user
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                          ) : (
                            <span className="text-xs text-muted-foreground">N/A</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="donations">
          <Card>
            <CardHeader>
              <CardTitle>All Donations</CardTitle>
              <CardDescription>Moderate and manage all donations across the platform.</CardDescription>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Food</TableHead>
                    <TableHead>Donor</TableHead>
                    <TableHead className="hidden md:table-cell">Claimed By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell text-right">Best Before</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {donations.map((donation) => (
                    <TableRow key={donation.id}>
                      <TableCell>
                        <div className="font-medium">{donation.food_name}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          {donation.quantity}
                        </div>
                      </TableCell>
                       <TableCell>{donation.donor_info.name}</TableCell>
                      <TableCell className="hidden md:table-cell">{donation.claimed_by_info?.name || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge variant={donation.status === 'Available' ? 'secondary' : donation.status === 'Claimed' || donation.status === 'PickedUp' ? 'default' : 'destructive'}>
                          {donation.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-right">{format(new Date(donation.best_before_date), 'PPP')}</TableCell>
                      <TableCell className="text-right">
                        <AlertDialog>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              {/* We can add Edit functionality here later */}
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                  <Trash2 className="mr-2 h-4 w-4" /> Delete Donation
                                </DropdownMenuItem>
                              </AlertDialogTrigger>
                            </DropdownMenuContent>
                          </DropdownMenu>
                           <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete this donation
                                from the platform.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                className="bg-destructive hover:bg-destructive/90"
                                onClick={() => deleteDonation(donation.id)}
                              >
                                Yes, delete donation
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="subscriptions">
          <Card>
            <CardHeader>
              <CardTitle>Subscription Management</CardTitle>
              <CardDescription>View and manage user subscription plans.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Current Plan</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.role.includes('Admin') ? 'destructive' : 'secondary'}>{user.role}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.subscriptionStatus === 'Pro' ? 'default' : 'outline'}>
                          {user.subscriptionStatus === 'Pro' && <Star className="mr-1 h-3 w-3 text-accent fill-accent" />}
                          {user.subscriptionStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          onClick={() => toggleSubscription(user.id)}
                          disabled={user.id === loggedInUser.id}
                        >
                          {user.subscriptionStatus === 'Basic' ? 'Upgrade to Pro' : 'Downgrade to Basic'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Platform Settings</CardTitle>
              <CardDescription>Manage global settings for the application. Only Main Admins can access this.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid gap-6" onSubmit={(e) => { e.preventDefault(); handlePriceSave(); }}>
                <div className="grid md:grid-cols-2 gap-4 items-end">
                   <div className="grid gap-2">
                    <Label htmlFor="pro-price">Pro Plan Price ($/month)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="pro-price"
                        type="number"
                        placeholder="10.00"
                        value={proPrice}
                        onChange={(e) => setProPrice(Number(e.target.value))}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <Button type="submit">Save Pricing</Button>
                </div>
              </form>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <p className="text-xs text-muted-foreground">Changes made here will affect the entire platform.</p>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}


export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminDashboard />
    </Suspense>
  )
}
