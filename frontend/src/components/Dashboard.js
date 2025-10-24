import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';
import ResumeAnalyzer from './ResumeAnalyzer';
import InterviewPrep from './InterviewPrep';
import ResumeBuilder from './ResumeBuilder';
import CompaniesDatabase from './CompaniesDatabase';
import AptitudeQuestions from './AptitudeQuestions';
const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    dashboard: {
      padding: '0 1rem',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem',
      padding: '2rem 0'
    },
    title: {
      color: '#333',
      marginBottom: '0.5rem',
      fontSize: '2.5rem'
    },
    subtitle: {
      color: '#666',
      fontSize: '1.2rem'
    },
    scoreCards: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: '2rem',
      marginBottom: '2rem'
    },
    mainScore: {
      background: 'white',
      padding: '2rem',
      borderRadius: '15px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      textAlign: 'center'
    },
    componentScores: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem'
    },
    scoreCard: {
      background: 'white',
      padding: '1.5rem',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      textAlign: 'center'
    },
    scoreCircle: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem',
      fontWeight: 'bold',
      margin: '0 auto',
      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
    },
    recommendations: {
      background: 'white',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginTop: '2rem'
    },
    loading: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '200px',
      fontSize: '18px'
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!dashboardData) return <div>Failed to load data</div>;

  const { user, scores } = dashboardData;

  return (
    <div style={styles.dashboard}>
      <div style={styles.header}>
        <h1 style={styles.title}>Welcome, {user.name}!</h1>
        <p style={styles.subtitle}>{user.college} • {user.branch}</p>
      </div>

      <div style={styles.scoreCards}>
        <div style={styles.mainScore}>
          <h3>Overall Readiness</h3>
          <div style={styles.scoreCircle}>
            {scores.readiness}%
          </div>
        </div>

        <div style={styles.componentScores}>
          <div style={styles.scoreCard}>
            <h4>Resume Score</h4>
            <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#333'}}>
              {scores.resume}/10
            </div>
          </div>
          <div style={styles.scoreCard}>
            <h4>Aptitude Score</h4>
            <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#333'}}>
              {scores.aptitude}%
            </div>
          </div>
          <div style={styles.scoreCard}>
            <h4>Experiences</h4>
            <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#333'}}>
              {scores.experience}
            </div>
          </div>
          <div style={styles.scoreCard}>
            <h4>Interview Score</h4>
            <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#333'}}>
              {scores.interview}/10
            </div>
          </div>
        </div>
      </div>

      <div style={styles.recommendations}>
        <h3>Action Items</h3>
        <ul style={{listStyle: 'none', marginTop: '1rem'}}>
          {scores.resume < 7 && (
            <li style={{
              padding: '0.8rem',
              marginBottom: '0.5rem',
              background: '#f8f9fa',
              borderRadius: '5px',
              borderLeft: '4px solid #667eea'
            }}>
              📝 Improve your resume score by adding more technical skills
            </li>
          )}
          {scores.aptitude < 70 && (
            <li style={{
              padding: '0.8rem',
              marginBottom: '0.5rem',
              background: '#f8f9fa',
              borderRadius: '5px',
              borderLeft: '4px solid #667eea'
            }}>
              📊 Practice aptitude tests to improve your score
            </li>
          )}
          {scores.experience < 2 && (
            <li style={{
              padding: '0.8rem',
              marginBottom: '0.5rem',
              background: '#f8f9fa',
              borderRadius: '5px',
              borderLeft: '4px solid #667eea'
            }}>
              💼 Add more projects, internships, or certifications
            </li>
          )}
          {scores.interview < 7 && (
            <li style={{
              padding: '0.8rem',
              marginBottom: '0.5rem',
              background: '#f8f9fa',
              borderRadius: '5px',
              borderLeft: '4px solid #667eea'
            }}>
              🎯 Schedule mock interviews to improve communication
            </li>
          )}
          {scores.readiness > 80 && (
            <li style={{
              padding: '0.8rem',
              marginBottom: '0.5rem',
              background: '#f8f9fa',
              borderRadius: '5px',
              borderLeft: '4px solid #4CAF50'
            }}>
              🎉 Great job! You're well prepared for placements
            </li>
          )}
        </ul>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem'}}>
  <ResumeAnalyzer />
  <InterviewPrep />
</div>
<div style={{marginTop: '2rem'}}>
  <ResumeBuilder />
</div>
<div style={{marginTop: '2rem'}}>
  <CompaniesDatabase />
</div>
<div style={{marginTop: '2rem'}}>
  <AptitudeQuestions />
</div>

    </div>
    
  );
};

export default Dashboard;