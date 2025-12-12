// Project Topic Recommendation System
// This script handles the recommendation logic and DOM interactions

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const form = document.getElementById('recommendation-form');
    const recommendBtn = document.getElementById('recommend-btn');
    const errorMessage = document.getElementById('error-message');
    const resultsSection = document.querySelector('.results-section');
    const recommendationsList = document.getElementById('recommendations-list');
    const fallbackMessage = document.getElementById('fallback-message');
    const placeholderText = document.querySelector('.placeholder-text');
    
    // Mapping of branch codes to full names
    const branchNames = {
        'CSE': 'Computer Science Engineering (CSE)',
        'IT': 'Information Technology (IT)',
        'ECE': 'Electronics & Communication (ECE)',
        'EE': 'Electrical Engineering (EE)',
        'Mechanical': 'Mechanical Engineering',
        'Civil': 'Civil Engineering'
    };
    
    // Recommendation mapping
    // Structure: [branch][skillLevel][interestArea] = [topics]
    const recommendationMapping = {
        // Computer Science & IT combinations
        'CSE': {
            'Beginner': {
                'Web Development': [
                    "Student Attendance Management System (Web)",
                    "Online Quiz Application using HTML/CSS/JS",
                    "Simple To-Do List Web App",
                    "Digital Notice Board Web App"
                ],
                'Cyber Security': [
                    "Password Strength Checker Tool",
                    "Basic Login System with Input Validation",
                    "Fake Login Page Detector (Rule-Based Heuristics)"
                ],
                'Software Tools / Utility': [
                    "Student Expense Tracker",
                    "Study Planner & Timetable Generator",
                    "Assignment Deadline Reminder Tool"
                ]
            },
            'Intermediate': {
                'Data Science & AI': [
                    "Student Performance Prediction (Rule-Based)",
                    "Simple Chatbot for College FAQs",
                    "News Article Category Classifier (Rule-Based / Keyword Based)"
                ],
                'Web Development': [
                    "College Event Management Portal",
                    "Online Course Registration System",
                    "Departmental Resource Sharing Platform"
                ]
            },
            'Advanced': {
                'Web Development': [
                    "University Alumni Networking Platform",
                    "Smart Campus Management System",
                    "Real-time Collaboration Tool for Students"
                ],
                'Data Science & AI': [
                    "Intelligent Academic Performance Analyzer",
                    "Predictive Student Dropout Prevention System",
                    "AI-powered Career Recommendation Engine"
                ]
            }
        },
        'IT': {
            'Beginner': {
                'Web Development': [
                    "Student Attendance Management System (Web)",
                    "Online Quiz Application using HTML/CSS/JS",
                    "Simple To-Do List Web App",
                    "Digital Notice Board Web App"
                ],
                'Cyber Security': [
                    "Password Strength Checker Tool",
                    "Basic Login System with Input Validation",
                    "Fake Login Page Detector (Rule-Based Heuristics)"
                ],
                'Software Tools / Utility': [
                    "Student Expense Tracker",
                    "Study Planner & Timetable Generator",
                    "Assignment Deadline Reminder Tool"
                ]
            },
            'Intermediate': {
                'Data Science & AI': [
                    "Student Performance Prediction (Rule-Based)",
                    "Simple Chatbot for College FAQs",
                    "News Article Category Classifier (Rule-Based / Keyword Based)"
                ]
            }
        },
        
        // Electronics & Electrical combinations
        'ECE': {
            'Beginner': {
                'IoT / Embedded Systems': [
                    "Home Automation Simulation Dashboard (Front-end only)",
                    "Smart Street Lighting System (Concept Simulation UI)",
                    "Weather Monitoring UI Panel"
                ]
            },
            'Intermediate': {
                'IoT / Embedded Systems': [
                    "Smart Agriculture Monitoring System",
                    "Industrial Equipment Health Monitoring Dashboard",
                    "Wireless Sensor Network Data Visualization"
                ]
            }
        },
        'EE': {
            'Beginner': {
                'IoT / Embedded Systems': [
                    "Home Automation Simulation Dashboard (Front-end only)",
                    "Smart Street Lighting System (Concept Simulation UI)",
                    "Weather Monitoring UI Panel"
                ]
            }
        },
        
        // Mechanical combinations
        'Mechanical': {
            'Beginner': {
                'Management / MIS': [
                    "Workshop Inventory Management System",
                    "Machine Maintenance Schedule Tracker",
                    "Spare Parts Stock Management Tool"
                ]
            },
            'Intermediate': {
                'Management / MIS': [
                    "Production Planning and Scheduling System",
                    "Quality Control Tracking Dashboard",
                    "Equipment Lifecycle Management Tool"
                ]
            }
        },
        
        // Civil combinations
        'Civil': {
            'Intermediate': {
                'Management / MIS': [
                    "Construction Material Tracking System",
                    "Site Worker Attendance & Shift Planner",
                    "Simple Project Timeline Management Tool"
                ]
            },
            'Beginner': {
                'Management / MIS': [
                    "Site Survey Data Management System",
                    "Material Procurement Tracker",
                    "Project Documentation Manager"
                ]
            }
        }
    };
    
    // Generic fallback topics for different skill levels
    const genericTopics = {
        'Beginner': [
            "Student Management System",
            "Library Management System",
            "Simple Billing System",
            "Campus Facility Booking System"
        ],
        'Intermediate': [
            "Enhanced Student Management System with Analytics",
            "Advanced Library Management System",
            "Billing System with Inventory Management",
            "Academic Performance Dashboard"
        ],
        'Advanced': [
            "Enterprise Resource Planning (ERP) System",
            "Comprehensive School Management System",
            "Advanced Inventory Management Solution",
            "AI-Powered Educational Analytics Platform"
        ]
    };
    
    // Event listener for form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page reload
        
        // Get selected values
        const branch = document.getElementById('branch').value;
        const skill = document.getElementById('skill').value;
        const interest = document.getElementById('interest').value;
        
        // Validate inputs
        if (!branch || !skill || !interest) {
            showError("Please select your branch, skill level, and interest area.");
            return;
        }
        
        // Hide any previous error message
        hideError();
        
        // Show loading state
        recommendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Recommendations...';
        recommendBtn.disabled = true;
        
        // Simulate processing delay for better UX
        setTimeout(() => {
            // Get recommendations
            const recommendations = getRecommendations(branch, skill, interest);
            
            // Render recommendations
            renderRecommendations(recommendations, branch, skill, interest);
            
            // Restore button
            recommendBtn.innerHTML = '<i class="fas fa-lightbulb"></i> Recommend Topics';
            recommendBtn.disabled = false;
            
            // Scroll to results
            resultsSection.scrollIntoView({ behavior: 'smooth' });
        }, 800);
    });
    
    // Function to get recommendations based on inputs
    function getRecommendations(branch, skill, interest) {
        // First, try to find exact match in our mapping
        if (recommendationMapping[branch] && 
            recommendationMapping[branch][skill] && 
            recommendationMapping[branch][skill][interest]) {
            return {
                topics: recommendationMapping[branch][skill][interest],
                isFallback: false
            };
        }
        
        // If no exact match, try to find branch + skill combination
        if (recommendationMapping[branch] && 
            recommendationMapping[branch][skill]) {
            // Get all topics for this branch and skill level across all interests
            let topics = [];
            for (const interestArea in recommendationMapping[branch][skill]) {
                topics = topics.concat(recommendationMapping[branch][skill][interestArea]);
            }
            
            if (topics.length > 0) {
                return {
                    topics: topics.slice(0, 6), // Limit to 6 topics
                    isFallback: true,
                    message: "Showing closest matching topics based on your branch and skill level."
                };
            }
        }
        
        // If still no match, try to find interest + skill combination
        let interestTopics = [];
        for (const br in recommendationMapping) {
            if (recommendationMapping[br][skill] && recommendationMapping[br][skill][interest]) {
                interestTopics = interestTopics.concat(recommendationMapping[br][skill][interest]);
            }
        }
        
        if (interestTopics.length > 0) {
            return {
                topics: interestTopics.slice(0, 6), // Limit to 6 topics
                isFallback: true,
                message: "Showing closest matching topics based on your interest and skill level."
            };
        }
        
        // Final fallback: generic topics based on skill level
        return {
            topics: genericTopics[skill] || ["Student Management System", "Library Management System", "Simple Billing System"],
            isFallback: true,
            message: "Showing general topics based on your skill level."
        };
    }
    
    // Function to render recommendations in the UI
    function renderRecommendations(result, branch, skill, interest) {
        // Show the results section
        resultsSection.classList.add('visible');
        
        // Clear previous content
        recommendationsList.innerHTML = '';
        fallbackMessage.style.display = 'none';
        placeholderText.style.display = 'none';
        
        // Create heading
        const heading = document.createElement('h2');
        heading.innerHTML = `<i class="fas fa-star"></i> Recommended Topics for ${branchNames[branch] || branch} - ${skill} - ${interest}:`;
        recommendationsList.appendChild(heading);
        
        // Create list of topics
        const list = document.createElement('ul');
        list.className = 'topic-list';
        
        result.topics.forEach(topic => {
            const listItem = document.createElement('li');
            listItem.className = 'topic-item';
            listItem.innerHTML = `<strong>${topic}</strong>`;
            list.appendChild(listItem);
        });
        
        recommendationsList.appendChild(list);
        
        // Show fallback message if applicable
        if (result.isFallback && result.message) {
            fallbackMessage.innerHTML = `<i class="fas fa-info-circle"></i> ${result.message}`;
            fallbackMessage.style.display = 'block';
        }
    }
    
    // Function to show error message
    function showError(message) {
        errorMessage.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        errorMessage.style.display = 'block';
    }
    
    // Function to hide error message
    function hideError() {
        errorMessage.style.display = 'none';
    }
});