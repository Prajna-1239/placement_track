const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const userController = {
  register: (req, res) => {
    const { email, password, name, college, branch } = req.body;
    
    User.findByEmail(email, (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.length > 0) return res.status(400).json({ error: 'User already exists' });
      
      User.create({ email, password, name, college, branch }, (err, results) => {
        if (err) return res.status(500).json({ error: 'Registration failed' });
        
        const token = jwt.sign({ userId: results.insertId }, JWT_SECRET);
        res.json({ 
          success: true, 
          token, 
          user: { id: results.insertId, email, name, college, branch } 
        });
      });
    });
  },

  login: (req, res) => {
    const { email, password } = req.body;
    
    User.findByEmail(email, (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.length === 0) return res.status(400).json({ error: 'User not found' });
      
      const user = results[0];
      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err || !isMatch) return res.status(400).json({ error: 'Invalid password' });
        
        const token = jwt.sign({ userId: user.id }, JWT_SECRET);
        res.json({
          success: true,
          token,
          user: { 
            id: user.id, 
            email: user.email, 
            name: user.name, 
            college: user.college, 
            branch: user.branch 
          }
        });
      });
    });
  },

  getDashboard: (req, res) => {
    const userId = req.userId;
    
    User.getDashboardData(userId, (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.length === 0) return res.status(404).json({ error: 'User not found' });
      
      const userData = results[0];
      
      // Calculate readiness score
      let readinessScore = 0;
      if (userData.resume_score) readinessScore += userData.resume_score * 3;
      if (userData.avg_aptitude_score) readinessScore += userData.avg_aptitude_score * 0.3;
      if (userData.experience_count) readinessScore += Math.min(userData.experience_count * 10, 20);
      if (userData.mock_interview_score) readinessScore += userData.mock_interview_score * 2;
      
      res.json({
        user: {
          name: userData.name,
          college: userData.college,
          branch: userData.branch
        },
        scores: {
          readiness: Math.min(100, readinessScore),
          resume: userData.resume_score || 0,
          aptitude: userData.avg_aptitude_score || 0,
          experience: userData.experience_count || 0,
          interview: userData.mock_interview_score || 0
        }
      });
    });
  }
};

module.exports = userController;