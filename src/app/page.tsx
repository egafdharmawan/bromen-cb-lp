"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

// Replace base Cloudinary folder path with your cloud account details
const CLOUDINARY_BASE = "https://res.cloudinary.com/daxjf0uyj/image/upload/v1786991384/";

const LandingPage: React.FC = () => {
  const products = [
    {
      id: 1,
      name: "Meteorite Brightening",
      image: `${CLOUDINARY_BASE}/04._FW_Meteorite_ympzyu.png`,
      desc: "Menggunakan partikel Meteorite asli untuk mengangkat sel kulit mati dan mencerahkan wajah kusam dalam sekejap."
    },
    {
      id: 2,
      name: "Oil Control Facial",
      image: `${CLOUDINARY_BASE}/05._FW_Oil_cky7ps.png`,
      desc: "Diformulasikan khusus untuk kulit berminyak, menjaga wajah tetap matte dan bebas kilap hingga 12 jam."
    },
    {
      id: 3,
      name: "Acne Fight Expert",
      image: `${CLOUDINARY_BASE}/06._FW_Acne_ivkw7c.png`,
      desc: "Solusi cepat mengempeskan jerawat dan meredakan kemerahan dengan kandungan anti-bakteri yang aman di kulit."
    },
    {
      id: 4,
      name: "Everest Cool Facewash",
      image: `${CLOUDINARY_BASE}/07._FW_Everest_mancyx.png`,
      desc: "Sensasi dingin es dari puncak Everest yang menyegarkan pori-pori dan memberikan energi instan pada wajah."
    },
    {
      id: 5,
      name: "Brightening Serum",
      image: `${CLOUDINARY_BASE}/08._Bright_Serum_pvdltn.png`,
      desc: "Konsentrat aktif yang masuk ke lapisan kulit terdalam untuk memudarkan noda hitam dan bekas jerawat secara efektif."
    },
    {
      id: 6,
      name: "Ceramide Moisturizer",
      image: `${CLOUDINARY_BASE}/09._Moist_kcdjq0.png`,
      desc: "Mengunci kelembapan dan memperbaiki skin barrier yang rusak, membuat kulit lebih kenyal dan sehat terlindungi."
    },
    {
      id: 7,
      name: "Brigthening Soap",
      image: `${CLOUDINARY_BASE}/10._B_Soap_pi6hdp.png`,
      desc: "Sabun batang charcoal dengan formula brightening yang praktis digunakan untuk wajah maupun seluruh tubuh."
    },
    {
      id: 8,
      name: "Armor Shield Sunscreen",
      image: `${CLOUDINARY_BASE}/11._SunScreen_ojjprh.png`,
      desc: "Perlindungan maksimal SPF 50 dari sinar UV dan polusi udara, tanpa meninggalkan rasa lengket atau white-cast."
    }
  ];

  const footerRef = useRef<HTMLDivElement>(null);

  const scrollToRegister = () => {
    footerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const partners = [
    { 
      id: 1, 
      mainSrc: `${CLOUDINARY_BASE}/Mirose_Beauty_aevh4f.jpg`,
      thumbSrc: `${CLOUDINARY_BASE}/Mirose_Beauty_aevh4f.jpg`, 
      logoSrc: `${CLOUDINARY_BASE}/mirose-beauty_gt2fua.png`,
      name: "Mirose Beauty", 
      title: "Jaringan Perawatan Kecantikan Premium",
      subtitle: "Diposisikan secara strategis di lingkungan retail kecantikan khusus. Mirose Beauty memberikan ruang kepercayaan tinggi bagi lini skincare premium Bromen, menjangkau pelanggan yang mencari solusi perawatan diri profesional.", 
    },
    { 
      id: 2, 
      mainSrc: `${CLOUDINARY_BASE}/Palapa_-_Letjen_Suprapto_pkk6ok.jpg`, 
      thumbSrc: `${CLOUDINARY_BASE}/Palapa_-_Letjen_Suprapto_pkk6ok.jpg`, 
      logoSrc: `${CLOUDINARY_BASE}/palapa-toserba-logo_nf7jtj.jpg`,
      name: "Palapa Toserba", 
      title: "Dominasi Pasar Retail Skala Besar",
      subtitle: "Memanfaatkan traffic harian yang sangat tinggi di salah satu pusat perbelanjaan ikonik Surabaya. Produk Bromen ditempatkan di area grooming utama untuk menangkap peluang pembelian impulsif dari pria modern.", 
    },
    { 
      id: 3, 
      mainSrc: `${CLOUDINARY_BASE}/Vanilla_ofklpq.jpg`, 
      thumbSrc: `${CLOUDINARY_BASE}/Vanilla_ofklpq.jpg`, 
      logoSrc: `${CLOUDINARY_BASE}/vanilla-logo.png`, 
      name: "Vanilla Toserba", 
      title: "Pusat Konsumen Gaya Hidup",
      subtitle: "Menargetkan demografi lingkungan yang aktif. Berkolaborasi dengan Vanilla Toserba menjadikan Bromen sebagai kebutuhan harian utama, memastikan tingkat pembelian ulang yang tinggi melalui ketersediaan produk yang dekat dengan rumah.", 
    },
    { 
      id: 4, 
      mainSrc: `${CLOUDINARY_BASE}/Sakinah_2_uc7xou.jpg`, 
      thumbSrc: `${CLOUDINARY_BASE}/Sakinah_2_uc7xou.jpg`,
      logoSrc: `${CLOUDINARY_BASE}/sakinah-logo_qmzgmi.png`,
      name: "Sakinah Supermarket", 
      title: "Kemitraan Kepercayaan Komunitas",
      subtitle: "Terintegrasi dalam rutinitas belanja kepercayaan masyarakat lokal. Kehadiran Sakinah yang kuat memungkinkan Bromen membangun loyalitas brand jangka panjang di kalangan konsumen pria yang peduli kesehatan kulit.", 
    },
  ];

  const [activePartner, setActivePartner] = useState(0);

  const nextPartner = () => {
    setActivePartner((prev) => (prev + 1) % partners.length);
  };

  const prevPartner = () => {
    setActivePartner((prev) => (prev - 1 + partners.length) % partners.length);
  };

  const [activeProductIndex, setActiveProductIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProductIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
    }, 10000);
    return () => clearInterval(interval);
  }, [products.length]);

  const activeProduct = products[activeProductIndex];

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.8, ease: "easeOut" as const }
    })
  };

  const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 1, ease: "easeOut" as const, delay: 0.5 } 
    }
  };

  return (
    <div className="min-h-screen bg-[#001D4A] text-white font-sans overflow-x-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20 lg:px-32 pt-20 pb-16 bg-gradient-to-b from-[#003366] to-[#001D4A]">
        
        {/* Text Side */}
        <div className="md:w-1/2 space-y-6 z-10 max-w-xl">
          <motion.h1 
            variants={fadeInUp} initial="hidden" animate="visible" custom={1}
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-white"
          >
            Program <br />
            Reseller <br />
            Bromen 2026
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp} initial="hidden" animate="visible" custom={2}
            className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-md pt-2"
          >
            Cocok untuk pelaku usaha UMKM, Retail, Barbershop, Coffeeshop, Gym, dan Toko Kelontong.
          </motion.p>
          
          <motion.div variants={fadeInUp} initial="hidden" animate="visible" custom={3} className="pt-4">
            <button 
              onClick={scrollToRegister}
              className="bg-transparent hover:bg-blue-600/20 border-2 border-blue-400/80 text-white px-8 py-3.5 rounded-full font-bold transition-all text-sm uppercase tracking-widest"
            >
              Daftar Sekarang
            </button>
          </motion.div>
        </div>

        {/* Image Side */}
        <motion.div 
          variants={fadeInRight} initial="hidden" animate="visible"
          className="md:w-1/2 mt-12 md:mt-0 flex justify-center lg:justify-end"
        >
          <img 
            src={`${CLOUDINARY_BASE}/02._all_product_2_hkenve.png`}
            onError={(e) => {
              // Fallback placeholder while Cloudinary URL is being setup
              e.currentTarget.src = "https://placehold.co/600x500/001D4A/FFF?text=Bromen+Products";
            }}
            alt="Bromen Products" 
            className="w-full max-w-xl object-contain drop-shadow-2xl" 
          />
        </motion.div>
      </section>

      {/* 2. Features Section */}
      <section className="py-32 px-10 text-center bg-[#001D4A]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Feature Bromen Reseller Program</h2>
          <p className="text-gray-400 mb-20 max-w-2xl mx-auto text-lg">
            Bergabunglah dengan ekosistem skincare pria nomor satu dan nikmati keuntungan eksklusif untuk pertumbuhan bisnis Anda.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col items-center group"
          >
            <div className="w-24 h-24 mb-8 p-4 bg-blue-500/10 rounded-2xl border border-blue-400/20 group-hover:border-blue-400 transition-colors">
              <img src={`${CLOUDINARY_BASE}/16._Trend_Icon_zbv9mu.png`} alt="Trend" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4">Tren Pasar Menjanjikan</h3>
            <p className="text-gray-400 leading-relaxed">
              Data menunjukkan kenaikan minat skincare pria sebesar 40% tiap tahunnya. Bromen memimpin pasar dengan produk inovatif.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col items-center group"
          >
            <div className="w-24 h-24 mb-8 p-4 bg-blue-500/10 rounded-2xl border border-blue-400/20 group-hover:border-blue-400 transition-colors">
              <img src={`${CLOUDINARY_BASE}/17._Community_Icon_wm3iad.png`} alt="Community" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4">Komunitas Solid</h3>
            <p className="text-gray-400 leading-relaxed">
              Lebih dari 50+ mitra aktif di seluruh Indonesia siap berbagi strategi dan networking untuk sukses bersama.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col items-center group"
          >
            <div className="w-24 h-24 mb-8 p-4 bg-blue-500/10 rounded-2xl border border-blue-400/20 group-hover:border-blue-400 transition-colors">
              <img src={`${CLOUDINARY_BASE}/18._Retention_Icon_mtvp7n.png`} alt="Retention" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4">Retensi Pelanggan Tinggi</h3>
            <p className="text-gray-400 leading-relaxed">
              Kualitas produk terbukti membuat 8 dari 10 pembeli melakukan repeat order setiap bulannya.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Partner Section */}
      <section className="h-screen w-full bg-[#000000] text-white flex items-center justify-center overflow-hidden">
        <div className="w-full max-w-[1400px] h-full max-h-[800px] flex flex-col md:flex-row items-center px-6 lg:px-16 py-20 gap-12">
          
          <div className="w-full md:w-[55%] h-full flex flex-col justify-center">
            <div className="relative h-[450px] lg:h-[550px] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 mb-6">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activePartner} 
                  src={partners[activePartner].mainSrc} 
                  alt={partners[activePartner].name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="h-[100px] flex items-center gap-4 bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/5">
              <button onClick={prevPartner} className="w-10 h-10 shrink-0 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 transition-all">&lt;</button>

              <div className="flex-1 grid grid-cols-4 gap-3 h-full">
                {partners.map((item, i) => (
                  <div key={item.id} onClick={() => setActivePartner(i)} className="relative h-full rounded-xl overflow-hidden cursor-pointer border border-white/5">
                    <img 
                      src={item.thumbSrc} 
                      alt={item.name}
                      className={`w-full h-full object-cover transition-all duration-500 ${activePartner === i ? 'scale-110 opacity-100' : 'grayscale opacity-30 hover:opacity-100'}`} 
                    />
                  </div>
                ))}
              </div>

              <button onClick={nextPartner} className="w-10 h-10 shrink-0 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 transition-all">&gt;</button>
            </div>
          </div>

          <div className="w-full md:w-[45%] h-full flex flex-col justify-center py-20">
            <motion.div 
              key={activePartner}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-[480px]"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="space-y-1">
                  <span className="text-orange-500 font-black tracking-[0.3em] uppercase text-[10px]">Distribution Network</span>
                  <h3 className="text-lg font-bold text-gray-400">Meet Our Active Partner</h3>
                </div>
                <div className="w-16 h-16 bg-white rounded-xl p-2 flex items-center justify-center shadow-lg shrink-0">
                  <img src={partners[activePartner].logoSrc} alt="Partner Logo" className="max-w-full max-h-full object-contain" />
                </div>
              </div>

              <h2 className="text-sm lg:text-xl font-black leading-[1] uppercase tracking-tighter mb-8">
                {partners[activePartner].title}
              </h2>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-[2px] w-10 bg-orange-500" />
                  <p className="text-white font-bold text-sm uppercase italic tracking-widest">
                    Partner: {partners[activePartner].name}
                  </p>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed font-light border-l-2 border-orange-500/40 pl-6">
                  {partners[activePartner].subtitle}
                </p>
              </div>

              <div className="pt-10">
                <a 
                  href={'https://wa.me/6285198996001?text=Halo%20Bromen!%20Saya%20ingin%20bergabung%20menjadi%20reseller.'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-orange-600 text-white font-black px-10 py-4 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
                >
                  Daftar Sekarang
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Winning Product Section */}
      <section className="py-24 px-12 md:px-24 lg:px-40 bg-[#001D4A]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto w-full">
          <div className="flex flex-col justify-center items-center h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center w-full"
              >
                <div className="h-[350px] flex items-center justify-center mb-10">
                  <img 
                    src={activeProduct.image} 
                    alt={activeProduct.name} 
                    className="max-h-full object-contain drop-shadow-[0_20px_40px_rgba(0,174,239,0.35)]" 
                  />
                </div>

                <div className="text-center space-y-3 max-w-md">
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                    {activeProduct.name}
                  </h3>
                  <p className="text-blue-300 text-lg leading-relaxed font-medium">
                    {activeProduct.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col space-y-12">
            <div className="text-center lg:text-left">
              <motion.h2 
                initial={{ opacity: 0, y: 10 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                className="text-5xl lg:text-6xl font-black mb-4 tracking-tight leading-tight"
              >
                Winning Product
              </motion.h2>
              <p className="text-gray-400 font-bold tracking-[0.3em] uppercase text-xs">
                Sub detail of product
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10">
              {products.map((item, index) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveProductIndex(index)}
                  className={`cursor-pointer p-4 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center h-28 
                  ${activeProductIndex === index 
                    ? 'border-blue-400 shadow-[0_0_25px_rgba(0,174,239,0.6)] bg-blue-900/40' 
                    : 'border-white/5 hover:border-white/20 bg-blue-900/10'}`}
                >
                  <img src={item.image} alt={item.name} className="max-h-full object-contain" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Paket Reseller Section */}
      <section className="py-24 px-10 bg-white text-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#001D4A] mb-4">Paket Reseller</h2>
          <p className="text-gray-500 text-lg">Mulai dari pembelian paket bundling 5 paket</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {[
            { name: "Starter Pack", img: `${CLOUDINARY_BASE}/12._Starter_Pack_rjrt7m.png` },
            { name: "Grooming Pack", img: `${CLOUDINARY_BASE}/13._Grooming_Pack_mdqotf.png` },
            { name: "Barber Pack", img: `${CLOUDINARY_BASE}/14._Barber_Pack_e5upjb.png` },
            { name: "Clean Pack", img: `${CLOUDINARY_BASE}/15._Clean_Pack_vpbsbt.png` },
          ].map((pack, index) => (
            <div 
              key={index} 
              className="border border-gray-200 rounded-3xl p-8 flex flex-col items-center hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="w-full h-64 flex items-center justify-center mb-8 overflow-hidden">
                <img 
                  src={pack.img} 
                  alt={pack.name} 
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105" 
                />
              </div>

              <div className="w-full flex justify-between items-center border-t border-gray-100 pt-6">
                <span className="font-bold text-gray-400 uppercase tracking-widest text-sm">
                  {pack.name}
                </span>
                <span className="text-[#001D4A] font-black text-3xl">
                  Rp 500.000
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Footer CTA */}
      <section ref={footerRef} className="relative h-screen flex items-center justify-center bg-[#003366] text-center overflow-hidden px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent opacity-50" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center max-w-5xl"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">
            Segera jadi Reseller Bromen
          </h2>

          <div className="relative mb-10 group">
            <img 
              src={`${CLOUDINARY_BASE}/03._all_product_3_cwklcb.png`} 
              alt="All Products" 
              className="mx-auto max-h-[40vh] md:max-h-[50vh] w-auto object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-105" 
            />
          </div>

          <button 
            onClick={() => window.open('https://wa.me/6285198996001?text=Halo%20Bromen!%20Saya%20ingin%20bergabung%20menjadi%20reseller.', '_blank')}
            className="bg-white text-[#003366] px-14 py-5 rounded-full font-black text-xl hover:bg-blue-50 transition-all hover:scale-110 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.3)] uppercase tracking-widest"
          >
            DAFTAR SEKARANG
          </button>
        </motion.div>
      </section>

      <footer className="py-6 bg-[#001D4A] border-t border-white/5 text-center text-xs text-gray-500 tracking-widest">
        © ALL RIGHTS RESERVED BROMEN RESELLER 2026
      </footer>

    </div>
  );
};

export default LandingPage;