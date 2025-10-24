import React, { useState } from 'react';

const AptitudeQuestions = () => {
  const [activeCategory, setActiveCategory] = useState('quantitative');

  const aptitudeResources = {
    quantitative: [
      {
        title: "Quantitative Aptitude Practice",
        description: "Practice questions on numbers, percentages, ratios, and more",
        links: [
          { name: "Indiabix Quantitative", url: "https://www.indiabix.com/aptitude/questions-and-answers/", type: "Practice" },
          { name: "GeeksforGeeks QA", url: "https://www.geeksforgeeks.org/quantitative-aptitude/", type: "Tutorial" },
          { name: "Career Ride Quantitative", url: "https://www.careerride.com/quantitative-aptitude-questions.aspx", type: "Practice" },
          { name: "Aptitude Test Practice", url: "https://www.aptitudetests.org/quantitative-aptitude-test/", type: "Test" }
        ]
      },
      {
        title: "Number Systems",
        description: "Questions on numbers, divisibility, LCM, HCF",
        links: [
          { name: "Number System Practice", url: "https://www.indiabix.com/aptitude/numbers/", type: "Practice" },
          { name: "LCM and HCF Problems", url: "https://www.geeksforgeeks.org/lcm-and-hcf/", type: "Tutorial" }
        ]
      },
      {
        title: "Profit and Loss",
        description: "Practice questions on profit, loss, discount, and percentages",
        links: [
          { name: "Profit Loss Practice", url: "https://www.indiabix.com/aptitude/profit-and-loss/", type: "Practice" },
          { name: "Percentage Problems", url: "https://www.indiabix.com/aptitude/percentage/", type: "Practice" }
        ]
      }
    ],
    logical: [
      {
        title: "Logical Reasoning",
        description: "Practice logical puzzles, sequences, and patterns",
        links: [
          { name: "Indiabix Logical Reasoning", url: "https://www.indiabix.com/logical-reasoning/questions-and-answers/", type: "Practice" },
          { name: "GeeksforGeeks Logical", url: "https://www.geeksforgeeks.org/reasoning-logical/", type: "Tutorial" },
          { name: "Reasoning Tricks", url: "https://www.hitbullseye.com/Logical-Reasoning.php", type: "Tutorial" }
        ]
      },
      {
        title: "Verbal Reasoning",
        description: "Blood relations, direction sense, seating arrangement",
        links: [
          { name: "Verbal Reasoning Practice", url: "https://www.indiabix.com/verbal-reasoning/questions-and-answers/", type: "Practice" },
          { name: "Puzzle Questions", url: "https://www.geeksforgeeks.org/puzzles/", type: "Practice" }
        ]
      }
    ],
    verbal: [
      {
        title: "English Grammar",
        description: "Practice grammar, vocabulary, and comprehension",
        links: [
          { name: "Indiabix Verbal Ability", url: "https://www.indiabix.com/verbal-ability/questions-and-answers/", type: "Practice" },
          { name: "English Grammar Practice", url: "https://www.englishpage.com/grammar/", type: "Tutorial" },
          { name: "Vocabulary Building", url: "https://www.vocabulary.com/", type: "Learning" }
        ]
      },
      {
        title: "Reading Comprehension",
        description: "Practice passages and comprehension questions",
        links: [
          { name: "RC Practice Tests", url: "https://www.indiabix.com/verbal-ability/reading-comprehension/", type: "Practice" },
          { name: "English Comprehension", url: "https://www.testprepreview.com/reading-comprehension.htm", type: "Test" }
        ]
      }
    ],
    dataInterpretation: [
      {
        title: "Data Interpretation",
        description: "Charts, graphs, tables, and data analysis",
        links: [
          { name: "DI Practice Questions", url: "https://www.indiabix.com/data-interpretation/questions-and-answers/", type: "Practice" },
          { name: "Data Interpretation Tricks", url: "https://www.geeksforgeeks.org/data-interpretation/", type: "Tutorial" },
          { name: "DI Practice Sets", url: "https://www.hitbullseye.com/Data-Interpretation.php", type: "Practice" }
        ]
      }
    ]
  };

  const categories = [
    { id: 'quantitative', name: 'Quantitative Aptitude', icon: '🔢' },
    { id: 'logical', name: 'Logical Reasoning', icon: '🧩' },
    { id: 'verbal', name: 'Verbal Ability', icon: '📝' },
    { id: 'dataInterpretation', name: 'Data Interpretation', icon: '📊' }
  ];

  const handleLinkClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Inline CSS Styles
  const styles = {
    aptitudePage: {
      maxWidth: '1200px',
      padding: '20px'
    },
    contentHeader: {
      marginBottom: '30px'
    },
    contentHeaderH1: {
      color: '#1f2937',
      fontSize: '32px',
      fontWeight: '700',
      marginBottom: '8px'
    },
    contentHeaderP: {
      color: '#6b7280',
      fontSize: '16px',
      fontWeight: '400'
    },
    categoryNav: {
      display: 'flex',
      gap: '15px',
      marginBottom: '30px',
      flexWrap: 'wrap'
    },
    categoryBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '15px 20px',
      background: 'white',
      border: '2px solid #e2e8f0',
      borderRadius: '10px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '14px',
      fontWeight: '500',
      color: '#64748b'
    },
    categoryBtnHover: {
      borderColor: '#2563eb',
      color: '#2563eb',
      transform: 'translateY(-2px)'
    },
    categoryBtnActive: {
      background: '#2563eb',
      color: 'white',
      borderColor: '#2563eb'
    },
    categoryIcon: {
      fontSize: '18px'
    },
    resourcesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '25px',
      marginBottom: '40px'
    },
    resourceCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '25px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      border: '1px solid #e5e7eb',
      transition: 'transform 0.3s ease'
    },
    resourceCardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)'
    },
    resourceCardH3: {
      color: '#1f2937',
      fontSize: '18px',
      fontWeight: '600',
      marginBottom: '10px'
    },
    resourceDescription: {
      color: '#6b7280',
      fontSize: '14px',
      marginBottom: '20px',
      lineHeight: '1.5'
    },
    linksSectionH4: {
      color: '#374151',
      fontSize: '14px',
      fontWeight: '600',
      marginBottom: '15px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    linksList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    linkItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 15px',
      background: '#f8fafc',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: '1px solid #e2e8f0'
    },
    linkItemHover: {
      background: '#e0f2fe',
      borderColor: '#2563eb',
      transform: 'translateX(5px)'
    },
    linkContent: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    linkName: {
      color: '#1f2937',
      fontSize: '14px',
      fontWeight: '500'
    },
    linkType: {
      color: '#2563eb',
      fontSize: '12px',
      fontWeight: '500',
      background: '#dbeafe',
      padding: '2px 8px',
      borderRadius: '12px',
      width: 'fit-content'
    },
    linkArrow: {
      color: '#64748b',
      fontSize: '16px',
      fontWeight: 'bold'
    },
    tipsSection: {
      background: 'white',
      borderRadius: '12px',
      padding: '30px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      border: '1px solid #e5e7eb'
    },
    tipsSectionH3: {
      color: '#1f2937',
      fontSize: '20px',
      fontWeight: '600',
      marginBottom: '25px',
      textAlign: 'center'
    },
    tipsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px'
    },
    tipCard: {
      background: '#f8fafc',
      borderRadius: '10px',
      padding: '20px',
      borderLeft: '4px solid #2563eb'
    },
    tipCardH4: {
      color: '#1f2937',
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    tipCardP: {
      color: '#6b7280',
      fontSize: '14px',
      lineHeight: '1.5',
      margin: '0'
    }
  };

  return (
    <div style={styles.aptitudePage}>
      <div style={styles.contentHeader}>
        <h1 style={styles.contentHeaderH1}>Aptitude Questions</h1>
        <p style={styles.contentHeaderP}>Practice aptitude questions from various categories to improve your placement readiness</p>
      </div>

      {/* Category Navigation */}
      <div style={styles.categoryNav}>
        {categories.map(category => (
          <button
            key={category.id}
            style={{
              ...styles.categoryBtn,
              ...(activeCategory === category.id ? styles.categoryBtnActive : {})
            }}
            onMouseOver={(e) => {
              if (activeCategory !== category.id) {
                e.target.style.borderColor = '#2563eb';
                e.target.style.color = '#2563eb';
                e.target.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseOut={(e) => {
              if (activeCategory !== category.id) {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.color = '#64748b';
                e.target.style.transform = 'translateY(0)';
              }
            }}
            onClick={() => setActiveCategory(category.id)}
          >
            <span style={styles.categoryIcon}>{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>

      {/* Resources Grid */}
      <div style={styles.resourcesGrid}>
        {aptitudeResources[activeCategory].map((resource, index) => (
          <div 
            key={index} 
            style={styles.resourceCard}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-5px)';
              e.target.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            }}
          >
            <h3 style={styles.resourceCardH3}>{resource.title}</h3>
            <p style={styles.resourceDescription}>{resource.description}</p>
            
            <div className="links-section">
              <h4 style={styles.linksSectionH4}>Practice Links:</h4>
              <div style={styles.linksList}>
                {resource.links.map((link, linkIndex) => (
                  <div 
                    key={linkIndex} 
                    style={styles.linkItem}
                    onMouseOver={(e) => {
                      e.target.style.background = '#e0f2fe';
                      e.target.style.borderColor = '#2563eb';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#f8fafc';
                      e.target.style.borderColor = '#e2e8f0';
                      e.target.style.transform = 'translateX(0)';
                    }}
                    onClick={() => handleLinkClick(link.url)}
                  >
                    <div style={styles.linkContent}>
                      <span style={styles.linkName}>{link.name}</span>
                      <span style={styles.linkType}>{link.type}</span>
                    </div>
                    <span style={styles.linkArrow}>↗</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Tips Section */}
      <div style={styles.tipsSection}>
        <h3 style={styles.tipsSectionH3}>Quick Tips for Aptitude Preparation</h3>
        <div style={styles.tipsGrid}>
          <div style={styles.tipCard}>
            <h4 style={styles.tipCardH4}>⏱️ Time Management</h4>
            <p style={styles.tipCardP}>Practice with time limits to improve speed and accuracy</p>
          </div>
          <div style={styles.tipCard}>
            <h4 style={styles.tipCardH4}>📚 Regular Practice</h4>
            <p style={styles.tipCardP}>Solve at least 20-30 questions daily from different topics</p>
          </div>
          <div style={styles.tipCard}>
            <h4 style={styles.tipCardH4}>📊 Analyze Performance</h4>
            <p style={styles.tipCardP}>Review mistakes and focus on weak areas</p>
          </div>
          <div style={styles.tipCard}>
            <h4 style={styles.tipCardH4}>🎯 Mock Tests</h4>
            <p style={styles.tipCardP}>Take full-length mock tests weekly to track progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AptitudeQuestions;