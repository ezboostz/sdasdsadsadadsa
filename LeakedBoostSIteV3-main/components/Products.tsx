"use client";

import React from "react";
import RevealAnimation from "./framer/RevealAnimation";
import { ShoppingBag } from "lucide-react";
import DisplayProducts from "./DisplayProducts";
import Script from "next/script";

<Script
    src="https://sellauth.com/assets/js/sellauth-embed-2.js"
    strategy="beforeInteractive"
/>


// ?? Define your products manually here
const manualProducts = {
    data: {
        groups: [
            {
                title: "Discord Boosting",
                products_bound: [
                    {
                        id: "1",
                        uniqid: "boost-basic",
                        title: "Basic Boost (1 Server)",
                        price: 4.99,
                        stock: 100,
                        description: "Perfect for smaller servers.\nIncludes 1-month boost duration.",
                        custom_fields: [
                            { name: "Features", default: "1 Month Duration|Up to 50 Members|Fast Setup" },
                        ],
                    },
                    {
                        id: "2",
                        uniqid: "boost-pro",
                        title: "Pro Boost (3 Servers)",
                        price: 11.99,
                        stock: 50,
                        description: "Best for growing communities.\nCovers up to 3 servers.",
                        custom_fields: [
                            { name: "Features", default: "3 Servers|Priority Support|Instant Activation" },
                        ],
                    },
                    {
                        id: "3",
                        uniqid: "boost-ultimate",
                        title: "Ultimate Boost (Unlimited)",
                        price: 24.99,
                        stock: -1, // -1 = Infinite stock
                        description: "Unlimited server boosts.\nTop-tier performance and uptime.",
                        custom_fields: [
                            { name: "Features", default: "Unlimited Servers|Lifetime Access|24/7 Support" },
                        ],
                    },
                ],
            },
            {
                title: "Discord Services",
                products_bound: [
                    {
                        id: "4",
                        uniqid: "discord-bot-setup",
                        title: "Custom Discord Bot Setup",
                        price: 19.99,
                        stock: 10,
                        description: "We build and set up a custom bot for your community.",
                        custom_fields: [
                            { name: "Features", default: "Custom Commands|Automod|24/7 Hosting" },
                        ],
                    },
                ],
            },
        ],
    },
};

const Products = () => {
    return (
        <section
            id="products"
            className="relative pt-24 flex flex-col items-center px-4 middle overflow-hidden"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-[100px]" />
                <div className="absolute bottom-40 right-1/4 h-96 w-96 rounded-full bg-pink-500/10 blur-[100px]" />
            </div>

            <div className="container relative mx-auto px-4">
                <RevealAnimation>
                    <div className="mb-16 text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-2 backdrop-blur-sm">
                            <ShoppingBag className="h-4 w-4 text-purple-500" />
                            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-lg font-medium text-transparent">
                                Explore Our Products
                            </span>
                        </div>
                        <h2 className="mt-6 text-4xl font-bold tracking-tight">
                            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                                Premium Services
                            </span>
                        </h2>
                        <p className="mt-4 text-white/70 max-w-2xl mx-auto">
                            Browse our selection of Discord boosting services, each crafted to
                            enhance your Discord experience.
                        </p>
                    </div>
                </RevealAnimation>

                {/* ?? Pass manual products here */}
                <RevealAnimation>
                    <div className="w-full">
                        <DisplayProducts products={manualProducts} />
                    </div>
                </RevealAnimation>

                {/* Decorative borders */}
                <div className="absolute -top-10 left-0 w-20 h-20 border-t-2 border-l-2 border-purple-500/20 rounded-tl-3xl" />
                <div className="absolute -bottom-10 right-0 w-20 h-20 border-b-2 border-r-2 border-pink-500/20 rounded-br-3xl" />
            </div>

            {/* Optional: keep Sellix/Sellauth checkout script if you want embedded checkout */}
            <Script
                src="https://cdn.sellix.io/static/js/embed.js"
                strategy="beforeInteractive"
            />
        </section>
    );
};

export default Products;
