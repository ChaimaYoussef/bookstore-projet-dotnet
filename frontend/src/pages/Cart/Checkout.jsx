import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartService from '../../services/cartService';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import { ShieldCheck, CreditCard, Truck, ShoppingBag } from 'lucide-react';

const Checkout = () => {
    const { cart, clearCart, fetchCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        mobileNumber: '',
        address: '',
        city: '',
        postalCode: '',
        paymentMethod: 'Credit Card',
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckout = async (e) => {
        e.preventDefault();
        setLoading(true);

        const checkoutModel = {
            Name: `${formData.firstName} ${formData.lastName}`.trim(),
            Email: formData.email,
            MobileNumber: formData.mobileNumber,
            Address: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
            PaymentMethod: formData.paymentMethod
        };

        try {
            const result = await CartService.checkout(checkoutModel);
            // Assuming successful response might be the string message "Checkout successful"
            clearCart();
            navigate('/order-success');
        } catch (error) {
            console.error('Checkout error:', error);
            navigate('/order-failure');
        } finally {
            setLoading(false);
        }
    };

    if (!cart) return null;

    const total = cart.cartDetails?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>

            <form onSubmit={handleCheckout} className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            <Truck className="mr-2 h-5 w-5 text-primary-600" />
                            Shipping Information
                        </h2>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" required />
                                <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" required />
                            </div>
                            <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john.doe@example.com" required />
                            <Input label="Mobile Number" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} placeholder="+212 600 000 000" required />
                            <Input label="Address" name="address" value={formData.address} onChange={handleChange} placeholder="123 Street Name" required />
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="City" name="city" value={formData.city} onChange={handleChange} placeholder="Casablanca" required />
                                <Input label="Postal Code" name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="20000" required />
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            <CreditCard className="mr-2 h-5 w-5 text-primary-600" />
                            Payment Details
                        </h2>
                        <p className="text-sm text-gray-500 mb-4">Note: This is a simulation. No real payment will be processed.</p>
                        <div className="space-y-4">
                            <Input label="Card Number" placeholder="0000 0000 0000 0000" required />
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Expiry Date" placeholder="MM/YY" required />
                                <Input label="CVV" placeholder="123" required />
                            </div>
                        </div>
                    </section>
                </div>

                <div>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 sticky top-24">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                            <ShoppingBag className="mr-2 h-5 w-5 text-primary-600" />
                            Order Summary
                        </h2>

                        <div className="space-y-4 mb-6">
                            {cart.cartDetails?.map((item) => (
                                <div key={item.bookId} className="flex justify-between text-sm">
                                    <span className="text-gray-600 line-clamp-1 flex-1 mr-4">
                                        {item.bookName} <span className="text-gray-400">x{item.quantity}</span>
                                    </span>
                                    <span className="font-medium text-gray-900">{(item.price * item.quantity).toFixed(3)} DT</span>
                                </div>
                            ))}

                            <div className="pt-4 border-t border-gray-200 mt-4 space-y-2">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>{total.toFixed(3)} DT</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600">Free</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200 mt-2">
                                    <span>Total</span>
                                    <span className="text-primary-600">{total.toFixed(3)} DT</span>
                                </div>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="w-full py-4 text-lg"
                            isLoading={loading}
                        >
                            <ShieldCheck className="mr-2 h-5 w-5" />
                            Place Order
                        </Button>

                        <p className="text-xs text-center text-gray-500 mt-4">
                            By clicking "Place Order", you agree to our Terms of Service.
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Checkout;
