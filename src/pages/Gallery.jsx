import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import LazyImage from '../components/LazyImage';
import Modal from '../components/Modal';
import { generateSvgPlaceholder } from '../utils/svgPlaceholders'; // Import the utility

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Generate 6 placeholder SVG images. In a real app, these would be actual image paths.
  // For Vercel deployment, these files must exist in public/images.
  // The content of these files is provided in src/utils/svgPlaceholders.js comments.
  const galleryImages = Array.from({ length: 6 }).map((_, i) => ({
    id: i + 1,
    src: `/images/placeholder-${i + 1}.svg`, // Path to the static SVG files
    alt: `Project Image ${i + 1}`,
    category: i % 2 === 0 ? 'Web' : 'Mobile', // Simple categorization
  }));

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="bg-background text-text py-16">
      <div className="container mx-auto px-4">
        <SectionHeading
          subtitle="Portofolio Kami"
          title="Karya Pilihan Ajat Sudrajat"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative group cursor-pointer rounded-lg overflow-hidden shadow-lg"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={imageVariants}
              transition={{ delay: index * 0.1 }}
              onClick={() => openLightbox(image)}
            >
              <LazyImage
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl font-semibold">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal isOpen={!!selectedImage} onClose={closeLightbox}>
        {selectedImage && (
          <div className="flex flex-col items-center">
            <LazyImage
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[70vh] object-contain rounded-lg mb-4"
            />
            <h3 className="text-2xl font-semibold text-text">{selectedImage.alt}</h3>
            <p className="text-secondary-dark mt-2">Category: {selectedImage.category}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Gallery;