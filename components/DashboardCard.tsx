
import React, { ReactNode } from 'react';

interface DashboardCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, icon, children, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="flex items-center space-x-4 mb-4">
        <div className="bg-secondary p-3 rounded-full">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-slate-700">{title}</h3>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
};

export default DashboardCard;
