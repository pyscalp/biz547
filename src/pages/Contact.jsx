import React from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { contactInfo, socialLinks } from '../utils/constants';

function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form data submitted:', data);
    alert('Pesan Anda telah terkirim! (Simulasi)');
    reset();
  };

  return (
    <div className="bg-background text-text py-16">
      <div className="container mx-auto px-4">
        <SectionHeading
          subtitle="Hubungi Kami"
          title="Mari Berdiskusi Proyek Anda"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Nama lengkap wajib diisi' })}
                  className="form-input"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Format email tidak valid',
                    },
                  })}
                  className="form-input"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  {...register('subject', { required: 'Subjek wajib diisi' })}
                  className="form-input"
                />
                {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="5"
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  className="form-textarea"
                ></textarea>
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Kirim Pesan
              </Button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-lg">
                  <Mail size={28} className="text-primary flex-shrink-0" />
                  <span>Email: <a href={`mailto:${contactInfo.email}`} className="text-blue-600 hover:underline">{contactInfo.email}</a></span>
                </li>
                <li className="flex items-center gap-4 text-lg">
                  <Phone size={28} className="text-primary flex-shrink-0" />
                  <span>Telepon: <a href={`tel:${contactInfo.phone}`} className="text-blue-600 hover:underline">{contactInfo.phone}</a></span>
                </li>
                <li className="flex items-start gap-4 text-lg">
                  <MapPin size={28} className="text-primary flex-shrink-0 mt-1" />
                  <span>Alamat: {contactInfo.address}</span>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-6">Lokasi Kami</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-lg">
                {/* Placeholder for Google Maps iframe or image */}
                <p>Peta Lokasi (Placeholder)</p>
                {/* Example for a real map (replace with your actual embed code):
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.368720892791!2d106.82078631476994!3d-6.219800995499999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4d9b3a3b1%3A0x123456789abcdef!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location"
                ></iframe>
                */}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-6">Ikuti Kami</h3>
              <div className="flex space-x-6 justify-center lg:justify-start">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary-dark transition-colors duration-200"
                    aria-label={social.name}
                  >
                    {social.icon === 'Link' ? <LinkIcon size={36} /> : null} {/* Using LinkIcon as generic */}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;