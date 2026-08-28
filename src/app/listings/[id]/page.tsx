// src/app/listings/[id]/page.tsx
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import { createBooking } from "@/actions/booking";
import BookingForm from "@/components/BookingForm";

// Типизируем пропсы страницы: Next.js передает параметры URL в объект params
interface ListingPageProps {
  params: {
    id: string;
  };
}

export default async function ListingDetailsPage({ params }: ListingPageProps) {
  // 1. Вытаскиваем ID из params
  const { id } = await params;

  // 2. Сделай запрос в Prisma. 
  // Используй findUnique.
  // ВАЖНО: В include обязательно добавь `owner: true` (или выбери конкретные поля владельца),
  // а также `images: true` и `category: true`.
  const listing = await prisma.listing.findUnique({
    where: { id },
    include: {
      owner: true,
      images: true,
      category: true,
    },
  });

  // 3. Краевой случай: Если объявление с таким ID не найдено в БД — показываем 404
  if (!listing) {
    notFound(); // Эта функция прерывает рендер и показывает страницу 404
  }

  // 4. Верстка страницы
  return (
    <main className="max-w-4xl mx-auto p-8 mt-10">
      {/* 
        Реализуй верстку здесь:
        - Покажи заголовок (h1)
        - Покажи главную картинку (большую)
        - Имя владельца (listing.owner.fullName) и его рейтинг
        - Описание
        - Цену за день и депозит 
        - Кнопку "Забронировать" (пока просто пустую)
      */}
      <div>
        <h1 className="text-3xl font-bold">{listing.title}</h1>
        {/* {listing.images && listing.images.length > 0 && (
        //   <Image
        //     src={listing.images[0].imageUrl}
        //     alt={listing.title}
        //     width={800}
        //     height={600}
        //     className="rounded-md mt-4"
        //   />
        )}
        <p className="text-gray-600 mt-4">{listing.description}</p> */}
        <p className="text-gray-800 mt-2">
          Daily Rate: ${(listing.dailyRateCents / 100).toFixed(2)}
        </p>
        <p className="text-gray-800">
          Deposit: ${(listing.depositCents / 100).toFixed(2)}
        </p>
        <p className="text-gray-800 mt-2">
          Owner: {listing.owner.fullName} (Rating: {listing.owner.rating})
        </p>
        <BookingForm listingId={listing.id} dailyRateCents={listing.dailyRateCents} />
      </div>
    </main>
  );
}