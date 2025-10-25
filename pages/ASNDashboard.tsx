
import React from 'react';
import { useAppContext } from '../context/AppContext';
import type { ASN } from '../types';
import DashboardCard from '../components/DashboardCard';
import PerformanceChart from '../components/PerformanceChart';
import CpnsTracker from '../components/CpnsTracker';
import { getScoreInterpretation, getScoreColor } from '../utils/scoring';
import { UserCircle, TrendingUp, Zap, Eye } from '../components/Icons';

interface ASNDashboardProps {
    onViewDetails: (asn: ASN) => void;
}

const ASNDashboard: React.FC<ASNDashboardProps> = ({ onViewDetails }) => {
  const { currentUser, getASNById } = useAppContext();
  
  if (!currentUser || typeof currentUser.asnId === 'undefined') {
    return <div>Error: User is not a valid ASN.</div>;
  }
  
  const asnData = getASNById(currentUser.asnId);

  if (!asnData) {
    return <div>Loading ASN data...</div>;
  }
  
  const finalScore = asnData.finalScore ?? asnData.aiScore;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <DashboardCard title="Profil ASN" icon={<UserCircle className="h-6 w-6 text-primary" />} className="lg:col-span-1">
            <div className="space-y-2 text-slate-600">
                <p><strong>Nama:</strong> {asnData.name}</p>
                <p><strong>Jabatan:</strong> {asnData.jabatan}</p>
                <p><strong>Unit Kerja:</strong> {asnData.unitKerja}</p>
                <p><strong>Status:</strong> <span className={`font-semibold ${asnData.status === 'CPNS' ? 'text-amber-600' : 'text-slate-800'}`}>{asnData.status}</span></p>
            </div>
        </DashboardCard>
        
        {/* Score Card */}
        <div className="bg-primary text-white rounded-lg shadow-lg p-6 flex flex-col justify-between lg:col-span-2">
           <div>
                <h3 className="text-lg font-semibold text-sky-100">Nilai Kinerja Terbaru</h3>
                <div className="flex items-baseline space-x-4 mt-2">
                    <p className="text-6xl font-bold">{finalScore}</p>
                    <p className={`text-2xl font-semibold px-3 py-1 bg-white/20 rounded-full ${getScoreColor(finalScore).replace('text-', 'bg-').replace('-600', '-500 text-white')}`}>{getScoreInterpretation(finalScore)}</p>
                </div>
            </div>
            <div className="text-right mt-4">
                 <button 
                    onClick={() => onViewDetails(asnData)}
                    className="bg-white text-primary font-semibold py-2 px-4 rounded-lg hover:bg-sky-100 transition-colors duration-200 flex items-center space-x-2 ml-auto"
                  >
                    <Eye className="w-5 h-5" />
                    <span>Lihat Detail Penilaian</span>
                  </button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Trend */}
        <DashboardCard title="Perkembangan Kinerja" icon={<TrendingUp className="h-6 w-6 text-primary" />} className="lg:col-span-2">
          <PerformanceChart data={asnData.history} />
        </DashboardCard>

        {/* AI Recommendation */}
        <DashboardCard title="Rekomendasi AI" icon={<Zap className="h-6 w-6 text-primary" />}>
          <div className="text-center py-6">
            <p className="text-xl font-bold text-primary">{asnData.aiRecommendation}</p>
            <p className="text-slate-500 mt-2 text-sm">
                Berdasarkan analisis performa dan kompetensi Anda, sistem merekomendasikan langkah pengembangan karir selanjutnya adalah {asnData.aiRecommendation.toLowerCase()}.
            </p>
          </div>
        </DashboardCard>
      </div>

      {asnData.status === 'CPNS' && (
        <div>
          <CpnsTracker />
        </div>
      )}
    </div>
  );
};

export default ASNDashboard;
