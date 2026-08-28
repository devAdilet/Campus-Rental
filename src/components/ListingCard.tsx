import Image from "next/image";
import Link from "next/link";

import { Prisma } from "@prisma/client";

type ListingWithRelations = Prisma.ListingGetPayload<{
    include: {
        images: true;
        category: true;
    };
 }>;

export default function ListingCard({ listing }: { listing: ListingWithRelations }) {
  return (
    <Link href={`/listings/${listing.id}`} className="block ">
        <div className="border rounded-lg p-4 shadow-md transition-shadow hover:shadow-lg">
            {listing.images && listing.images.length > 0 && (
                <Image
                src={listing.images[0].imageUrl}
                alt={listing.title}
                width={400}
                height={300}
                className="rounded-md"
                />
            )}
            <h2 className="text-xl font-semibold mt-2">{listing.title}</h2>
            <p className="text-gray-600 mt-1">{listing.description}</p>
            <p className="text-gray-800 mt-2">
                Daily Rate: ${(listing.dailyRateCents / 100).toFixed(2)}
            </p>
            <p className="text-gray-800">
                Deposit: ${(listing.depositCents / 100).toFixed(2)}
            </p>
        </div>
    </Link>
  );
}