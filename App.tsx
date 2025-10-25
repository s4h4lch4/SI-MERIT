
import React, { useState } from 'react';
import { useAppContext } from './context/AppContext';
import type { ASN, Role } from './types';

import Login from './pages/Login';
import ASNDashboard from './pages/ASNDashboard';
import SupervisorDashboard from './pages/SupervisorDashboard';
import ReviewerDashboard from './pages/ReviewerDashboard';
import ASNDetail from './pages/ASNDetail';
import Layout from './components/Layout';
import TalentMobilityMap from './pages/TalentMobilityMap';

type View = 'DASHBOARD' | 'DETAIL' | 'TALENT_MAP';

const App: React.FC = () => {
  const { currentUser } = useAppContext();
  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  const [selectedAsn, setSelectedAsn] = useState<ASN | null>(null);

  const handleViewDetails = (asn: ASN) => {
    setSelectedAsn(asn);
    setCurrentView('DETAIL');
  };

  const handleBackToDashboard = () => {
    setSelectedAsn(null);
    setCurrentView('DASHBOARD');
  };

  const handleViewTalentMap = () => {
    setCurrentView('TALENT_MAP');
  }

  if (!currentUser) {
    return <Login />;
  }

  const renderDashboard = () => {
    if (currentView === 'TALENT_MAP' && currentUser.role === 'SUPERVISOR') {
      return <TalentMobilityMap onBack={handleBackToDashboard} />;
    }

    if (currentView === 'DETAIL' && selectedAsn) {
      return <ASNDetail asn={selectedAsn} onBack={handleBackToDashboard} />;
    }

    switch (currentUser.role) {
      case 'ASN':
        return <ASNDashboard onViewDetails={handleViewDetails} />;
      case 'SUPERVISOR':
        return <SupervisorDashboard onViewDetails={handleViewDetails} onViewTalentMap={handleViewTalentMap} />;
      case 'REVIEWER':
        return <ReviewerDashboard onViewDetails={handleViewDetails} />;
      default:
        return <div>Invalid user role</div>;
    }
  };

  return (
    <Layout>
      {renderDashboard()}
    </Layout>
  );
};

export default App;
