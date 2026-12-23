import type { PaymentMethod, PaymentStatus } from './hotelStore';

export interface InitiatePaymentInput {
  referenceCode: string;
  amount: number;
  currency: 'NPR';
  customerName: string;
  customerEmail: string;
  paymentMethod: PaymentMethod;
}

export interface InitiatePaymentResult {
  gatewayMode: 'placeholder' | 'live';
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentReference: string;
  checkoutUrl: string | null;
  message: string;
}

/**
 * Payment gateway integration entry point.
 *
 * Replace the `online_gateway` branch below with your payment provider's API call
 * (for example: eSewa, Khalti, Fonepay, ConnectIPS, or Stripe) and return the
 * provider's `checkoutUrl` so the client can redirect to complete payment.
 */
export async function initiatePaymentSession(
  input: InitiatePaymentInput
): Promise<InitiatePaymentResult> {
  const paymentReference = `PAY-${input.referenceCode}-${Date.now().toString(36).toUpperCase()}`;

  if (input.paymentMethod === 'pay_at_hotel') {
    return {
      gatewayMode: 'placeholder',
      paymentMethod: 'pay_at_hotel',
      paymentStatus: 'unpaid',
      paymentReference,
      checkoutUrl: null,
      message: 'Booking confirmed. Payment will be collected at the front desk upon arrival.',
    };
  }

  // TODO: Integrate your live payment gateway API here using process.env.PAYMENT_GATEWAY_SECRET_KEY.
  // Example:
  // const response = await fetch('https://gateway.example.com/v1/checkout/sessions', { ... });
  // return { gatewayMode: 'live', paymentMethod: 'online_gateway', paymentStatus: 'pending_gateway', paymentReference: data.id, checkoutUrl: data.url, message: 'Redirecting to payment gateway...' };

  return {
    gatewayMode: 'placeholder',
    paymentMethod: 'online_gateway',
    paymentStatus: 'pending_gateway',
    paymentReference,
    checkoutUrl: null,
    message:
      'Booking recorded with Online Payment selected. Payment gateway API integration is ready to connect.',
  };
}
