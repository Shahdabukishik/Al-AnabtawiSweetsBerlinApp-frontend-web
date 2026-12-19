import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { AlertCircle, ShieldCheck } from 'lucide-react';

import { useAuth } from '../../contexts/AuthContext';

const allowedRoles = ['ADMIN', 'EMPLOYEE', 'DRIVER', 'ACCOUNTANT', 'CUSTOMER'];

export default function AuthCallbackPage() {
  const { user, session, loading, refreshUser, logout } = useAuth();

  const [processing, setProcessing] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loading) return;

    let active = true;

    const authenticate = async () => {
      try {
        if (!session) {
          throw new Error('Google authentication session was not found.');
        }

        if (user) {
          if (active) setProcessing(false);
          return;
        }

        await refreshUser();

      } catch (err) {
        console.error('OAuth callback failed:', err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Authentication failed. Please try again.',
          );
        }
      } finally {
        if (active) setProcessing(false);
      }
    };

    void authenticate();

    return () => {
      active = false;
    };
  }, [loading, session, user, refreshUser]);

  if (processing || loading) {
    return (
      <div className="min-h-screen bg-[#F3ECE0] flex flex-col items-center justify-center gap-5">

        <div className="w-14 h-14 rounded-2xl bg-[#3B2314] flex items-center justify-center">
          <ShieldCheck className="text-[#E8DEC8]" size={30} />
        </div>

        <div className="h-8 w-8 rounded-full border-4 border-[#E8DEC8] border-t-[#B88A3E] animate-spin" />

        <p className="text-gray-600 font-medium">
          Verifying your account...
        </p>

      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F3ECE0] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-sm text-center">

          <AlertCircle className="text-[#B88A3E] mx-auto mb-5" size={42} />

          <h2 className="text-xl font-bold text-[#3B2314] mb-3">
            Authentication Failed
          </h2>

          <p className="text-[#765f4e] text-sm mb-6 break-words">
            {error}
          </p>

          <button
            onClick={() => window.location.assign('/login')}
            className="w-full bg-[#B88A3E] text-white py-3 rounded-xl font-semibold hover:bg-[#3B2314]"
          >
            Back to Login
          </button>

        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role.toUpperCase())) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3ECE0] p-6">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-sm">

          <AlertCircle className="mx-auto text-[#B88A3E] mb-5" size={42} />

          <h2 className="text-2xl font-bold mb-3 text-[#3B2314]">
            Access Restricted
          </h2>

          <p className="text-[#765f4e] mb-6">
            Your account does not have permission to access this dashboard.
          </p>

          <button
            onClick={() => void logout()}
            className="w-full bg-[#B88A3E] text-white py-3 rounded-xl"
          >
            Sign Out
          </button>

        </div>
      </div>
    );
  }

  return <Navigate to="/" replace />;
}
