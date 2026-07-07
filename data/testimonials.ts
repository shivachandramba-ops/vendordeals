import { Testimonial } from "@/lib/types";

const avatar = (seed: string) =>
  `https://api.dicebear.com/7.x/personas/svg?seed=${encodeURIComponent(seed)}`;

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Rohit Malhotra",
    role: "Procurement Manager",
    company: "Freshpack Foods",
    avatar: avatar("Rohit Malhotra"),
    quote:
      "We submitted one requirement and had five verified suppliers respond within a day. It cut our sourcing time in half.",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Ayesha Khan",
    role: "Operations Head",
    company: "Khan Retail Group",
    avatar: avatar("Ayesha Khan"),
    quote:
      "The quality of suppliers on VendorDeals is genuinely better than the usual directories we used before.",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Vivek Sharma",
    role: "Founder",
    company: "Sharma Constructions",
    avatar: avatar("Vivek Sharma"),
    quote:
      "Comparing quotes side by side saved us real money on our last bulk cement order.",
    rating: 4,
  },
  {
    id: "test-4",
    name: "Priya Nair",
    role: "Supply Chain Lead",
    company: "Nair Exports",
    avatar: avatar("Priya Nair"),
    quote:
      "Simple, fast, and free. We now use it as our default channel for every new sourcing requirement.",
    rating: 5,
  },
  {
    id: "test-5",
    name: "Arjun Reddy",
    role: "Director",
    company: "Reddy Furnishings",
    avatar: avatar("Arjun Reddy"),
    quote:
      "As a supplier, the RFQs we receive are well qualified. Our conversion rate has clearly improved.",
    rating: 4,
  },
  {
    id: "test-6",
    name: "Meera Iyer",
    role: "Buyer",
    company: "Iyer Hospitality",
    avatar: avatar("Meera Iyer"),
    quote:
      "The verified badge actually means something here — we've had zero issues with the suppliers we picked.",
    rating: 5,
  },
];
