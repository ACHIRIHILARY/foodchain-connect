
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
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { allUsers, donations } from '@/lib/data';
import { format } from 'date-fns';
import { Check, Shield, X } from 'lucide-react';

export default function AdminDashboardPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Admin Dashboard</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>View and manage all users on the platform.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="hidden md:table-cell">Contact</TableHead>
                <TableHead>Verified</TableHead>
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
                    <Badge variant={user.role === 'Admin' ? 'destructive' : 'secondary'}>{user.role}</Badge>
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
                    {!user.isVerified && (
                      <Button size="sm" variant="outline">Verify User</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Recent Donations</CardTitle>
          <CardDescription>An overview of all donations across the platform.</CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Food</TableHead>
                <TableHead>Donor</TableHead>
                <TableHead className="hidden md:table-cell">Claimed By</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Best Before</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {donations.map((donation) => (
                <TableRow key={donation.id}>
                  <TableCell>
                    <div className="font-medium">{donation.foodName}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      {donation.quantity}
                    </div>
                  </TableCell>
                   <TableCell>{donation.donor.name}</TableCell>
                  <TableCell className="hidden md:table-cell">{donation.claimedBy?.name || 'N/A'}</TableCell>
                  <TableCell>
                    <Badge variant={donation.status === 'Available' ? 'secondary' : donation.status === 'Claimed' || donation.status === 'PickedUp' ? 'default' : 'destructive'}>
                      {donation.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{format(donation.bestBeforeDate, 'PPP')}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
