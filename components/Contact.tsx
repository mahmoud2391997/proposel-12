import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Clock } from 'lucide-react';
import { APP_NAME } from '../constants';

const Contact: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">{APP_NAME}</h3>
            <p className="mb-6 leading-relaxed">
              تجربة طعام عربية فريدة تمزج بين الأصالة والحداثة في أجواء عائلية دافئة.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Twitter /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><button className="hover:text-amber-500 transition-colors">الرئيسية</button></li>
              <li><button className="hover:text-amber-500 transition-colors">قائمة الطعام</button></li>
              <li><button className="hover:text-amber-500 transition-colors">من نحن</button></li>
              <li><button className="hover:text-amber-500 transition-colors">سياسة الخصوصية</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-500 shrink-0 mt-1" />
                <span>الرياض، طريق الملك فهد، حي العليا</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-amber-500 shrink-0" />
                <span>+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-amber-500 shrink-0" />
                <span>hello@zaytoon.com</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">ساعات العمل</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="text-amber-500 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">السبت - الخميس</p>
                  <p className="text-sm">12:00 ظهراً - 12:00 منتصف الليل</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-amber-500 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">الجمعة</p>
                  <p className="text-sm">1:00 ظهراً - 1:00 صباحاً</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800 py-8 text-center">
        <p>© 2024 {APP_NAME}. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
};

export default Contact;