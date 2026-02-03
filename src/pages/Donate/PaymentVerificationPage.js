import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';

const PaymentVerificationPage = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Verifying...');

  const transactionId = searchParams.get('transaction_id');
  const statusCode = searchParams.get('code');
  const statusText = searchParams.get('status');

  useEffect(() => {
    const verifyTransaction = async () => {
      if (!transactionId) {
        setStatus('Transaction ID not found.');
        return;
      }

      try {
        const response = await axios.get(
          `https://checkout-test.theteller.net/v1.1/users/transactions/${transactionId}/status`,
          {
            headers: {
              'Content-Type': 'application/json',
              'Merchant-Id': 'TTM-00010781',
              'Cache-Control': 'no-cache',
            },
          }
        );

        if (response.data.status === 'approved') {
          setStatus('🎉 Payment successful!');
        } else {
          setStatus(`❗ Payment failed: ${response.data.reason}`);
        }
      } catch (error) {
        setStatus('Failed to verify payment.');
        console.error(error);
      }
    };

    verifyTransaction();
  }, [transactionId]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6">
      <h2 className="text-xl font-bold mb-4">Payment Verification</h2>
      <p>{status}</p>
    </div>
  );
};

export default PaymentVerificationPage;
