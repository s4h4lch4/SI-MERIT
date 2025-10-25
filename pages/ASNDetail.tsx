
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import type { ASN, Review } from '../types';
import { getScoreInterpretation, getScoreColor } from '../utils/scoring';
import { ThumbsUp, ThumbsDown, ArrowLeft } from '../components/Icons';

interface ASNDetailProps {
  asn: ASN;
  onBack: () => void;
}

const DetailItem: React.FC<{ label: string; value: string | number; color?: string }> = ({ label, value, color = 'text-slate-900' }) => (
    <div className="flex justify-between items-center py-3 border-b border-slate-200">
        <span className="text-sm text-slate-500">{label}</span>
        <span className={`text-sm font-semibold ${color}`}>{value}</span>
    </div>
);


const ASNDetail: React.FC<ASNDetailProps> = ({ asn, onBack }) => {
    const { currentUser, approveScore, rejectScore, submitReview, submitAppeal } = useAppContext();
    const [reason, setReason] = useState('');
    const [reviewComment, setReviewComment] = useState('');

    const handleReject = () => {
        if (reason.trim()) {
            rejectScore(asn.id, reason);
            onBack();
        }
    };

    const handleReview = (decision: 'VALID' | 'INVALID') => {
        if (!currentUser) return;
        const review: Review = {
            reviewerId: currentUser.id,
            decision,
            comment: reviewComment,
        };
        submitReview(asn.id, review);
        onBack();
    };

    const handleAppeal = () => {
        submitAppeal(asn.id);
        onBack();
    };

    const renderASNControls = () => {
        if(asn.validationStatus === 'APPROVED' || asn.validationStatus === 'REVIEW_COMPLETE') {
            return (
                <button onClick={handleAppeal} className="w-full mt-4 bg-amber-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-amber-600 transition">
                    Ajukan Banding
                </button>
            );
        }
        return (
            <div className="mt-4 p-4 text-center bg-sky-50 text-sky-700 rounded-lg text-sm">
                Penilaian Anda sedang dalam proses. Tombol banding akan tersedia setelah proses selesai.
            </div>
        );
    };

    const renderSupervisorControls = () => {
        if (asn.validationStatus === 'AI_SCORED') {
            return (
                <div className="mt-6 p-4 border-t border-slate-200">
                    <h4 className="font-semibold text-md text-slate-700 mb-2">Tindakan Supervisor</h4>
                    <textarea
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        rows={3}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Jika menolak, berikan alasan Anda di sini..."
                    />
                    <div className="flex space-x-4 mt-2">
                        <button onClick={() => { approveScore(asn.id); onBack(); }} className="flex-1 bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition flex items-center justify-center space-x-2">
                           <ThumbsUp className="w-5 h-5" /> <span>Setujui Penilaian AI</span>
                        </button>
                        <button onClick={handleReject} disabled={!reason.trim()} className="flex-1 bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition disabled:bg-slate-300 flex items-center justify-center space-x-2">
                            <ThumbsDown className="w-5 h-5" /> <span>Tolak & Beri Alasan</span>
                        </button>
                    </div>
                </div>
            );
        }
        return (
             <div className="mt-4 p-4 text-center bg-slate-100 text-slate-600 rounded-lg text-sm">
                Tindakan tidak diperlukan saat ini. Status: {asn.validationStatus.replace('_', ' ')}
            </div>
        );
    };

    const renderReviewerControls = () => {
        const hasReviewed = asn.reviews?.some(r => r.reviewerId === currentUser?.id);
        if (asn.validationStatus === 'PENDING_REVIEW' && !hasReviewed) {
             return (
                <div className="mt-6 p-4 border-t border-slate-200">
                    <h4 className="font-semibold text-md text-slate-700 mb-2">Berikan Validasi Anda</h4>
                     <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-sm font-semibold text-amber-800">Alasan Penolakan Supervisor:</p>
                        <p className="text-sm italic text-amber-700">"{asn.supervisorReason}"</p>
                    </div>
                    <textarea
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        rows={2}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Berikan komentar singkat (opsional)..."
                    />
                    <div className="flex space-x-4 mt-2">
                        <button onClick={() => handleReview('VALID')} className="flex-1 bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition">
                            Alasan Valid
                        </button>
                        <button onClick={() => handleReview('INVALID')} className="flex-1 bg-slate-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-slate-700 transition">
                            Alasan Tidak Valid
                        </button>
                    </div>
                </div>
            );
        }
        return (
             <div className="mt-4 p-4 text-center bg-slate-100 text-slate-600 rounded-lg text-sm">
                {hasReviewed ? "Anda sudah memberikan review." : "Tidak ada tindakan yang diperlukan."}
            </div>
        );
    };


  return (
    <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center space-x-2 text-sm text-primary font-semibold mb-4 hover:underline">
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Dashboard</span>
        </button>

        <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-bold text-slate-800">{asn.name}</h2>
                <p className="text-md text-slate-500">{asn.jabatan}</p>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                <div>
                    <h3 className="font-semibold text-lg text-slate-700 mb-2">Detail Skor AI</h3>
                    <div className="space-y-1">
                        <DetailItem label="Hasil Kinerja" value={asn.scores.kinerja} />
                        <DetailItem label="Kompetensi" value={asn.scores.kompetensi} />
                        <DetailItem label="Perilaku" value={asn.scores.perilaku} />
                        <DetailItem label="Pelatihan Diikuti" value={asn.scores.pelatihan} />
                        <div className="flex justify-between items-center py-3">
                            <span className="text-sm font-bold text-slate-600">Total Skor AI</span>
                            <span className={`text-xl font-bold ${getScoreColor(asn.aiScore)}`}>{asn.aiScore}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-slate-700 mb-2">Penjelasan AI (Simulasi)</h3>
                    <div className="space-y-3 text-sm text-slate-600 bg-slate-50 p-4 rounded-lg border border-slate-200">
                       <p>Skor <strong>Kinerja ({asn.scores.kinerja})</strong> menunjukkan pencapaian target kerja yang sangat baik, melebihi ekspektasi pada beberapa metrik utama.</p>
                       <p>Skor <strong>Kompetensi ({asn.scores.kompetensi})</strong> didasarkan pada penguasaan skill teknis dan manajerial yang relevan, menunjukkan kemampuan adaptasi yang tinggi.</p>
                       <p>Skor <strong>Perilaku ({asn.scores.perilaku})</strong> mencerminkan kolaborasi tim yang positif dan integritas yang konsisten dalam menjalankan tugas.</p>
                       <p>Secara keseluruhan, skor <strong className={getScoreColor(asn.aiScore)}>{getScoreInterpretation(asn.aiScore)}</strong> mengindikasikan performa yang solid dengan potensi pengembangan lebih lanjut.</p>
                    </div>
                </div>
            </div>

            {currentUser?.role === 'ASN' && renderASNControls()}
            {currentUser?.role === 'SUPERVISOR' && renderSupervisorControls()}
            {currentUser?.role === 'REVIEWER' && renderReviewerControls()}
        </div>
    </div>
  );
};

export default ASNDetail;
