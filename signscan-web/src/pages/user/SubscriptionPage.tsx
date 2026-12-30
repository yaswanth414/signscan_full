import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Send, Star } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const SubscriptionPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useAppState();

  return (
    <div className="min-h-screen w-full bg-[#050918] text-white">
      <div className="mx-auto flex min-h-screen max-w-[480px] flex-col p-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-fit rounded-full p-1.5 text-white transition hover:bg-white/10"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>

        <div className="mt-4 flex flex-1 flex-col items-center text-center">
          <h1 className="text-[28px] font-bold text-white">SIGNSCAN Premium</h1>
          <p className="mt-2 text-[14px] font-bold tracking-[0.2em] text-[#FFD700]">PREMIUM</p>
          <p className="mt-4 max-w-[340px] text-[16px] leading-relaxed text-[#B0B3B8]">
            Unlock unlimited potential with premium features designed for your success
          </p>

          {/* Feature Cards */}
          <div className="mt-8 w-full space-y-4">
            <div className="flex items-center rounded-[20px] bg-[#1A1F36] p-5 text-left">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#FFD700]">
                <Send className="h-5 w-5" />
              </div>
              <div className="ml-4 flex-1">
                <h3 className="text-[16px] font-bold text-white">Ad-Free Experience</h3>
                <p className="mt-0.5 text-[13px] text-[#8E9297]">
                  Pure learning, no interruptions
                </p>
              </div>
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#4CAF50]" />
            </div>

            <div className="flex items-center rounded-[20px] bg-[#1A1F36] p-5 text-left">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#60A5FA]">
                <Star className="h-5 w-5 fill-[#60A5FA]" />
              </div>
              <div className="ml-4 flex-1">
                <h3 className="text-[16px] font-bold text-white">Exclusive Tools</h3>
                <p className="mt-0.5 text-[13px] text-[#8E9297]">
                  Advanced analytics, insights
                </p>
              </div>
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#4CAF50]" />
            </div>
          </div>

          {/* Pricing Card */}
          <div className="mt-8 w-full rounded-[24px] bg-[#6366F1] p-8 shadow-android-8">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-[48px] font-bold leading-none text-white">₹100</span>
              <span className="text-[18px] text-[#E0E7FF]">/ Month</span>
            </div>
            <p className="mt-3 text-[12px] text-[#C7D2FE]">Cancel anytime</p>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => showToast('Subscription process started!')}
            className="flex h-[64px] w-full items-center justify-center gap-2 rounded-[32px] bg-white text-[18px] font-bold text-black transition hover:bg-gray-100 active:scale-[0.99]"
          >
            <span>Start Premium</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="mt-4 text-center text-[11px] text-[#6B7280]">
            By continuing, you agree to our Terms &amp; Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};
