import React, { useState, useMemo } from "react";

export default function AestheticClinicMenuWebsite() {
  const categories = [
    {
      title: "Facial Basic",
      items: [
        { name: "Facial Basic", price: 165000 },
        { name: "Facial Detox", price: 250000 },
        { name: "Facial Revitalis / Ice Globe Brightening", price: 210000 },
        { name: "Facial Revitalis / Ice Globe Acne", price: 210000 },
        { name: "Facial Peeling Acne", price: 250000 },
        { name: "Facial Peeling Melasma", price: 250000 },
        { name: "Facial Carboxy Glow", price: 450000 },
        { name: "Facial Hydra", price: 250000 },
        { name: "Facial Oxygenio", price: 400000 },
      ],
    },
    {
      title: "Laser & Peeling",
      items: [
        { name: "IPL Laser", price: 300000 },
        { name: "Pico Laser", price: 700000 },
        { name: "Peeling Badan / Pot", price: 300000 },
        { name: "Peeling Arm / Leher / Mata", price: 200000 },
      ],
    },
    {
      title: "Combo Treatment",
      items: [
        { name: "IPL + Facial Peeling Acne / Melasma", price: 500000 },
        { name: "IPL + Facial Oxygenio", price: 600000 },
        { name: "IPL + Facial Carboxy Glow", price: 650000 },
        { name: "IPL + Facial Detox", price: 460000 },
        { name: "IPL + Facial Revitalis Acne / Brightening", price: 440000 },
        { name: "IPL + Facial Hydra", price: 460000 },
        { name: "Facial Hydra + Carboxy Glow", price: 650000 },
        { name: "Facial Hydra + Peeling Melasma / Acne", price: 400000 },
        { name: "Facial Detox + Hydra", price: 450000 },
        { name: "HIFU Double Chin + Messo", price: 1000000 },
      ],
    },
    {
      title: "Botox",
      items: [
        { name: "Botox Full Face", price: 2500000 },
        { name: "Botox Rahang", price: 1600000 },
        { name: "Botox Upper Face", price: 1300000 },
        { name: "Botox Kore / Unit", price: 600000 },
      ],
    },
    {
      title: "Booster",
      items: [
        { name: "Booster Acne", price: 1300000 },
        { name: "Booster Melaskin", price: 1500000 },
        { name: "Booster Brightening", price: 1300000 },
        { name: "Booster Glass Skin", price: 1600000 },
        { name: "Salmon DNA PN", price: 2000000 },
        { name: "Eye / Lips Booster", price: 900000 },
        { name: "Colstin 10cc", price: 6500000 },
      ],
    },
    {
      title: "HIFU & Thread Lift",
      items: [
        { name: "HIFU Face", price: 600000 },
        { name: "All Filler", price: 1700000 },
        { name: "Cannula", price: 100000 },
        { name: "Thread Lift Hidung 8 Benang", price: 2400000 },
        { name: "Thread Lift Hidung 4 Benang", price: 1400000 },
        { name: "Thread Lift Pipi 4 Benang", price: 2600000 },
        { name: "Thread Lift Pipi 8 Benang", price: 4800000 },
      ],
    },
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua Level");

  const formatPrice = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  const allItems = categories.flatMap((category) =>
    category.items.map((item) => ({ ...item, category: category.title }))
  );

  const cheapest = [...allItems].sort((a, b) => a.price - b.price)[0];
  const priciest = [...allItems].sort((a, b) => b.price - a.price)[0];
  const totalItems = allItems.length;

  // Logika pencarian dan filter kategori
  const filteredCategories = useMemo(() => {
    return categories
      .map((cat) => {
        // Filter kategori jika tidak memilih "Semua Level"
        if (activeCategory !== "Semua Level" && cat.title !== activeCategory) {
          return null;
        }

        // Filter berdasarkan kata pencarian
        const filteredItems = cat.items.filter((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (filteredItems.length === 0) return null;

        return { ...cat, items: filteredItems };
      })
      .filter(Boolean);
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-400 to-amber-500 text-white">
        <div className="absolute inset-0 opacity-20 hidden sm:block">
          <div className="absolute -left-10 top-10 h-64 w-64 rounded-full bg-white blur-3xl mix-blend-overlay" />
          <div className="absolute right-10 bottom-0 h-80 w-80 rounded-full bg-yellow-200 blur-3xl mix-blend-overlay" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-16 lg:px-8 lg:py-24 text-center sm:text-left">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/20 border border-white/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                Pricelist 2024
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Menu Treatment
                <span className="block text-orange-100 font-medium mt-2 text-2xl sm:text-4xl">Klinik Kecantikan Aesthetic</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-orange-50 sm:text-lg mx-auto sm:mx-0">
                Temukan perawatan terbaik yang sesuai dengan kebutuhan kulit Anda. Dari facial hingga hifu, semuanya tersedia di sini.
              </p>
            </div>

            {/* Statistik kilat yang lebih rapi tersusun */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 md:w-64 mx-auto w-full">
              <div className="rounded-2xl bg-white/10 p-4 border border-white/20 backdrop-blur-md shadow-lg">
                <p className="text-xs text-orange-100 uppercase tracking-wide">Total Tersedia</p>
                <p className="mt-1 text-2xl font-bold">{totalItems} <span className="text-sm font-normal">layanan</span></p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 border border-white/20 backdrop-blur-md shadow-lg">
                <p className="text-xs text-orange-100 uppercase tracking-wide">Mulai Dari</p>
                <p className="mt-1 text-xl font-bold">{formatPrice(cheapest.price)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Area Sticky Filter & Search */}
      <section className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm py-4">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Cari nama treatment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border-none bg-slate-100 py-3 pl-10 pr-4 text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow"
              />
            </div>

            {/* Kategori Tabs Horizontal Scroll */}
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide -mx-6 px-6 sm:mx-0 sm:px-0">
              <button
                onClick={() => setActiveCategory("Semua Level")}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${activeCategory === "Semua Level"
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
              >
                Semua
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.title}
                  onClick={() => setActiveCategory(cat.title)}
                  className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${activeCategory === cat.title
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Menu Area */}
      <section className="mx-auto max-w-5xl px-6 py-10 lg:px-8 lg:py-14 min-h-[50vh]">

        {/* Pesan saat tidak ada hasil pencarian */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
            <svg className="mx-auto h-12 w-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-semibold text-slate-800">Tidak ada hasil ditemukan</h3>
            <p className="mt-2 text-sm text-slate-500">
              Tidak ada treatment dengan nama atau kategori "{searchQuery}". <br /> Coba gunakan kata kunci lain.
            </p>
            <button
              onClick={() => { setSearchQuery(""); setActiveCategory("Semua Level"); }}
              className="mt-6 px-6 py-2 bg-orange-100 text-orange-700 font-medium rounded-full hover:bg-orange-200"
            >
              Reset Pencarian
            </button>
          </div>
        )}

        <div className="space-y-12">
          {filteredCategories.map((category) => (
            <div key={category.title} className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-slate-800">{category.title}</h2>
                <div className="h-px flex-1 bg-slate-200"></div>
                <span className="text-sm font-medium text-slate-500 bg-slate-100 py-1 px-3 rounded-full">
                  {category.items.length} Menu
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div>
                      <h4 className="text-lg font-semibold text-slate-800 group-hover:text-orange-600 transition-colors pr-20">
                        {item.name}
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">{category.title}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-lg font-bold text-slate-800">
                        {formatPrice(item.price)}
                      </div>

                      {/* Tombol visual CTA (Opsional jika ingin menambahkan fitur beli/booking nentinya) */}
                      <button className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer sederhana */}
      <footer className="text-center py-8 border-t border-slate-200 bg-white">
        <p className="text-sm text-slate-500">© 2024 Deoksi Beauty Clinic.</p>
      </footer>
    </div>
  );
}
