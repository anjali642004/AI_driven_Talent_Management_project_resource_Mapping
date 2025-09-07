import React, { useState } from "react";

const employees = [
  {
    "Name": "Krishna Sinha",
    "Role": "Intern",
    "Skills": "Business Analysis; Requirements",
    "Proficiency": "Expert",
    "Experience": 10,
    "Capacity": 20,
    "CurrentCommitments": "Project Beta",
    "AvailabilityFrom": "2025-09-20",
    "AvailabilityTo": "2025-11-16",
    "Location": "Chennai"
  },
  {
    "Name": "Neha Rao",
    "Role": "Intern",
    "Skills": "Computer Vision; Deep Learning",
    "Proficiency": "Expert",
    "Experience": 0,
    "Capacity": 30,
    "CurrentCommitments": "Project Gamma",
    "AvailabilityFrom": "2025-09-09",
    "AvailabilityTo": "2025-09-14",
    "Location": "Bangalore"
  },
  {
    "Name": "Aanya Khan",
    "Role": "Senior",
    "Skills": "Python; AI; Machine Learning",
    "Proficiency": "Beginner",
    "Experience": 6,
    "Capacity": 30,
    "CurrentCommitments": "Project Delta",
    "AvailabilityFrom": "2025-09-17",
    "AvailabilityTo": "2025-11-01",
    "Location": "Pune"
  },
  {
    "Name": "Ravi Verma",
    "Role": "Intern",
    "Skills": "Cybersecurity; Networking",
    "Proficiency": "Intermediate",
    "Experience": 1,
    "Capacity": 25,
    "CurrentCommitments": "Project Epsilon",
    "AvailabilityFrom": "2025-09-10",
    "AvailabilityTo": "2025-10-15",
    "Location": "Hyderabad"
  },
  {
    "Name": "Simran Kaur",
    "Role": "Manager",
    "Skills": "Project Management; Agile",
    "Proficiency": "Expert",
    "Experience": 12,
    "Capacity": 40,
    "CurrentCommitments": "Project Alpha",
    "AvailabilityFrom": "2025-09-15",
    "AvailabilityTo": "2026-01-01",
    "Location": "Delhi"
  },
  {
    "Name": "Aditya Mehta",
    "Role": "Lead",
    "Skills": "Cloud Computing; AWS; Azure",
    "Proficiency": "Expert",
    "Experience": 8,
    "Capacity": 35,
    "CurrentCommitments": "Project Beta",
    "AvailabilityFrom": "2025-09-18",
    "AvailabilityTo": "2025-12-20",
    "Location": "Mumbai"
  },
  {
    "Name": "Pooja Nair",
    "Role": "Intern",
    "Skills": "Data Science; R; Python",
    "Proficiency": "Intermediate",
    "Experience": 0,
    "Capacity": 20,
    "CurrentCommitments": "None",
    "AvailabilityFrom": "2025-09-12",
    "AvailabilityTo": "2025-11-12",
    "Location": "Kochi"
  },
  {
    "Name": "Arjun Patel",
    "Role": "Senior",
    "Skills": "Full Stack Development; MERN",
    "Proficiency": "Expert",
    "Experience": 7,
    "Capacity": 40,
    "CurrentCommitments": "Project Zeta",
    "AvailabilityFrom": "2025-09-20",
    "AvailabilityTo": "2025-12-01",
    "Location": "Ahmedabad"
  },
  {
    "Name": "Ritika Sharma",
    "Role": "Intern",
    "Skills": "UI/UX Design; Figma; Adobe XD",
    "Proficiency": "Beginner",
    "Experience": 0,
    "Capacity": 15,
    "CurrentCommitments": "Project Gamma",
    "AvailabilityFrom": "2025-09-14",
    "AvailabilityTo": "2025-10-10",
    "Location": "Chandigarh"
  },
  {
    "Name": "Vikram Joshi",
    "Role": "Manager",
    "Skills": "Team Management; Budgeting",
    "Proficiency": "Expert",
    "Experience": 14,
    "Capacity": 45,
    "CurrentCommitments": "Project Alpha",
    "AvailabilityFrom": "2025-09-22",
    "AvailabilityTo": "2026-02-15",
    "Location": "Bangalore"
  }
];

