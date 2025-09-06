import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { servicesData, testimonialsData } from '../utils/constants';

function Home() {
  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', delay: 0.3 } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut', delay: 0.6 } },
  };

  return (
    <div className="bg-background text-text">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light opacity-90"></div>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}></div> {/* Placeholder for a real image */}

        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
          >
            <span className="block">Membangun Solusi Digital</span>
            <span className="block text-accent">untuk Kesuksesan Bisnis Anda</span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            Ajat Sudrajat adalah mitra terpercaya Anda dalam pengembangan web, aplikasi mobile, dan strategi digital yang inovatif.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={buttonVariants}
          >
            <Link to="/contact">
              <Button variant="secondary" className="px-8 py-4 text-lg">
                Mulai Proyek Anda
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 container mx-auto px-4">
        <SectionHeading
          subtitle="Layanan Kami"
          title="Solusi Digital Komprehensif"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="outline">Lihat Semua Layanan</Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-primary-light py-16">
        <div className="container mx-auto px-4">
          <SectionHeading
            subtitle="Apa Kata Klien Kami"
            title="Ulasan Positif dari Klien yang Puas"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg"
              >
                <p className="text-lg italic mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
                <p className="text-sm text-secondary-dark">{testimonial.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Siap Memulai Proyek Anda?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk konsultasi gratis dan wujudkan ide digital Anda.
          </p>
          <Link to="/contact">
            <Button variant="secondary" className="px-8 py-4 text-lg">
              Hubungi Kami Sekarang
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;