
import type { User, ASN, PerformanceScore, CpnsCheckpoint } from './types';
import { calculateAiScore, getScoreInterpretation } from './utils/scoring';

// --- Helper to calculate AI score and recommendation ---
const createAsnData = (
    id: number,
    name: string,
    jabatan: string,
    status: 'PNS' | 'CPNS',
    scores: PerformanceScore
): ASN => {
    const aiScore = calculateAiScore(scores);
    const interpretation = getScoreInterpretation(aiScore);
    let aiRecommendation: 'Promosi' | 'Pelatihan' | 'Rotasi' | 'Pembinaan';
    if (interpretation === 'Sangat Baik') aiRecommendation = 'Promosi';
    else if (interpretation === 'Baik') aiRecommendation = 'Pelatihan';
    else if (interpretation === 'Cukup') aiRecommendation = 'Rotasi';
    else aiRecommendation = 'Pembinaan';

    return {
        id,
        name,
        jabatan,
        unitKerja: 'Badan Kepegawaian Nasional',
        status,
        scores,
        aiScore,
        history: [
            { period: 'Q1 2024', score: aiScore - 5 },
            { period: 'Q2 2024', score: aiScore - 2 },
            { period: 'Q3 2024', score: aiScore + 1 },
            { period: 'Q4 2024', score: aiScore },
        ],
        aiRecommendation,
        validationStatus: 'AI_SCORED',
    };
};


// --- ASN Dummy Data ---
export const ASN_DATA: ASN[] = [
    createAsnData(1, 'Ahmad Rasyid', 'Analis Kepegawaian', 'PNS', { kinerja: 85, kompetensi: 80, perilaku: 75, pelatihan: 70 }),
    createAsnData(2, 'Sinta Dewi', 'CPNS Pranata Komputer', 'CPNS', { kinerja: 75, kompetensi: 78, perilaku: 80, pelatihan: 85 }),
    createAsnData(3, 'Dwi Hartono', 'Arsiparis', 'PNS', { kinerja: 60, kompetensi: 55, perilaku: 70, pelatihan: 65 }),
    createAsnData(4, 'Lestari Anindya', 'Auditor', 'PNS', { kinerja: 90, kompetensi: 88, perilaku: 92, pelatihan: 80 }),
    createAsnData(5, 'Riko Pratama', 'Perencana', 'PNS', { kinerja: 68, kompetensi: 70, perilaku: 72, pelatihan: 65 }),
];


// --- User Dummy Data ---
export const USERS: User[] = [
  { id: 101, email: 'ahmad@asn.go.id', role: 'ASN', name: 'Ahmad Rasyid', asnId: 1 },
  { id: 102, email: 'sinta@asn.go.id', role: 'ASN', name: 'Sinta Dewi', asnId: 2 },
  { id: 201, email: 'supervisor@asn.go.id', role: 'SUPERVISOR', name: 'Budi Santoso', subordinateIds: [1, 2, 3, 4, 5] },
  { id: 301, email: 'reviewer1@asn.go.id', role: 'REVIEWER', name: 'Citra Kirana' },
  { id: 302, email: 'reviewer2@asn.go.id', role: 'REVIEWER', name: 'Doni Firmansyah' },
];

// --- CPNS Tracker Data ---
export const CPNS_CHECKPOINTS: CpnsCheckpoint[] = [
    {
        month: 3,
        title: 'Checkpoint 1: Orientasi & Dasar',
        status: 'Completed',
        aiFeedback: 'Progres sangat baik dalam memahami tugas dasar. Direkomendasikan fokus pada Peningkatan Keterampilan Komunikasi.',
        tasks: ['Menyelesaikan Modul Orientasi', 'Mengikuti Pelatihan Dasar Jabatan', 'Membuat Laporan Kinerja Awal']
    },
    {
        month: 6,
        title: 'Checkpoint 2: Pelaksanaan Tugas',
        status: 'Completed',
        aiFeedback: 'Mampu melaksanakan tugas dengan supervisi minimal. Perlu peningkatan dalam inisiatif penyelesaian masalah.',
        tasks: ['Terlibat dalam Proyek Tim', 'Menyusun Analisis Kebutuhan', 'Presentasi Hasil Kerja Triwulan']
    },
    {
        month: 9,
        title: 'Checkpoint 3: Pengembangan & Inovasi',
        status: 'In Progress',
        aiFeedback: 'Menunjukkan potensi pengembangan yang baik. Disarankan untuk mengambil kursus Manajemen Proyek untuk meningkatkan efektivitas.',
        tasks: ['Mengusulkan Proyek Inovasi Kecil', 'Mengikuti Pelatihan Lanjutan', 'Melakukan Evaluasi Diri']
    },
    {
        month: 12,
        title: 'Checkpoint 4: Evaluasi Akhir',
        status: 'Pending',
        aiFeedback: 'Akan dievaluasi pada akhir masa percobaan.',
        tasks: ['Menyusun Laporan Akhir Masa Percobaan', 'Presentasi Capaian Kinerja Tahunan', 'Sidang Evaluasi CPNS']
    }
];
