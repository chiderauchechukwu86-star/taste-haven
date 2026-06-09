import { useState } from "react";

export default function Booking() {

  const tables = [
    {
      name: "Standard Table",
      price: "₦5,000",
      description: "Comfortable table for 2–4 guests.",
    },
    {
      name: "VIP Table",
      price: "₦10,000",
      description: "Private seating with premium service.",
    },
    {
      name: "Outdoor Table",
      price: "₦7,500",
      description: "Relaxed dining with fresh air ambiance.",
    },
    {
      name: "Luxury Booth",
      price: "₦15,000",
      description: "Exclusive booth for special occasions.",
    },
  ];

  const [selectedTable, setSelectedTable] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  return (
    <div className="bg-[#f8f8f8] min-h-screen pt-28 px-6 pb-28">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto text-center mb-16">

        <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
          Reservation
        </p>

        <h1 className="text-5xl font-light mt-4">
          Book a Table
        </h1>

        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          Choose your table, then select date and time for your reservation.
        </p>

      </div>

      {/* TABLE GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {tables.map((table, index) => (
          <div
            key={index}
            onClick={() => setSelectedTable(table)}
            className={`bg-white rounded-2xl p-6 border shadow-sm hover:shadow-xl transition cursor-pointer ${
              selectedTable?.name === table.name
                ? "border-black"
                : "border-gray-200"
            }`}
          >

            <h2 className="text-xl font-semibold">{table.name}</h2>

            <p className="text-gray-500 text-sm mt-2">
              {table.description}
            </p>

            <p className="mt-4 font-bold text-lg">{table.price}</p>

          </div>
        ))}

      </div>

      {/* DATE + TIME PICKER */}
      {selectedTable && (
        <div className="max-w-2xl mx-auto mt-12 bg-white p-6 rounded-2xl shadow-md space-y-4">

          <h3 className="text-lg font-semibold mb-2">
            Select Date & Time
          </h3>

          {/* DATE */}
          <input
            type="date"
            className="w-full border p-3 rounded-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* TIME */}
          <input
            type="time"
            className="w-full border p-3 rounded-lg"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

        </div>
      )}

      {/* FIXED BOOK BUTTON */}
      {selectedTable && date && time && (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg p-4 flex justify-center z-50">

          <a
            href={`https://wa.me/2348000000000?text=Hello, I want to book a ${selectedTable.name} (${selectedTable.price}) for ${date} at ${time}`}
            target="_blank"
            className="bg-black text-white px-10 py-3 rounded-full w-full max-w-sm text-center"
          >
            Book {selectedTable.name}
          </a>

        </div>
      )}

    </div>
  );
}