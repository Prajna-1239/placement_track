import React, { useState } from 'react';
import { dashboardAPI } from '../services/api';

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      github: ''
    },
    education: [
      {
        degree: '',
        institution: '',
        year: '',
        percentage: '',
        description: ''
      }
    ],
    experience: [
      {
        company: '',
        position: '',
        duration: '',
        description: ''
      }
    ],
    skills: [],
    projects: [
      {
        name: '',
        description: '',
        technologies: ''
      }
    ],
    certifications: []
  });

  const [generatedResume, setGeneratedResume] = useState(null);
  const [newSkill, setNewSkill] = useState('');
  const [newCertification, setNewCertification] = useState('');

  const styles = {
    container: {
      background: 'white',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '2rem'
    },
    steps: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '2rem',
      padding: '1rem',
      background: '#f8f9fa',
      borderRadius: '8px'
    },
    step: {
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      background: '#e9ecef',
      color: '#6c757d',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    activeStep: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: '500',
      color: '#333'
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
    button: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      padding: '0.8rem 1.5rem',
      borderRadius: '8px',
      cursor: 'pointer',
      marginRight: '0.5rem',
      marginTop: '1rem'
    },
    resumePreview: {
      background: '#f8f9fa',
      padding: '2rem',
      borderRadius: '8px',
      marginTop: '2rem',
      border: '1px solid #e1e5e9'
    },
    tag: {
      display: 'inline-block',
      background: '#667eea',
      color: 'white',
      padding: '0.3rem 0.8rem',
      borderRadius: '15px',
      margin: '0.2rem',
      fontSize: '0.8rem'
    },
    addButton: {
      background: '#28a745',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '5px',
      cursor: 'pointer',
      marginLeft: '0.5rem'
    },
    removeButton: {
      background: '#dc3545',
      color: 'white',
      border: 'none',
      padding: '0.2rem 0.6rem',
      borderRadius: '3px',
      cursor: 'pointer',
      marginLeft: '0.5rem'
    }
  };

  const handleInputChange = (section, field, value, index = null) => {
    setResumeData(prev => {
      if (index !== null) {
        const updatedArray = [...prev[section]];
        updatedArray[index] = { ...updatedArray[index], [field]: value };
        return { ...prev, [section]: updatedArray };
      }
      return {
        ...prev,
        [section]: { ...prev[section], [field]: value }
      };
    });
  };

  const addItem = (section, template) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { ...template }]
    }));
  };

  const removeItem = (section, index) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (index) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const addCertification = () => {
    if (newCertification.trim()) {
      setResumeData(prev => ({
        ...prev,
        certifications: [...prev.certifications, newCertification.trim()]
      }));
      setNewCertification('');
    }
  };

  const removeCertification = (index) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }));
  };

  const generateResume = () => {
    // Create a professional resume template
    const resumeTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
          .name { font-size: 28px; font-weight: bold; color: #2c3e50; }
          .contact { color: #666; margin-top: 10px; }
          .section { margin-bottom: 25px; }
          .section-title { font-size: 18px; font-weight: bold; color: #2c3e50; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 10px; }
          .item { margin-bottom: 15px; }
          .item-title { font-weight: bold; color: #333; }
          .skills { display: flex; flex-wrap: wrap; gap: 8px; }
          .skill-tag { background: #667eea; color: white; padding: 4px 12px; border-radius: 12px; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="name">${resumeData.personalInfo.name}</div>
          <div class="contact">
            ${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.address}
            ${resumeData.personalInfo.linkedin ? `<br>LinkedIn: ${resumeData.personalInfo.linkedin}` : ''}
            ${resumeData.personalInfo.github ? ` | GitHub: ${resumeData.personalInfo.github}` : ''}
          </div>
        </div>

        ${resumeData.edducation.some(edu => edu.degree) ? `
        <div class="section">
          <div class="section-title">Education</div>
          ${resumeData.education.map(edu => edu.degree ? `
            <div class="item">
              <div class="item-title">${edu.degree} - ${edu.institution}</div>
              <div>${edu.year} ${edu.percentage ? `| ${edu.percentage}%` : ''}</div>
              ${edu.description ? `<div>${edu.description}</div>` : ''}
            </div>
          ` : '').join('')}
        </div>
        ` : ''}

        ${resumeData.experience.some(exp => exp.position) ? `
        <div class="section">
          <div class="section-title">Experience</div>
          ${resumeData.experience.map(exp => exp.position ? `
            <div class="item">
              <div class="item-title">${exp.position} - ${exp.company}</div>
              <div>${exp.duration}</div>
              ${exp.description ? `<div>${exp.description}</div>` : ''}
            </div>
          ` : '').join('')}
        </div>
        ` : ''}

        ${resumeData.skills.length > 0 ? `
        <div class="section">
          <div class="section-title">Skills</div>
          <div class="skills">
            ${resumeData.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </div>
        ` : ''}

        ${resumeData.projects.some(proj => proj.name) ? `
        <div class="section">
          <div class="section-title">Projects</div>
          ${resumeData.projects.map(proj => proj.name ? `
            <div class="item">
              <div class="item-title">${proj.name}</div>
              ${proj.technologies ? `<div><strong>Technologies:</strong> ${proj.technologies}</div>` : ''}
              ${proj.description ? `<div>${proj.description}</div>` : ''}
            </div>
          ` : '').join('')}
        </div>
        ` : ''}

        ${resumeData.certifications.length > 0 ? `
        <div class="section">
          <div class="section-title">Certifications</div>
          <ul>
            ${resumeData.certifications.map(cert => `<li>${cert}</li>`).join('')}
          </ul>
        </div>
        ` : ''}
      </body>
      </html>
    `;

    setGeneratedResume(resumeTemplate);
  };

  const downloadResume = () => {
    const blob = new Blob([generatedResume], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.personalInfo.name || 'resume'}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <h3>Personal Information</h3>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name *</label>
              <input
                type="text"
                value={resumeData.personalInfo.name}
                onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
                style={styles.input}
                placeholder="Enter your full name"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email *</label>
              <input
                type="email"
                value={resumeData.personalInfo.email}
                onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                style={styles.input}
                placeholder="your.email@example.com"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Phone</label>
              <input
                type="tel"
                value={resumeData.personalInfo.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                style={styles.input}
                placeholder="+91 9876543210"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Address</label>
              <input
                type="text"
                value={resumeData.personalInfo.address}
                onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                style={styles.input}
                placeholder="City, State"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>LinkedIn</label>
              <input
                type="url"
                value={resumeData.personalInfo.linkedin}
                onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
                style={styles.input}
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>GitHub</label>
              <input
                type="url"
                value={resumeData.personalInfo.github}
                onChange={(e) => handleInputChange('personalInfo', 'github', e.target.value)}
                style={styles.input}
                placeholder="https://github.com/yourusername"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3>Education</h3>
            {resumeData.education.map((edu, index) => (
              <div key={index} style={{marginBottom: '2rem', padding: '1rem', border: '1px solid #e1e5e9', borderRadius: '8px'}}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Degree/Course *</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                    style={styles.input}
                    placeholder="e.g., B.Tech Computer Science"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Institution *</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                    style={styles.input}
                    placeholder="e.g., ABC University"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Year</label>
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => handleInputChange('education', 'year', e.target.value, index)}
                    style={styles.input}
                    placeholder="e.g., 2020-2024"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Percentage/CGPA</label>
                  <input
                    type="text"
                    value={edu.percentage}
                    onChange={(e) => handleInputChange('education', 'percentage', e.target.value, index)}
                    style={styles.input}
                    placeholder="e.g., 85% or 8.5 CGPA"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Description</label>
                  <textarea
                    value={edu.description}
                    onChange={(e) => handleInputChange('education', 'description', e.target.value, index)}
                    style={styles.textarea}
                    placeholder="Relevant coursework, achievements..."
                  />
                </div>
                {resumeData.education.length > 1 && (
                  <button
                    onClick={() => removeItem('education', index)}
                    style={styles.removeButton}
                  >
                    Remove Education
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => addItem('education', {
                degree: '',
                institution: '',
                year: '',
                percentage: '',
                description: ''
              })}
              style={styles.addButton}
            >
              + Add Another Education
            </button>
          </div>
        );

      case 3:
        return (
          <div>
            <h3>Skills & Certifications</h3>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Technical Skills</label>
              <div style={{display: 'flex', marginBottom: '1rem'}}>
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  style={styles.input}
                  placeholder="e.g., JavaScript, React, Python"
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                />
                <button onClick={addSkill} style={styles.addButton}>
                  Add Skill
                </button>
              </div>
              <div>
                {resumeData.skills.map((skill, index) => (
                  <span key={index} style={styles.tag}>
                    {skill}
                    <button
                      onClick={() => removeSkill(index)}
                      style={{...styles.removeButton, marginLeft: '0.5rem', padding: '0.1rem 0.4rem'}}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Certifications</label>
              <div style={{display: 'flex', marginBottom: '1rem'}}>
                <input
                  type="text"
                  value={newCertification}
                  onChange={(e) => setNewCertification(e.target.value)}
                  style={styles.input}
                  placeholder="e.g., AWS Certified, Google Cloud Professional"
                  onKeyPress={(e) => e.key === 'Enter' && addCertification()}
                />
                <button onClick={addCertification} style={styles.addButton}>
                  Add Certification
                </button>
              </div>
              <div>
                {resumeData.certifications.map((cert, index) => (
                  <div key={index} style={{marginBottom: '0.5rem'}}>
                    {cert}
                    <button
                      onClick={() => removeCertification(index)}
                      style={styles.removeButton}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h3>Preview & Generate</h3>
            <button onClick={generateResume} style={styles.button}>
              Generate Professional Resume
            </button>
            
            {generatedResume && (
              <div style={styles.resumePreview}>
                <h4>Resume Preview</h4>
                <iframe
                  srcDoc={generatedResume}
                  style={{width: '100%', height: '500px', border: '1px solid #ccc', borderRadius: '5px'}}
                  title="Resume Preview"
                />
                <button onClick={downloadResume} style={{...styles.button, background: '#28a745', marginTop: '1rem'}}>
                  📥 Download Resume
                </button>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <h2>🎨 Professional Resume Builder</h2>
      
      <div style={styles.steps}>
        {[1, 2, 3, 4].map(step => (
          <div
            key={step}
            style={{
              ...styles.step,
              ...(currentStep === step ? styles.activeStep : {})
            }}
            onClick={() => setCurrentStep(step)}
          >
            Step {step}
          </div>
        ))}
      </div>

      {renderStep()}

      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '2rem'}}>
        {currentStep > 1 && (
          <button
            onClick={() => setCurrentStep(currentStep - 1)}
            style={{...styles.button, background: '#6c757d'}}
          >
            ← Previous
          </button>
        )}
        
        {currentStep < 4 && (
          <button
            onClick={() => setCurrentStep(currentStep + 1)}
            style={styles.button}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

export default ResumeBuilder;