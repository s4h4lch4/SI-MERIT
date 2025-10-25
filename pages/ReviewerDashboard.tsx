
import React from 'react';
import { useAppContext } from '../context/AppContext';
import type { ASN } from '../types';
import { getScoreInterpretation, getScoreColor } from '../utils/scoring';
import { MessageSquare } from '../components/Icons';

interface ReviewerDashboardProps {
    onViewDetails: (asn: ASN) => void;
}

const ReviewerDashboard: React.FC<ReviewerDashboardProps> = ({ onViewDetails }) => {
  const { asnData, currentUser } = useAppContext();

  // Reviewer sees cases pending review that they haven't already reviewed.
  const reviewTasks = asnData.filter(asn => 
      asn.validationStatus === 'PENDING_REVIEW' &&
      !asn.reviews?.some(review => review.reviewerId === currentUser?.id)
  );

  return (
    <div className="space-y-6">
        <div className="flex items-center space-x-3">
            <div className="bg-secondary p-3 rounded-full">
                <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Validasi Penilaian (Peer Review)</h2>
        </div>

        {reviewTasks.length > 0 ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">Nama Pegawai</th>
                                <th scope="col" className="px-6 py-3">Jabatan</th>
                                <th scope="col" className="px-6 py-3 text-center">Skor AI</th>
                                <th scope="col" className="px-6 py-3">Alasan Supervisor</th>
                                <th scope="col" className="px-6 py-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviewTasks.map((asn) => (
                                <tr key={asn.id} className="bg-white border-b hover:bg-slate-50">
                                    <th scope="row" className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                                        {asn.name}
                                    </th>
                                    <td className="px-6 py-4">{asn.jabatan}</td>
                                    <td className={`px-6 py-4 text-center font-bold text-lg ${getScoreColor(asn.aiScore)}`}>
                                        {asn.aiScore}
                                        <p className="text-xs font-normal text-slate-500">{getScoreInterpretation(asn.aiScore)}</p>
                                    </td>
                                    <td className="px-6 py-4 max-w-sm truncate italic text-slate-600">
                                        "{asn.supervisorReason}"
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => onViewDetails(asn)}
                                            className="font-medium text-primary hover:underline"
                                        >
                                            Beri Review
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        ) : (
            <div className="text-center py-16 bg-white rounded-lg shadow-md">
                <MessageSquare className="mx-auto h-12 w-12 text-slate-400" />
                <h3 className="mt-2 text-lg font-medium text-slate-900">Tidak Ada Tugas Review</h3>
                <p className="mt-1 text-sm text-slate-500">Saat ini tidak ada penilaian yang memerlukan validasi dari Anda.</p>
            </div>
        )}
    </div>
  );
};

export default ReviewerDashboard;
