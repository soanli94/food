import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-brand-orange to-brand-yellow bg-clip-text text-transparent">
                            Pocketzza
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Revolutionizing pizza with our signature Pocketzza.
                            Taste the explosion of cheese and flavor in every bite.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Twitter size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/menu" className="text-gray-400 hover:text-brand-orange text-sm">Our Menu</Link></li>
                            <li><Link to="/franchise" className="text-gray-400 hover:text-brand-orange text-sm">Join Franchise</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-brand-orange text-sm">About Us</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-brand-orange text-sm">Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-gray-400 text-sm">
                                <MapPin size={18} className="text-brand-orange flex-shrink-0" />
                                <span>123 Foodie Lane, <br />Taste City, TC 90210</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400 text-sm">
                                <Phone size={18} className="text-brand-orange flex-shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400 text-sm">
                                <Mail size={18} className="text-brand-orange flex-shrink-0" />
                                <span>hello@pocketzza.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe for latest offers and new menu items.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-orange w-full"
                            />
                            <button className="bg-brand-orange text-white px-4 py-2 rounded-r-lg hover:bg-orange-600 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Food Pocketzza. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