const colors = ["#3b82f6", "#1e40af", "#1d4ed8", "#2563eb", "#3b82f6"];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("assignments");

  const getDurationDays = (from, to) => {
    const start = new Date(from);
    const end = new Date(to);
    return Math.max(1, (end - start) / (1000 * 60 * 60 * 24));
  };

  // Categorize employees by role and assignment status
  const categorizeEmployees = () => {
    const developers = employees.filter(emp => 
      emp.Role === "Senior" || emp.Role === "Lead" || 
      emp.Skills.toLowerCase().includes("development") || 
      emp.Skills.toLowerCase().includes("python") || 
      emp.Skills.toLowerCase().includes("mern") ||
      emp.Skills.toLowerCase().includes("full stack")
    );
    
    const designers = employees.filter(emp => 
      emp.Skills.toLowerCase().includes("ui/ux") || 
      emp.Skills.toLowerCase().includes("design") || 
      emp.Skills.toLowerCase().includes("figma") ||
      emp.Skills.toLowerCase().includes("adobe")
    );
    
    const managers = employees.filter(emp => 
      emp.Role === "Manager" || 
      emp.Skills.toLowerCase().includes("management") || 
      emp.Skills.toLowerCase().includes("project management")
    );

    const assignedDevelopers = developers.filter(emp => emp.CurrentCommitments !== "None");
    const assignedDesigners = designers.filter(emp => emp.CurrentCommitments !== "None");
    const assignedManagers = managers.filter(emp => emp.CurrentCommitments !== "None");
    
    const availableEmployees = employees.filter(emp => emp.CurrentCommitments === "None");

    return {
      assignedDevelopers,
      assignedDesigners, 
      assignedManagers,
      availableEmployees,
      totalDevelopers: developers.length,
      totalDesigners: designers.length,
      totalManagers: managers.length
    };
  };

  const employeeStats = categorizeEmployees();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Tabs */}
      <div style={{ marginBottom: "20px" }}>
        {["assignments", "table", "gantt", "heatmap"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              marginRight: "10px",
              padding: "10px 20px",
              borderRadius: "5px",
              border: "none",
              cursor: "pointer",
              backgroundColor: activeTab === tab ? "#2563eb" : "#d1d5db",
              color: activeTab === tab ? "#fff" : "#000",
              fontWeight: "bold",
            }}
          >
            {tab === "assignments"
              ? "👥 Assignments"
              : tab === "table"
              ? "📋 Table"
              : tab === "gantt"
              ? "📊 Gantt Chart"
              : "🔥 Heatmap"}
          </button>
        ))}
      </div>

      {/* Assignments View */}
      {activeTab === "assignments" && (
        <div>
          <h2 style={{ marginBottom: "20px", color: "#1e40af" }}>👥 Employee Assignments Overview</h2>
          
          {/* Summary Cards */}
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
            gap: "20px", 
            marginBottom: "30px" 
          }}>
             {/* Developers Assigned */}
             <div style={{
               backgroundColor: "#FFFFFF",
               border: "1px solid #3b82f6",
               borderRadius: "8px",
               padding: "20px",
               color: "#1e40af"
             }}>
               <h3 style={{ margin: "0 0 10px 0", color: "#1e40af" }}>💻 Developers Assigned</h3>
              <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px" }}>
                {employeeStats.assignedDevelopers.length} / {employeeStats.totalDevelopers}
              </div>
              <div style={{ fontSize: "14px", color: "#3b82f6" }}>
                {employeeStats.assignedDevelopers.length > 0 ? (
                  <div>
                    {employeeStats.assignedDevelopers.map(emp => (
                      <div key={emp.Name} style={{ marginBottom: "5px" }}>
                        • {emp.Name} → {emp.CurrentCommitments}
                      </div>
                    ))}
                  </div>
                ) : "No developers currently assigned"}
              </div>
            </div>

             {/* Designers Assigned */}
             <div style={{
               backgroundColor: "#FFFFFF",
               border: "1px solid #3b82f6",
               borderRadius: "8px",
               padding: "20px",
               color: "#1e40af"
             }}>
               <h3 style={{ margin: "0 0 10px 0", color: "#1e40af" }}>🎨 Designers Assigned</h3>
              <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px" }}>
                {employeeStats.assignedDesigners.length} / {employeeStats.totalDesigners}
              </div>
              <div style={{ fontSize: "14px", color: "#3b82f6" }}>
                {employeeStats.assignedDesigners.length > 0 ? (
                  <div>
                    {employeeStats.assignedDesigners.map(emp => (
                      <div key={emp.Name} style={{ marginBottom: "5px" }}>
                        • {emp.Name} → {emp.CurrentCommitments}
                      </div>
                    ))}
                  </div>
                ) : "No designers currently assigned"}
              </div>
            </div>

             {/* Managers Assigned */}
             <div style={{
               backgroundColor: "#FFFFFF",
               border: "1px solid #3b82f6",
               borderRadius: "8px",
               padding: "20px",
               color: "#1e40af"
             }}>
               <h3 style={{ margin: "0 0 10px 0", color: "#1e40af" }}>👔 Managers Assigned</h3>
              <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px" }}>
                {employeeStats.assignedManagers.length} / {employeeStats.totalManagers}
              </div>
              <div style={{ fontSize: "14px", color: "#3b82f6" }}>
                {employeeStats.assignedManagers.length > 0 ? (
                  <div>
                    {employeeStats.assignedManagers.map(emp => (
                      <div key={emp.Name} style={{ marginBottom: "5px" }}>
                        • {emp.Name} → {emp.CurrentCommitments}
                      </div>
                    ))}
                  </div>
                ) : "No managers currently assigned"}
              </div>
            </div>
          </div>

           {/* Available Employees */}
           <div style={{
             backgroundColor: "#FFFFFF",
             border: "1px solid #3b82f6",
             borderRadius: "8px",
             padding: "20px",
             color: "#1e40af"
           }}>
             <h3 style={{ margin: "0 0 15px 0", color: "#1e40af" }}>🆓 Available Employees for Projects</h3>
            <div style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
              {employeeStats.availableEmployees.length} employees available
            </div>
            
            {employeeStats.availableEmployees.length > 0 ? (
              <div style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
                gap: "15px" 
              }}>
                 {employeeStats.availableEmployees.map((emp, idx) => (
                   <div key={idx} style={{
                     backgroundColor: "#FFFFFF",
                     border: "1px solid #3b82f6",
                     borderRadius: "6px",
                     padding: "15px",
                     color: "#1e40af"
                   }}>
                    <div style={{ fontWeight: "bold", marginBottom: "8px" }}>{emp.Name}</div>
                    <div style={{ fontSize: "14px", color: "#3b82f6", marginBottom: "5px" }}>
                      Role: {emp.Role}
                    </div>
                    <div style={{ fontSize: "14px", color: "#3b82f6", marginBottom: "5px" }}>
                      Skills: {emp.Skills}
                    </div>
                    <div style={{ fontSize: "14px", color: "#3b82f6", marginBottom: "5px" }}>
                      Experience: {emp.Experience} years
                    </div>
                    <div style={{ fontSize: "14px", color: "#3b82f6", marginBottom: "5px" }}>
                      Capacity: {emp.Capacity}%
                    </div>
                    <div style={{ fontSize: "14px", color: "#3b82f6" }}>
                      Location: {emp.Location}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: "16px", color: "#3b82f6", textAlign: "center", padding: "20px" }}>
                No employees currently available for new projects
              </div>
            )}
          </div>
        </div>
      )}

      {/* Table */}
      {activeTab === "table" && (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#2563eb", color: "white" }}>
                {[
                  "Name",
                  "Role",
                  "Skills",
                  "Proficiency",
                  "Experience",
                  "Location",
                ].map((header) => (
                  <th
                    key={header}
                    style={{ padding: "10px", border: "1px solid #ddd" }}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, idx) => (
                <tr
                  key={idx}
                  style={{
                    backgroundColor: idx % 2 === 0 ? "#f9fafb" : "white",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#e0f2fe")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      idx % 2 === 0 ? "#f9fafb" : "white")
                  }
                >
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {emp.Name}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {emp.Role}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {emp.Skills}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {emp.Proficiency}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {emp.Experience} yrs
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {emp.Location}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Gantt Chart */}
      {activeTab === "gantt" && (
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ marginBottom: "15px" }}>
            📊 Employee Availability Timeline
          </h3>
          {employees.map((emp, idx) => {
            const days = getDurationDays(
              emp.AvailabilityFrom,
              emp.AvailabilityTo
            );
            return (
              <div key={idx} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "5px",
                  }}
                >
                  <span style={{ fontWeight: "bold" }}>{emp.Name}</span>
                  <span style={{ fontSize: "12px", color: "#555" }}>
                    {emp.AvailabilityFrom} → {emp.AvailabilityTo}
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "#e5e7eb",
                    borderRadius: "5px",
                    height: "20px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(days / 3, 100)}%`,
                      backgroundColor: colors[idx % colors.length],
                      height: "100%",
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Heatmap */}
      {activeTab === "heatmap" && (
        <div style={{ marginTop: "20px" }}>
          <h2 style={{ marginBottom: "30px", color: "#1e40af" }}>🔥 Data Heat Maps & Analytics</h2>
          
           {/* Employee Skills Heat Map */}
           <div style={{
             backgroundColor: "#FFFFFF",
             border: "1px solid #3b82f6",
             borderRadius: "8px",
             padding: "20px",
             marginBottom: "30px"
           }}>
             <h3 style={{ margin: "0 0 20px 0", color: "#1e40af" }}>🎯 Employee Skills Proficiency Heat Map</h3>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
              gap: "15px" 
            }}>
              {employees.map((emp, idx) => {
                const skills = emp.Skills.split(';').map(s => s.trim());
                const proficiencyScore = emp.Proficiency === "Expert" ? 100 : 
                                       emp.Proficiency === "Advanced" ? 80 :
                                       emp.Proficiency === "Intermediate" ? 60 :
                                       emp.Proficiency === "Beginner" ? 40 : 20;
                
                 return (
                   <div key={idx} style={{
                     backgroundColor: "#FFFFFF",
                     border: "1px solid #3b82f6",
                     borderRadius: "8px",
                     padding: "15px"
                   }}>
                     <h4 style={{ 
                       margin: "0 0 10px 0", 
                       color: "#1e40af",
                       fontSize: "14px"
                     }}>
                       {emp.Name}
                     </h4>
                     <div style={{ marginBottom: "8px" }}>
                       <span style={{ color: "#3b82f6", fontSize: "12px" }}>
                         Role: {emp.Role}
                       </span>
                     </div>
                    <div style={{ marginBottom: "10px" }}>
                      <div style={{ 
                        width: "100%", 
                        height: "8px", 
                        backgroundColor: "#e5e7eb", 
                        borderRadius: "4px",
                        overflow: "hidden"
                      }}>
                        <div style={{
                          width: `${proficiencyScore}%`,
                          height: "100%",
                          backgroundColor: proficiencyScore >= 80 ? "#1e40af" : 
                                         proficiencyScore >= 60 ? "#3b82f6" : 
                                         proficiencyScore >= 40 ? "#60a5fa" : "#93c5fd",
                          transition: "width 0.3s ease"
                        }} />
                      </div>
                      <div style={{ 
                        fontSize: "11px", 
                        color: "#3b82f6", 
                        marginTop: "4px",
                        textAlign: "center"
                      }}>
                        {emp.Proficiency} ({proficiencyScore}%)
                      </div>
                    </div>
                    <div style={{ fontSize: "12px", color: "#3b82f6" }}>
                      <div style={{ marginBottom: "4px" }}>
                        <strong>Skills:</strong>
                      </div>
                      {skills.map((skill, skillIdx) => (
                        <div key={skillIdx} style={{ 
                          marginBottom: "2px",
                          padding: "2px 6px",
                          backgroundColor: "#f8fafc",
                          borderRadius: "4px",
                          fontSize: "11px"
                        }}>
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

           {/* Project Allocation Heat Map */}
           <div style={{
             backgroundColor: "#FFFFFF",
             border: "1px solid #3b82f6",
             borderRadius: "8px",
             padding: "20px",
             marginBottom: "30px"
           }}>
             <h3 style={{ margin: "0 0 20px 0", color: "#1e40af" }}>📊 Project Allocation & Workload Heat Map</h3>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
              gap: "20px" 
            }}>
              {(() => {
                const projectGroups = {};
                employees.forEach(emp => {
                  const project = emp.CurrentCommitments || "Available";
                  if (!projectGroups[project]) {
                    projectGroups[project] = [];
                  }
                  projectGroups[project].push(emp);
                });

                return Object.entries(projectGroups).map(([project, teamMembers]) => {
                  const totalCapacity = teamMembers.reduce((sum, emp) => sum + emp.Capacity, 0);
                  const avgExperience = teamMembers.reduce((sum, emp) => sum + emp.Experience, 0) / teamMembers.length;
                  const workloadIntensity = totalCapacity > 100 ? "High" : totalCapacity > 50 ? "Medium" : "Low";
                  
                   return (
                     <div key={project} style={{
                       backgroundColor: "#FFFFFF",
                       border: "1px solid #3b82f6",
                       borderRadius: "8px",
                       padding: "20px"
                     }}>
                       <h4 style={{ 
                         margin: "0 0 15px 0", 
                         color: project === "Available" ? "#3b82f6" : "#1e40af",
                         fontSize: "16px"
                       }}>
                         {project === "Available" ? "🆓 Available Resources" : `📋 ${project}`}
                       </h4>
                      
                      {/* Workload Intensity Bar */}
                      <div style={{ marginBottom: "15px" }}>
                         <div style={{ 
                           display: "flex", 
                           justifyContent: "space-between", 
                           marginBottom: "5px" 
                         }}>
                           <span style={{ color: "#3b82f6", fontSize: "12px" }}>
                             Workload Intensity
                           </span>
                           <span style={{ 
                             color: workloadIntensity === "High" ? "#1e40af" : 
                                   workloadIntensity === "Medium" ? "#3b82f6" : "#60a5fa",
                             fontSize: "12px",
                             fontWeight: "bold"
                           }}>
                             {workloadIntensity}
                           </span>
                         </div>
                         <div style={{ 
                           width: "100%", 
                           height: "10px", 
                           backgroundColor: "#e5e7eb", 
                           borderRadius: "5px",
                           overflow: "hidden"
                         }}>
                           <div style={{
                             width: `${Math.min((totalCapacity / 150) * 100, 100)}%`,
                             height: "100%",
                             backgroundColor: workloadIntensity === "High" ? "#1e40af" : 
                                            workloadIntensity === "Medium" ? "#3b82f6" : "#60a5fa",
                             transition: "width 0.3s ease"
                           }} />
                         </div>
                      </div>

                      {/* Team Stats */}
                      <div style={{ 
                        display: "grid", 
                        gridTemplateColumns: "1fr 1fr", 
                        gap: "10px",
                        marginBottom: "15px"
                      }}>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontSize: "20px", fontWeight: "bold", color: "#1e40af" }}>
                             {teamMembers.length}
                           </div>
                           <div style={{ fontSize: "11px", color: "#3b82f6" }}>
                             Team Size
                           </div>
                         </div>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontSize: "20px", fontWeight: "bold", color: "#3b82f6" }}>
                             {totalCapacity}
                           </div>
                           <div style={{ fontSize: "11px", color: "#3b82f6" }}>
                             Total Capacity
                           </div>
                         </div>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontSize: "20px", fontWeight: "bold", color: "#1e40af" }}>
                             {avgExperience.toFixed(1)}
                           </div>
                           <div style={{ fontSize: "11px", color: "#3b82f6" }}>
                             Avg Experience
                           </div>
                         </div>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontSize: "20px", fontWeight: "bold", color: "#1e40af" }}>
                             {workloadIntensity === "High" ? "🔵" : workloadIntensity === "Medium" ? "🔷" : "🔹"}
                           </div>
                           <div style={{ fontSize: "11px", color: "#3b82f6" }}>
                             Status
                           </div>
                         </div>
                      </div>

                      {/* Team Members */}
                      <div style={{ fontSize: "12px", color: "#3b82f6" }}>
                        <div style={{ marginBottom: "8px", fontWeight: "bold" }}>
                          Team Members:
                        </div>
                        {teamMembers.map((member, idx) => (
                          <div key={idx} style={{ 
                            marginBottom: "4px",
                            padding: "4px 8px",
                            backgroundColor: "#f8fafc",
                            borderRadius: "4px",
                            display: "flex",
                            justifyContent: "space-between"
                          }}>
                            <span>{member.Name}</span>
                            <span style={{ color: "#1e40af" }}>
                              {member.Capacity}h/week
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>

           {/* Skills Distribution Heat Map */}
           <div style={{
             backgroundColor: "#FFFFFF",
             border: "1px solid #3b82f6",
             borderRadius: "8px",
             padding: "20px",
             marginBottom: "30px"
           }}>
             <h3 style={{ margin: "0 0 20px 0", color: "#1e40af" }}>🎨 Skills Distribution & Demand Heat Map</h3>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
              gap: "15px" 
            }}>
              {(() => {
                const skillStats = {};
                employees.forEach(emp => {
                  const skills = emp.Skills.split(';').map(s => s.trim());
                  skills.forEach(skill => {
                    if (!skillStats[skill]) {
                      skillStats[skill] = {
                        count: 0,
                        totalCapacity: 0,
                        avgExperience: 0,
                        proficiency: []
                      };
                    }
                    skillStats[skill].count++;
                    skillStats[skill].totalCapacity += emp.Capacity;
                    skillStats[skill].avgExperience += emp.Experience;
                    skillStats[skill].proficiency.push(emp.Proficiency);
                  });
                });

                return Object.entries(skillStats).map(([skill, stats]) => {
                  const avgExperience = stats.avgExperience / stats.count;
                  const demandLevel = stats.count >= 3 ? "High" : stats.count >= 2 ? "Medium" : "Low";
                  const avgProficiency = stats.proficiency.filter(p => p === "Expert").length / stats.count;
                  
                   return (
                     <div key={skill} style={{
                       backgroundColor: "#FFFFFF",
                       border: "1px solid #3b82f6",
                       borderRadius: "8px",
                       padding: "15px"
                     }}>
                       <h4 style={{ 
                         margin: "0 0 10px 0", 
                         color: "#1e40af",
                         fontSize: "14px"
                       }}>
                         {skill}
                       </h4>
                      
                      {/* Demand Level */}
                      <div style={{ marginBottom: "10px" }}>
                         <div style={{ 
                           display: "flex", 
                           justifyContent: "space-between", 
                           marginBottom: "5px" 
                         }}>
                           <span style={{ color: "#3b82f6", fontSize: "11px" }}>
                             Demand Level
                           </span>
                           <span style={{ 
                             color: demandLevel === "High" ? "#1e40af" : 
                                   demandLevel === "Medium" ? "#3b82f6" : "#60a5fa",
                             fontSize: "11px",
                             fontWeight: "bold"
                           }}>
                             {demandLevel}
                           </span>
                         </div>
                         <div style={{ 
                           width: "100%", 
                           height: "6px", 
                           backgroundColor: "#e5e7eb", 
                           borderRadius: "3px",
                           overflow: "hidden"
                         }}>
                           <div style={{
                             width: `${(stats.count / 5) * 100}%`,
                             height: "100%",
                             backgroundColor: demandLevel === "High" ? "#1e40af" : 
                                            demandLevel === "Medium" ? "#3b82f6" : "#60a5fa",
                             transition: "width 0.3s ease"
                           }} />
                         </div>
                      </div>

                      {/* Stats Grid */}
                      <div style={{ 
                        display: "grid", 
                        gridTemplateColumns: "1fr 1fr", 
                        gap: "8px",
                        fontSize: "11px"
                      }}>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontWeight: "bold", color: "#1e40af" }}>
                             {stats.count}
                           </div>
                           <div style={{ color: "#3b82f6" }}>
                             People
                           </div>
                         </div>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontWeight: "bold", color: "#3b82f6" }}>
                             {stats.totalCapacity}
                           </div>
                           <div style={{ color: "#3b82f6" }}>
                             Capacity
                           </div>
                         </div>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontWeight: "bold", color: "#1e40af" }}>
                             {avgExperience.toFixed(1)}
                           </div>
                           <div style={{ color: "#3b82f6" }}>
                             Avg Exp
                           </div>
                         </div>
                         <div style={{ textAlign: "center" }}>
                           <div style={{ fontWeight: "bold", color: "#1e40af" }}>
                             {(avgProficiency * 100).toFixed(0)}%
                           </div>
                           <div style={{ color: "#3b82f6" }}>
                             Expert %
                           </div>
                         </div>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>

           {/* Timeline & Availability Heat Map */}
           <div style={{
             backgroundColor: "#FFFFFF",
             border: "1px solid #3b82f6",
             borderRadius: "8px",
             padding: "20px"
           }}>
             <h3 style={{ margin: "0 0 20px 0", color: "#1e40af" }}>📅 Timeline & Availability Heat Map</h3>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
              gap: "15px" 
            }}>
              {employees.map((emp, idx) => {
                const startDate = new Date(emp.AvailabilityFrom);
                const endDate = new Date(emp.AvailabilityTo);
                const duration = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
                const isAvailable = emp.CurrentCommitments === "None";
                const urgencyLevel = duration < 30 ? "High" : duration < 60 ? "Medium" : "Low";
                
                 return (
                   <div key={idx} style={{
                     backgroundColor: "#FFFFFF",
                     border: "1px solid #3b82f6",
                     borderRadius: "8px",
                     padding: "15px"
                   }}>
                     <h4 style={{ 
                       margin: "0 0 10px 0", 
                       color: isAvailable ? "#3b82f6" : "#1e40af",
                       fontSize: "14px"
                     }}>
                       {emp.Name}
                     </h4>
                    
                    {/* Availability Status */}
                    <div style={{ marginBottom: "10px" }}>
                      <div style={{ 
                        display: "flex", 
                        justifyContent: "space-between", 
                        marginBottom: "5px" 
                      }}>
                        <span style={{ color: "#3b82f6", fontSize: "11px" }}>
                          Status
                        </span>
                        <span style={{ 
                          color: isAvailable ? "#3b82f6" : "#1e40af",
                          fontSize: "11px",
                          fontWeight: "bold"
                        }}>
                          {isAvailable ? "Available" : "Assigned"}
                        </span>
                      </div>
                      <div style={{ 
                        width: "100%", 
                        height: "6px", 
                        backgroundColor: "#e5e7eb", 
                        borderRadius: "3px",
                        overflow: "hidden"
                      }}>
                        <div style={{
                          width: isAvailable ? "100%" : "60%",
                          height: "100%",
                          backgroundColor: isAvailable ? "#3b82f6" : "#1e40af",
                          transition: "width 0.3s ease"
                        }} />
                      </div>
                    </div>

                    {/* Timeline Info */}
                    <div style={{ fontSize: "11px", color: "#3b82f6" }}>
                      <div style={{ marginBottom: "4px" }}>
                        <strong>From:</strong> {emp.AvailabilityFrom}
                      </div>
                      <div style={{ marginBottom: "4px" }}>
                        <strong>To:</strong> {emp.AvailabilityTo}
                      </div>
                      <div style={{ marginBottom: "4px" }}>
                        <strong>Duration:</strong> {duration} days
                      </div>
                      <div style={{ marginBottom: "4px" }}>
                        <strong>Urgency:</strong> 
                        <span style={{ 
                          color: urgencyLevel === "High" ? "#1e40af" : 
                                urgencyLevel === "Medium" ? "#3b82f6" : "#60a5fa",
                          marginLeft: "5px"
                        }}>
                          {urgencyLevel}
                        </span>
                      </div>
                      {!isAvailable && (
                        <div style={{ marginBottom: "4px" }}>
                          <strong>Project:</strong> {emp.CurrentCommitments}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}