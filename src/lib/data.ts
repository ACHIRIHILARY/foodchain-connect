
export type Donation = {
  id: string;
  food_name: string;
  quantity: string;
  category: 'Produce' | 'Baked Goods' | 'Dairy' | 'Canned Goods' | 'Prepared Meal';
  best_before_date: string; // ISO date string from backend
  status: 'Available' | 'Claimed' | 'PickedUp' | 'Expired';
  donor_info: {
    id: string;
    name: string;
  };
  claimed_by_info?: {
    id: string;
    name: string;
  };
  image_url?: string;
  image_hint?: string;
  created_at: string;
  updated_at: string;
};

// Helper function to convert backend donation to frontend format
export const convertDonationFromBackend = (backendDonation: any): Donation => {
  return {
    id: backendDonation.id,
    food_name: backendDonation.food_name,
    quantity: backendDonation.quantity,
    category: backendDonation.category,
    best_before_date: backendDonation.best_before_date,
    status: backendDonation.status,
    donor_info: backendDonation.donor_info,
    claimed_by_info: backendDonation.claimed_by_info,
    image_url: backendDonation.image_url,
    image_hint: backendDonation.image_hint,
    created_at: backendDonation.created_at,
    updated_at: backendDonation.updated_at,
  };
};

// Helper function to get display-friendly donation data
export const getDisplayDonation = (donation: Donation) => {
  return {
    ...donation,
    foodName: donation.food_name,
    bestBeforeDate: new Date(donation.best_before_date),
    donor: { name: donation.donor_info.name },
    claimedBy: donation.claimed_by_info ? { name: donation.claimed_by_info.name } : undefined,
    imageUrl: donation.image_url || '',
    imageHint: donation.image_hint || '',
  };
};

// Keep old mock data for backward compatibility, but update to use new format
export const donations: any[] = [
  {
    id: '1',
    food_name: 'Artisan Sourdough Loaves',
    quantity: '15 loaves',
    category: 'Baked Goods',
    best_before_date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    status: 'Available',
    donor_info: { id: 'user-101', name: 'The Daily Bread Bakery' },
    image_url: 'https://picsum.photos/seed/2/400/300',
    image_hint: 'baked goods',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    food_name: 'Organic Fuji Apples',
    quantity: '2 boxes',
    category: 'Produce',
    best_before_date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
    status: 'Claimed',
    donor_info: { id: 'user-123', name: 'Greenfield Grocers' },
    claimed_by_info: { id: 'user-112', name: 'Community Shelter' },
    image_url: 'https://picsum.photos/seed/3/400/300',
    image_hint: 'fresh fruit',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    food_name: 'Fresh Garden Salads',
    quantity: '30 units',
    category: 'Prepared Meal',
    best_before_date: new Date().toISOString(),
    status: 'PickedUp',
    donor_info: { id: 'user-123', name: 'SaladWorks' },
    claimed_by_info: { id: 'user-456', name: 'City Outreach Van' },
    image_url: 'https://picsum.photos/seed/4/400/300',
    image_hint: 'fresh vegetables',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    food_name: 'Whole Milk Cartons',
    quantity: '25 cartons',
    category: 'Dairy',
    best_before_date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
    status: 'Available',
    donor_info: { id: 'user-123', name: 'Corner Mart' },
    image_url: 'https://picsum.photos/seed/6/400/300',
    image_hint: 'dairy products',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    food_name: 'Canned Tomato Soup',
    quantity: '3 cases',
    category: 'Canned Goods',
    best_before_date: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString(),
    status: 'Expired',
    donor_info: { id: 'user-123', name: 'Super Savers' },
    image_url: 'https://picsum.photos/seed/5/400/300',
    image_hint: 'canned food',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
