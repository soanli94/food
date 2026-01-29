import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star, Clock, Award } from 'lucide-react';
import Button from '../components/ui/Button';
import heroImg from '../assets/hero_pocketzza.png';
import pizzaImg from '../assets/feature_pizza.png';
import sidesImg from '../assets/feature_sides.png';

const Home = () => {
    return (
        <div className="bg-brand-dark min-h-screen">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroImg}
                        alt="Delicious Pocketzza"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
                </div>

                <div className="container mx-auto px-4 z-10 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            Experience the <br />
                            <span className="text-brand-orange">Pocketzza</span> Revolution
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl">
                            The perfect fusion of pizza and convenience. Golden crust, explosive cheesy flavor, packed in a pocket.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="flex items-center gap-2">
                                Order Now <ChevronRight size={20} />
                            </Button>
                            <Button size="lg" variant="outline">
                                View Menu
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Unique Selling Points */}
            <section className="py-20 bg-brand-dark">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <Star className="text-brand-yellow" size={32} />, title: "Premium Ingredients", desc: "Only the freshest toppings and 100% mozzarella cheese." },
                            { icon: <Clock className="text-brand-orange" size={32} />, title: "Fast Delivery", desc: "Hot and fresh at your doorstep in under 30 minutes." },
                            { icon: <Award className="text-brand-yellow" size={32} />, title: "Award Winning Taste", desc: "Voted best innovative snack by Foodie Monthly." }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:border-brand-orange/30 transition-colors"
                            >
                                <div className="mb-4 bg-white/10 w-16 h-16 rounded-full flex items-center justify-center">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                <p className="text-gray-400">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-20 bg-black/30">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">Our Favorites</h2>
                        <p className="text-gray-400">Handcrafted with love, baked to perfection.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard
                            image={heroImg}
                            title="Signature Pocketzza"
                            desc="The original folded delight packed with flavor."
                        />
                        <FeatureCard
                            image={pizzaImg}
                            title="Artisanal Pizza"
                            desc="Classic open-faced pies with charred crusts."
                        />
                        <FeatureCard
                            image={sidesImg}
                            title="Garlic Knots & Sides"
                            desc="Perfect companions for your meal."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ image, title, desc }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
    >
        <div className="absolute inset-0">
            <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 p-8 w-full">
            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                {desc}
            </p>
            <span className="text-brand-orange text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                Explore <ChevronRight size={16} />
            </span>
        </div>
    </motion.div>
);

export default Home;
