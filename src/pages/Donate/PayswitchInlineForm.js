import React, { useEffect, useRef, useState } from 'react';

const PayswitchPage = () => {
  const anchorRef = useRef(null);
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentReady, setPaymentReady] = useState(false);
  const transactionId = `PEEPO-${Date.now()}`;

  // Calculate 5% fee and total amount
  const serviceFee = amount ? (parseFloat(amount) * 0.05).toFixed(2) : '0.00';
  const totalAmount = amount ? (parseFloat(amount) + parseFloat(serviceFee)).toFixed(2) : '0.00';

  // Suppress "Script error." from TheTeller cross-origin script
  useEffect(() => {
    const errorHandler = (e) => {
      if (e.message === 'Script error.') {
        e.preventDefault();
      }
    };
    window.addEventListener('error', errorHandler);
    return () => window.removeEventListener('error', errorHandler);
  }, []);

  // Reset to input screen after closing modal
  useEffect(() => {
    const handleFocus = () => {
      if (paymentReady) {
        setPaymentReady(false);
      }
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [paymentReady]);

  useEffect(() => {
    const errorHandler = (e) => {
      if (e.message === 'Script error.') {
        e.preventDefault();
      }
    };
    window.addEventListener('error', errorHandler);

    const loadScript = () => {
      const existingScript = document.querySelector('#theteller-inline-js');
      if (existingScript) {
        window.ttlr_init && window.ttlr_init();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout-test.theteller.net/resource/api/inline/theteller_inline.js';
      script.id = 'theteller-inline-js';
      script.async = true;
      script.onload = () => {
        setTimeout(() => {
          window.ttlr_init && window.ttlr_init();
        }, 200);
      };

      document.body.appendChild(script);
    };

    if (paymentReady) {
      loadScript();
    }

    return () => {
      window.removeEventListener('error', errorHandler);
      const script = document.querySelector('#theteller-inline-js');
      if (script) {
        document.body.removeChild(script);
      }
    };
  }, [paymentReady]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid email and amount greater than 0.');
      return;
    }

    if (anchorRef.current) {
      anchorRef.current.setAttribute('data-customer_email', email);
      anchorRef.current.setAttribute('data-amount', totalAmount);
      anchorRef.current.setAttribute('data-transid', transactionId);
    }

    setPaymentReady(true);
  };

  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center">
      <h2 className="text-xl font-bold mb-2">Complete Your Donation</h2>
      <p className="text-gray-600 text-sm mb-4 text-center">
        A 5% service fee will be added to your donation amount. You will be charged <strong>GHS {totalAmount}</strong>.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-sm mb-6">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border p-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Enter amount in GHS"
          className="w-full border p-2 rounded mb-2"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          min="1"
        />

        {/* Show calculated fee */}
        {amount && (
          <div className="text-sm text-gray-700 mb-4">
            <div>Service Fee (5%): <strong>GHS {serviceFee}</strong></div>
            <div>Total to Pay: <strong>GHS {totalAmount}</strong></div>
          </div>
        )}

        {!paymentReady && (
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Proceed to Payment
          </button>
        )}
      </form>

      {paymentReady && (
        <form>
          <a
            ref={anchorRef}
            className="ttlr_inline"
            data-APIKey="ZjIxYjY3YzliYTYxMjFjNGEzYTYwODRjY2E5M2M4YjI="
            data-transid="000000000000"
            data-amount={totalAmount}
            data-customer_email={email}
            data-currency="GHS"
            data-pay_button_text="Pay with PaySwitch"
            data-custom_description="Donation to Peepowatch"
            data-payment_method="both"
            data-redirect_url="http://localhost:3000/payment-verification"
            />
        </form>
      )}
    </div>
  );
};

export default PayswitchPage;
