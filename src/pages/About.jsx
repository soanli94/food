import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import heroImg from '../assets/hero_pocketzza.png';

const About = () => {
    return (
        <div className="bg-brand-dark min-h-screen py-16">
            <div className="container mx-auto px-4">
                {/* Story Section */}
                <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="md:w-1/2"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Story</h1>
                        <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                            Pocketzza was born from a simple idea: Pizza should be portable, mess-free, and absolutely delicious.
                        </p>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            We started in a small kitchen with a big dream to revolutionize the way people eat pizza on the go. By sealing the finest ingredients inside our signature golden crust, we created the Pocketzza - a flavor bomb that stays hot and cheesy till the last bite.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            Today, we are expanding rapidly, bringing the Pocketzza revolution to neighborhoods everywhere. Join us in our journey of taste and innovation.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="md:w-1/2"
                    >
                        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <img src={heroImg} alt="Our Kitchen" className="w-full h-auto object-cover opacity-80" />
                        </div>
                    </motion.div>
                </div>

                {/* Contact Section */}
                <div className="max-w-4xl mx-auto bg-brand-gray rounded-3xl p-8 md:p-12 border border-white/5">
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">Get in Touch</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-brand-orange/20 rounded-full flex items-center justify-center mb-4 text-brand-orange">
                                <MapPin size={24} />
                            </div>
                            <h3 className="text-white font-bold mb-2">Visit Us</h3>
                            <p className="text-gray-400 text-sm">123 Foodie Lane<br />Taste City, TC 90210</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-brand-orange/20 rounded-full flex items-center justify-center mb-4 text-brand-orange">
                                <Phone size={24} />
                            </div>
                            <h3 className="text-white font-bold mb-2">Call Us</h3>
                            <p className="text-gray-400 text-sm">+1 (555) 123-4567<br />Mon-Sun: 10am - 11pm</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-brand-orange/20 rounded-full flex items-center justify-center mb-4 text-brand-orange">
                                <Mail size={24} />
                            </div>
                            <h3 className="text-white font-bold mb-2">Email Us</h3>
                            <p className="text-gray-400 text-sm">hello@pocketzza.com<br />franchise@pocketzza.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
