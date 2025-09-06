import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { aboutValues } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

function About() {
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="bg-background text-text py-16">
      <div className="container mx-auto px-4">
        <SectionHeading
          subtitle="Tentang Kami"
          title="Mengenal Ajat Sudrajat Lebih Dekat"
        />

        {/* Company Story */}
        <motion.section
          className="mb-16 bg-white p-8 rounded-lg shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <h3 className="text-3xl font-bold text-primary mb-6 text-center">Kisah Kami</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg leading-relaxed mb-4">
                Ajat Sudrajat didirikan dengan visi untuk memberdayakan bisnis melalui solusi teknologi yang inovatif dan efektif. Berawal dari passion terhadap pengembangan digital, kami tumbuh menjadi tim yang berdedikasi untuk memberikan hasil terbaik bagi setiap klien.
              </p>
              <p className="text-lg leading-relaxed">
                Kami percaya bahwa setiap bisnis memiliki cerita unik, dan kami hadir untuk membantu menceritakan kisah itu di dunia digital. Dengan fokus pada kualitas, inovasi, dan kepuasan klien, kami berkomitmen untuk menjadi mitra jangka panjang Anda.
              </p>
            </div>
            <div>
              <img
                src="/images/about-story.jpg" // Placeholder image
                alt="Our Story"
                className="rounded-lg shadow-md w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <h3 className="text-3xl font-bold text-primary mb-8 text-center">Nilai-Nilai Kami</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutValues.map((value, index) => {
              const IconComponent = LucideIcons[value.icon];
              return (
                <motion.div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-lg text-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {IconComponent && (
                    <div className="mb-4 p-3 bg-primary-light text-primary rounded-full inline-block">
                      <IconComponent size={48} />
                    </div>
                  )}
                  <h4 className="text-xl font-semibold text-text mb-2">{value.title}</h4>
                  <p className="text-secondary-dark">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Mission Section */}
        <motion.section
          className="bg-primary text-white p-8 rounded-lg shadow-lg text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <h3 className="text-3xl font-bold mb-6">Misi Kami</h3>
          <p className="text-xl max-w-3xl mx-auto">
            Misi kami adalah menjadi penyedia solusi digital terkemuka yang membantu klien mencapai tujuan bisnis mereka melalui inovasi, keunggulan teknis, dan kemitraan yang kuat. Kami berkomitmen untuk memberikan nilai tambah yang nyata dan berkelanjutan.
          </p>
        </motion.section>
      </div>
    </div>
  );
}

export default About;