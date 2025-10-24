import React, { useState, useEffect } from 'react';

const CompaniesDatabase = () => {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Sample companies data (you can expand this)
  const companiesData = [
    {
      id: 1,
      name: "Google",
      logo: "🔍",
      website: "https://careers.google.com",
      category: "tech",
      hiring: true,
      description: "World's leading technology company specializing in Internet-related services and products.",
      hiringProcess: "Online Application → Technical Interviews → Hiring Committee → Offer",
      packages: "₹15-30 LPA for Freshers",
      skills: ["Algorithms", "Data Structures", "System Design", "JavaScript", "Python"],
      locations: ["Bangalore", "Hyderabad", "Mumbai"],
      eligibility: "7.5+ CGPA, No backlogs"
    },
    {
      id: 2,
      name: "Microsoft",
      logo: "Ⓜ️",
      website: "https://careers.microsoft.com",
      category: "tech",
      hiring: true,
      description: "Leading technology company known for Windows, Office, and cloud services.",
      hiringProcess: "Online Test → Technical Rounds → HR Round",
      packages: "₹12-25 LPA for Freshers",
      skills: ["C#", ".NET", "Azure", "SQL", "Problem Solving"],
      locations: ["Bangalore", "Hyderabad", "Noida"],
      eligibility: "7+ CGPA, Good coding skills"
    },
    {
      id: 3,
      name: "Amazon",
      logo: "📦",
      website: "https://www.amazon.jobs",
      category: "tech",
      hiring: true,
      description: "Multinational technology company focusing on e-commerce, cloud computing, and AI.",
      hiringProcess: "Online Assessment → Technical Interviews → Bar Raiser → Offer",
      packages: "₹18-35 LPA for Freshers",
      skills: ["Java", "AWS", "DSA", "OOP", "System Design"],
      locations: ["Bangalore", "Chennai", "Hyderabad"],
      eligibility: "7+ CGPA, Strong DSA knowledge"
    },
    {
      id: 4,
      name: "Infosys",
      logo: "💼",
      website: "https://www.infosys.com/careers",
      category: "service",
      hiring: true,
      description: "Global leader in next-generation digital services and consulting.",
      hiringProcess: "Aptitude Test → Technical Interview → HR Interview",
      packages: "₹3.5-8 LPA for Freshers",
      skills: ["Java", "SQL", "Communication", "Problem Solving"],
      locations: ["Bangalore", "Pune", "Mysore", "Chennai"],
      eligibility: "60% throughout academics"
    },
    {
      id: 5,
      name: "TCS",
      logo: "🔷",
      website: "https://www.tcs.com/careers",
      category: "service",
      hiring: true,
      description: "IT services, consulting and business solutions organization.",
      hiringProcess: "Aptitude Test → Technical Interview → Managerial Round → HR",
      packages: "₹3.5-7 LPA for Freshers",
      skills: ["Java", ".NET", "Testing", "Communication"],
      locations: ["All Major Cities"],
      eligibility: "60% in 10th, 12th and Degree"
    },
    {
      id: 6,
      name: "Goldman Sachs",
      logo: "💰",
      website: "https://www.goldmansachs.com/careers",
      category: "finance",
      hiring: true,
      description: "Global investment banking, securities and investment management firm.",
      hiringProcess: "Online Test → Technical Interviews → Super Day",
      packages: "₹20-40 LPA for Freshers",
      skills: ["C++", "Java", "Algorithms", "Finance Basics"],
      locations: ["Bangalore"],
      eligibility: "8+ CGPA from top colleges"
    },
    {
      id: 7,
      name: "Adobe",
      logo: "🎨",
      website: "https://www.adobe.com/careers",
      category: "product",
      hiring: true,
      description: "Computer software company known for multimedia and creativity products.",
      hiringProcess: "Online Coding Test → Technical Rounds → Hiring Manager Round",
      packages: "₹18-30 LPA for Freshers",
      skills: ["C++", "Data Structures", "Algorithms", "Problem Solving"],
      locations: ["Noida", "Bangalore"],
      eligibility: "8+ CGPA, Strong coding skills"
    },
    {
      id: 8,
      name: "Flipkart",
      logo: "📱",
      website: "https://www.flipkartcareers.com",
      category: "ecommerce",
      hiring: true,
      description: "Indian e-commerce company, subsidiary of Walmart.",
      hiringProcess: "Online Assessment → Technical Interviews → Problem Solving Round",
      packages: "₹16-28 LPA for Freshers",
      skills: ["Java", "Spring Boot", "DBMS", "System Design"],
      locations: ["Bangalore"],
      eligibility: "7.5+ CGPA, Good projects"
    }
  ];

  const categories = [
    { value: 'all', label: 'All Companies' },
    { value: 'tech', label: 'Technology' },
    { value: 'service', label: 'IT Services' },
    { value: 'finance', label: 'Finance' },
    { value: 'product', label: 'Product Based' },
    { value: 'ecommerce', label: 'E-commerce' }
  ];

  useEffect(() => {
    setCompanies(companiesData);
    setFilteredCompanies(companiesData);
  }, []);

  useEffect(() => {
    filterCompanies();
  }, [searchTerm, selectedCategory]);

  const filterCompanies = () => {
    let filtered = companies;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(company => company.category === selectedCategory);
    }

    setFilteredCompanies(filtered);
  };

  const openCompanyWebsite = (url) => {
    window.open(url, '_blank');
  };

  const styles = {
    container: {
      background: 'white',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '2rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    searchSection: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '2rem',
      flexWrap: 'wrap'
    },
    searchInput: {
      flex: 1,
      padding: '0.8rem',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      minWidth: '250px'
    },
    categorySelect: {
      padding: '0.8rem',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      background: 'white'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    companyCard: {
      border: '1px solid #e1e5e9',
      borderRadius: '10px',
      padding: '1.5rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      background: 'white'
    },
    companyHeader: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1rem'
    },
    companyLogo: {
      fontSize: '2rem',
      marginRight: '1rem'
    },
    companyName: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      margin: 0,
      color: '#333'
    },
    hiringBadge: {
      background: '#28a745',
      color: 'white',
      padding: '0.2rem 0.6rem',
      borderRadius: '12px',
      fontSize: '0.8rem',
      marginLeft: 'auto'
    },
    notHiringBadge: {
      background: '#dc3545',
      color: 'white',
      padding: '0.2rem 0.6rem',
      borderRadius: '12px',
      fontSize: '0.8rem',
      marginLeft: 'auto'
    },
    skills: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      marginTop: '1rem'
    },
    skillTag: {
      background: '#667eea',
      color: 'white',
      padding: '0.2rem 0.6rem',
      borderRadius: '12px',
      fontSize: '0.8rem'
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    },
    modalContent: {
      background: 'white',
      padding: '2rem',
      borderRadius: '10px',
      maxWidth: '600px',
      width: '100%',
      maxHeight: '80vh',
      overflowY: 'auto'
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1.5rem'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      color: '#666'
    },
    websiteButton: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      padding: '0.8rem 1.5rem',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '1rem',
      marginTop: '1rem'
    },
    detailSection: {
      marginBottom: '1.5rem'
    },
    detailTitle: {
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      color: '#333'
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1rem',
      margin: '1.5rem 0'
    },
    statCard: {
      background: '#f8f9fa',
      padding: '1rem',
      borderRadius: '8px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      color: '#667eea'
    },
    statLabel: {
      fontSize: '0.8rem',
      color: '#666',
      marginTop: '0.2rem'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>🏢 Companies Database</h2>
        <p>Explore top companies, their hiring process, and career opportunities</p>
      </div>

      {/* Search and Filter Section */}
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search companies or skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={styles.categorySelect}
        >
          {categories.map(category => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      {/* Companies Grid */}
      <div style={styles.grid}>
        {filteredCompanies.map(company => (
          <div
            key={company.id}
            style={styles.companyCard}
            onClick={() => setSelectedCompany(company)}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={styles.companyHeader}>
              <div style={styles.companyLogo}>{company.logo}</div>
              <h3 style={styles.companyName}>{company.name}</h3>
              <div style={company.hiring ? styles.hiringBadge : styles.notHiringBadge}>
                {company.hiring ? 'Hiring' : 'Not Hiring'}
              </div>
            </div>
            
            <p style={{color: '#666', marginBottom: '1rem', fontSize: '0.9rem'}}>
              {company.description}
            </p>

            <div style={styles.skills}>
              {company.skills.slice(0, 3).map((skill, index) => (
                <span key={index} style={styles.skillTag}>
                  {skill}
                </span>
              ))}
              {company.skills.length > 3 && (
                <span style={styles.skillTag}>+{company.skills.length - 3} more</span>
              )}
            </div>

            <div style={{marginTop: '1rem', fontSize: '0.9rem', color: '#667eea'}}>
              📍 {company.locations.join(', ')}
            </div>
          </div>
        ))}
      </div>

      {/* Company Detail Modal */}
      {selectedCompany && (
        <div style={styles.modal} onClick={() => setSelectedCompany(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div style={{display: 'flex', alignItems: 'center'}}>
                <div style={{...styles.companyLogo, fontSize: '3rem'}}>
                  {selectedCompany.logo}
                </div>
                <div>
                  <h2 style={styles.companyName}>{selectedCompany.name}</h2>
                  <div style={selectedCompany.hiring ? styles.hiringBadge : styles.notHiringBadge}>
                    {selectedCompany.hiring ? '🚀 Currently Hiring' : '⏸️ Not Hiring'}
                  </div>
                </div>
              </div>
              <button
                style={styles.closeButton}
                onClick={() => setSelectedCompany(null)}
              >
                ×
              </button>
            </div>

            <div style={styles.detailSection}>
              <div style={styles.detailTitle}>About Company</div>
              <p>{selectedCompany.description}</p>
            </div>

            <div style={styles.stats}>
              <div style={styles.statCard}>
                <div style={styles.statValue}>🏢</div>
                <div style={styles.statLabel}>Category</div>
                <div>{categories.find(cat => cat.value === selectedCompany.category)?.label}</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statValue}>📍</div>
                <div style={styles.statLabel}>Locations</div>
                <div>{selectedCompany.locations.length}+ cities</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statValue}>💰</div>
                <div style={styles.statLabel}>Package</div>
                <div>{selectedCompany.packages}</div>
              </div>
            </div>

            <div style={styles.detailSection}>
              <div style={styles.detailTitle}>📋 Hiring Process</div>
              <p>{selectedCompany.hiringProcess}</p>
            </div>

            <div style={styles.detailSection}>
              <div style={styles.detailTitle}>🎯 Required Skills</div>
              <div style={styles.skills}>
                {selectedCompany.skills.map((skill, index) => (
                  <span key={index} style={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div style={styles.detailSection}>
              <div style={styles.detailTitle}>📝 Eligibility Criteria</div>
              <p>{selectedCompany.eligibility}</p>
            </div>

            <div style={styles.detailSection}>
              <div style={styles.detailTitle}>🌐 Locations</div>
              <p>{selectedCompany.locations.join(', ')}</p>
            </div>

            <button
              style={styles.websiteButton}
              onClick={() => openCompanyWebsite(selectedCompany.website)}
            >
              🌐 Visit Career Website
            </button>
          </div>
        </div>
      )}

      {filteredCompanies.length === 0 && (
        <div style={{textAlign: 'center', padding: '2rem', color: '#666'}}>
          <h3>No companies found</h3>
          <p>Try changing your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default CompaniesDatabase;