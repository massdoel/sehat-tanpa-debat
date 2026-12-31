"use client";

import type { FormEvent } from "react";
import { services } from "./services";

const whatsappNumber = "6288213943724";

export default function AppointmentForm({
  selectedService,
}: {
  selectedService?: string;
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const visitDate = data.get("date");
    const formattedDate =
      typeof visitDate === "string" && visitDate
        ? new Date(`${visitDate}T00:00:00`).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "";
    const complaint = data.get("complaint");
    const message = [
      "Assalamu'alaikum, saya ingin membuat janji temu terapi di Sehat Tanpa Debat.",
      "",
      "RINGKASAN JANJI TEMU BEKAM",
      `Nama lengkap: ${data.get("name")}`,
      `Nomor WhatsApp: ${data.get("phone")}`,
      `Layanan: ${data.get("service")}`,
      `Preferensi terapis: ${data.get("therapist")}`,
      `Tanggal terapi: ${formattedDate}`,
      `Pilihan waktu: ${data.get("time")}`,
      `Keluhan utama / alamat homecare: ${
        typeof complaint === "string" && complaint.trim()
          ? complaint.trim()
          : "Tidak ada keterangan"
      }`,
      "",
      "Mohon konfirmasi ketersediaan jadwal. Terima kasih.",
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const fieldClass =
    "mt-1 block h-11 w-full rounded-md border border-[#e8cbc5] bg-[#fffaf8] px-3 text-sm text-[#382522] outline-none transition placeholder:text-[#8790a0] focus:border-[#850018] focus:ring-2 focus:ring-[#850018]/10";
  const labelClass = "block text-xs font-semibold text-[#382522]";

  return (
    <section className="rounded-xl border border-[#e8cbc5] bg-white p-6 sm:p-8 sm:pb-7">
      <div className="mb-10">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#426a4e]">
          Formulir Janji Temu
        </p>
        <h1 className="font-serif text-[28px] font-bold leading-tight tracking-tight text-[#35211e] sm:text-[30px]">
          Jadwalkan Sesi Bekam Anda
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-[#755f5a]">
          Lengkapi data di bawah ini untuk menyiapkan pesan pendaftaran langsung ke Admin Sehat Tanpa Debat.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-6 grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-5">
          <div>
            <label htmlFor="booking-name" className={labelClass}>Nama Lengkap</label>
            <input
              id="booking-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Contoh: Budi Santoso"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="booking-phone" className={labelClass}>Nomor WhatsApp</label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="0812-xxxx-xxxx"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="booking-service" className={labelClass}>Pilih Layanan</label>
            <select
              id="booking-service"
              name="service"
              required
              defaultValue={selectedService ?? services[0].title}
              className={fieldClass}
            >
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="booking-therapist" className={labelClass}>Preferensi Terapis</label>
            <select
              id="booking-therapist"
              name="therapist"
              required
              defaultValue="Terapis Pria"
              className={fieldClass}
            >
              <option>Terapis Pria</option>
              <option>Terapis Wanita</option>
              <option>Tidak ada preferensi</option>
            </select>
          </div>
          <div>
            <label htmlFor="booking-date" className={labelClass}>Tanggal Terapi</label>
            <input
              id="booking-date"
              name="date"
              type="date"
              required
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="booking-time" className={labelClass}>Pilihan Waktu</label>
            <select
              id="booking-time"
              name="time"
              required
              defaultValue="Pagi (08.00 - 11.30 WIB)"
              className={fieldClass}
            >
              <option>Pagi (08.00 – 11.30 WIB)</option>
              <option>Siang (12.00 – 15.00 WIB)</option>
              <option>Sore (15.30 – 20.00 WIB)</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="booking-complaint" className={labelClass}>
            Keluhan Utama / Alamat (Jika Homecare)
          </label>
          <textarea
            id="booking-complaint"
            name="complaint"
            rows={3}
            placeholder="Tuliskan keluhan utama atau alamat lengkap jika memilih layanan homecare"
            className="mt-1 block min-h-[94px] w-full resize-y rounded-md border border-[#e8cbc5] bg-[#fffaf8] px-3 py-2 text-sm text-[#382522] outline-none transition placeholder:text-[#8790a0] focus:border-[#850018] focus:ring-2 focus:ring-[#850018]/10"
          />
        </div>

        <button
          type="submit"
          className="flex h-[46px] w-full items-center justify-center rounded-md bg-[#850018] px-5 text-xs font-semibold text-white transition hover:bg-[#6f0014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
        >
          Buat Ringkasan &amp; Link WhatsApp
        </button>
      </form>
    </section>
  );
}
