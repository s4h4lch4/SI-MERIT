
import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, ASN, Review } from '../types';
import { USERS, ASN_DATA } from '../constants';
import { calculateAiScore } from '../utils/scoring';

interface AppContextType {
  currentUser: User | null;
  asnData: ASN[];
  login: (email: string) => boolean;
  logout: () => void;
  getASNById: (id: number) => ASN | undefined;
  approveScore: (asnId: number) => void;
  rejectScore: (asnId: number, reason: string) => void;
  submitReview: (asnId: number, review: Review) => void;
  submitAppeal: (asnId: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [asnData, setAsnData] = useState<ASN[]>(ASN_DATA);

  const login = (email: string): boolean => {
    const user = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };
  
  const getASNById = (id: number): ASN | undefined => {
      return asnData.find(a => a.id === id);
  }

  const approveScore = (asnId: number) => {
    setAsnData(prevData =>
      prevData.map(asn =>
        asn.id === asnId ? { ...asn, validationStatus: 'APPROVED', finalScore: asn.aiScore } : asn
      )
    );
  };

  const rejectScore = (asnId: number, reason: string) => {
    setAsnData(prevData =>
      prevData.map(asn =>
        asn.id === asnId ? { ...asn, validationStatus: 'PENDING_REVIEW', supervisorReason: reason } : asn
      )
    );
  };

  const submitReview = (asnId: number, newReview: Review) => {
    setAsnData(prevData => {
        const newData = [...prevData];
        const asnIndex = newData.findIndex(a => a.id === asnId);
        if (asnIndex === -1) return prevData;

        const asn = { ...newData[asnIndex] };
        asn.reviews = [...(asn.reviews || []), newReview];

        // If two reviews are in, calculate final score
        if (asn.reviews.length === 2) {
            let scoreModifier = 0;
            asn.reviews.forEach(r => {
                if (r.decision === 'VALID') scoreModifier -= 2; // Slightly adjust towards supervisor's likely lower expectation
                else scoreModifier += 2; // Slightly adjust back towards AI
            });
            const newFinalScore = Math.max(0, Math.min(100, asn.aiScore + scoreModifier));

            asn.finalScore = newFinalScore;
            asn.validationStatus = 'REVIEW_COMPLETE';
        }
        
        newData[asnIndex] = asn;
        return newData;
    });
  };
  
  const submitAppeal = (asnId: number) => {
      setAsnData(prevData =>
        prevData.map(asn =>
          asn.id === asnId ? { ...asn, validationStatus: 'APPEALED' } : asn
        )
      );
  };


  const value = {
    currentUser,
    asnData,
    login,
    logout,
    getASNById,
    approveScore,
    rejectScore,
    submitReview,
    submitAppeal,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
