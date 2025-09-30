import React, { useState } from "react";

export default function OliveCalculator() {
  const [crateCount, setCrateCount] = useState(0);
  const [totalGross, setTotalGross] = useState(0);
  const [crateWeight, setCrateWeight] = useState(2);
  const [pricePerKg, setPricePerKg] = useState(50);

  const netWeight = Math.max(0, totalGross - crateCount * crateWeight);
  const totalPayment = netWeight * pricePerKg;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-4">Zeytin Alım Hesaplayıcı</h1>

      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4">
        <label className="block">
          <span className="text-gray-700">Kasa Sayısı</span>
          <input
            type="number"
            min="0"
            value={crateCount}
            onChange={(e) => setCrateCount(Number(e.target.value))}
            className="mt-1 block w-full rounded-lg border px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="text-gray-700">Toplam Tartım (kg)</span>
          <input
            type="number"
            min="0"
            value={totalGross}
            onChange={(e) => setTotalGross(Number(e.target.value))}
            className="mt-1 block w-full rounded-lg border px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="text-gray-700">Kasa Ağırlığı (kg)</span>
          <input
            type="number"
            min="0"
            step="0.1"
            value={crateWeight}
            onChange={(e) => setCrateWeight(Number(e.target.value))}
            className="mt-1 block w-full rounded-lg border px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="text-gray-700">Fiyat (TL / kg)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={pricePerKg}
            onChange={(e) => setPricePerKg(Number(e.target.value))}
            className="mt-1 block w-full rounded-lg border px-3 py-2"
          />
        </label>

        <div className="mt-4 p-4 bg-gray-50 rounded-lg text-center">
          <p className="text-gray-700">Net Zeytin: <strong>{netWeight} kg</strong></p>
          <p className="text-gray-700">Ödenecek Tutar: <strong>{totalPayment} TL</strong></p>
        </div>
      </div>
    </div>
  );
              }
