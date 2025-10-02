// src/App.js
import React, { useEffect } from 'react';
import { Layout, Typography } from 'antd';
import { useDispatch } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import { Provider } from 'react-redux';
import { addCandidate } from './store/slices/candidateSlice';
import AppTabs from './components/Tabs/AppTabs';
import WelcomeModal from './components/WelcomeModal/WelcomeModal';
import './styles/global.css';

const { Header, Content } = Layout;
const { Title } = Typography;

const AppContent = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Initialize with some sample candidates for demonstration
    // In a real app, this would come from a database
    const sampleCandidates = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1234567890',
        interviewStatus: 'completed',
        finalScore: 85,
        summary: 'Demonstrated excellent knowledge of React and Node.js concepts.',
        questions: [
          {
            id: 'q1',
            text: 'What is React and why would you use it?',
            difficulty: 'easy',
            timeLimit: 20,
            answer: 'React is a JavaScript library for building user interfaces.',
            score: 4,
            feedback: 'Good answer, but could be more comprehensive.',
          },
          // More questions...
        ],
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        phone: '+0987654321',
        interviewStatus: 'completed',
        finalScore: 72,
        summary: 'Showed good understanding of most concepts with some areas for improvement.',
        questions: [
          // Questions...
        ],
      },
    ];

    // Add sample candidates to the store
    sampleCandidates.forEach(candidate => {
      dispatch(addCandidate(candidate));
    });
  }, [dispatch]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <Title level={3} style={{ color: 'white', margin: 0 }}>
          AI-Powered Interview Assistant
        </Title>
      </Header>
      <Content style={{ padding: '24px' }}>
        <AppTabs />
        <WelcomeModal />
      </Content>
    </Layout>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
};

export default App;