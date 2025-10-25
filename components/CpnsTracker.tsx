
import React from 'react';
import { CPNS_CHECKPOINTS } from '../constants';
import type { CpnsCheckpoint } from '../types';
import { CheckCircle } from './Icons';

const CheckpointCard: React.FC<{ checkpoint: CpnsCheckpoint; isLast: boolean }> = ({ checkpoint, isLast }) => {
    const getStatusColor = () => {
        switch (checkpoint.status) {
            case 'Completed': return 'bg-green-100 text-green-800';
            case 'In Progress': return 'bg-yellow-100 text-yellow-800';
            case 'Pending': return 'bg-slate-100 text-slate-800';
        }
    };
    return (
        <div className="relative pl-8">
            <div className={`absolute left-0 top-1 w-4 h-4 rounded-full ${checkpoint.status === 'Completed' ? 'bg-primary' : 'bg-slate-300'} border-4 border-white`}></div>
            {!isLast && <div className={`absolute left-[7px] top-5 w-0.5 h-full ${checkpoint.status === 'Completed' ? 'bg-primary' : 'bg-slate-300'}`}></div>}
            
            <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-md text-slate-800">{checkpoint.title}</h4>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor()}`}>{checkpoint.status}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 mb-3 italic">
                        <strong>AI Feedback:</strong> "{checkpoint.aiFeedback}"
                    </p>
                    <h5 className="font-semibold text-sm mb-2 text-slate-700">Tugas & Rekomendasi:</h5>
                    <ul className="space-y-1">
                        {checkpoint.tasks.map((task, index) => (
                            <li key={index} className="flex items-start text-sm text-slate-600">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{task}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};


const CpnsTracker: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-slate-700 mb-4">CPNS Probation Tracker (12 Bulan)</h3>
      <div>
        {CPNS_CHECKPOINTS.map((cp, index) => (
            <CheckpointCard key={cp.month} checkpoint={cp} isLast={index === CPNS_CHECKPOINTS.length - 1} />
        ))}
      </div>
    </div>
  );
};

export default CpnsTracker;
