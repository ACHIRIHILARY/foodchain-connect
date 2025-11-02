
export type Donation = {
  id: string;
  foodName: string;
  quantity: string;
  category: 'Produce' | 'Baked Goods' | 'Dairy' | 'Canned Goods' | 'Prepared Meal';
  bestBeforeDate: Date;
  status: 'Available' | 'Claimed' | 'PickedUp' | 'Expired';
  donor: {
    name: string;
  };
  claimedBy?: {
    name: string;
  };
  imageUrl: string;
  imageHint: string;
};

export const donations: Donation[] = [
  {
    id: '1',
    foodName: 'Artisan Sourdough Loaves',
    quantity: '15 loaves',
    category: 'Baked Goods',
    bestBeforeDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    status: 'Available',
    donor: { name: 'The Daily Bread Bakery' },
    imageUrl: 'https://picsum.photos/seed/2/400/300',
    imageHint: 'baked goods'
  },
  {
    id: '2',
    foodName: 'Organic Fuji Apples',
    quantity: '2 boxes',
    category: 'Produce',
    bestBeforeDate: new Date(new Date().setDate(new Date().getDate() + 3)),
    status: 'Claimed',
    donor: { name: 'Greenfield Grocers' },
    claimedBy: { name: 'Community Shelter' },
    imageUrl: 'https://picsum.photos/seed/3/400/300',
    imageHint: 'fresh fruit'
  },
  {
    id: '3',
    foodName: 'Fresh Garden Salads',
    quantity: '30 units',
    category: 'Prepared Meal',
    bestBeforeDate: new Date(),
    status: 'PickedUp',
    donor: { name: 'SaladWorks' },
    claimedBy: { name: 'City Outreach Van' },
    imageUrl: 'https://picsum.photos/seed/4/400/300',
    imageHint: 'fresh vegetables'
  },
  {
    id: '4',
    foodName: 'Whole Milk Cartons',
    quantity: '25 cartons',
    category: 'Dairy',
    bestBeforeDate: new Date(new Date().setDate(new Date().getDate() + 5)),
    status: 'Available',
    donor: { name: 'Corner Mart' },
    imageUrl: 'https://picsum.photos/seed/6/400/300',
    imageHint: 'dairy products'
  },
  {
    id: '5',
    foodName: 'Canned Tomato Soup',
    quantity: '3 cases',
    category: 'Canned Goods',
    bestBeforeDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
    status: 'Expired',
    donor: { name: 'Super Savers' },
    imageUrl: 'https://picsum.photos/seed/5/400/300',
    imageHint: 'canned food'
  },
];

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Donor' | 'Receiver' | 'Admin' | 'Main Admin';
  phone: string;
  address: string;
  isVerified: boolean;
  subscriptionStatus: 'Basic' | 'Pro';
}

// The sampleUser represents the currently "logged-in" user.
// To test different roles, change this user's role.
export const sampleUser: User = {
    id: 'user-001',
    name: 'Main Admin User',
    email: 'main.admin@foodchain.com',
    role: 'Main Admin',
    phone: '555-000-0001',
    address: '1 Super Admin Plaza, Anytown, USA',
    isVerified: true,
    subscriptionStatus: 'Pro'
};

export const allUsers: User[] = [
  sampleUser,
  {
    id: 'user-789',
    name: 'Standard Admin',
    email: 'admin@foodchain.com',
    role: 'Admin',
    phone: '555-555-5555',
    address: '1 Admin Plaza, Anytown, USA',
    isVerified: true,
    subscriptionStatus: 'Pro'
  },
  {
    id: 'user-123',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    role: 'Donor',
    phone: '555-123-4567',
    address: '123 Main St, Anytown, USA',
    isVerified: true,
    subscriptionStatus: 'Basic'
  },
  {
    id: 'user-456',
    name: 'John Smith',
    email: 'john.smith@charity.org',
    role: 'Receiver',
    phone: '555-987-6543',
    address: '456 Oak Ave, Anytown, USA',
    isVerified: true,
    subscriptionStatus: 'Basic'
  },
  {
    id: 'user-101',
    name: 'The Daily Bread Bakery',
    email: 'contact@dailybread.com',
    role: 'Donor',
    phone: '555-333-4444',
    address: '789 Pine St, Anytown, USA',
    isVerified: false,
    subscriptionStatus: 'Pro'
  },
  {
    id: 'user-112',
    name: 'Community Shelter',
    email: 'intake@communityshelter.org',
    role: 'Receiver',
    phone: '555-222-1111',
    address: '101 Shelter Ln, Anytown, USA',
    isVerified: true,
    subscriptionStatus: 'Basic'
  }
];
