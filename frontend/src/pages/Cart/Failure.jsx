import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, RefreshCw } from 'lucide-react';
import Button from '../../components/UI/Button';

const Failure = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-red-100 p-6 rounded-full mb-8">
                <XCircle className="h-20 w-20 text-red-500" />
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Payment Failed</h1>
            <p className="text-xl text-gray-600 mb-12 max-w-lg">
                We were unable to process your payment. Please check your card details and try again.
            </p>
            <div className="flex gap-4">
                <Link to="/cart">
                    <Button variant="secondary" size="lg">Back to Cart</Button>
                </Link>
                <Link to="/checkout">
                    <Button size="lg">
                        <RefreshCw className="mr-2 h-5 w-5" />
                        Try Again
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default Failure;
