"use client";

import type { FormEvent } from "react";

const whatsappNumber = "6288213943724";

export default function QuickBookingForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const message = [
      "Assalamu'alaikum, saya ingin menyiapkan jadwal layanan.",
      `Nama: ${formData.get("name")}`,
      `Layanan: ${formData.get("service")}`,
      `Rencana hari/tanggal: ${formData.get("date")}`,
      `Keluhan utama: ${formData.get("complaint") || "-"}`,
    ].join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-[#f0d1cd] bg-[#fff9f7] p-4 sm:p-5"
    >
      <h3 className="text-[15px] font-semibold text-[#382522]">
        Formulir Jadwal Cepat
      </h3>
      <p className="mb-4 mt-1 text-[10px] leading-relaxed text-[#806963]">
        Isi ringkas data di bawah untuk menyiapkan format pesan janji temu.
      </p>

      <label className="mb-3 block text-[9px] font-medium text-[#382522]">
        Nama Lengkap
        <input
          required
          name="name"
          autoComplete="name"
          placeholder="Contoh: Budi Santoso"
          className="mt-1 block h-8 w-full rounded-md border border-[#efd1cd] bg-white px-2 text-[11px] outline-none focus:border-[#850018] focus:ring-2 focus:ring-[#850018]/15"
        />
      </label>

      <div className="mb-3 grid grid-cols-2 gap-2">
        <label className="block text-[9px] font-medium text-[#382522]">
          Pilih Layanan
          <select
            name="service"
            className="mt-1 block h-8 w-full rounded-md border border-[#efd1cd] bg-white px-2 text-[10px] outline-none focus:border-[#850018] focus:ring-2 focus:ring-[#850018]/15"
          >
            <option>Bekam Sunnah (1 Jam)</option>
            <option>Bekam TIKSAR (1,5-2 Jam)</option>
            <option>Bekam Sunnah Homecare</option>
            <option>Bekam TIKSAR Homecare</option>
            <option>Konsultasi</option>
            <option>Totok Punggung</option>
          </select>
        </label>
        <label className="block text-[9px] font-medium text-[#382522]">
          Rencana Hari/Tanggal
          <input
            required
            name="date"
            type="date"
            className="mt-1 block h-8 w-full rounded-md border border-[#efd1cd] bg-white px-2 text-[10px] outline-none focus:border-[#850018] focus:ring-2 focus:ring-[#850018]/15"
          />
        </label>
      </div>

      <label className="mb-3 block text-[9px] font-medium text-[#382522]">
        Keluhan Utama (Opsional)
        <textarea
          name="complaint"
          rows={3}
          placeholder="Contoh: Pegal di bahu kanan dan punggung bagian atas"
          className="mt-1 block w-full resize-y rounded-md border border-[#efd1cd] bg-white px-2 py-2 text-[10px] outline-none focus:border-[#850018] focus:ring-2 focus:ring-[#850018]/15"
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-md bg-[#850018] px-3 py-2 text-[10px] font-medium text-white transition-colors hover:bg-[#6f0014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
      >
        Siapkan Pesan Pendaftaran
      </button>
    </form>
  );
}
