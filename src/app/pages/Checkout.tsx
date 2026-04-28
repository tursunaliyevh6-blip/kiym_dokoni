import { Navigate, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { CreditCard, Wallet } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCartStore } from '../store/cartStore';
import { api } from '../lib/api';
import type { CheckoutFormData } from '../lib/types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { toast } from 'sonner';

export const Checkout = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { items, totalPrice, clearCart } = useCartStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    defaultValues: {
      paymentMethod: 'card',
    },
  });

  const paymentMethod = watch('paymentMethod');

  const createOrderMutation = useMutation({
    mutationFn: (data: CheckoutFormData) => api.orders.create(data, items),
    onSuccess: () => {
      clearCart();
      navigate('/order-success');
      toast.success('Order placed successfully!');
    },
    onError: () => {
      toast.error('Failed to place order. Please try again.');
    },
  });

  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=/checkout" replace />;
  }

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const onSubmit = (data: CheckoutFormData) => {
    createOrderMutation.mutate(data);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="p-6 bg-white border border-gray-200 rounded-xl">
              <h2 className="font-bold text-xl mb-6">Shipping Information</h2>

              <div className="space-y-4">
                <Input
                  label="Full Name"
                  {...register('fullName', { required: 'Full name is required' })}
                  error={errors.fullName?.message}
                  placeholder="John Doe"
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[+]?[\d\s-()]+$/,
                      message: 'Invalid phone number',
                    },
                  })}
                  error={errors.phone?.message}
                  placeholder="+1 (555) 123-4567"
                />

                <div>
                  <label className="block text-sm font-medium mb-2">Address</label>
                  <textarea
                    {...register('address', { required: 'Address is required' })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="123 Main St, City, State, ZIP"
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-500">{errors.address.message}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-xl">
              <h2 className="font-bold text-xl mb-6">Payment Method</h2>

              <div className="grid grid-cols-2 gap-4">
                <label
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'border-black bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    value="card"
                    {...register('paymentMethod')}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-6 h-6" />
                    <span className="font-medium">Card</span>
                  </div>
                </label>

                <label
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-black bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    value="cash"
                    {...register('paymentMethod')}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-3">
                    <Wallet className="w-6 h-6" />
                    <span className="font-medium">Cash</span>
                  </div>
                </label>
              </div>
            </div>

            <Button
              type="submit"
              fullWidth
              disabled={createOrderMutation.isPending}
            >
              {createOrderMutation.isPending ? 'Processing...' : 'Place Order'}
            </Button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 bg-white border border-gray-200 rounded-xl">
            <h3 className="font-bold text-xl mb-4">Order Summary</h3>

            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pb-6 border-b border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${(totalPrice() * 0.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between font-bold text-xl mt-6">
              <span>Total</span>
              <span>${(totalPrice() * 1.1).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
