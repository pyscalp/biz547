import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import { servicesData } from '../utils/constants';
import { Check } from 'lucide-react';

function Services() {
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const featureList = [
    "Desain responsif untuk semua perangkat",
    "Optimasi SEO untuk visibilitas maksimal",
    "Integrasi sistem pihak ketiga yang mulus",
    "Keamanan data tingkat tinggi",
    "Dukungan teknis berkelanjutan",
    "Skalabilitas untuk pertumbuhan bisnis",
    "Antarmuka pengguna yang intuitif",
    "Performa aplikasi yang cepat dan handal",
  ];

  const pricingPlans = [
    {
      name: "Basic Package",
      price: "Rp 5 Juta",
      features: [
        "Website Landing Page",
        "Desain Responsif",
        "Form Kontak Dasar",
        "1 Bulan Dukungan",
      ],
      buttonText: "Pilih Basic",
    },
    {
      name: "Standard Package",
      price: "Rp 15 Juta",
      features: [
        "Website Multi-Page (hingga 5 halaman)",
        "Desain Kustom",
        "Integrasi Media Sosial",
        "Optimasi SEO Dasar",
        "3 Bulan Dukungan",
      ],
      buttonText: "Pilih Standard",
      highlight: true,
    },
    {
      name: "Premium Package",
      price: "Rp 30 Juta+",
      features: [
        "Website E-commerce / Aplikasi Kustom",
        "Desain UI/UX Lanjutan",
        "Integrasi Pembayaran",
        "Optimasi SEO Lanjutan",
        "6 Bulan Dukungan Prioritas",
      ],
      buttonText: "Pilih Premium",
    },
  ];

  return (
    <div className="bg-background text-text py-16">
      <div className="container mx-auto px-4">
        <SectionHeading
          subtitle="Layanan Kami"
          title="Solusi Digital Inovatif untuk Bisnis Anda"
        />

        {/* Service Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={itemVariants}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16 bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-3xl font-bold text-primary mb-8 text-center">Mengapa Memilih Kami?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featureList.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Check size={24} className="text-accent flex-shrink-0 mt-1" />
                <p className="text-lg text-secondary-dark">{feature}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section>
          <SectionHeading
            subtitle="Investasi Anda"
            title="Pilihan Paket yang Fleksibel"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                className={`bg-white p-8 rounded-lg shadow-lg flex flex-col ${plan.highlight ? 'border-2 border-primary scale-105' : ''}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={itemVariants}
                transition={{ delay: index * 0.1 }}
              >
                <h4 className={`text-2xl font-bold mb-4 ${plan.highlight ? 'text-primary' : 'text-text'}`}>{plan.name}</h4>
                <p className="text-4xl font-extrabold text-primary mb-6">{plan.price}</p>
                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-secondary-dark">
                      <Check size={20} className="text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={plan.highlight ? 'primary' : 'outline'} className="w-full">
                  {plan.buttonText}
                </Button>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Services;