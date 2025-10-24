const db = require('../config/database');

const dataController = {
  addResumeScore: (req, res) => {
    const { score, feedback } = req.body;
    const userId = req.userId;
    
    const query = `
      INSERT INTO resume_scores (user_id, score, feedback) 
      VALUES (?, ?, ?)
    `;
    
    db.execute(query, [userId, score, feedback], (err, results) => {
      if (err) return res.status(500).json({ error: 'Failed to save resume score' });
      res.json({ success: true, id: results.insertId });
    });
  },

  // ✅ ADD THIS NEW FUNCTION RIGHT HERE
  analyzeResume: (req, res) => {
    const { text } = req.body;
    const userId = req.userId;
    
    // Simple keyword analysis (replace with actual AI service)
    const skills = ['javascript', 'python', 'react', 'node', 'mongodb', 'sql', 'aws'];
    const foundSkills = skills.filter(skill => text.toLowerCase().includes(skill));
    
    const score = Math.min(10, 5 + foundSkills.length);
    
    const analysis = {
      score: score,
      foundSkills: foundSkills,
      missingSkills: skills.filter(skill => !foundSkills.includes(skill)),
      suggestions: [
        'Add more project descriptions',
        'Include GitHub links',
        'Quantify achievements with numbers',
        'Add relevant certifications'
      ]
    };
    
    // Save to database
    const query = 'INSERT INTO resume_scores (user_id, score, feedback) VALUES (?, ?, ?)';
    db.execute(query, [userId, score, JSON.stringify(analysis)], (err, results) => {
      if (err) return res.status(500).json({ error: 'Analysis failed' });
      res.json({ success: true, analysis });
    });
  },

  addAptitudeScore: (req, res) => {
    const { test_name, score, total_questions, correct_answers, test_date } = req.body;
    const userId = req.userId;
    
    const query = `
      INSERT INTO aptitude_scores (user_id, test_name, score, total_questions, correct_answers, test_date) 
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    db.execute(query, [userId, test_name, score, total_questions, correct_answers, test_date], (err, results) => {
      if (err) return res.status(500).json({ error: 'Failed to save aptitude score' });
      res.json({ success: true, id: results.insertId });
    });
  },

  addExperience: (req, res) => {
    const { type, title, organization, description, start_date, end_date, skills } = req.body;
    const userId = req.userId;
    
    const query = `
      INSERT INTO experiences (user_id, type, title, organization, description, start_date, end_date, skills) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    db.execute(query, [userId, type, title, organization, description, start_date, end_date, skills], (err, results) => {
      if (err) return res.status(500).json({ error: 'Failed to save experience' });
      res.json({ success: true, id: results.insertId });
    });
  },

  getExperiences: (req, res) => {
    const userId = req.userId;
    
    const query = 'SELECT * FROM experiences WHERE user_id = ? ORDER BY created_at DESC';
    db.execute(query, [userId], (err, results) => {
      if (err) return res.status(500).json({ error: 'Failed to fetch experiences' });
      res.json({ experiences: results });
    });
  },

  addMockInterview: (req, res) => {
    const { score, feedback, duration_minutes, interview_date } = req.body;
    const userId = req.userId;
    
    const query = `
      INSERT INTO mock_interviews (user_id, score, feedback, duration_minutes, interview_date) 
      VALUES (?, ?, ?, ?, ?)
    `;
    
    db.execute(query, [userId, score, feedback, duration_minutes, interview_date], (err, results) => {
      if (err) return res.status(500).json({ error: 'Failed to save mock interview' });
      res.json({ success: true, id: results.insertId });
    });
  }
};

module.exports = dataController;