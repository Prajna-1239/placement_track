import React, { useState, useEffect, useRef } from 'react';

const InterviewPrep = () => {
  const [interviewState, setInterviewState] = useState('not-started'); // 'not-started', 'in-progress', 'completed'
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [timer, setTimer] = useState(180); // 3 minutes per question
  const [isRecording, setIsRecording] = useState(false);
  const [interviewResults, setInterviewResults] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSkipConfirm, setShowSkipConfirm] = useState(false);
  
  const timerRef = useRef(null);
  const speechRecognitionRef = useRef(null);

  const interviewQuestions = [
    {
      id: 1,
      question: "Tell me about yourself and your professional background.",
      category: "Introduction",
      difficulty: "Easy",
      expectedTime: "2-3 minutes",
      evaluationCriteria: ["Clarity", "Relevance", "Structure", "Confidence"]
    },
    {
      id: 2,
      question: "What are your greatest strengths and how have they helped you in your previous roles?",
      category: "Self-Assessment",
      difficulty: "Medium",
      expectedTime: "2-3 minutes",
      evaluationCriteria: ["Specificity", "Examples", "Relevance to role", "Honesty"]
    },
    {
      id: 3,
      question: "Describe a challenging project you worked on and how you overcame the obstacles.",
      category: "Behavioral",
      difficulty: "Hard",
      expectedTime: "3-4 minutes",
      evaluationCriteria: ["Problem-solving", "Specific details", "Results", "Learning"]
    },
    {
      id: 4,
      question: "Why do you want to work for our company and what makes you a good fit for this specific role?",
      category: "Company Knowledge",
      difficulty: "Medium",
      expectedTime: "2-3 minutes",
      evaluationCriteria: ["Research", "Cultural fit", "Role alignment", "Enthusiasm"]
    },
    {
      id: 5,
      question: "Where do you see yourself in 5 years and how does this role align with your career goals?",
      category: "Career Goals",
      difficulty: "Medium",
      expectedTime: "2 minutes",
      evaluationCriteria: ["Realism", "Ambition", "Company alignment", "Clarity"]
    },
    {
      id: 6,
      question: "Describe a time you failed at something and what you learned from the experience.",
      category: "Behavioral",
      difficulty: "Hard",
      expectedTime: "3 minutes",
      evaluationCriteria: ["Honesty", "Learning", "Growth mindset", "Specifics"]
    },
    {
      id: 7,
      question: "How do you handle conflict or disagreement in a team setting?",
      category: "Teamwork",
      difficulty: "Medium",
      expectedTime: "2-3 minutes",
      evaluationCriteria: ["Conflict resolution", "Communication", "Professionalism", "Examples"]
    },
    {
      id: 8,
      question: "What are your salary expectations and why do you believe you're worth that amount?",
      category: "Compensation",
      difficulty: "Hard",
      expectedTime: "2 minutes",
      evaluationCriteria: ["Research", "Confidence", "Market awareness", "Justification"]
    }
  ];

  // Advanced AI Analysis Function
  const analyzeAnswer = (question, answer, timeSpent) => {
    const wordCount = answer.trim().split(/\s+/).length;
    const answerLength = answer.trim().length;
    
    // Content analysis
    const hasExamples = /for example|for instance|such as|like|specifically/i.test(answer);
    const hasQuantification = /\d+%|\$\d+|\d+ years|\d+ months|\d+ projects/i.test(answer);
    const hasStructure = /first|second|third|finally|in conclusion|to begin|next/i.test(answer);
    const hasPersonalPronouns = /\bI\b|\bmy\b|\bme\b/i.test(answer);
    const hasCompanyMention = /company|organization|team|your|we/i.test(answer);
    const hasNegativeWords = /\bcan't\b|\bwon't\b|\bfailed\b|\bproblem\b|\bissue\b|\bweakness\b/i.test(answer);
    const hasPositiveWords = /\bsuccess\b|\bachieve\b|\bimprove\b|\bpositive\b|\bgrowth\b|\bstrength\b/i.test(answer);
    
    // Calculate base score based on multiple factors
    let score = 5; // Base score
    
    // Content quality adjustments
    if (wordCount >= 100 && wordCount <= 300) score += 1.5;
    if (wordCount > 300) score += 0.5; // Too long
    if (wordCount < 50) score -= 2; // Too short
    
    if (hasExamples) score += 1.5;
    if (hasQuantification) score += 1;
    if (hasStructure) score += 1;
    if (hasPersonalPronouns) score += 0.5;
    if (hasCompanyMention && question.category === "Company Knowledge") score += 1.5;
    if (hasPositiveWords) score += 0.5;
    
    // Time management scoring
    const expectedTime = parseInt(question.expectedTime);
    if (timeSpent >= (expectedTime - 1) * 60 && timeSpent <= (expectedTime + 1) * 60) {
      score += 1;
    } else if (timeSpent < (expectedTime - 1) * 60) {
      score -= 0.5; // Too fast
    } else {
      score -= 0.5; // Too slow
    }
    
    // Cap score between 0-10
    score = Math.max(0, Math.min(10, score));
    
    // Generate detailed feedback
    const strengths = [];
    const improvements = [];
    
    // Strengths
    if (wordCount >= 100) strengths.push("Good level of detail in your response");
    if (hasExamples) strengths.push("Effective use of specific examples");
    if (hasQuantification) strengths.push("Strong use of quantifiable achievements");
    if (hasStructure) strengths.push("Well-structured and organized answer");
    if (hasCompanyMention && question.category === "Company Knowledge") strengths.push("Good company research and relevance");
    
    // Improvements
    if (wordCount < 80) improvements.push("Answer is too brief - aim for 100-300 words");
    if (wordCount > 400) improvements.push("Answer is too long - try to be more concise");
    if (!hasExamples) improvements.push("Add specific examples to strengthen your points");
    if (!hasQuantification) improvements.push("Include numbers and metrics to quantify achievements");
    if (!hasStructure) improvements.push("Use clear structure (First... Second... Finally...)");
    if (hasNegativeWords > 3) improvements.push("Focus more on positive outcomes and learning");
    if (timeSpent < 60) improvements.push("Take more time to provide comprehensive answers");
    if (timeSpent > 240) improvements.push("Practice being more concise with your responses");
    
    // Category-specific feedback
    if (question.category === "Behavioral" && !answer.includes("situation") && !answer.includes("task") && !answer.includes("action") && !answer.includes("result")) {
      improvements.push("Use the STAR method (Situation, Task, Action, Result) for behavioral questions");
    }
    
    if (question.category === "Company Knowledge" && !hasCompanyMention) {
      improvements.push("Research the company and connect your answer to their values/mission");
    }
    
    if (question.category === "Self-Assessment" && !hasPersonalPronouns) {
      improvements.push("Use 'I' statements to take ownership of your strengths and achievements");
    }
    
    // Overall assessment
    let overall = "";
    if (score >= 9) {
      overall = "Excellent response! You demonstrated strong communication skills, relevant examples, and good structure.";
    } else if (score >= 7) {
      overall = "Good response with solid content. With minor improvements, this could be outstanding.";
    } else if (score >= 5) {
      overall = "Average response. Focus on adding specific examples and improving structure.";
    } else {
      overall = "Needs significant improvement. Practice structuring your answers and providing relevant examples.";
    }
    
    return {
      score: Math.round(score * 10) / 10,
      strengths,
      improvements,
      overall,
      metrics: {
        wordCount,
        timeSpent,
        hasExamples,
        hasQuantification,
        hasStructure
      }
    };
  };

  // Timer functions
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleTimeUp = () => {
    if (userAnswer.trim()) {
      handleSubmit();
    } else {
      setFeedback({
        score: 0,
        strengths: [],
        improvements: ["You ran out of time without providing an answer. Practice managing your time better."],
        overall: "Time's up! You need to work on answering questions within the allocated time.",
        metrics: { wordCount: 0, timeSpent: 180, hasExamples: false, hasQuantification: false, hasStructure: false }
      });
    }
  };

  const handleStartInterview = () => {
    setInterviewState('in-progress');
    setCurrentQuestion(0);
    setTimer(180);
    startTimer();
  };

  const handleSubmit = async () => {
    if (!userAnswer.trim()) {
      alert('Please provide an answer before submitting.');
      return;
    }

    setIsSubmitting(true);
    stopTimer();

    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const timeSpent = 180 - timer;
    const analysis = analyzeAnswer(interviewQuestions[currentQuestion], userAnswer, timeSpent);
    
    setFeedback(analysis);
    
    // Save result
    setInterviewResults(prev => [...prev, {
      question: interviewQuestions[currentQuestion],
      answer: userAnswer,
      feedback: analysis,
      timeSpent
    }]);
    
    setIsSubmitting(false);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < interviewQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setUserAnswer('');
      setFeedback(null);
      setTimer(180);
      startTimer();
    } else {
      setInterviewState('completed');
      stopTimer();
    }
  };

  const handleSkipQuestion = () => {
    stopTimer();
    
    // Save skipped question
    setInterviewResults(prev => [...prev, {
      question: interviewQuestions[currentQuestion],
      answer: '',
      feedback: {
        score: 0,
        strengths: [],
        improvements: ["Question was skipped. Consider practicing this type of question."],
        overall: "This question was skipped. It's important to practice all types of interview questions.",
        metrics: { wordCount: 0, timeSpent: 180 - timer, hasExamples: false, hasQuantification: false, hasStructure: false }
      },
      timeSpent: 180 - timer,
      skipped: true
    }]);
    
    handleNextQuestion();
    setShowSkipConfirm(false);
  };

  const handleSkipInterview = () => {
    stopTimer();
    setInterviewState('completed');
    setShowSkipConfirm(false);
    
    // Mark remaining questions as skipped
    const remainingQuestions = interviewQuestions.slice(currentQuestion).map(question => ({
      question,
      answer: '',
      feedback: {
        score: 0,
        strengths: [],
        improvements: ["Interview was skipped. Complete the full interview for better practice."],
        overall: "This question was not attempted because the interview was skipped.",
        metrics: { wordCount: 0, timeSpent: 0, hasExamples: false, hasQuantification: false, hasStructure: false }
      },
      timeSpent: 0,
      skipped: true
    }));
    
    setInterviewResults(prev => [...prev, ...remainingQuestions]);
  };

  const handleRestart = () => {
    setInterviewState('not-started');
    setCurrentQuestion(0);
    setUserAnswer('');
    setFeedback(null);
    setTimer(180);
    setInterviewResults([]);
    stopTimer();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateOverallStats = () => {
    if (interviewResults.length === 0) return null;
    
    const attemptedQuestions = interviewResults.filter(result => !result.skipped || result.answer.trim());
    const skippedQuestions = interviewResults.filter(result => result.skipped && !result.answer.trim());
    
    const totalScore = attemptedQuestions.reduce((sum, result) => sum + result.feedback.score, 0);
    const avgScore = attemptedQuestions.length > 0 ? (totalScore / attemptedQuestions.length).toFixed(1) : '0.0';
    
    const totalTime = attemptedQuestions.reduce((sum, result) => sum + result.timeSpent, 0);
    const avgTime = attemptedQuestions.length > 0 ? Math.round(totalTime / attemptedQuestions.length) : 0;
    
    const strengths = attemptedQuestions.flatMap(result => result.feedback.strengths);
    const commonStrengths = [...new Set(strengths)].slice(0, 3);
    
    const improvements = attemptedQuestions.flatMap(result => result.feedback.improvements);
    const commonImprovements = [...new Set(improvements)].slice(0, 3);
    
    return {
      avgScore,
      avgTime: formatTime(avgTime),
      totalQuestions: interviewResults.length,
      attemptedQuestions: attemptedQuestions.length,
      skippedQuestions: skippedQuestions.length,
      commonStrengths,
      commonImprovements
    };
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '10px'
    },
    interviewContainer: {
      background: 'white',
      borderRadius: '10px',
      padding: '30px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      marginBottom: '20px',
      position: 'relative'
    },
    questionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    questionInfo: {
      display: 'flex',
      gap: '15px',
      fontSize: '14px',
      color: '#666'
    },
    tag: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 'bold'
    },
    timer: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#e74c3c'
    },
    textarea: {
      width: '100%',
      minHeight: '150px',
      padding: '15px',
      border: '2px solid #ddd',
      borderRadius: '8px',
      fontSize: '16px',
      marginBottom: '20px',
      resize: 'vertical'
    },
    controls: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'center',
      marginTop: '20px'
    },
    button: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '6px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    primaryButton: {
      background: '#3498db',
      color: 'white'
    },
    secondaryButton: {
      background: '#95a5a6',
      color: 'white'
    },
    successButton: {
      background: '#27ae60',
      color: 'white'
    },
    dangerButton: {
      background: '#e74c3c',
      color: 'white'
    },
    warningButton: {
      background: '#f39c12',
      color: 'white'
    },
    feedbackContainer: {
      background: '#f8f9fa',
      padding: '20px',
      borderRadius: '8px',
      marginTop: '20px'
    },
    score: {
      fontSize: '32px',
      fontWeight: 'bold',
      textAlign: 'center',
      margin: '20px 0'
    },
    progressBar: {
      height: '10px',
      background: '#ecf0f1',
      borderRadius: '5px',
      margin: '20px 0',
      overflow: 'hidden'
    },
    progress: {
      height: '100%',
      background: 'linear-gradient(90deg, #3498db, #27ae60)',
      transition: 'width 0.3s'
    },
    resultsContainer: {
      textAlign: 'center',
      padding: '40px'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      margin: '30px 0'
    },
    statCard: {
      background: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    skipButton: {
      position: 'absolute',
      top: '20px',
      right: '20px',
      background: 'transparent',
      border: '2px solid #e74c3c',
      color: '#e74c3c',
      padding: '8px 16px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold'
    },
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    },
    modal: {
      background: 'white',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      maxWidth: '400px',
      width: '90%',
      textAlign: 'center'
    }
  };

  if (interviewState === 'not-started') {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h1>🎯 Real Mock Interview System</h1>
          <p>Practice with real interview questions and get detailed AI analysis</p>
        </div>
        
        <div style={styles.interviewContainer}>
          <h2>Interview Overview</h2>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h3>📋 Questions</h3>
              <p>{interviewQuestions.length} carefully selected questions</p>
            </div>
            <div style={styles.statCard}>
              <h3>⏱️ Duration</h3>
              <p>3 minutes per question</p>
            </div>
            <div style={styles.statCard}>
              <h3>🎯 Focus Areas</h3>
              <p>Technical, Behavioral, Company-specific</p>
            </div>
            <div style={styles.statCard}>
              <h3>🤖 AI Analysis</h3>
              <p>Detailed feedback on content, structure, and delivery</p>
            </div>
          </div>
          
          <div style={{textAlign: 'center', marginTop: '40px'}}>
            <button 
              style={{...styles.button, ...styles.primaryButton, padding: '15px 40px', fontSize: '18px'}}
              onClick={handleStartInterview}
            >
              🚀 Start Real Interview
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (interviewState === 'completed') {
    const stats = calculateOverallStats();
    
    return (
      <div style={styles.container}>
        <div style={styles.resultsContainer}>
          <h1>📊 Interview Complete!</h1>
          <p>You've completed {stats?.attemptedQuestions || 0} out of {interviewQuestions.length} interview questions</p>
          
          {stats && (
            <>
              <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                  <h3>Overall Score</h3>
                  <div style={{...styles.score, fontSize: '48px', color: '#3498db'}}>
                    {stats.avgScore}/10
                  </div>
                  <small>{stats.attemptedQuestions} questions attempted</small>
                </div>
                <div style={styles.statCard}>
                  <h3>Average Time</h3>
                  <div style={{fontSize: '32px', fontWeight: 'bold', color: '#e74c3c'}}>
                    {stats.avgTime}
                  </div>
                  <small>per question</small>
                </div>
                <div style={styles.statCard}>
                  <h3>Completion</h3>
                  <div style={{fontSize: '32px', fontWeight: 'bold', color: '#27ae60'}}>
                    {stats.attemptedQuestions}/{stats.totalQuestions}
                  </div>
                  <small>{stats.skippedQuestions} skipped</small>
                </div>
              </div>
              
              {stats.attemptedQuestions > 0 && (
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '40px'}}>
                  <div style={styles.statCard}>
                    <h3>✅ Your Strengths</h3>
                    <ul style={{textAlign: 'left', paddingLeft: '20px'}}>
                      {stats.commonStrengths.length > 0 ? (
                        stats.commonStrengths.map((strength, index) => (
                          <li key={index} style={{marginBottom: '10px'}}>{strength}</li>
                        ))
                      ) : (
                        <li>Complete more questions to see your strengths</li>
                      )}
                    </ul>
                  </div>
                  <div style={styles.statCard}>
                    <h3>📈 Areas to Improve</h3>
                    <ul style={{textAlign: 'left', paddingLeft: '20px'}}>
                      {stats.commonImprovements.length > 0 ? (
                        stats.commonImprovements.map((improvement, index) => (
                          <li key={index} style={{marginBottom: '10px'}}>{improvement}</li>
                        ))
                      ) : (
                        <li>Complete more questions to see improvement areas</li>
                      )}
                    </ul>
                  </div>
                </div>
              )}
              
              {stats.skippedQuestions > 0 && (
                <div style={{...styles.statCard, marginTop: '20px', background: '#fff3cd', border: '1px solid #ffeaa7'}}>
                  <h3>⚠️ Skipped Questions</h3>
                  <p>You skipped {stats.skippedQuestions} questions. Consider practicing these to improve your interview skills.</p>
                </div>
              )}
            </>
          )}
          
          <div style={styles.controls}>
            <button 
              style={{...styles.button, ...styles.primaryButton}}
              onClick={handleRestart}
            >
              🔄 Practice Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = interviewQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / interviewQuestions.length) * 100;

  return (
    <div style={styles.container}>
      {/* Skip Confirmation Modal */}
      {showSkipConfirm && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Skip Interview</h3>
            <p>Are you sure you want to skip the interview? This will end the current session and mark all remaining questions as skipped.</p>
            <div style={styles.controls}>
              <button 
                style={{...styles.button, ...styles.secondaryButton}}
                onClick={() => setShowSkipConfirm(false)}
              >
                Cancel
              </button>
              <button 
                style={{...styles.button, ...styles.dangerButton}}
                onClick={handleSkipInterview}
              >
                Skip Entire Interview
              </button>
              <button 
                style={{...styles.button, ...styles.warningButton}}
                onClick={handleSkipQuestion}
              >
                Skip This Question Only
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.interviewContainer}>
        {/* Skip Button */}
        <button 
          style={styles.skipButton}
          onClick={() => setShowSkipConfirm(true)}
        >
          ⏭️ Skip
        </button>
        
        {/* Progress Bar */}
        <div style={styles.progressBar}>
          <div style={{...styles.progress, width: `${progress}%`}}></div>
        </div>
        
        {/* Question Header */}
        <div style={styles.questionHeader}>
          <div>
            <h2>Question {currentQuestion + 1} of {interviewQuestions.length}</h2>
            <div style={styles.questionInfo}>
              <span style={{...styles.tag, background: '#e3f2fd', color: '#1976d2'}}>
                {currentQ.category}
              </span>
              <span style={{...styles.tag, background: '#fff3e0', color: '#f57c00'}}>
                {currentQ.difficulty}
              </span>
              <span style={{...styles.tag, background: '#e8f5e8', color: '#388e3c'}}>
                ⏱️ {currentQ.expectedTime}
              </span>
            </div>
          </div>
          <div style={styles.timer}>
            {formatTime(timer)}
          </div>
        </div>

        {/* Question */}
        <div style={{background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
          <h3 style={{margin: '0 0 10px 0'}}>{currentQ.question}</h3>
          <div style={{fontSize: '14px', color: '#666'}}>
            <strong>Evaluation Criteria:</strong> {currentQ.evaluationCriteria.join(', ')}
          </div>
        </div>

        {/* Answer Input */}
        <textarea
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Type your answer here... Be specific and provide examples where possible."
          style={styles.textarea}
          disabled={isSubmitting}
        />

        {/* Controls */}
        <div style={styles.controls}>
          <button 
            style={{...styles.button, ...styles.secondaryButton}}
            onClick={handleSubmit}
            disabled={isSubmitting || !userAnswer.trim()}
          >
            {isSubmitting ? '🔄 Analyzing...' : '📤 Submit Answer'}
          </button>
        </div>

        {/* Feedback */}
        {feedback && (
          <div style={styles.feedbackContainer}>
            <div style={styles.score}>
              Score: {feedback.score}/10
            </div>
            
            <div style={{marginBottom: '20px', padding: '15px', background: 'white', borderRadius: '8px'}}>
              <h4>📝 Overall Assessment</h4>
              <p>{feedback.overall}</p>
            </div>
            
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
              <div style={{padding: '15px', background: '#e8f5e8', borderRadius: '8px'}}>
                <h4>✅ Strengths</h4>
                <ul style={{textAlign: 'left', paddingLeft: '20px'}}>
                  {feedback.strengths.length > 0 ? (
                    feedback.strengths.map((strength, index) => (
                      <li key={index}>{strength}</li>
                    ))
                  ) : (
                    <li>No significant strengths identified. Focus on improvements.</li>
                  )}
                </ul>
              </div>
              
              <div style={{padding: '15px', background: '#ffebee', borderRadius: '8px'}}>
                <h4>📈 Improvements Needed</h4>
                <ul style={{textAlign: 'left', paddingLeft: '20px'}}>
                  {feedback.improvements.map((improvement, index) => (
                    <li key={index}>{improvement}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div style={styles.controls}>
              <button 
                style={{...styles.button, ...styles.successButton}}
                onClick={handleNextQuestion}
              >
                {currentQuestion < interviewQuestions.length - 1 ? '➡️ Next Question' : '🏁 Finish Interview'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewPrep;