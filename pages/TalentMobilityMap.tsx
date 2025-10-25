
import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft } from '../components/Icons';

interface TalentMobilityMapProps {
    onBack: () => void;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="p-2 bg-white border border-slate-300 rounded-lg shadow-lg text-sm">
                <p className="font-bold text-slate-800">{data.name}</p>
                <p className="text-slate-600">{data.jabatan}</p>
                <hr className="my-1"/>
                <p>Kompetensi: <span className="font-semibold">{data.kompetensi}</span></p>
                <p>Kinerja: <span className="font-semibold">{data.kinerja}</span></p>
                <p>AI Score: <span className="font-semibold">{data.aiScore}</span></p>
            </div>
        );
    }
    return null;
};


const TalentMobilityMap: React.FC<TalentMobilityMapProps> = ({ onBack }) => {
    const { asnData } = useAppContext();

    const chartData = asnData.map(asn => ({
        name: asn.name,
        jabatan: asn.jabatan,
        kompetensi: asn.scores.kompetensi,
        kinerja: asn.scores.kinerja,
        aiScore: asn.aiScore,
    }));

    return (
        <div className="space-y-6">
            <button onClick={onBack} className="flex items-center space-x-2 text-sm text-primary font-semibold mb-4 hover:underline">
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Dashboard</span>
            </button>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-slate-800 mb-1">Talent Mobility Map</h2>
                <p className="text-sm text-slate-500 mb-6">Visualisasi ASN berdasarkan skor Kompetensi dan Kinerja. Ukuran bubble merepresentasikan AI Score.</p>
                <div style={{ width: '100%', height: 500 }}>
                    <ResponsiveContainer>
                        <ScatterChart
                            margin={{
                                top: 20,
                                right: 20,
                                bottom: 20,
                                left: 20,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" dataKey="kompetensi" name="Kompetensi" unit="" domain={[40, 100]} label={{ value: "Skor Kompetensi", position: "insideBottom", offset: -15 }} />
                            <YAxis type="number" dataKey="kinerja" name="Kinerja" unit="" domain={[40, 100]} label={{ value: "Skor Kinerja", angle: -90, position: 'insideLeft', offset: 10 }}/>
                            <ZAxis type="number" dataKey="aiScore" range={[100, 1000]} name="AI Score" />
                            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
                            <Legend />
                            <Scatter name="Pegawai" data={chartData} fill="#0284c7" fillOpacity={0.6} />
                        </ScatterChart>
                    </ResponsiveContainer>
                </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-xs text-center border-t pt-4">
                    <div className="p-2 bg-red-50 border-red-200 border rounded">
                        <h4 className="font-bold">Kuadran Kiri-Bawah</h4>
                        <p>Perlu Pembinaan Intensif</p>
                    </div>
                     <div className="p-2 bg-yellow-50 border-yellow-200 border rounded">
                        <h4 className="font-bold">Kuadran Kiri-Atas</h4>
                        <p>Kinerja Baik, Kompetensi Kurang</p>
                    </div>
                     <div className="p-2 bg-sky-50 border-sky-200 border rounded">
                        <h4 className="font-bold">Kuadran Kanan-Bawah</h4>
                        <p>Kompetensi Baik, Kinerja Kurang</p>
                    </div>
                     <div className="p-2 bg-green-50 border-green-200 border rounded">
                        <h4 className="font-bold">Kuadran Kanan-Atas</h4>
                        <p>High Potentials / Future Leaders</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TalentMobilityMap;
