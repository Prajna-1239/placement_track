const db = require('../config/database');
const bcrypt = require('bcryptjs');

const User = {
  create: (userData, callback) => {
    const { email, password, name, college, branch } = userData;
    
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) return callback(err);
      
      const query = `
        INSERT INTO users (email, password, name, college, branch) 
        VALUES (?, ?, ?, ?, ?)
      `;
      
      db.execute(query, [email, hashedPassword, name, college, branch], callback);
    });
  },

  findByEmail: (email, callback) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    db.execute(query, [email], callback);
  },

  getDashboardData: (userId, callback) => {
    const query = `
      SELECT 
        u.*,
        (SELECT score FROM resume_scores WHERE user_id = u.id ORDER BY created_at DESC LIMIT 1) as resume_score,
        (SELECT AVG(score) FROM aptitude_scores WHERE user_id = u.id) as avg_aptitude_score,
        (SELECT COUNT(*) FROM experiences WHERE user_id = u.id) as experience_count,
        (SELECT score FROM mock_interviews WHERE user_id = u.id ORDER BY created_at DESC LIMIT 1) as mock_interview_score
      FROM users u 
      WHERE u.id = ?
    `;
    
    db.execute(query, [userId], callback);
  }
};

module.exports = User;