import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { CheckCircle2 } from 'lucide-react';

export function PaymentSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-success/10 to-secondary/10 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardContent className="py-12 text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <CheckCircle2 className="h-20 w-20 text-success mx-auto" />
            </motion.div>
            <div>
              <h1 className="text-2xl font-display font-bold mb-2">Payment Successful!</h1>
              <p className="text-muted-foreground">
                Your subscription has been activated. Enjoy unlimited learning!
              </p>
            </div>
            <Button onClick={() => navigate({ to: '/dashboard' })} size="lg" className="w-full">
              Continue to Dashboard
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export function PaymentCancelPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardContent className="py-12 text-center space-y-6">
            <div>
              <h1 className="text-2xl font-display font-bold mb-2">Payment Cancelled</h1>
              <p className="text-muted-foreground">
                Your payment was cancelled. You can try again anytime.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button onClick={() => navigate({ to: '/subscription' })} size="lg">
                Try Again
              </Button>
              <Button
                onClick={() => navigate({ to: '/dashboard' })}
                variant="outline"
                size="lg"
              >
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
