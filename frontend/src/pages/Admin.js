import React, { useState, useEffect } from 'react';
import { Car, Users, MessageSquare, ArrowLeft, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Admin() {
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [activeTab, setActiveTab] = useState('enrollments');
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('bn');

  const content = {
    bn: {
      title: 'অ্যাডমিন প্যানেল',
      enrollments: 'ভর্তি তালিকা',
      contacts: 'যোগাযোগ বার্তা',
      name: 'নাম',
      phone: 'ফোন',
      course: 'কোর্স',
      email: 'ইমেইল',
      message: 'বার্তা',
      date: 'তারিখ',
      noData: 'কোনো তথ্য নেই',
      loading: 'লোড হচ্ছে...',
      backHome: 'হোমে ফিরুন',
      total: 'মোট'
    },
    en: {
      title: 'Admin Panel',
      enrollments: 'Enrollments',
      contacts: 'Contact Messages',
      name: 'Name',
      phone: 'Phone',
      course: 'Course',
      email: 'Email',
      message: 'Message',
      date: 'Date',
      noData: 'No data available',
      loading: 'Loading...',
      backHome: 'Back to Home',
      total: 'Total'
    }
  };

  const t = content[language];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [enrollmentsRes, contactsRes] = await Promise.all([
        axios.get(`${API}/enrollments`),
        axios.get(`${API}/contacts`)
      ]);
      setEnrollments(enrollmentsRes.data);
      setContacts(contactsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString(language === 'bn' ? 'bn-BD' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Car className="h-8 w-8" />
              <h1 className="text-2xl md:text-3xl font-bold">{t.title}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
                className="px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition font-semibold"
              >
                {language === 'bn' ? 'English' : 'বাংলা'}
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition font-semibold"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>{t.backHome}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">{t.total} {t.enrollments}</p>
                <p className="text-3xl font-bold text-green-600">{enrollments.length}</p>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">{t.total} {t.contacts}</p>
                <p className="text-3xl font-bold text-blue-600">{contacts.length}</p>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <MessageSquare className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('enrollments')}
                className={`flex-1 px-6 py-4 text-center font-semibold transition ${
                  activeTab === 'enrollments'
                    ? 'text-green-600 border-b-2 border-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                <Users className="h-5 w-5 inline-block mr-2" />
                {t.enrollments}
              </button>
              <button
                onClick={() => setActiveTab('contacts')}
                className={`flex-1 px-6 py-4 text-center font-semibold transition ${
                  activeTab === 'contacts'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <MessageSquare className="h-5 w-5 inline-block mr-2" />
                {t.contacts}
              </button>
            </div>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent"></div>
                <p className="mt-4 text-gray-600">{t.loading}</p>
              </div>
            ) : (
              <>
                {/* Enrollments Table */}
                {activeTab === 'enrollments' && (
                  <div className="overflow-x-auto">
                    {enrollments.length === 0 ? (
                      <p className="text-center text-gray-600 py-8">{t.noData}</p>
                    ) : (
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              {t.name}
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              {t.phone}
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              {t.course}
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              {t.date}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {enrollments.map((enrollment) => (
                            <tr key={enrollment.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{enrollment.name}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900">{enrollment.phone}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                  {enrollment.course}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {formatDate(enrollment.timestamp)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}

                {/* Contacts Table */}
                {activeTab === 'contacts' && (
                  <div className="space-y-4">
                    {contacts.length === 0 ? (
                      <p className="text-center text-gray-600 py-8">{t.noData}</p>
                    ) : (
                      contacts.map((contact) => (
                        <div key={contact.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <p className="text-sm text-gray-600">{t.name}</p>
                              <p className="font-semibold text-gray-900">{contact.name}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">{t.phone}</p>
                              <p className="font-semibold text-gray-900">{contact.phone}</p>
                            </div>
                            {contact.email && (
                              <div>
                                <p className="text-sm text-gray-600">{t.email}</p>
                                <p className="font-semibold text-gray-900">{contact.email}</p>
                              </div>
                            )}
                            <div>
                              <p className="text-sm text-gray-600">{t.date}</p>
                              <p className="font-semibold text-gray-900">{formatDate(contact.timestamp)}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-2">{t.message}</p>
                            <p className="text-gray-900 bg-white p-4 rounded border border-gray-200">{contact.message}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
