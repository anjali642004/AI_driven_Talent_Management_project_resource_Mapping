import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRobot, faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";

function AIQuery() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "ai",
      content: "Hello! I'm your AI assistant for talent management. I can help you with project allocations, resource planning, and team management. Try asking me something like 'Allocate 2 CV engineers to Project Alpha from next Monday' or 'Show me available developers for Project Beta'.",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enhanced employee data with proficiency, capacity, and cost
  const employeeData = [
    { 
      name: "Krishna Sinha", 
      role: "Intern", 
      skills: "Business Analysis; Requirements", 
      availability: "Available",
      proficiency: { "Business Analysis": 8, "Requirements": 7, "Documentation": 6 },
      capacity: 40, // hours per week
      cost: 25, // hourly rate
      experience: "6 months",
      location: "Remote"
    },
    { 
      name: "Neha Rao", 
      role: "Intern", 
      skills: "Computer Vision; Deep Learning", 
      availability: "Project Gamma",
      proficiency: { "Computer Vision": 9, "Deep Learning": 8, "Python": 7, "TensorFlow": 6 },
      capacity: 35,
      cost: 30,
      experience: "8 months",
      location: "Hybrid"
    },
    { 
      name: "Aanya Khan", 
      role: "Senior", 
      skills: "Python; AI; Machine Learning", 
      availability: "Project Delta",
      proficiency: { "Python": 9, "AI": 8, "Machine Learning": 9, "Scikit-learn": 8, "Pandas": 9 },
      capacity: 40,
      cost: 75,
      experience: "4 years",
      location: "On-site"
    },
    { 
      name: "Ravi Verma", 
      role: "Intern", 
      skills: "Cybersecurity; Networking", 
      availability: "Project Epsilon",
      proficiency: { "Cybersecurity": 7, "Networking": 6, "Security Analysis": 7, "Penetration Testing": 5 },
      capacity: 30,
      cost: 28,
      experience: "4 months",
      location: "Remote"
    },
    { 
      name: "Simran Kaur", 
      role: "Manager", 
      skills: "Project Management; Agile", 
      availability: "Project Alpha",
      proficiency: { "Project Management": 9, "Agile": 8, "Scrum": 9, "Team Leadership": 8, "Budgeting": 7 },
      capacity: 45,
      cost: 90,
      experience: "6 years",
      location: "On-site"
    },
    { 
      name: "Aditya Mehta", 
      role: "Lead", 
      skills: "Cloud Computing; AWS; Azure", 
      availability: "Project Beta",
      proficiency: { "Cloud Computing": 9, "AWS": 9, "Azure": 8, "DevOps": 8, "Kubernetes": 7 },
      capacity: 40,
      cost: 85,
      experience: "5 years",
      location: "Hybrid"
    },
    { 
      name: "Pooja Nair", 
      role: "Intern", 
      skills: "Data Science; R; Python", 
      availability: "Available",
      proficiency: { "Data Science": 7, "R": 6, "Python": 7, "Statistics": 6, "Data Visualization": 5 },
      capacity: 35,
      cost: 26,
      experience: "5 months",
      location: "Remote"
    },
    { 
      name: "Arjun Patel", 
      role: "Senior", 
      skills: "Full Stack Development; MERN", 
      availability: "Project Zeta",
      proficiency: { "Full Stack Development": 9, "MERN": 9, "React": 9, "Node.js": 8, "MongoDB": 7, "Express": 8 },
      capacity: 40,
      cost: 80,
      experience: "4 years",
      location: "On-site"
    },
    { 
      name: "Ritika Sharma", 
      role: "Intern", 
      skills: "UI/UX Design; Figma; Adobe XD", 
      availability: "Project Gamma",
      proficiency: { "UI/UX Design": 8, "Figma": 7, "Adobe XD": 6, "Prototyping": 7, "User Research": 5 },
      capacity: 30,
      cost: 32,
      experience: "7 months",
      location: "Hybrid"
    },
    { 
      name: "Vikram Joshi", 
      role: "Manager", 
      skills: "Team Management; Budgeting", 
      availability: "Project Alpha",
      proficiency: { "Team Management": 9, "Budgeting": 8, "Strategic Planning": 7, "Resource Allocation": 8, "Risk Management": 6 },
      capacity: 45,
      cost: 95,
      experience: "7 years",
      location: "On-site"
    }
  ];

  const projectData = [
    { 
      name: "Project Alpha", 
      status: "Active", 
      teamSize: 2, 
      deadline: "2026-01-01",
      priority: "High",
      budget: 50000,
      requiredSkills: [
        { skill: "Project Management", minProficiency: 8, weight: 0.3 },
        { skill: "Team Management", minProficiency: 7, weight: 0.2 },
        { skill: "Agile", minProficiency: 7, weight: 0.2 },
        { skill: "Budgeting", minProficiency: 6, weight: 0.15 },
        { skill: "Strategic Planning", minProficiency: 6, weight: 0.15 }
      ],
      constraints: {
        maxCostPerHour: 100,
        preferredLocation: "On-site",
        minExperience: "3 years",
        requiredCapacity: 40
      },
      description: "Enterprise project management system with team coordination features"
    },
    { 
      name: "Project Beta", 
      status: "Active", 
      teamSize: 2, 
      deadline: "2025-12-20",
      priority: "Medium",
      budget: 35000,
      requiredSkills: [
        { skill: "Cloud Computing", minProficiency: 8, weight: 0.25 },
        { skill: "AWS", minProficiency: 8, weight: 0.25 },
        { skill: "DevOps", minProficiency: 7, weight: 0.2 },
        { skill: "Kubernetes", minProficiency: 6, weight: 0.15 },
        { skill: "Azure", minProficiency: 6, weight: 0.15 }
      ],
      constraints: {
        maxCostPerHour: 90,
        preferredLocation: "Hybrid",
        minExperience: "2 years",
        requiredCapacity: 35
      },
      description: "Cloud infrastructure migration and DevOps automation"
    },
    { 
      name: "Project Gamma", 
      status: "Active", 
      teamSize: 2, 
      deadline: "2025-10-10",
      priority: "High",
      budget: 28000,
      requiredSkills: [
        { skill: "Computer Vision", minProficiency: 8, weight: 0.3 },
        { skill: "Deep Learning", minProficiency: 7, weight: 0.25 },
        { skill: "UI/UX Design", minProficiency: 7, weight: 0.2 },
        { skill: "Python", minProficiency: 6, weight: 0.15 },
        { skill: "Prototyping", minProficiency: 5, weight: 0.1 }
      ],
      constraints: {
        maxCostPerHour: 40,
        preferredLocation: "Hybrid",
        minExperience: "6 months",
        requiredCapacity: 30
      },
      description: "AI-powered image recognition system with modern UI"
    },
    { 
      name: "Project Delta", 
      status: "Active", 
      teamSize: 1, 
      deadline: "2025-11-01",
      priority: "Medium",
      budget: 20000,
      requiredSkills: [
        { skill: "Python", minProficiency: 8, weight: 0.3 },
        { skill: "Machine Learning", minProficiency: 8, weight: 0.3 },
        { skill: "AI", minProficiency: 7, weight: 0.2 },
        { skill: "Scikit-learn", minProficiency: 7, weight: 0.1 },
        { skill: "Pandas", minProficiency: 6, weight: 0.1 }
      ],
      constraints: {
        maxCostPerHour: 80,
        preferredLocation: "On-site",
        minExperience: "2 years",
        requiredCapacity: 40
      },
      description: "Machine learning model development for predictive analytics"
    },
    { 
      name: "Project Epsilon", 
      status: "Active", 
      teamSize: 1, 
      deadline: "2025-10-15",
      priority: "Low",
      budget: 15000,
      requiredSkills: [
        { skill: "Cybersecurity", minProficiency: 7, weight: 0.3 },
        { skill: "Security Analysis", minProficiency: 6, weight: 0.25 },
        { skill: "Networking", minProficiency: 6, weight: 0.2 },
        { skill: "Penetration Testing", minProficiency: 5, weight: 0.15 },
        { skill: "Risk Assessment", minProficiency: 5, weight: 0.1 }
      ],
      constraints: {
        maxCostPerHour: 35,
        preferredLocation: "Remote",
        minExperience: "3 months",
        requiredCapacity: 25
      },
      description: "Security audit and vulnerability assessment"
    },
    { 
      name: "Project Zeta", 
      status: "Active", 
      teamSize: 1, 
      deadline: "2025-12-01",
      priority: "Medium",
      budget: 25000,
      requiredSkills: [
        { skill: "Full Stack Development", minProficiency: 8, weight: 0.25 },
        { skill: "React", minProficiency: 8, weight: 0.2 },
        { skill: "Node.js", minProficiency: 7, weight: 0.2 },
        { skill: "MongoDB", minProficiency: 6, weight: 0.15 },
        { skill: "Express", minProficiency: 7, weight: 0.1 },
        { skill: "MERN", minProficiency: 8, weight: 0.1 }
      ],
      constraints: {
        maxCostPerHour: 85,
        preferredLocation: "On-site",
        minExperience: "3 years",
        requiredCapacity: 40
      },
      description: "Full-stack web application with real-time features"
    }
  ];

  // Intelligent matching algorithm
  const intelligentMatching = (projectName, options = {}) => {
    const project = projectData.find(p => p.name.toLowerCase().includes(projectName.toLowerCase()));
    if (!project) return null;

    const availableEmployees = employeeData.filter(emp => emp.availability === "Available");
    const matches = [];

    availableEmployees.forEach(employee => {
      let score = 0;
      let skillMatches = 0;
      let totalSkills = project.requiredSkills.length;
      let constraints = [];

      // Skill matching with proficiency
      project.requiredSkills.forEach(requiredSkill => {
        const employeeProficiency = employee.proficiency[requiredSkill.skill] || 0;
        if (employeeProficiency >= requiredSkill.minProficiency) {
          score += requiredSkill.weight * (employeeProficiency / 10) * 100;
          skillMatches++;
        } else if (employeeProficiency > 0) {
          // Partial match with lower score
          score += requiredSkill.weight * (employeeProficiency / 10) * 50;
        }
      });

      // Capacity matching
      if (employee.capacity >= project.constraints.requiredCapacity) {
        score += 20;
      } else if (employee.capacity >= project.constraints.requiredCapacity * 0.8) {
        score += 10;
        constraints.push("Capacity slightly below requirement");
      } else {
        constraints.push("Insufficient capacity");
      }

      // Cost matching
      if (employee.cost <= project.constraints.maxCostPerHour) {
        score += 15;
      } else {
        constraints.push("Cost exceeds budget");
      }

      // Location matching
      if (employee.location === project.constraints.preferredLocation) {
        score += 10;
      } else if (employee.location === "Hybrid" || project.constraints.preferredLocation === "Hybrid") {
        score += 5;
      }

      // Experience matching
      const employeeExpMonths = parseExperience(employee.experience);
      const requiredExpMonths = parseExperience(project.constraints.minExperience);
      if (employeeExpMonths >= requiredExpMonths) {
        score += 10;
      } else {
        constraints.push("Experience below requirement");
      }

      // Timing consideration (deadline urgency)
      const daysToDeadline = Math.ceil((new Date(project.deadline) - new Date()) / (1000 * 60 * 60 * 24));
      if (daysToDeadline < 30) {
        // Urgent project - prioritize high capacity and experience
        if (employee.capacity >= 40 && employeeExpMonths >= 24) {
          score += 15;
        }
      }

      // Calculate match percentage
      const skillMatchPercentage = (skillMatches / totalSkills) * 100;
      const overallScore = Math.round(score);

      if (skillMatchPercentage >= 60 || overallScore >= 70) {
        matches.push({
          employee,
          score: overallScore,
          skillMatchPercentage: Math.round(skillMatchPercentage),
          skillMatches,
          totalSkills,
          constraints,
          costPerWeek: employee.cost * employee.capacity,
          estimatedProjectCost: employee.cost * employee.capacity * Math.ceil(daysToDeadline / 7),
          matchQuality: overallScore >= 90 ? "Excellent" : overallScore >= 80 ? "Good" : overallScore >= 70 ? "Fair" : "Poor"
        });
      }
    });

    // Sort by score descending
    matches.sort((a, b) => b.score - a.score);

    // Add conflict resolution to top matches
    const enhancedMatches = matches.slice(0, 5).map(match => {
      const conflicts = detectConflicts(project.name, match.employee);
      const conflictResolution = resolveConflicts(project.name, match.employee, conflicts);
      
      return {
        ...match,
        conflicts: conflicts,
        conflictResolution: conflictResolution,
        hasConflicts: conflicts.length > 0,
        conflictSeverity: conflicts.length === 0 ? "None" : 
                         conflicts.length === 1 ? "Low" :
                         conflicts.length === 2 ? "Medium" : "High"
      };
    });

    return {
      project,
      matches: enhancedMatches,
      totalCandidates: availableEmployees.length,
      matchingCriteria: {
        skillProficiency: "Weighted by project requirements",
        capacity: "Must meet or exceed project needs",
        cost: "Within project budget constraints",
        location: "Preferred location matching",
        experience: "Minimum experience requirements",
        timing: "Deadline urgency consideration",
        conflictResolution: "Automatic conflict detection and resolution"
      }
    };
  };

  // Helper function to parse experience strings
  const parseExperience = (experienceStr) => {
    const str = experienceStr.toLowerCase();
    if (str.includes('year')) {
      return parseInt(str) * 12;
    } else if (str.includes('month')) {
      return parseInt(str);
    }
    return 0;
  };

  // Conflict detection and resolution system
  const detectConflicts = (projectName, candidateEmployee) => {
    const conflicts = [];
    const candidateSkills = Object.keys(candidateEmployee.proficiency);
    
    // Find other projects that need the same skills
    projectData.forEach(project => {
      if (project.name !== projectName && project.status === "Active") {
        const requiredSkills = project.requiredSkills.map(s => s.skill);
        const skillOverlap = candidateSkills.filter(skill => requiredSkills.includes(skill));
        
        if (skillOverlap.length > 0) {
          // Check if this project already has this employee or similar skill needs
          const currentTeam = employeeData.filter(emp => emp.availability === project.name);
          const hasSimilarSkills = currentTeam.some(emp => 
            Object.keys(emp.proficiency).some(skill => requiredSkills.includes(skill))
          );
          
          if (!hasSimilarSkills) {
            conflicts.push({
              project: project.name,
              priority: project.priority,
              deadline: project.deadline,
              skillOverlap,
              budget: project.budget,
              teamSize: project.teamSize,
              currentTeamSize: currentTeam.length,
              urgency: calculateDeadlineRisk(project.deadline)
            });
          }
        }
      }
    });
    
    return conflicts;
  };

  // Calculate deadline risk score
  const calculateDeadlineRisk = (deadline) => {
    const daysToDeadline = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    
    if (daysToDeadline < 7) return { level: "Critical", score: 100, days: daysToDeadline };
    if (daysToDeadline < 14) return { level: "High", score: 80, days: daysToDeadline };
    if (daysToDeadline < 30) return { level: "Medium", score: 60, days: daysToDeadline };
    if (daysToDeadline < 60) return { level: "Low", score: 40, days: daysToDeadline };
    return { level: "Very Low", score: 20, days: daysToDeadline };
  };

  // Priority scoring system
  const getPriorityScore = (priority) => {
    const priorityScores = {
      "Critical": 100,
      "High": 80,
      "Medium": 60,
      "Low": 40
    };
    return priorityScores[priority] || 50;
  };

  // Automatic conflict resolution
  const resolveConflicts = (projectName, candidateEmployee, conflicts) => {
    if (conflicts.length === 0) {
      return {
        resolution: "No conflicts detected",
        recommendation: "Proceed with allocation",
        conflicts: []
      };
    }

    const currentProject = projectData.find(p => p.name === projectName);
    const currentProjectScore = getPriorityScore(currentProject.priority);
    const currentProjectRisk = calculateDeadlineRisk(currentProject.deadline);

    // Calculate conflict scores for each competing project
    const conflictScores = conflicts.map(conflict => {
      const priorityScore = getPriorityScore(conflict.priority);
      const riskScore = conflict.urgency.score;
      const teamUrgency = conflict.currentTeamSize < conflict.teamSize ? 20 : 0;
      const budgetWeight = (conflict.budget / 100000) * 10; // Normalize budget impact
      
      const totalScore = priorityScore + riskScore + teamUrgency + budgetWeight;
      
      return {
        ...conflict,
        totalScore,
        priorityScore,
        riskScore,
        teamUrgency,
        budgetWeight
      };
    });

    // Sort conflicts by total score (highest first)
    conflictScores.sort((a, b) => b.totalScore - a.totalScore);

    // Determine resolution strategy
    const highestConflict = conflictScores[0];
    const currentProjectTotalScore = currentProjectScore + currentProjectRisk.score;

    let resolution;
    let recommendation;
    let alternativeSuggestions = [];

    if (currentProjectTotalScore > highestConflict.totalScore) {
      resolution = "Allocate to current project";
      recommendation = `Current project (${projectName}) has higher priority/urgency than competing projects.`;
      
      // Suggest alternatives for competing projects
      alternativeSuggestions = conflictScores.map(conflict => {
        const alternatives = findAlternativeResources(conflict.project, candidateEmployee);
        return {
          project: conflict.project,
          alternatives: alternatives.slice(0, 2),
          reason: `High conflict score: ${conflict.totalScore}`
        };
      });
    } else if (currentProjectTotalScore < highestConflict.totalScore) {
      resolution = "Recommend alternative allocation";
      recommendation = `Project ${highestConflict.project} has higher priority/urgency. Consider alternative resources.`;
      
      // Find alternatives for current project
      const alternatives = findAlternativeResources(projectName, candidateEmployee);
      alternativeSuggestions = [{
        project: projectName,
        alternatives: alternatives.slice(0, 3),
        reason: `Lower priority than ${highestConflict.project}`
      }];
    } else {
      resolution = "Tie - Use fit score tie-breaker";
      recommendation = "Projects have equal priority. Using fit score and skill match quality.";
      
      // Use fit score as tie-breaker
      const currentFitScore = calculateFitScore(candidateEmployee, currentProject);
      const competingFitScores = conflictScores.map(conflict => {
        const project = projectData.find(p => p.name === conflict.project);
        return {
          project: conflict.project,
          fitScore: calculateFitScore(candidateEmployee, project)
        };
      });
      
      const bestFit = competingFitScores.reduce((best, current) => 
        current.fitScore > best.fitScore ? current : best
      );
      
      if (currentFitScore >= bestFit.fitScore) {
        resolution = "Allocate to current project (better fit)";
        recommendation = `Current project has better fit score (${currentFitScore}) than competing projects.`;
      } else {
        resolution = "Recommend alternative allocation (better fit elsewhere)";
        recommendation = `Project ${bestFit.project} has better fit score (${bestFit.fitScore}).`;
      }
    }

    return {
      resolution,
      recommendation,
      conflicts: conflictScores,
      currentProjectScore: currentProjectTotalScore,
      alternativeSuggestions
    };
  };

  // Find alternative resources for a project
  const findAlternativeResources = (projectName, excludeEmployee) => {
    const project = projectData.find(p => p.name === projectName);
    if (!project) return [];

    const availableEmployees = employeeData.filter(emp => 
      emp.availability === "Available" && emp.name !== excludeEmployee.name
    );

    const alternatives = availableEmployees.map(employee => {
      const matchResult = intelligentMatching(projectName);
      const match = matchResult?.matches?.find(m => m.employee.name === employee.name);
      return {
        employee,
        score: match?.score || 0,
        skillMatch: match?.skillMatchPercentage || 0,
        cost: employee.cost,
        capacity: employee.capacity
      };
    }).filter(alt => alt.score > 0);

    return alternatives.sort((a, b) => b.score - a.score);
  };

  // Calculate fit score for tie-breaking
  const calculateFitScore = (employee, project) => {
    let score = 0;
    let skillMatches = 0;
    
    project.requiredSkills.forEach(requiredSkill => {
      const employeeProficiency = employee.proficiency[requiredSkill.skill] || 0;
      if (employeeProficiency >= requiredSkill.minProficiency) {
        score += requiredSkill.weight * (employeeProficiency / 10) * 100;
        skillMatches++;
      }
    });
    
    // Add bonus for perfect skill matches
    if (skillMatches === project.requiredSkills.length) {
      score += 20;
    }
    
    // Add capacity and cost bonuses
    if (employee.capacity >= project.constraints.requiredCapacity) {
      score += 10;
    }
    if (employee.cost <= project.constraints.maxCostPerHour) {
      score += 10;
    }
    
    return Math.round(score);
  };

  const getFallbackResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Available employees
    const availableEmployees = employeeData.filter(emp => emp.availability === "Available");
    
    // CV/Computer Vision engineers
    const cvEngineers = employeeData.filter(emp => 
      emp.skills.toLowerCase().includes('computer vision') || 
      emp.skills.toLowerCase().includes('cv') ||
      emp.skills.toLowerCase().includes('deep learning')
    );
    
    // Developers
    const developers = employeeData.filter(emp => 
      emp.role === "Senior" || emp.role === "Lead" || 
      emp.skills.toLowerCase().includes('python') || 
      emp.skills.toLowerCase().includes('mern') ||
      emp.skills.toLowerCase().includes('full stack')
    );
    
    // Machine Learning experts
    const mlExperts = employeeData.filter(emp => 
      emp.skills.toLowerCase().includes('machine learning') || 
      emp.skills.toLowerCase().includes('ai') ||
      emp.skills.toLowerCase().includes('python')
    );
    
    // Cybersecurity experts
    const cyberExperts = employeeData.filter(emp => 
      emp.skills.toLowerCase().includes('cybersecurity') || 
      emp.skills.toLowerCase().includes('networking')
    );

    if (message.includes('allocate') && message.includes('cv') && message.includes('project alpha')) {
      const availableCV = cvEngineers.filter(emp => emp.availability === "Available");
      if (availableCV.length >= 2) {
        return {
          text: `I can help you allocate CV engineers to Project Alpha! Here are my recommendations:

**Available CV Engineers:**
• ${availableCV[0].name} - ${availableCV[0].role} - Skills: ${availableCV[0].skills}
• ${availableCV[1].name} - ${availableCV[1].role} - Skills: ${availableCV[1].skills}

**Recommendation:** Both ${availableCV[0].name} and ${availableCV[1].name} have strong Computer Vision and Deep Learning skills, making them perfect for Project Alpha. They are currently available and can start immediately.`,
          actions: [
            {
              type: 'allocate',
              label: '🚀 Allocate to Project Alpha',
              action: 'navigate_to_allocation',
              data: {
                employees: [availableCV[0].name, availableCV[1].name],
                project: 'Project Alpha',
                skills: 'Computer Vision, Deep Learning'
              }
            },
            {
              type: 'view_details',
              label: '📋 View Project Details',
              action: 'navigate_to_allocation'
            }
          ]
        };
      } else {
        return `I found ${availableCV.length} available CV engineer(s). Currently available: ${availableCV.map(emp => emp.name).join(', ') || 'None'}. You may need to reassign someone from another project or wait for availability.`;
      }
    }
    
    if (message.includes('available') && message.includes('developer')) {
      const availableDevs = developers.filter(emp => emp.availability === "Available");
      return {
        text: `Here are the available developers:

**Available Developers (${availableDevs.length}):**
${availableDevs.map(emp => `• ${emp.name} - ${emp.role} - Skills: ${emp.skills}`).join('\n')}

**Currently Assigned Developers:**
${developers.filter(emp => emp.availability !== "Available").map(emp => `• ${emp.name} - Assigned to: ${emp.availability}`).join('\n')}`,
        actions: [
          {
            type: 'allocate',
            label: '📊 Go to Allocation Manager',
            action: 'navigate_to_allocation'
          },
          {
            type: 'suggest',
            label: '💡 Get Allocation Suggestions',
            action: 'suggest_allocations',
            data: { availableDevs }
          }
        ]
      };
    }
    
    if (message.includes('machine learning') || message.includes('ml')) {
      return `Here are the best candidates for machine learning projects:

**Top ML Candidates:**
${mlExperts.map(emp => `• ${emp.name} - ${emp.role} - Skills: ${emp.skills} - Status: ${emp.availability}`).join('\n')}

**Recommendation:** ${mlExperts[0]?.name || 'No ML experts found'} would be ideal for ML projects due to their strong Python and AI skills.`;
    }
    
    if (message.includes('cybersecurity') || message.includes('security')) {
      return `Here are the cybersecurity experts available:

**Cybersecurity Specialists:**
${cyberExperts.map(emp => `• ${emp.name} - ${emp.role} - Skills: ${emp.skills} - Status: ${emp.availability}`).join('\n')}

**Recommendation:** ${cyberExperts[0]?.name || 'No cybersecurity experts found'} has strong networking and cybersecurity skills.`;
    }
    
    if (message.includes('team composition') || message.includes('current team')) {
      return `Here's the current team composition across all projects:

**Project Allocations:**
${projectData.map(proj => {
        const teamMembers = employeeData.filter(emp => emp.availability === proj.name);
        return `• ${proj.name}: ${teamMembers.length} members (${teamMembers.map(m => m.name).join(', ') || 'No members assigned'})`;
      }).join('\n')}

**Available Resources:** ${availableEmployees.length} employees ready for new assignments.`;
    }
    
    
    // Direct allocation commands (add/assign/allocate specific person to project)
    if ((message.includes('add') || message.includes('assign') || message.includes('allocate')) && 
        (message.includes('to project') || (message.includes('to') && message.includes('project')))) {
      
      // Extract employee name and project from the message
      const words = message.toLowerCase().split(' ');
      let employeeName = '';
      let projectName = '';
      
      // Find employee name (usually after "add" or "assign")
      const addIndex = words.findIndex(word => word === 'add' || word === 'assign' || word === 'allocate');
      if (addIndex !== -1) {
        // Get the next 2-3 words as potential employee name
        const nameWords = words.slice(addIndex + 1);
        const toIndex = nameWords.findIndex(word => word === 'to');
        if (toIndex !== -1) {
          employeeName = nameWords.slice(0, toIndex).join(' ').replace(/[^a-zA-Z\s]/g, '');
        }
      }
      
      // Find project name (usually after "to project" or "to")
      const toIndex = words.findIndex(word => word === 'to');
      if (toIndex !== -1) {
        const projectWords = words.slice(toIndex + 1);
        projectName = projectWords.join(' ').replace(/[^a-zA-Z\s]/g, '');
      }
      
      // Find the employee in our data
      const employee = employeeData.find(emp => 
        emp.name.toLowerCase().includes(employeeName.toLowerCase()) ||
        employeeName.toLowerCase().includes(emp.name.toLowerCase())
      );
      
      // Find the project in our data
      const project = projectData.find(proj => 
        proj.name.toLowerCase().includes(projectName.toLowerCase()) ||
        projectName.toLowerCase().includes(proj.name.toLowerCase())
      );
      
      if (employee && project) {
        return {
          text: `I'll help you allocate ${employee.name} to ${project.name}!

**Employee Details:**
• Name: ${employee.name}
• Role: ${employee.role}
• Skills: ${employee.skills}
• Current Status: ${employee.availability}

**Project Details:**
• Project: ${project.name}
• Status: ${project.status}
• Current Team Size: ${project.teamSize}
• Deadline: ${project.deadline}

**Allocation Summary:**
Moving ${employee.name} from "${employee.availability}" to "${project.name}"`,
          actions: [
            {
              type: 'allocate',
              label: `🚀 Allocate ${employee.name} to ${project.name}`,
              action: 'navigate_to_allocation',
              data: {
                employees: [employee.name],
                project: project.name,
                skills: employee.skills,
                role: employee.role,
                action: 'allocate_employee'
              }
            },
            {
              type: 'view_details',
              label: '📋 View Project Details',
              action: 'navigate_to_allocation'
            }
          ]
        };
      } else if (!employee) {
        return {
          text: `I couldn't find an employee matching "${employeeName}". Here are the available employees:

**Available Employees:**
${employeeData.map(emp => `• ${emp.name} - ${emp.role} - Skills: ${emp.skills}`).join('\n')}

Please try again with the correct employee name.`,
          actions: [
            {
              type: 'allocate',
              label: '📊 Go to Allocation Manager',
              action: 'navigate_to_allocation'
            }
          ]
        };
      } else if (!project) {
        return {
          text: `I couldn't find a project matching "${projectName}". Here are the available projects:

**Available Projects:**
${projectData.map(proj => `• ${proj.name} - Status: ${proj.status} - Team Size: ${proj.teamSize}`).join('\n')}

Please try again with the correct project name.`,
          actions: [
            {
              type: 'allocate',
              label: '📊 Go to Allocation Manager',
              action: 'navigate_to_allocation'
            }
          ]
        };
      }
    }

    // Remove/Unassign commands
    if ((message.includes('remove') || message.includes('unassign') || message.includes('delete')) && 
        (message.includes('from project') || message.includes('from'))) {
      
      const words = message.toLowerCase().split(' ');
      let employeeName = '';
      let projectName = '';
      
      // Find employee name (usually after "remove" or "unassign")
      const removeIndex = words.findIndex(word => word === 'remove' || word === 'unassign' || word === 'delete');
      if (removeIndex !== -1) {
        const nameWords = words.slice(removeIndex + 1);
        const fromIndex = nameWords.findIndex(word => word === 'from');
        if (fromIndex !== -1) {
          employeeName = nameWords.slice(0, fromIndex).join(' ').replace(/[^a-zA-Z\s]/g, '');
        }
      }
      
      // Find project name (usually after "from project" or "from")
      const fromIndex = words.findIndex(word => word === 'from');
      if (fromIndex !== -1) {
        const projectWords = words.slice(fromIndex + 1);
        projectName = projectWords.join(' ').replace(/[^a-zA-Z\s]/g, '');
      }
      
      const employee = employeeData.find(emp => 
        emp.name.toLowerCase().includes(employeeName.toLowerCase()) ||
        employeeName.toLowerCase().includes(emp.name.toLowerCase())
      );
      
      const project = projectData.find(proj => 
        proj.name.toLowerCase().includes(projectName.toLowerCase()) ||
        projectName.toLowerCase().includes(proj.name.toLowerCase())
      );
      
      if (employee && project) {
        return {
          text: `I'll help you remove ${employee.name} from ${project.name}!

**Current Assignment:**
• Employee: ${employee.name}
• Currently assigned to: ${employee.availability}
• Role: ${employee.role}
• Skills: ${employee.skills}

**Project Details:**
• Project: ${project.name}
• Status: ${project.status}
• Current Team Size: ${project.teamSize}

**Removal Summary:**
Removing ${employee.name} from "${project.name}" and making them available for other projects.`,
          actions: [
            {
              type: 'remove',
              label: `🗑️ Remove ${employee.name} from ${project.name}`,
              action: 'navigate_to_allocation',
              data: {
                employees: [employee.name],
                project: project.name,
                action: 'remove_employee'
              }
            },
            {
              type: 'reassign',
              label: `🔄 Reassign ${employee.name}`,
              action: 'navigate_to_allocation',
              data: {
                employees: [employee.name],
                action: 'reassign_employee'
              }
            }
          ]
        };
      }
    }

    // Reassign commands
    if (message.includes('reassign') && message.includes('to')) {
      const words = message.toLowerCase().split(' ');
      let employeeName = '';
      let projectName = '';
      
      const reassignIndex = words.findIndex(word => word === 'reassign');
      if (reassignIndex !== -1) {
        const nameWords = words.slice(reassignIndex + 1);
        const toIndex = nameWords.findIndex(word => word === 'to');
        if (toIndex !== -1) {
          employeeName = nameWords.slice(0, toIndex).join(' ').replace(/[^a-zA-Z\s]/g, '');
          projectName = nameWords.slice(toIndex + 1).join(' ').replace(/[^a-zA-Z\s]/g, '');
        }
      }
      
      const employee = employeeData.find(emp => 
        emp.name.toLowerCase().includes(employeeName.toLowerCase()) ||
        employeeName.toLowerCase().includes(emp.name.toLowerCase())
      );
      
      const project = projectData.find(proj => 
        proj.name.toLowerCase().includes(projectName.toLowerCase()) ||
        projectName.toLowerCase().includes(proj.name.toLowerCase())
      );
      
      if (employee && project) {
        return {
          text: `I'll help you reassign ${employee.name} to ${project.name}!

**Current Assignment:**
• Employee: ${employee.name}
• Currently assigned to: ${employee.availability}
• Role: ${employee.role}
• Skills: ${employee.skills}

**New Assignment:**
• Project: ${project.name}
• Status: ${project.status}
• Current Team Size: ${project.teamSize}
• Deadline: ${project.deadline}

**Reassignment Summary:**
Moving ${employee.name} from "${employee.availability}" to "${project.name}"`,
          actions: [
            {
              type: 'reassign',
              label: `🔄 Reassign ${employee.name} to ${project.name}`,
              action: 'navigate_to_allocation',
              data: {
                employees: [employee.name],
                project: project.name,
                skills: employee.skills,
                role: employee.role,
                action: 'reassign_employee'
              }
            },
            {
              type: 'view_details',
              label: '📋 View Project Details',
              action: 'navigate_to_allocation'
            }
          ]
        };
      }
    }

    // Conflict resolution requests
    if (message.includes('conflict') || message.includes('competing') || message.includes('resolve')) {
      const projectMatch = projectData.find(proj => 
        message.toLowerCase().includes(proj.name.toLowerCase().split(' ')[1].toLowerCase())
      );
      
      if (projectMatch) {
        const availableEmployees = employeeData.filter(emp => emp.availability === "Available");
        const conflicts = [];
        
        // Find all potential conflicts for this project
        availableEmployees.forEach(employee => {
          const employeeConflicts = detectConflicts(projectMatch.name, employee);
          if (employeeConflicts.length > 0) {
            conflicts.push({
              employee,
              conflicts: employeeConflicts,
              resolution: resolveConflicts(projectMatch.name, employee, employeeConflicts)
            });
          }
        });
        
        if (conflicts.length > 0) {
          return {
            text: `🔥 **Conflict Analysis for ${projectMatch.name}**

**Project Details:**
• Priority: ${projectMatch.priority}
• Budget: $${projectMatch.budget.toLocaleString()}
• Deadline: ${projectMatch.deadline}
• Required Skills: ${projectMatch.requiredSkills.map(s => `${s.skill} (${s.minProficiency}+)`).join(', ')}

**Detected Conflicts (${conflicts.length}):**
${conflicts.slice(0, 3).map((conflict, idx) => `
**${idx + 1}. ${conflict.employee.name}** - ${conflict.conflicts.length} competing projects
• Resolution: ${conflict.resolution.resolution}
• Recommendation: ${conflict.resolution.recommendation}
• Competing Projects: ${conflict.conflicts.map(c => `${c.project} (${c.priority}, ${c.urgency.level} risk)`).join(', ')}
`).join('')}

**Conflict Resolution Strategy:**
• Priority-based allocation (Critical > High > Medium > Low)
• Deadline risk assessment (Critical > High > Medium > Low)
• Fit score tie-breaker for equal priority
• Alternative resource suggestions for competing projects`,
            actions: [
              {
                type: 'resolve_conflicts',
                label: '🔧 Resolve All Conflicts',
                action: 'navigate_to_allocation',
                data: {
                  action: 'resolve_conflicts',
                  project: projectMatch.name,
                  conflicts: conflicts
                }
              },
              {
                type: 'view_alternatives',
                label: '🔄 View Alternative Resources',
                action: 'navigate_to_allocation',
                data: {
                  action: 'view_alternatives',
                  project: projectMatch.name
                }
              }
            ]
          };
        } else {
          return {
            text: `✅ **No Conflicts Detected for ${projectMatch.name}**

**Project Details:**
• Priority: ${projectMatch.priority}
• Budget: $${projectMatch.budget.toLocaleString()}
• Deadline: ${projectMatch.deadline}

**Status:** No competing projects found for available resources. Safe to proceed with allocation.`,
            actions: [
              {
                type: 'proceed_allocation',
                label: '✅ Proceed with Allocation',
                action: 'navigate_to_allocation',
                data: {
                  action: 'proceed_allocation',
                  project: projectMatch.name
                }
              }
            ]
          };
        }
      }
    }

    // Intelligent matching requests
    if (message.includes('match') || message.includes('best fit') || message.includes('recommend')) {
      const projectMatch = projectData.find(proj => 
        message.toLowerCase().includes(proj.name.toLowerCase().split(' ')[1].toLowerCase())
      );
      
      if (projectMatch) {
        const matchingResult = intelligentMatching(projectMatch.name);
        if (matchingResult && matchingResult.matches.length > 0) {
          return {
            text: `🎯 **Intelligent Matching Results for ${matchingResult.project.name}**

**Project Requirements:**
• Priority: ${matchingResult.project.priority}
• Budget: $${matchingResult.project.budget.toLocaleString()}
• Deadline: ${matchingResult.project.deadline}
• Required Skills: ${matchingResult.project.requiredSkills.map(s => `${s.skill} (${s.minProficiency}+)`).join(', ')}

**Top Matches (${matchingResult.matches.length}):**
${matchingResult.matches.slice(0, 3).map((match, idx) => `
**${idx + 1}. ${match.employee.name}** - ${match.matchQuality} Match (${match.score}/100)
• Skills Match: ${match.skillMatchPercentage}% (${match.skillMatches}/${match.totalSkills})
• Cost: $${match.employee.cost}/hr • Capacity: ${match.employee.capacity}hrs/week
• Experience: ${match.employee.experience} • Location: ${match.employee.location}
• Estimated Project Cost: $${match.estimatedProjectCost.toLocaleString()}
${match.constraints.length > 0 ? `• ⚠️ Constraints: ${match.constraints.join(', ')}` : ''}
${match.hasConflicts ? `• 🔥 Conflict Severity: ${match.conflictSeverity} (${match.conflicts.length} competing projects)` : '• ✅ No conflicts detected'}
${match.hasConflicts ? `• 🎯 Resolution: ${match.conflictResolution.resolution}` : ''}
`).join('')}

**Matching Criteria Used:**
• Skill Proficiency (weighted by project requirements)
• Capacity & Availability
• Cost within budget
• Location preferences
• Experience requirements
• Deadline urgency`,
            actions: [
              ...matchingResult.matches.slice(0, 2).map((match, idx) => ({
                type: 'allocate',
                label: `🚀 Allocate ${match.employee.name} (${match.score}/100)`,
                action: 'navigate_to_allocation',
                data: {
                  action: 'allocate_employee',
                  employees: [match.employee.name],
                  project: matchingResult.project.name,
                  skills: Object.keys(match.employee.proficiency).join(', '),
                  role: match.employee.role,
                  matchScore: match.score,
                  estimatedCost: match.estimatedProjectCost
                }
              })),
              {
                type: 'view_all',
                label: '📋 View All Matches',
                action: 'navigate_to_allocation',
                data: { 
                  action: 'view_matches',
                  project: matchingResult.project.name,
                  matches: matchingResult.matches
                }
              }
            ]
          };
        } else {
          return {
            text: `❌ **No suitable matches found for ${projectMatch.name}**

**Project Requirements:**
• Required Skills: ${projectMatch.requiredSkills.map(s => `${s.skill} (${s.minProficiency}+)`).join(', ')}
• Max Cost: $${projectMatch.constraints.maxCostPerHour}/hr
• Min Experience: ${projectMatch.constraints.minExperience}
• Required Capacity: ${projectMatch.constraints.requiredCapacity}hrs/week

**Available Candidates (${availableEmployees.length}):**
${availableEmployees.map(emp => `• ${emp.name} - ${emp.role} - $${emp.cost}/hr - ${emp.capacity}hrs/week`).join('\n')}

**Suggestions:**
• Consider relaxing skill requirements
• Increase budget constraints
• Look for external candidates
• Reassign from other projects`,
            actions: [
              {
                type: 'adjust_requirements',
                label: '⚙️ Adjust Project Requirements',
                action: 'navigate_to_allocation',
                data: { 
                  action: 'adjust_requirements',
                  project: projectMatch.name
                }
              },
              {
                type: 'view_available',
                label: '👥 View All Available',
                action: 'navigate_to_allocation',
                data: { showAvailable: true }
              }
            ]
          };
        }
      }
    }

    // General "allocate" requests
    if (message.includes('allocate') && !message.includes('to') && !message.includes('from')) {
      const availableEmployees = employeeData.filter(emp => emp.availability === "Available");
      const projects = projectData.filter(proj => proj.status === "Active");
      
      return {
        text: `I can help you with intelligent allocation! Here are your options:

**Available Resources (${availableEmployees.length}):**
${availableEmployees.slice(0, 3).map(emp => `• ${emp.name} - ${emp.role} - $${emp.cost}/hr - ${emp.capacity}hrs/week`).join('\n')}
${availableEmployees.length > 3 ? `... and ${availableEmployees.length - 3} more available` : ''}

**Active Projects (${projects.length}):**
${projects.map(proj => `• ${proj.name} - $${proj.budget.toLocaleString()} - ${proj.priority} Priority - ${proj.deadline}`).join('\n')}

**Intelligent Matching Options:**
• Say "Match best candidates for [Project Name]"
• Say "Find best fit for [Project Name]"
• Say "Recommend team for [Project Name]"
• Or use the buttons below for quick actions`,
        actions: [
          {
            type: 'intelligent_match',
            label: '🎯 Intelligent Matching',
            action: 'navigate_to_allocation',
            data: { 
              action: 'intelligent_matching',
              message: 'Open intelligent matching interface'
            }
          },
          {
            type: 'view_available',
            label: '👥 View All Available',
            action: 'navigate_to_allocation',
            data: { showAvailable: true }
          }
        ]
      };
    }

    // General allocation requests
    if (message.includes('allocate') && (message.includes('project') || message.includes('team'))) {
      const availableEmployees = employeeData.filter(emp => emp.availability === "Available");
      const projects = projectData.filter(proj => proj.status === "Active");
      
      return {
        text: `I can help you allocate resources to projects! Here's what I found:

**Available Resources (${availableEmployees.length}):**
${availableEmployees.slice(0, 5).map(emp => `• ${emp.name} - ${emp.role} - Skills: ${emp.skills}`).join('\n')}
${availableEmployees.length > 5 ? `... and ${availableEmployees.length - 5} more` : ''}

**Active Projects:**
${projects.map(proj => `• ${proj.name} - Team Size: ${proj.teamSize} - Deadline: ${proj.deadline}`).join('\n')}

**Quick Allocation Options:**`,
        actions: [
          {
            type: 'allocate',
            label: '🚀 Start Allocation Process',
            action: 'navigate_to_allocation',
            data: { 
              availableEmployees: availableEmployees.map(emp => emp.name),
              projects: projects.map(proj => proj.name)
            }
          },
          {
            type: 'auto_allocate',
            label: '🤖 Auto-Allocate by Skills',
            action: 'navigate_to_allocation',
            data: { autoAllocate: true }
          },
          {
            type: 'view_projects',
            label: '📋 View All Projects',
            action: 'navigate_to_allocation'
          }
        ]
      };
    }
    
    // Default response with allocation options
    return {
      text: `I understand you're asking about: "${userMessage}"

Here's what I can help you with:
• **Direct Allocations** - "Add Simran Kaur to Project Delta"
• **Project Allocations** - "Allocate 2 CV engineers to Project Alpha"
• **Resource Availability** - "Show me available developers"
• **Team Composition** - "What's the current team for Project Beta?"
• **Skill Matching** - "Find Python developers"
• **Optimization** - "How can I improve resource allocation?"

**Quick Stats:**
• Available Employees: ${availableEmployees.length}
• Active Projects: ${projectData.length}
• Total Team Members: ${employeeData.length}`,
      actions: [
        {
          type: 'allocate',
          label: '📊 Go to Allocation Manager',
          action: 'navigate_to_allocation',
          data: { 
            action: 'general_allocation',
            message: 'Navigate to allocation manager'
          }
        },
        {
          type: 'view_available',
          label: '👥 View Available Employees',
          action: 'navigate_to_allocation',
          data: { 
            action: 'view_available',
            showAvailable: true,
            message: 'View available employees'
          }
        },
        {
          type: 'view_projects',
          label: '📋 View All Projects',
          action: 'navigate_to_allocation',
          data: { 
            action: 'view_projects',
            showProjects: true,
            message: 'View all projects'
          }
        }
      ]
    };
  };

  const handleAction = (action) => {
    console.log('AIQuery: Handling action:', action);
    switch (action.action) {
      case 'navigate_to_allocation':
        // Store allocation data in localStorage for the allocation page
        if (action.data) {
          console.log('AIQuery: Storing AI allocation data:', action.data);
          localStorage.setItem('aiAllocationData', JSON.stringify(action.data));
        }
        // Navigate to Upload Data page with allocation tab
        console.log('AIQuery: Navigating to upload-data page');
        navigate('/upload-data', { state: { activeTab: 'allocation' } });
        break;
      case 'suggest_allocations':
        // Handle suggestion logic
        console.log('Suggesting allocations:', action.data);
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  const callGeminiAPI = async (userMessage) => {
    // First try the fallback response for better reliability
    try {
      const fallbackResponse = getFallbackResponse(userMessage);
      return fallbackResponse;
    } catch (error) {
      console.error('Error in fallback response:', error);
    }

    // If fallback fails, try Gemini API as backup
    const API_KEY = "AIzaSyCRQMCzsU1PdmGuZ8MMZFdSGRzbzhQXlLU";
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

    const context = `
    You are an AI assistant for a talent management system with intelligent matching capabilities. Here's the current context:

    EMPLOYEES (with proficiency, capacity, and cost):
    ${employeeData.map(emp => `${emp.name} - ${emp.role} - Skills: ${emp.skills} - Proficiency: ${JSON.stringify(emp.proficiency)} - Capacity: ${emp.capacity}hrs/week - Cost: $${emp.cost}/hr - Experience: ${emp.experience} - Location: ${emp.location} - Current Assignment: ${emp.availability}`).join('\n')}

    PROJECTS (with detailed requirements):
    ${projectData.map(proj => `${proj.name} - Status: ${proj.status} - Priority: ${proj.priority} - Budget: $${proj.budget} - Team Size: ${proj.teamSize} - Deadline: ${proj.deadline} - Required Skills: ${proj.requiredSkills.map(s => `${s.skill}(${s.minProficiency}+)`).join(', ')} - Constraints: Max Cost: $${proj.constraints.maxCostPerHour}/hr, Min Experience: ${proj.constraints.minExperience}, Required Capacity: ${proj.constraints.requiredCapacity}hrs/week, Preferred Location: ${proj.constraints.preferredLocation}`).join('\n')}

    INTELLIGENT MATCHING CAPABILITIES:
    - Skill proficiency matching with weighted scoring
    - Capacity and availability analysis
    - Cost optimization within budget constraints
    - Location preference matching
    - Experience requirement validation
    - Deadline urgency consideration
    - Multi-criteria scoring system (0-100)
    - Automatic conflict detection and resolution

    CONFLICT RESOLUTION SYSTEM:
    - Priority-based allocation (Critical > High > Medium > Low)
    - Deadline risk assessment (Critical > High > Medium > Low)
    - Fit score tie-breaker for equal priority projects
    - Alternative resource suggestions for competing projects
    - Real-time conflict detection across all active projects
    - Automatic resolution recommendations with detailed reasoning

    You can help with:
    1. Intelligent resource-to-project matching
    2. Skill proficiency analysis
    3. Cost analysis and budget management
    4. Capacity planning and timeline analysis
    5. Team composition analysis
    6. Budget constraint analysis
    7. Location and experience matching
    8. Conflict detection and resolution
    9. Competing project analysis
    10. Alternative resource recommendations

    User Query: ${userMessage}

    Please provide a helpful, actionable response based on the current data. If the user asks for matching or allocations, use the intelligent matching criteria and provide detailed scoring explanations.
    `;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: context
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`API request failed: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      
      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        console.error('Unexpected API response structure:', data);
        return getFallbackResponse(userMessage);
      }

      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      return getFallbackResponse(userMessage);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const aiResponse = await callGeminiAPI(inputMessage);
      
      const aiMessage = {
        id: Date.now() + 1,
        type: "ai",
        content: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        type: "ai",
        content: "I apologize, but I encountered an error processing your request. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestedQueries = [
    "Match best candidates for Project Alpha",
    "Find best fit for Project Gamma",
    "Check conflicts for Project Beta",
    "Resolve competing projects for Project Delta",
    "Recommend team for Project Beta",
    "Add Simran Kaur to Project Delta",
    "Remove Vikram Joshi from Project Alpha",
    "Reassign Neha Rao to Project Beta",
    "Allocate 2 CV engineers to Project Alpha",
    "Show me available developers",
    "Who are the best candidates for machine learning?",
    "What's the current team composition?"
  ];

  // Test function to manually trigger navigation
  const testNavigation = () => {
    const testData = {
      action: 'general_allocation',
      message: 'Test navigation from AI Query'
    };
    console.log('AIQuery: Manual test - storing data:', testData);
    localStorage.setItem('aiAllocationData', JSON.stringify(testData));
    console.log('AIQuery: Manual test - navigating to upload-data');
    navigate('/upload-data', { state: { activeTab: 'allocation' } });
  };

  return (
    <div style={{ 
      padding: "20px", 
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#000000",
      color: "#FFFFFF",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column"
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: "#1A1A1A",
        border: "1px solid #333333",
        borderRadius: "8px",
        padding: "20px",
        marginBottom: "20px"
      }}>
        <h2 style={{ 
          margin: "0 0 10px 0", 
          color: "#3b82f6",
          display: "flex",
          alignItems: "center"
        }}>
        <FontAwesomeIcon icon={faRobot} style={{ marginRight: "10px" }} />
          AI Talent Management Assistant
      </h2>
        <p style={{ color: "#9ca3af", margin: "0" }}>
          Ask me anything about project allocation, resource planning, or team management using natural language.
        </p>
        <button
          onClick={testNavigation}
          style={{
            marginTop: "10px",
            padding: "8px 16px",
            backgroundColor: "#22c55e",
            color: "#FFFFFF",
            border: "1px solid #22c55e",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: "bold"
          }}
        >
          🧪 Test Navigation to Upload Data
        </button>
      </div>

      <div style={{ display: "flex", flex: 1, gap: "20px" }}>
        {/* Chat Interface */}
        <div style={{ 
          flex: 2,
          display: "flex",
          flexDirection: "column"
        }}>
          {/* Messages */}
          <div style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #333333",
            borderRadius: "8px",
            padding: "20px",
            flex: 1,
            overflowY: "auto",
            maxHeight: "500px",
            marginBottom: "20px"
          }}>
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  marginBottom: "15px",
                  display: "flex",
                  justifyContent: message.type === "user" ? "flex-end" : "flex-start"
                }}
              >
                <div style={{
                  maxWidth: "70%",
                  padding: "12px 16px",
                  borderRadius: "18px",
                  backgroundColor: message.type === "user" ? "#3b82f6" : "#2A2A2A",
                  color: "#FFFFFF",
                  border: message.type === "ai" ? "1px solid #333333" : "none",
                  wordWrap: "break-word"
                }}>
                  <div style={{ fontSize: "14px", lineHeight: "1.4" }}>
                    {typeof message.content === 'object' ? message.content.text : message.content}
                  </div>
                  
                  {/* Action Buttons */}
                  {message.type === "ai" && typeof message.content === 'object' && message.content.actions && (
                    <div style={{ marginTop: "10px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {message.content.actions.map((action, index) => (
                        <button
                          key={index}
                          onClick={() => handleAction(action)}
                          style={{
                            padding: "6px 12px",
                            backgroundColor: "#3b82f6",
                            color: "#FFFFFF",
                            border: "1px solid #3b82f6",
                            borderRadius: "6px",
                            fontSize: "12px",
                            cursor: "pointer",
                            transition: "all 0.2s ease"
                          }}
                          onMouseOver={(e) => {
                            e.target.style.backgroundColor = "#2563eb";
                            e.target.style.borderColor = "#2563eb";
                          }}
                          onMouseOut={(e) => {
                            e.target.style.backgroundColor = "#3b82f6";
                            e.target.style.borderColor = "#3b82f6";
                          }}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  <div style={{ 
                    fontSize: "11px", 
                    color: "#9ca3af", 
                    marginTop: "5px",
                    textAlign: "right"
                  }}>
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div style={{
                display: "flex",
                justifyContent: "flex-start",
                marginBottom: "15px"
              }}>
                <div style={{
                  padding: "12px 16px",
                  borderRadius: "18px",
                  backgroundColor: "#2A2A2A",
                  border: "1px solid #333333",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center"
                }}>
                  <FontAwesomeIcon icon={faSpinner} spin style={{ marginRight: "8px" }} />
                  AI is thinking...
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #333333",
            borderRadius: "8px",
            padding: "20px"
          }}>
            <div style={{ display: "flex", gap: "10px" }}>
      <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about project allocation, resource planning, or team management..."
                style={{
                  flex: 1,
                  padding: "12px",
                  backgroundColor: "#000000",
                  border: "1px solid #333333",
                  borderRadius: "6px",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  resize: "vertical",
                  minHeight: "60px",
                  fontFamily: "inherit"
                }}
                rows={2}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                style={{
                  backgroundColor: inputMessage.trim() && !isLoading ? "#3b82f6" : "#666666",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "6px",
                  padding: "12px 20px",
                  cursor: inputMessage.trim() && !isLoading ? "pointer" : "not-allowed",
                  fontSize: "14px",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "background-color 0.2s ease"
                }}
              >
                <FontAwesomeIcon icon={isLoading ? faSpinner : faPaperPlane} spin={isLoading} />
                {isLoading ? "Sending..." : "Send"}
              </button>
            </div>
          </div>
        </div>

        {/* Suggested Queries */}
        <div style={{ flex: 1 }}>
          <div style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #333333",
            borderRadius: "8px",
            padding: "20px"
          }}>
            <h3 style={{ 
              margin: "0 0 15px 0", 
              color: "#22c55e",
              fontSize: "16px"
            }}>
              💡 Suggested Queries
            </h3>
            <p style={{ 
              color: "#9ca3af", 
              fontSize: "14px", 
              marginBottom: "15px" 
            }}>
              Click on any suggestion to get started:
            </p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {suggestedQueries.map((query, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(query)}
                  style={{
                    backgroundColor: "#000000",
                    border: "1px solid #333333",
                    borderRadius: "6px",
                    padding: "10px 12px",
                    color: "#FFFFFF",
                    fontSize: "13px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    lineHeight: "1.3"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = "#2A2A2A";
                    e.target.style.borderColor = "#3b82f6";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = "#000000";
                    e.target.style.borderColor = "#333333";
                  }}
                >
                  {query}
                </button>
              ))}
            </div>
          </div>

          {/* Context Info */}
          <div style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #333333",
            borderRadius: "8px",
            padding: "20px",
            marginTop: "20px"
          }}>
            <h3 style={{ 
              margin: "0 0 15px 0", 
              color: "#f97316",
              fontSize: "16px"
            }}>
              📊 Current Context
            </h3>
            <div style={{ fontSize: "13px", color: "#9ca3af" }}>
              <div style={{ marginBottom: "10px" }}>
                <strong style={{ color: "#FFFFFF" }}>Employees:</strong> {employeeData.length} total
              </div>
              <div style={{ marginBottom: "10px" }}>
                <strong style={{ color: "#FFFFFF" }}>Projects:</strong> {projectData.length} active
              </div>
              <div style={{ marginBottom: "10px" }}>
                <strong style={{ color: "#FFFFFF" }}>Available:</strong> {employeeData.filter(emp => emp.availability === "Available").length} resources
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIQuery;
