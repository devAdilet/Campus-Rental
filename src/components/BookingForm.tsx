"use client";
import { createBooking } from "@/actions/booking";
import { useState } from "react";

interface BookingFormProps {
  listingId: string;
  dailyRateCents: number;
}

export default function BookingForm({ listingId, dailyRateCents }: BookingFormProps) {
    return (
        <form action={createBooking} className="mt-8 bg-gray-900 p-6 rounded-lg border border-gray-800">
      
      {/* Скрытый инпут, чтобы передать ID на сервер вместе с формой */}
      <input type="hidden" name="listingId" value={listingId} />
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-sm text-gray-400 mb-1">Start Date</label>
          <input 
            type="date" 
            name="startDate" 
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" 
            required 
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm text-gray-400 mb-1">End Date</label>
          <input 
            type="date" 
            name="endDate" 
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" 
            required 
          />
        </div>
      </div>
      <button 
        type="submit" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg w-full transition-colors"
      >
        Book Now
      </button>
    </form>
    );
}
