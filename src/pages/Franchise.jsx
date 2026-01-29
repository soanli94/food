import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Franchise = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        budget: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Validate and submit
        console.log('Form submitted:', formData);
        alert('Thank you for your interest! We will contact you shortly.');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="bg-brand-dark min-h-screen py-16">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Partner With Us</h1>
                        <p className="text-xl text-gray-300">
                            Join the fastest growing food revolution. Become a Pocketzza Franchise Owner today.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-brand-gray p-8 rounded-2xl border border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-4">Why Pocketzza?</h3>
                            <ul className="space-y-4 text-gray-300">
                                <li className="flex items-start gap-3">
                                    <span className="text-brand-orange font-bold">✓</span>
                                    Low Initial Investment
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-brand-orange font-bold">✓</span>
                                    Comprehensive Training Support
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-brand-orange font-bold">✓</span>
                                    High ROI Potential
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-brand-orange font-bold">✓</span>
                                    Marketing & Branding Assistance
                                </li>
                            </ul>
                        </div>

                        <div className="bg-brand-gray p-8 rounded-2xl border border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-4">Requirements</h3>
                            <ul className="space-y-4 text-gray-300">
                                <li className="flex items-start gap-3">
                                    <span className="text-brand-yellow font-bold">•</span>
                                    Minimum 500 sq ft space
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-brand-yellow font-bold">•</span>
                                    Prime location visibility
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-brand-yellow font-bold">•</span>
                                    Passion for food quality
                                </li>
                            </ul>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 p-8 md:p-10 rounded-3xl border border-white/10"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">Franchise Inquiry</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Full Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Phone Number"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    label="Proposed City/Location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <Input
                                    label="Investment Budget"
                                    name="budget"
                                    placeholder="e.g. $50k - $100k"
                                    value={formData.budget}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">Message / Additional Info</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    className="w-full px-4 py-2.5 rounded-xl bg-brand-gray border border-gray-700 focus:border-brand-orange text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-orange transition-colors"
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                            </div>
                            <div className="pt-4">
                                <Button size="lg" className="w-full md:w-auto">Submit Application</Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Franchise;
