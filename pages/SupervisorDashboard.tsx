
import React from 'react';
import { useAppContext } from '../context/AppContext';
import type { ASN } from '../types';
import { getScoreInterpretation, getScoreColor } from '../utils/scoring';
import { Map, Users } from '../components/Icons';


interface SupervisorDashboardProps {
    onViewDetails: (asn: ASN) => void;
    onViewTalentMap: () => void;
}

const SupervisorDashboard: React.FC<SupervisorDashboardProps> = ({ onViewDetails, onViewTalentMap }) => {
  const { currentUser, asnData } = useAppContext();

  const subordinates = asnData.filter(asn => currentUser?.subordinateIds?.includes(asn.id));
  
  const getStatusBadge = (status: ASN['validationStatus']) => {
      switch (status) {
          case 'AI_SCORED':
              return <span className="px-2 py-1 text-xs font-medium text-slate-700 bg-slate-200 rounded-full">Menunggu Review Anda</span>;
          case 'PENDING_REVIEW':
              return <span className="px-2 py-1 text-xs font-medium text-amber-800 bg-amber-100 rounded-full">Validasi Peer</span>;
          case 'REVIEW_COMPLETE':
              return <span className="px-2 py-1 text-xs font-medium text-indigo-800 bg-indigo-100 rounded-full">Review Selesai</span>;
          case 'APPROVED':
              return <span className="px-2 py-1 text-xs font-medium text-green-800 bg-green-100 rounded-full">Disetujui</span>;
          case 'APPEALED':
              return <span className="px-2 py-1 text-xs font-medium text-red-800 bg-red-100 rounded-full">Banding Diajukan</span>;
          default:
              return null;
      }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-3">
              <div className="bg-secondary p-3 rounded-full">
                  <Users className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Dashboard Supervisor</h2>
          </div>
          <button
              onClick={onViewTalentMap}
              className="w-full sm:w-auto bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors duration-200 flex items-center justify-center space-x-2"
          >
              <Map className="w-5 h-5" />
              <span>Lihat Talent Mobility Map</span>
          </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                <tr>
                  <th scope="col" className="px-6 py-3">Nama Pegawai</th>
                  <th scope="col" className="px-6 py-3">Jabatan</th>
                  <th scope="col" className="px-6 py-3 text-center">Skor AI</th>
                  <th scope="col" className="px-6 py-3">Rekomendasi AI</th>
                  <th scope="col" className="px-6 py-3 text-center">Status</th>
                  <th scope="col" className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {subordinates.map((asn) => (
                  <tr key={asn.id} className="bg-white border-b hover:bg-slate-50">
                    <th scope="row" className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                      {asn.name}
                    </th>
                    <td className="px-6 py-4">{asn.jabatan}</td>
                    <td className={`px-6 py-4 text-center font-bold text-lg ${getScoreColor(asn.aiScore)}`}>
                        {asn.aiScore}
                        <p className="text-xs font-normal text-slate-500">{getScoreInterpretation(asn.aiScore)}</p>
                    </td>
                    <td className="px-6 py-4">{asn.aiRecommendation}</td>
                    <td className="px-6 py-4 text-center">
                        {getStatusBadge(asn.validationStatus)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => onViewDetails(asn)}
                        className="font-medium text-primary hover:underline"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default SupervisorDashboard;
