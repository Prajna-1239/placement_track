const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const dataController = require('../controllers/dataController');
const auth = require('../middleware/auth');
const companyController = require('../controllers/companyController');
// Auth routes
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected routes
router.get('/dashboard', auth, userController.getDashboard);
router.get('/companies', companyController.getAllCompanies);
router.get('/companies/search', companyController.searchCompanies);
router.get('/companies/:id', companyController.getCompanyById);
router.post('/resume-score', auth, dataController.addResumeScore);
router.post('/aptitude-score', auth, dataController.addAptitudeScore);
router.post('/experience', auth, dataController.addExperience);
router.get('/experiences', auth, dataController.getExperiences);
router.post('/mock-interview', auth, dataController.addMockInterview);
router.post('/analyze-resume', auth, dataController.analyzeResume);
module.exports = router;