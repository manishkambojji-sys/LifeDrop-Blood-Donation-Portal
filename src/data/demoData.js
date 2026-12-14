export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
export const REQUEST_STATUSES = ['Open', 'Pending', 'Closed'];

// These profiles are clearly marked sample records and contain no contact details.
export const DEMO_DONORS = [
  { id: 'demo-1', name: 'Aarav Sharma', age: 27, gender: 'Male', bloodGroup: 'O+', city: 'Ludhiana', address: 'Model Town', lastDonation: '2026-08-12', available: true, sample: true },
  { id: 'demo-2', name: 'Priya Nair', age: 31, gender: 'Female', bloodGroup: 'A+', city: 'Chandigarh', address: 'Sector 17', lastDonation: '2026-06-08', available: true, sample: true },
  { id: 'demo-3', name: 'Rohan Mehta', age: 29, gender: 'Male', bloodGroup: 'B-', city: 'Ludhiana', address: 'Sarabha Nagar', lastDonation: '2026-09-22', available: false, sample: true },
  { id: 'demo-4', name: 'Simran Kaur', age: 24, gender: 'Female', bloodGroup: 'AB+', city: 'Amritsar', address: 'Ranjit Avenue', lastDonation: '', available: true, sample: true },
  { id: 'demo-5', name: 'Vikram Singh', age: 35, gender: 'Male', bloodGroup: 'O-', city: 'Chandigarh', address: 'Sector 22', lastDonation: '2026-05-02', available: true, sample: true },
  { id: 'demo-6', name: 'Ishita Rao', age: 26, gender: 'Female', bloodGroup: 'B+', city: 'Delhi', address: 'South Delhi', lastDonation: '2026-07-14', available: true, sample: true },
  { id: 'demo-7', name: 'Kabir Das', age: 33, gender: 'Male', bloodGroup: 'AB-', city: 'Jaipur', address: 'Vaishali Nagar', lastDonation: '', available: false, sample: true },
  { id: 'demo-8', name: 'Meera Iyer', age: 28, gender: 'Female', bloodGroup: 'A-', city: 'Mumbai', address: 'Andheri West', lastDonation: '2026-04-21', available: true, sample: true },
];

// Homepage awareness artwork is kept as data and rendered with map() in HomePage.
export const AWARENESS_IMAGES = [
  { src: '/images/donation-heart.svg', alt: 'A heart formed around a blood drop', description: 'A single donation can support several patients.' },
  { src: '/images/donation-community.svg', alt: 'Illustration of a community sharing support', description: 'Care grows stronger when a community comes together.' },
  { src: '/images/donation-care.svg', alt: 'Healthcare themed illustration with a heart', description: 'Everyday generosity can make a lasting impact.' },
];

export const emptyDonor = { name: '', age: '', gender: '', bloodGroup: '', city: '', address: '', phone: '', email: '', lastDonation: '', available: true };
export const emptyRequest = { patientName: '', bloodGroup: '', hospital: '', city: '', units: '1', phone: '', urgency: 'Standard', notes: '' };
