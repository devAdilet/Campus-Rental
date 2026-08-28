// src/actions/booking.ts
"use server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

// Функция принимает только ОДИН аргумент от формы:
export async function createBooking(formData: FormData) {
  // 1. Достаем данные с помощью метода .get()
  const listingId = formData.get("listingId") as string;
  const startDateStr = formData.get("startDate") as string;
  const endDateStr = formData.get("endDate") as string;

  // Базовая валидация (всегда проверяй данные, пришедшие от пользователя!)
  if (!listingId || !startDateStr || !endDateStr) {
    return { success: false, message: 'Missing required fields' };
  }

  let isSuccess = false;

  try {
    // 2. Ищем тестового пользователя (Mock Authentication)
    // Т.к. у нас пока нет системы логина, просто берем ПЕРВОГО пользователя из базы
    const mockUser = await prisma.user.findFirst();
    if (!mockUser) throw new Error("No test user found in DB");

    // 3. Высчитываем тестовую цену (позже мы сделаем правильный расчет по дням)
    const testTotalPriceCents = 1500; // $15.00 для теста

    // 4. Твоя очередь: напиши запрос на создание брони
    await prisma.booking.create({
      data: {
        listingId: listingId,
        startDate: new Date(startDateStr),
        endDate: new Date(endDateStr),
        renterId: mockUser.id, // <-- Передаем ID арендатора!
        totalPriceCents: testTotalPriceCents,
        status: "pending" // Состояние по умолчанию
      },
    });

    isSuccess = true;
    console.log(isSuccess)
    console.log("✅ Успешная бронь создана!");

  } catch (error) {
    console.error("Ошибка при бронировании:", error);
    return { success: false, message: 'Failed to create booking' };
  }
  if (isSuccess) {
    redirect("/");
  }
  
}