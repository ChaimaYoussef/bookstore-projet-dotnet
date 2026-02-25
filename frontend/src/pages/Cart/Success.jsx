import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Button from '../../components/UI/Button';

const Success = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-green-100 p-6 rounded-full mb-8">
                <CheckCircle className="h-20 w-20 text-green-500" />
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Order Placed Successfully!</h1>
            <p className="text-xl text-gray-600 mb-12 max-w-lg">
                Thank you for your purchase. We've received your order and are processing it.
                You'll receive a confirmation email shortly.
            </p>
            <div className="flex gap-4">
                <Link to="/orders">
                    <Button variant="secondary" size="lg">View My Orders</Button>
                </Link>
                <Link to="/">
                    <Button size="lg">
                        Continue Shopping
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default Success;
