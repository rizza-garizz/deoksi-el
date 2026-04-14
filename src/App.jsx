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

  const handleBooking = (item) => {
    const phoneNumber = "6282333344919";
    const text = `Halo Deoksi Beauty Clinic,\n\nSaya ingin melakukan booking untuk treatment berikut:\n\n*Paket:* ${item.name}\n*Harga:* ${formatPrice(item.price)}\n\n*Nama Pengunjung:* \n*Tanggal Booking:* \n*Jam Booking:* \n\nMohon informasi ketersediaan jadwalnya. Terima kasih.`;
    
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header Logo */}
      <header className="bg-white px-6 py-6 flex justify-center border-b border-slate-200">
        <div className="flex flex-col items-center">
          <div className="flex items-baseline font-black text-4xl sm:text-5xl" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            <span className="text-[#EF7C22] tracking-tighter">DEOKSI</span>
            <span className="text-[#3A3A3A] tracking-tighter ml-1">Clinic</span>
          </div>
          <div className="text-[#3A3A3A] text-[0.65rem] sm:text-xs font-bold tracking-[0.3em] mt-1 ml-1">
            BEAUTY CENTER
          </div>
        </div>
      </header>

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

                      {/* Tombol CTA Booking WhatsApp */}
                      <button 
                        onClick={() => handleBooking(item)}
                        className="flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20b858] text-white px-4 py-2 text-sm font-semibold transition-all shadow-md shadow-green-500/20 hover:shadow-lg hover:-translate-y-0.5"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Book Now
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
