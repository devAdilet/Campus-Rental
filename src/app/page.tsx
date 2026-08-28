import Image from "next/image";
import { prisma } from "@/lib/prisma";
import ListingCard from "@/components/ListingCard";


export default async function Home() {

  const listings = await prisma.listing.findMany({

  });

  if (listings.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-between p-24">
        <h1 className="text-3xl font-bold">No listings found</h1>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-white">
      <h1 className="text-3xl font-bold text-center text-gray-800">Campus Rental</h1>
      <ListingCard key={listings[0].id} listing={listings[0]} />
    </main>
  );
} 