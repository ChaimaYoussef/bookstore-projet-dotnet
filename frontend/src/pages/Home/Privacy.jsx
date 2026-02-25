import React from 'react';

const Privacy = () => {
    return (
        <div className="max-w-4xl mx-auto bg-white p-12 rounded-2xl shadow-sm border border-gray-100">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
            <div className="prose prose-indigo max-w-none space-y-6 text-gray-600">
                <p>
                    At BookStore, we take your privacy seriously. This policy describes what personal information we collect and how we use it.
                </p>
                <h2 className="text-xl font-bold text-gray-800">1. Information Collection</h2>
                <p>
                    We collect information from you when you register on our site, place an order, or subscribe to our newsletter.
                    The information collected includes your name, email address, and shipping address.
                </p>
                <h2 className="text-xl font-bold text-gray-800">2. Information Usage</h2>
                <p>
                    Any of the information we collect from you may be used to personalize your experience, improve our website,
                    improve customer service, and process transactions.
                </p>
                <h2 className="text-xl font-bold text-gray-800">3. Information Protection</h2>
                <p>
                    We implement a variety of security measures to maintain the safety of your personal information when you place an order
                    or enter, submit, or access your personal information.
                </p>
            </div>
        </div>
    );
};

export default Privacy;
