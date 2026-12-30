import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../../components/HeaderBar';
import { useAppState } from '../../context/AppStateContext';

export const LoginActivityLogsPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginLogs, loadingLoginLogs, refreshLoginLogs } = useAppState();

  useEffect(() => {
    void refreshLoginLogs();
  }, [refreshLoginLogs]);

  return (
    <div className="min-h-screen w-full bg-[#311B92] pb-10">
      <HeaderBar
        title="Login Activity"
        variant="purple"
        onBack={() => navigate('/admin/dashboard')}
      />

      <main className="mx-auto max-w-[640px] px-5 pt-3">
        {loadingLoginLogs && loginLogs.length === 0 ? (
          <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
            Loading login activity logs...
          </div>
        ) : loginLogs.length === 0 ? (
          <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
            No login activity found.
          </div>
        ) : (
        <div className="relative space-y-4 pl-10">
          {/* Vertical timeline line (#5C48B7) */}
          <div className="absolute bottom-4 left-[11px] top-4 w-[2px] bg-[#5C48B7]" />

          {loginLogs.map((log) => {
            const isAdmin = log.role === 'admin';
            return (
              <div key={log.id} className="relative">
                {/* Timeline dot (12dp white circle) */}
                <span className="absolute -left-[34px] top-1/2 h-[12px] w-[12px] -translate-y-1/2 rounded-full bg-white shadow-sm" />

                <div className="flex items-start justify-between gap-3 rounded-[16px] bg-white p-4 shadow-android-2">
                  <div className="min-w-0">
                    <p className="truncate text-[17px] font-bold text-[#1A1C1E]">{log.email}</p>
                    <p className="mt-1 text-[14px] text-[#757575]">{log.timestamp}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-[16px] px-3 py-1 text-[11px] font-bold uppercase ${
                      isAdmin
                        ? 'bg-[#FFEBEE] text-[#D32F2F]'
                        : 'bg-[#F5F5F5] text-[#757575]'
                    }`}
                  >
                    {log.role}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </main>
    </div>
  );
};
