import React, { useState } from 'react';
import { Car, Award, Users, Clock, Phone, Mail, MapPin, CheckCircle, Menu, X } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Home() {
  const [language, setLanguage] = useState('bn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enrollmentForm, setEnrollmentForm] = useState({
    name: '',
    phone: '',
    course: ''
  });
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const content = {
    bn: {
      nav: {
        home: 'হোম',
        courses: 'কোর্স সমূহ',
        about: 'আমাদের সম্পর্কে',
        contact: 'যোগাযোগ',
        admin: 'অ্যাডমিন'
      },
      hero: {
        title: 'ড্রাইভিং শিখুন নিরাপদ ও দক্ষ প্রশিক্ষকদের সাথে',
        subtitle: 'বাংলাদেশের সেরা ড্রাইভিং ইনস্টিটিউট - BRTA অনুমোদিত',
        cta: 'এখনই ভর্তি হন',
        exp: '১৫+ বছরের অভিজ্ঞতা'
      },
      features: {
        title: 'কেন আমাদের বেছে নিবেন?',
        items: [
          { icon: Award, title: 'BRTA অনুমোদিত', desc: 'সরকার অনুমোদিত প্রশিক্ষণ কেন্দ্র' },
          { icon: Users, title: 'অভিজ্ঞ প্রশিক্ষক', desc: '১০+ বছরের অভিজ্ঞতা সম্পন্ন' },
          { icon: Car, title: 'আধুনিক গাড়ি', desc: 'নতুন মডেলের প্রশিক্ষণ গাড়ি' },
          { icon: Clock, title: 'সুবিধাজনক সময়', desc: 'সকাল ৬টা থেকে রাত ৯টা' }
        ]
      },
      courses: {
        title: 'আমাদের কোর্স সমূহ',
        list: [
          {
            name: 'প্রাইভেট কার কোর্স',
            duration: '২০ দিন',
            price: '১০,০০০ টাকা',
            features: ['মোট ২০ ক্লাস', 'থিওরি ও প্র্যাক্টিক্যাল', 'BRTA লাইসেন্স সহায়তা']
          },
          {
            name: 'মোটরসাইকেল কোর্স',
            duration: '১৫ দিন',
            price: '৬,০০০ টাকা',
            features: ['মোট ১৫ ক্লাস', 'সেফটি ট্রেনিং', 'লাইসেন্স গাইডলাইন']
          },
          {
            name: 'প্রফেশনাল ড্রাইভার কোর্স',
            duration: '৩০ দিন',
            price: '১৫,০০০ টাকা',
            features: ['মোট ৩০ ক্লাস', 'এডভান্স ড্রাইভিং', 'জব প্লেসমেন্ট সাপোর্ট']
          }
        ]
      },
      enrollment: {
        title: 'এখনই ভর্তি হন',
        name: 'আপনার নাম',
        phone: 'মোবাইল নম্বর',
        course: 'কোর্স নির্বাচন করুন',
        submit: 'সাবমিট করুন',
        success: 'ধন্যবাদ! আমরা শীঘ্রই যোগাযোগ করব।'
      },
      contact: {
        title: 'যোগাযোগ করুন',
        subtitle: 'আমাদের সাথে যোগাযোগ করুন',
        name: 'আপনার নাম',
        phone: 'মোবাইল নম্বর',
        email: 'ইমেইল (ঐচ্ছিক)',
        message: 'বার্তা',
        submit: 'পাঠান',
        success: 'আপনার বার্তা পাঠানো হয়েছে!',
        address: 'ঠিকানা',
        addressText: 'পন্থীচিলা, সীতাকুণ্ড, চট্টগ্রাম, বাংলাদেশ',
        phoneText: 'ফোন',
        emailText: 'ইমেইল',
        hours: 'সময়সূচী',
        hoursText: 'প্রতিদিন: সকাল ৬টা - রাত ৯টা',
        owner: 'মালিক',
        ownerName: 'মোহাম্মদ জিক'
      },
      footer: '© ২০২৫ ড্রাইভিং স্কুল বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।'
    },
    en: {
      nav: {
        home: 'Home',
        courses: 'Courses',
        about: 'About',
        contact: 'Contact',
        admin: 'Admin'
      },
      hero: {
        title: 'Learn Driving with Safe & Expert Instructors',
        subtitle: 'Bangladesh\'s Best Driving Institute - BRTA Approved',
        cta: 'Enroll Now',
        exp: '15+ Years Experience'
      },
      features: {
        title: 'Why Choose Us?',
        items: [
          { icon: Award, title: 'BRTA Approved', desc: 'Government authorized training center' },
          { icon: Users, title: 'Expert Instructors', desc: '10+ years of experience' },
          { icon: Car, title: 'Modern Vehicles', desc: 'Latest model training cars' },
          { icon: Clock, title: 'Flexible Timing', desc: '6 AM to 9 PM' }
        ]
      },
      courses: {
        title: 'Our Courses',
        list: [
          {
            name: 'Private Car Course',
            duration: '20 Days',
            price: '10,000 BDT',
            features: ['20 Classes Total', 'Theory & Practical', 'BRTA License Support']
          },
          {
            name: 'Motorcycle Course',
            duration: '15 Days',
            price: '6,000 BDT',
            features: ['15 Classes Total', 'Safety Training', 'License Guidelines']
          },
          {
            name: 'Professional Driver Course',
            duration: '30 Days',
            price: '15,000 BDT',
            features: ['30 Classes Total', 'Advanced Driving', 'Job Placement Support']
          }
        ]
      },
      enrollment: {
        title: 'Enroll Now',
        name: 'Your Name',
        phone: 'Mobile Number',
        course: 'Select Course',
        submit: 'Submit',
        success: 'Thank you! We will contact you soon.'
      },
      contact: {
        title: 'Contact Us',
        subtitle: 'Get in touch with us',
        name: 'Your Name',
        phone: 'Mobile Number',
        email: 'Email (Optional)',
        message: 'Message',
        submit: 'Send',
        success: 'Your message has been sent!',
        address: 'Address',
        addressText: 'Ponthichila, Sitakunda, Chattogram, Bangladesh',
        phoneText: 'Phone',
        emailText: 'Email',
        hours: 'Working Hours',
        hoursText: 'Daily: 6 AM - 9 PM',
        owner: 'Owner',
        ownerName: 'Mohammad Jiku'
      },
      footer: '© 2025 Driving School Bangladesh. All rights reserved.'
    }
  };

  const t = content[language];

  const handleEnrollmentSubmit = async (e) => {
    e.preventDefault();
    if (!enrollmentForm.name || !enrollmentForm.phone || !enrollmentForm.course) {
      alert(language === 'bn' ? 'অনুগ্রহ করে সব তথ্য পূরণ করুন' : 'Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/enrollments`, enrollmentForm);
      alert(t.enrollment.success);
      setEnrollmentForm({ name: '', phone: '', course: '' });
    } catch (error) {
      console.error('Enrollment error:', error);
      alert(language === 'bn' ? 'একটি সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।' : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone || !contactForm.message) {
      alert(language === 'bn' ? 'অনুগ্রহ করে প্রয়োজনীয় তথ্য পূরণ করুন' : 'Please fill required fields');
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/contacts`, contactForm);
      alert(t.contact.success);
      setContactForm({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      console.error('Contact error:', error);
      alert(language === 'bn' ? 'একটি সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।' : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">
                {language === 'bn' ? 'ড্রাইভিং স্কুল' : 'Driving School'}
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-green-600 transition">{t.nav.home}</button>
              <button onClick={() => scrollToSection('courses')} className="text-gray-700 hover:text-green-600 transition">{t.nav.courses}</button>
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-green-600 transition">{t.nav.about}</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-green-600 transition">{t.nav.contact}</button>
              <a href="/admin" className="text-gray-700 hover:text-green-600 transition">{t.nav.admin}</a>
              <button
                onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                {language === 'bn' ? 'English' : 'বাংলা'}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-700">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-green-50">{t.nav.home}</button>
              <button onClick={() => scrollToSection('courses')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-green-50">{t.nav.courses}</button>
              <button onClick={() => scrollToSection('features')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-green-50">{t.nav.about}</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-green-50">{t.nav.contact}</button>
              <a href="/admin" className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-green-50">{t.nav.admin}</a>
              <button
                onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
                className="w-full text-left px-3 py-2 text-green-600 font-semibold"
              >
                {language === 'bn' ? 'English' : 'বাংলা'}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-16 min-h-screen flex items-center" style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://images.unsplash.com/photo-1542242476-5a3565835a38?q=80&w=2000)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="bg-green-600 text-white px-4 py-2 rounded-full inline-block mb-6">
            <span className="font-semibold">{t.hero.exp}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {t.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">
            {t.hero.subtitle}
          </p>
          <button
            onClick={() => scrollToSection('enrollment')}
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition transform hover:scale-105"
          >
            {t.hero.cta}
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            {t.features.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.features.items.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            {t.courses.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.courses.list.map((course, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-green-600 transition hover:shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{course.name}</h3>
                <div className="text-gray-600 mb-4">
                  <span className="font-semibold">{course.duration}</span> • <span className="font-semibold text-green-600">{course.price}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {course.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollToSection('enrollment')}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  {t.enrollment.title}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            {language === 'bn' ? 'আমাদের গ্যালারি' : 'Our Gallery'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img src="https://images.unsplash.com/photo-1630406144797-821be1f35d75?q=80&w=800" alt="Driving Instructor" className="w-full h-64 object-cover hover:scale-110 transition duration-500" />
            </div>
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img src="https://images.unsplash.com/photo-1553782097-130fef5d3e27?q=80&w=800" alt="Students Learning" className="w-full h-64 object-cover hover:scale-110 transition duration-500" />
            </div>
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img src="https://images.unsplash.com/photo-1616932321030-16411c3a6489?q=80&w=800" alt="Modern Car" className="w-full h-64 object-cover hover:scale-110 transition duration-500" />
            </div>
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img src="https://images.unsplash.com/photo-1578041262130-633307b3bfd6?q=80&w=800" alt="Student Driving" className="w-full h-64 object-cover hover:scale-110 transition duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Form Section */}
      <section id="enrollment" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl shadow-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">
              {t.enrollment.title}
            </h2>
            <form onSubmit={handleEnrollmentSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-2 font-semibold">{t.enrollment.name}</label>
                <input
                  type="text"
                  value={enrollmentForm.name}
                  onChange={(e) => setEnrollmentForm({...enrollmentForm, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-semibold">{t.enrollment.phone}</label>
                <input
                  type="tel"
                  value={enrollmentForm.phone}
                  onChange={(e) => setEnrollmentForm({...enrollmentForm, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-semibold">{t.enrollment.course}</label>
                <select
                  value={enrollmentForm.course}
                  onChange={(e) => setEnrollmentForm({...enrollmentForm, course: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                >
                  <option value="">{t.enrollment.course}</option>
                  {t.courses.list.map((course, idx) => (
                    <option key={idx} value={course.name}>{course.name}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-green-600 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition disabled:opacity-50"
              >
                {loading ? (language === 'bn' ? 'অপেক্ষা করুন...' : 'Please wait...') : t.enrollment.submit}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            {t.contact.title}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.contact.subtitle}</h3>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">{t.contact.name}</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">{t.contact.phone}</label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">{t.contact.email}</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">{t.contact.message}</label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
                >
                  {loading ? (language === 'bn' ? 'পাঠানো হচ্ছে...' : 'Sending...') : t.contact.submit}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t.contact.address}</h4>
                    <p className="text-gray-600">{t.contact.addressText}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t.contact.phoneText}</h4>
                    <p className="text-gray-600">+880 1851 707277</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t.contact.emailText}</h4>
                    <p className="text-gray-600">info@drivingschool.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{t.contact.hours}</h4>
                    <p className="text-gray-600">{t.contact.hoursText}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-lg p-6 text-white">
                <h4 className="font-bold mb-2">{t.contact.owner}</h4>
                <p className="text-lg font-semibold">{t.contact.ownerName}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Car className="h-8 w-8 text-green-500" />
            <span className="text-xl font-bold">{language === 'bn' ? 'ড্রাইভিং স্কুল' : 'Driving School'}</span>
          </div>
          <p className="text-gray-400">{t.footer}</p>
        </div>
      </footer>
    </div>
  );
}