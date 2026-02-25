import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useGetUserProgress, useCreateCheckoutSession } from '../hooks/useQueries';
import { SubscriptionTier, ShoppingItem } from '../backend';
import { tierFeatures } from '../utils/mathUtils';
import { toast } from 'sonner';
import { useState } from 'react';

export function SubscriptionPage() {
  const { data: userProgress } = useGetUserProgress();
  const createCheckout = useCreateCheckoutSession();
  const [loading, setLoading] = useState(false);

  const currentTier = userProgress?.subscriptionTier || SubscriptionTier.free;

  const handleUpgrade = async (tier: SubscriptionTier) => {
    setLoading(true);
    try {
      const items: ShoppingItem[] = [
        {
          productName: tierFeatures[tier].name,
          productDescription: `MathQuest ${tierFeatures[tier].name} Subscription`,
          priceInCents:
            tier === SubscriptionTier.plus ? BigInt(499) : BigInt(999), // $4.99 or $9.99
          quantity: BigInt(1),
          currency: 'usd',
        },
      ];

      const session = await createCheckout.mutateAsync(items);
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }
      window.location.href = session.url;
    } catch (error) {
      toast.error('Failed to start checkout. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-display font-bold">Subscription</h1>
          <p className="text-primary-foreground/90 mt-1">Upgrade for unlimited learning</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[SubscriptionTier.free, SubscriptionTier.plus, SubscriptionTier.pro].map((tier) => {
            const features = tierFeatures[tier];
            const isCurrent = tier === currentTier;
            const isPopular = tier === SubscriptionTier.plus;

            return (
              <Card
                key={tier}
                className={
                  isPopular
                    ? 'border-primary border-2 shadow-lg relative'
                    : isCurrent
                      ? 'border-success border-2'
                      : ''
                }
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  {isCurrent && (
                    <Badge variant="secondary" className="mb-2 w-fit mx-auto">
                      Current Plan
                    </Badge>
                  )}
                  <CardTitle className="text-2xl font-display">{features.name}</CardTitle>
                  <CardDescription className="text-3xl font-bold text-foreground mt-2">
                    {features.price}
                    {tier !== SubscriptionTier.free && (
                      <span className="text-sm text-muted-foreground">/month</span>
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {features.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-success shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {tier !== currentTier && tier !== SubscriptionTier.free && (
                    <Button
                      onClick={() => handleUpgrade(tier)}
                      disabled={loading}
                      className="w-full"
                      size="lg"
                    >
                      {loading ? 'Processing...' : 'Upgrade Now'}
                    </Button>
                  )}

                  {isCurrent && tier !== SubscriptionTier.free && (
                    <Button variant="outline" className="w-full" size="lg" disabled>
                      Current Plan
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-display">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-1">Can I cancel anytime?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! You can cancel your subscription at any time with no penalties. You'll continue
                to have access until the end of your billing period.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">What happens to my progress if I downgrade?</h3>
              <p className="text-sm text-muted-foreground">
                Your progress is always saved. If you downgrade, you'll just have the free tier
                limitations (daily lesson limit and hearts).
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Is there a free trial?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! All paid tiers include a 7-day free trial. Cancel anytime during the trial
                period for no charge.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
