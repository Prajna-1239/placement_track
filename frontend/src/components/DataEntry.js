import React, { useState } from 'react';
import { dashboardAPI } from '../services/api';

const DataEntry = ({ onDataAdded }) => {
  const [activeTab, setActiveTab] = useState('resume');
  const [loading, setLoading] = useState(false);

  const styles = {
    container: {
      background: 'white',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      maxWidth: '600px',
      margin: '0 auto'
    },
    title: {
      textAlign: 'center',
      marginBottom: '2rem',
      color: '#333'
    },
    tabs: {
      display: 'flex',
      gap: '0.5rem',
      marginBottom: '2rem',
      borderBottom: '2px solid #e1e5e9'
    },
    tabButton: {
      padding: '0.8rem 1.5rem',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      borderBottom: '3px solid transparent',
      transition: 'all 0.3s ease',
      color: '#666'
    },
    activeTab: {
      color: '#667eea',
      borderBottomColor: '#667eea'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      color: '#333',
      fontWeight: '500'
    },
    input: {
      width: '100%',
      padding: '0.8rem',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.3s ease'
    },
    textarea: {
      width: '100%',
      padding: '0.8rem',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      minHeight: '80px',
      resize: 'vertical'
    },
    select: {
      width: '100%',
      padding: '0.8rem',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      background: 'white'
    },
    submitButton: {
      width: '100%',
      padding: '0.8rem',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'transform 0.2s ease'
    },
    loadingButton: {
      opacity: 0.7,
      cursor: 'not-allowed'
    }
  };

  const handleResumeSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    const data = {
      score: parseInt(formData.get('score')),
      feedback: formData.get('feedback')
    };
    
    try {
      await dashboardAPI.addResumeScore(data);
      alert('Resume score added successfully!');
      e.target.reset();
      onDataAdded();
    } catch (error) {
      alert('Failed to add resume score: ' + (error.response?.data?.error || 'Network error'));
    } finally {
      setLoading(false);
    }
  };

  const handleAptitudeSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    const data = {
      test_name: formData.get('test_name'),
      score: parseFloat(formData.get('score')),
      total_questions: parseInt(formData.get('total_questions')),
      correct_answers: parseInt(formData.get('correct_answers')),
      test_date: formData.get('test_date')
    };
    
    try {
      await dashboardAPI.addAptitudeScore(data);
      alert('Aptitude score added successfully!');
      e.target.reset();
      onDataAdded();
    } catch (error) {
      alert('Failed to add aptitude score: ' + (error.response?.data?.error || 'Network error'));
    } finally {
      setLoading(false);
    }
  };

  const handleExperienceSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    const data = {
      type: formData.get('type'),
      title: formData.get('title'),
      organization: formData.get('organization'),
      description: formData.get('description'),
      start_date: formData.get('start_date'),
      end_date: formData.get('end_date') || null,
      skills: formData.get('skills')
    };
    
    try {
      await dashboardAPI.addExperience(data);
      alert('Experience added successfully!');
      e.target.reset();
      onDataAdded();
    } catch (error) {
      alert('Failed to add experience: ' + (error.response?.data?.error || 'Network error'));
    } finally {
      setLoading(false);
    }
  };

  const handleMockInterviewSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    const data = {
      score: parseInt(formData.get('score')),
      feedback: formData.get('feedback'),
      duration_minutes: parseInt(formData.get('duration_minutes')),
      interview_date: formData.get('interview_date')
    };
    
    try {
      await dashboardAPI.addMockInterview(data);
      alert('Mock interview added successfully!');
      e.target.reset();
      onDataAdded();
    } catch (error) {
      alert('Failed to add mock interview: ' + (error.response?.data?.error || 'Network error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add Your Placement Data</h2>
      
      <div style={styles.tabs}>
        <button 
          style={{...styles.tabButton, ...(activeTab === 'resume' && styles.activeTab)}}
          onClick={() => setActiveTab('resume')}
        >
          Resume Score
        </button>
        <button 
          style={{...styles.tabButton, ...(activeTab === 'aptitude' && styles.activeTab)}}
          onClick={() => setActiveTab('aptitude')}
        >
          Aptitude Test
        </button>
        <button 
          style={{...styles.tabButton, ...(activeTab === 'experience' && styles.activeTab)}}
          onClick={() => setActiveTab('experience')}
        >
          Experience
        </button>
        <button 
          style={{...styles.tabButton, ...(activeTab === 'interview' && styles.activeTab)}}
          onClick={() => setActiveTab('interview')}
        >
          Mock Interview
        </button>
      </div>

      <div>
        {/* Resume Score Form */}
        {activeTab === 'resume' && (
          <form onSubmit={handleResumeSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Resume Score (1-10):</label>
              <input 
                type="number" 
                name="score" 
                min="1" 
                max="10" 
                required 
                style={styles.input}
                placeholder="Enter score between 1-10"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Feedback:</label>
              <textarea 
                name="feedback" 
                required 
                style={styles.textarea}
                placeholder="Enter feedback about your resume"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              style={{...styles.submitButton, ...(loading && styles.loadingButton)}}
            >
              {loading ? 'Saving...' : 'Save Resume Score'}
            </button>
          </form>
        )}

        {/* Aptitude Test Form */}
        {activeTab === 'aptitude' && (
          <form onSubmit={handleAptitudeSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Test Name:</label>
              <input 
                type="text" 
                name="test_name" 
                required 
                style={styles.input}
                placeholder="e.g., AMCAT, Cocubes, Company Test"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Score (%):</label>
              <input 
                type="number" 
                name="score" 
                step="0.01" 
                min="0" 
                max="100" 
                required 
                style={styles.input}
                placeholder="Enter percentage score"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Total Questions:</label>
              <input 
                type="number" 
                name="total_questions" 
                required 
                style={styles.input}
                placeholder="Total number of questions"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Correct Answers:</label>
              <input 
                type="number" 
                name="correct_answers" 
                required 
                style={styles.input}
                placeholder="Number of correct answers"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Test Date:</label>
              <input 
                type="date" 
                name="test_date" 
                required 
                style={styles.input}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              style={{...styles.submitButton, ...(loading && styles.loadingButton)}}
            >
              {loading ? 'Saving...' : 'Save Aptitude Score'}
            </button>
          </form>
        )}

        {/* Experience Form */}
        {activeTab === 'experience' && (
          <form onSubmit={handleExperienceSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Type:</label>
              <select name="type" required style={styles.select}>
                <option value="">Select Type</option>
                <option value="internship">Internship</option>
                <option value="project">Project</option>
                <option value="certification">Certification</option>
              </select>
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Title:</label>
              <input 
                type="text" 
                name="title" 
                required 
                style={styles.input}
                placeholder="e.g., Web Developer Intern, ML Project"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Organization:</label>
              <input 
                type="text" 
                name="organization" 
                required 
                style={styles.input}
                placeholder="Company name or project domain"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Description:</label>
              <textarea 
                name="description" 
                required 
                style={styles.textarea}
                placeholder="Describe your role and achievements"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Start Date:</label>
              <input 
                type="date" 
                name="start_date" 
                required 
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>End Date:</label>
              <input 
                type="date" 
                name="end_date" 
                style={styles.input}
                placeholder="Leave empty if ongoing"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Skills Used:</label>
              <input 
                type="text" 
                name="skills" 
                style={styles.input}
                placeholder="e.g., JavaScript, React, Node.js, Python"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              style={{...styles.submitButton, ...(loading && styles.loadingButton)}}
            >
              {loading ? 'Saving...' : 'Add Experience'}
            </button>
          </form>
        )}

        {/* Mock Interview Form */}
        {activeTab === 'interview' && (
          <form onSubmit={handleMockInterviewSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Interview Score (1-10):</label>
              <input 
                type="number" 
                name="score" 
                min="1" 
                max="10" 
                required 
                style={styles.input}
                placeholder="Enter score between 1-10"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Feedback:</label>
              <textarea 
                name="feedback" 
                required 
                style={styles.textarea}
                placeholder="Enter feedback about your interview performance"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Duration (minutes):</label>
              <input 
                type="number" 
                name="duration_minutes" 
                required 
                style={styles.input}
                placeholder="Interview duration in minutes"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Interview Date:</label>
              <input 
                type="date" 
                name="interview_date" 
                required 
                style={styles.input}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              style={{...styles.submitButton, ...(loading && styles.loadingButton)}}
            >
              {loading ? 'Saving...' : 'Save Mock Interview'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default DataEntry;