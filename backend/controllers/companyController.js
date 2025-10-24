const db = require('../config/database');

const companyController = {
  getAllCompanies: (req, res) => {
    const query = 'SELECT * FROM companies WHERE active = 1';
    db.execute(query, (err, results) => {
      if (err) return res.status(500).json({ error: 'Failed to fetch companies' });
      res.json({ companies: results });
    });
  },

  getCompanyById: (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM companies WHERE id = ?';
    db.execute(query, [id], (err, results) => {
      if (err) return res.status(500).json({ error: 'Failed to fetch company' });
      if (results.length === 0) return res.status(404).json({ error: 'Company not found' });
      res.json({ company: results[0] });
    });
  },

  searchCompanies: (req, res) => {
    const { query } = req.query;
    const searchQuery = `
      SELECT * FROM companies 
      WHERE active = 1 AND (
        name LIKE ? OR 
        description LIKE ? OR 
        category LIKE ?
      )
    `;
    const searchTerm = `%${query}%`;
    db.execute(searchQuery, [searchTerm, searchTerm, searchTerm], (err, results) => {
      if (err) return res.status(500).json({ error: 'Search failed' });
      res.json({ companies: results });
    });
  }
};

module.exports = companyController;