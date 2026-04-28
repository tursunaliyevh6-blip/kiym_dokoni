import { Link } from 'react-router';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';

export const OrderSuccess = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-16 h-16 text-green-500" />
        </div>

        <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-8">
          Thank you for your purchase. We've received your order and will process it shortly.
          You'll receive a confirmation email soon.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products">
            <Button>Continue Shopping</Button>
          </Link>
          <Link to="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
