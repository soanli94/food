import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import heroImg from '../assets/hero_pocketzza.png';
import pizzaImg from '../assets/feature_pizza.png';
import sidesImg from '../assets/feature_sides.png';

const Menu = () => {
    const [category, setCategory] = useState('All');

    const items = [
        { id: 1, name: 'The Classic Pocket', price: '$8.99', category: 'Pocketzza', image: heroImg, desc: 'Pepperoni, mozzarella, marinara.' },
        { id: 2, name: 'BBQ Chicken', price: '$9.99', category: 'Pocketzza', image: heroImg, desc: 'Grilled chicken, BBQ sauce, onions.' },
        { id: 3, name: 'Margherita Supreme', price: '$14.99', category: 'Pizza', image: pizzaImg, desc: 'San Marzano tomatoes, fresh basil, mozzarella.' },
        { id: 4, name: 'Meat Lovers', price: '$16.99', category: 'Pizza', image: pizzaImg, desc: 'Pepperoni, sausage, bacon, ham.' },
        { id: 5, name: 'Garlic Knots', price: '$4.99', category: 'Sides', image: sidesImg, desc: 'Oven baked with garlic butter.' },
        { id: 6, name: 'Cheese Sticks', price: '$5.99', category: 'Sides', image: sidesImg, desc: 'Mozzarella sticks with marinara.' },
        { id: 7, name: 'Veggie Delight', price: '$8.49', category: 'Pocketzza', image: heroImg, desc: 'Mushrooms, peppers, onions, olives.' },
        { id: 8, name: 'Spicy Hawaiian', price: '$15.99', category: 'Pizza', image: pizzaImg, desc: 'Pineapple, ham, jalapeños.' },
    ];

    const categories = ['All', 'Pocketzza', 'Pizza', 'Sides'];

    const filteredItems = category === 'All'
        ? items
        : items.filter(item => item.category === category);

    return (
        <div className="bg-brand-dark min-h-screen py-16">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Menu</h1>
                    <p className="text-gray-400">Freshly made. Hotly served.</p>
                </motion.div>

                {/* Categories */}
                <div className="flex justify-center flex-wrap gap-4 mb-12">
                    {categories.map((cat) => (
                        <Button
                            key={cat}
                            variant={category === cat ? 'primary' : 'outline'}
                            onClick={() => setCategory(cat)}
                            className="min-w-[100px]"
                        >
                            {cat}
                        </Button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredItems.map((item) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            key={item.id}
                            className="bg-brand-gray rounded-2xl overflow-hidden border border-white/5 group hover:border-brand-orange/50 transition-colors"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-3 right-3 bg-brand-orange text-white text-sm font-bold px-3 py-1 rounded-full">
                                    {item.price}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold text-white">{item.name}</h3>
                                </div>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.desc}</p>
                                <Button size="sm" variant="outline" className="w-full hover:bg-white hover:text-black">
                                    Add to Cart
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Menu;
