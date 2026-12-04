export const business = {
  name: "Midway Tire & Auto Center",
  phone: "+1 (301) 762-1660",
  phoneLink: "tel:+13017621660",
  email: "midwayautoservices9@gmail.com",
  address: "16073–16065 Frederick Rd, Rockville, MD 20855",
  hours: [
    { days: "Monday–Friday", hours: "8:00 AM–6:00 PM" },
    { days: "Saturday", hours: "8:00 AM–3:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],
  bookingUrl:
    "https://link.midwaytireofrockville.com/widget/form/SSJQXhkgPNIkbWGFAFLU",
  googleBusinessUrl:
    "https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJX1NdMZbSt4kR0-LdavhpOYQ",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJX1NdMZbSt4kR0-LdavhpOYQ",
  websiteUrl: "https://midwaytireofrockville.com",
} as const;

export const publishedPromotions = [
  "10% off brake service labor",
  "15% off cooling-system service labor",
  "Free lifetime tire rotations with a tire purchase",
  "$10 oil-change coupon",
] as const;
