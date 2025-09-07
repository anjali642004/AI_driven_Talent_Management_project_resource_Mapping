import React, { useState, useEffect } from "react";
import Papa from "papaparse";

function UploadData() {
  const [employees, setEmployees] = useState([]);
  const [resourceFileName, setResourceFileName] = useState("");
  const [projectFileName, setProjectFileName] = useState("");
  const [projectFiles, setProjectFiles] = useState([]);
  const [activeTab, setActiveTab] = useState("allocation");
  const [newResource, setNewResource] = useState({
    name: "",
    role: "",
    skills: "",
    project: ""
  });
  const [aiAllocationData, setAiAllocationData] = useState(null);

  // Handle AI allocation data from localStorage
  useEffect(() => {
    const checkForAiData = () => {
      const storedData = localStorage.getItem('aiAllocationData');
      console.log('UploadData: Checking for AI allocation data:', storedData);
      if (storedData) {
        try {
          const parsedData = JSON.parse(storedData);
          console.log('UploadData: Parsed AI allocation data:', parsedData);
          setAiAllocationData(parsedData);
          // Clear the stored data after reading
          localStorage.removeItem('aiAllocationData');
        } catch (error) {
          console.error('Error parsing AI allocation data:', error);
        }
      }
    };

    // Check immediately
    checkForAiData();

    // Also check when the component becomes visible (in case of navigation)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        checkForAiData();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Cleanup
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Also check for AI data when switching to allocation tab
  useEffect(() => {
    if (activeTab === "allocation") {
      const storedData = localStorage.getItem('aiAllocationData');
      console.log('UploadData: Checking for AI data on tab switch:', storedData);
      if (storedData) {
        try {
          const parsedData = JSON.parse(storedData);
          console.log('UploadData: Found AI data on tab switch:', parsedData);
          setAiAllocationData(parsedData);
          localStorage.removeItem('aiAllocationData');
        } catch (error) {
          console.error('Error parsing AI allocation data on tab switch:', error);
        }
      }
    }
  }, [activeTab]);

  // Sample project allocation data
  const projectAllocations = [
    { project: "Project Alpha", assigned: ["Simran Kaur", "Vikram Joshi"] },
    { project: "Project Beta", assigned: ["Krishna Sinha", "Aditya Mehta"] },
    { project: "Project Gamma", assigned: ["Neha Rao", "Ritika Sharma"] },
    { project: "Project Delta", assigned: ["Aanya Khan"] },
    { project: "Project Epsilon", assigned: ["Ravi Verma"] },
    { project: "Project Zeta", assigned: ["Arjun Patel"] }
  ];

  const handleResourceUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setResourceFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setEmployees(results.data);
      },
    });
  };

  const handleProjectFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setProjectFiles(files);
    setProjectFileName(files.length > 0 ? `${files.length} file(s) selected` : "");
  };

  const handleAddResource = () => {
    if (newResource.name && newResource.role && newResource.skills && newResource.project) {
      // Here you would typically add the resource to your backend/database
      alert(`Resource ${newResource.name} added successfully!`);
      setNewResource({ name: "", role: "", skills: "", project: "" });
    } else {
      alert("Please fill in all fields");
    }
  };

  const handleDeleteResource = (resourceName) => {
    if (window.confirm(`Are you sure you want to delete ${resourceName}?`)) {
      // Here you would typically delete the resource from your backend/database
      alert(`${resourceName} deleted successfully!`);
    }
  };

  const handleAiAllocation = () => {
    if (aiAllocationData) {
      if (aiAllocationData.action === 'allocate_employee' || aiAllocationData.action === 'reassign_employee') {
        // Pre-fill the form with AI suggestions for allocation/reassignment
        setNewResource({
          name: aiAllocationData.employees.join(", "),
          role: aiAllocationData.role || "AI Suggested",
          skills: aiAllocationData.skills || "Various",
          project: aiAllocationData.project
        });
        alert(`✅ ${aiAllocationData.employees.join(", ")} has been allocated to ${aiAllocationData.project}!`);
      } else if (aiAllocationData.action === 'remove_employee') {
        // Handle removal
        alert(`🗑️ ${aiAllocationData.employees.join(", ")} has been removed from ${aiAllocationData.project}!`);
      } else if (aiAllocationData.action === 'general_allocation') {
        // Handle general allocation navigation
        alert(`📊 Welcome to the Allocation Manager! You can now manage your team allocations.`);
      } else if (aiAllocationData.action === 'view_available') {
        // Handle view available employees
        alert(`👥 Showing available employees for allocation.`);
      } else if (aiAllocationData.action === 'view_projects') {
        // Handle view projects
        alert(`📋 Showing all active projects.`);
      } else if (aiAllocationData.action === 'intelligent_matching') {
        // Handle intelligent matching
        alert(`🎯 Opening intelligent matching interface. You can now match resources to projects based on skills, proficiency, capacity, timing, and cost.`);
      } else if (aiAllocationData.action === 'view_matches') {
        // Handle view matches
        alert(`📊 Showing intelligent matching results for ${aiAllocationData.project}. Found ${aiAllocationData.matches?.length || 0} suitable candidates.`);
      } else if (aiAllocationData.action === 'adjust_requirements') {
        // Handle adjust requirements
        alert(`⚙️ Adjusting project requirements for ${aiAllocationData.project}. You can modify skill requirements, budget constraints, and other criteria.`);
      } else if (aiAllocationData.action === 'resolve_conflicts') {
        // Handle resolve conflicts
        const conflictCount = aiAllocationData.conflicts?.length || 0;
        alert(`🔧 Resolving ${conflictCount} conflicts for ${aiAllocationData.project}. The system will automatically resolve competing project allocations based on priority, deadline risk, and fit scores.`);
      } else if (aiAllocationData.action === 'view_alternatives') {
        // Handle view alternatives
        alert(`🔄 Showing alternative resources for ${aiAllocationData.project}. These are backup options when conflicts occur.`);
      } else if (aiAllocationData.action === 'proceed_allocation') {
        // Handle proceed allocation
        alert(`✅ Proceeding with allocation for ${aiAllocationData.project}. No conflicts detected - safe to allocate resources.`);
      } else if (aiAllocationData.employees && aiAllocationData.project) {
        // Fallback for older format
        setNewResource({
          name: aiAllocationData.employees.join(", "),
          role: "AI Suggested",
          skills: aiAllocationData.skills || "Various",
          project: aiAllocationData.project
        });
      }
      // Clear the AI data after processing
      setAiAllocationData(null);
    }
  };

  return (
    <div style={{ 
      padding: "20px", 
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#000000",
      color: "#FFFFFF",
      minHeight: "100vh"
    }}>
      <h2 style={{ marginBottom: "20px", color: "#FFFFFF" }}>📁 Upload Data</h2>
      
      {/* Tabs */}
      <div style={{ marginBottom: "20px" }}>
        {[
          { id: "allocation", label: "📊 Project Allocation", icon: "📊" },
          { id: "resource", label: "👥 Upload Resource", icon: "👥" },
          { id: "project", label: "📋 Project Proposal Files", icon: "📋" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              marginRight: "10px",
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #333333",
              cursor: "pointer",
              backgroundColor: activeTab === tab.id ? "#1A1A1A" : "#000000",
              color: activeTab === tab.id ? "#FFFFFF" : "#9ca3af",
              fontWeight: "bold",
              transition: "all 0.2s ease"
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Project Allocation Tab */}
      {activeTab === "allocation" && (
        <div>
          {/* Debug Info */}
          <div style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #333333",
            borderRadius: "6px",
            padding: "10px",
            marginBottom: "10px",
            fontSize: "12px",
            color: "#9ca3af"
          }}>
            <strong>Debug Info:</strong> aiAllocationData = {aiAllocationData ? JSON.stringify(aiAllocationData) : 'null'}
            <br />
            <button
              onClick={() => {
                const testData = {
                  action: 'general_allocation',
                  message: 'Test allocation data'
                };
                setAiAllocationData(testData);
                console.log('Manual test: Set aiAllocationData to:', testData);
              }}
              style={{
                marginTop: "5px",
                padding: "5px 10px",
                backgroundColor: "#3b82f6",
                color: "#FFFFFF",
                border: "1px solid #3b82f6",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "11px"
              }}
            >
              Test AI Allocation
            </button>
          </div>

          {/* AI Allocation Notification */}
          {aiAllocationData && (
            <div style={{
              backgroundColor: "#1A1A1A",
              border: "2px solid #3b82f6",
              borderRadius: "8px",
              padding: "20px",
              marginBottom: "20px"
            }}>
              <h3 style={{ margin: "0 0 15px 0", color: "#3b82f6" }}>
                {aiAllocationData.action === 'remove_employee' ? '🗑️ AI Removal Suggestion' : 
                 aiAllocationData.action === 'reassign_employee' ? '🔄 AI Reassignment Suggestion' : 
                 aiAllocationData.action === 'general_allocation' ? '📊 AI Navigation' :
                 aiAllocationData.action === 'view_available' ? '👥 View Available Employees' :
                 aiAllocationData.action === 'view_projects' ? '📋 View Projects' :
                 aiAllocationData.action === 'intelligent_matching' ? '🎯 Intelligent Matching' :
                 aiAllocationData.action === 'view_matches' ? '📊 Matching Results' :
                 aiAllocationData.action === 'adjust_requirements' ? '⚙️ Adjust Requirements' :
                 aiAllocationData.action === 'resolve_conflicts' ? '🔧 Conflict Resolution' :
                 aiAllocationData.action === 'view_alternatives' ? '🔄 Alternative Resources' :
                 aiAllocationData.action === 'proceed_allocation' ? '✅ Proceed Allocation' :
                 '🤖 AI Allocation Suggestion'}
              </h3>
              <p style={{ color: "#FFFFFF", marginBottom: "15px" }}>
                {aiAllocationData.action === 'remove_employee' ? 'The AI has suggested removing an employee:' :
                 aiAllocationData.action === 'reassign_employee' ? 'The AI has suggested a reassignment:' :
                 aiAllocationData.action === 'general_allocation' ? 'The AI has navigated you to the allocation manager:' :
                 aiAllocationData.action === 'view_available' ? 'The AI wants to show you available employees:' :
                 aiAllocationData.action === 'view_projects' ? 'The AI wants to show you all projects:' :
                 aiAllocationData.action === 'intelligent_matching' ? 'The AI has opened intelligent matching based on skills, proficiency, capacity, timing, and cost:' :
                 aiAllocationData.action === 'view_matches' ? 'The AI has found intelligent matches for your project:' :
                 aiAllocationData.action === 'adjust_requirements' ? 'The AI suggests adjusting project requirements for better matching:' :
                 aiAllocationData.action === 'resolve_conflicts' ? 'The AI has detected and resolved conflicts between competing projects:' :
                 aiAllocationData.action === 'view_alternatives' ? 'The AI is showing alternative resources to resolve conflicts:' :
                 aiAllocationData.action === 'proceed_allocation' ? 'The AI confirms no conflicts detected - safe to proceed with allocation:' :
                 'The AI has suggested an allocation for you:'}
              </p>
              <div style={{ 
                backgroundColor: "#000000", 
                border: "1px solid #333333", 
                borderRadius: "6px", 
                padding: "15px",
                marginBottom: "15px"
              }}>
                <p style={{ margin: "0 0 8px 0", color: "#22c55e" }}>
                  <strong>Project:</strong> {aiAllocationData.project}
                </p>
                <p style={{ margin: "0 0 8px 0", color: "#22c55e" }}>
                  <strong>Employees:</strong> {aiAllocationData.employees?.join(", ")}
                </p>
                {aiAllocationData.skills && (
                  <p style={{ margin: "0", color: "#22c55e" }}>
                    <strong>Skills:</strong> {aiAllocationData.skills}
                  </p>
                )}
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={handleAiAllocation}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: aiAllocationData.action === 'remove_employee' ? "#ef4444" : 
                                   aiAllocationData.action === 'general_allocation' ? "#22c55e" :
                                   aiAllocationData.action === 'view_available' ? "#f59e0b" :
                                   aiAllocationData.action === 'view_projects' ? "#8b5cf6" :
                                   aiAllocationData.action === 'intelligent_matching' ? "#06b6d4" :
                                   aiAllocationData.action === 'view_matches' ? "#10b981" :
                                   aiAllocationData.action === 'adjust_requirements' ? "#f97316" :
                                   aiAllocationData.action === 'resolve_conflicts' ? "#dc2626" :
                                   aiAllocationData.action === 'view_alternatives' ? "#7c3aed" :
                                   aiAllocationData.action === 'proceed_allocation' ? "#059669" : "#3b82f6",
                    color: "#FFFFFF",
                    border: aiAllocationData.action === 'remove_employee' ? "1px solid #ef4444" : 
                           aiAllocationData.action === 'general_allocation' ? "1px solid #22c55e" :
                           aiAllocationData.action === 'view_available' ? "1px solid #f59e0b" :
                           aiAllocationData.action === 'view_projects' ? "1px solid #8b5cf6" :
                           aiAllocationData.action === 'intelligent_matching' ? "1px solid #06b6d4" :
                           aiAllocationData.action === 'view_matches' ? "1px solid #10b981" :
                           aiAllocationData.action === 'adjust_requirements' ? "1px solid #f97316" :
                           aiAllocationData.action === 'resolve_conflicts' ? "1px solid #dc2626" :
                           aiAllocationData.action === 'view_alternatives' ? "1px solid #7c3aed" :
                           aiAllocationData.action === 'proceed_allocation' ? "1px solid #059669" : "1px solid #3b82f6",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  {aiAllocationData.action === 'remove_employee' ? '🗑️ Remove Employee' :
                   aiAllocationData.action === 'reassign_employee' ? '🔄 Reassign Employee' :
                   aiAllocationData.action === 'general_allocation' ? '📊 Open Allocation Manager' :
                   aiAllocationData.action === 'view_available' ? '👥 View Available Employees' :
                   aiAllocationData.action === 'view_projects' ? '📋 View Projects' :
                   aiAllocationData.action === 'intelligent_matching' ? '🎯 Open Intelligent Matching' :
                   aiAllocationData.action === 'view_matches' ? '📊 View Matching Results' :
                   aiAllocationData.action === 'adjust_requirements' ? '⚙️ Adjust Requirements' :
                   aiAllocationData.action === 'resolve_conflicts' ? '🔧 Resolve Conflicts' :
                   aiAllocationData.action === 'view_alternatives' ? '🔄 View Alternatives' :
                   aiAllocationData.action === 'proceed_allocation' ? '✅ Proceed Allocation' :
                   '✅ Apply AI Suggestion'}
                </button>
                <button
                  onClick={() => setAiAllocationData(null)}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "#6b7280",
                    color: "#FFFFFF",
                    border: "1px solid #6b7280",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  ❌ Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Project Allocations Display */}
          <div style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #333333",
            borderRadius: "8px",
            padding: "20px",
            marginBottom: "20px"
          }}>
            <h3 style={{ margin: "0 0 15px 0", color: "#3b82f6" }}>📊 Project Allocations</h3>
            <p style={{ color: "#9ca3af", marginBottom: "20px" }}>
              View current project assignments and team members
            </p>
            
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
              gap: "15px" 
            }}>
              {projectAllocations.map((allocation, idx) => (
                <div key={idx} style={{
                  backgroundColor: "#000000",
                  border: "1px solid #333333",
                  borderRadius: "8px",
                  padding: "15px"
                }}>
                  <h4 style={{ 
                    margin: "0 0 10px 0", 
                    color: "#22c55e",
                    fontSize: "16px"
                  }}>
                    {allocation.project}
                  </h4>
                  <div style={{ marginBottom: "10px" }}>
                    <span style={{ color: "#9ca3af", fontSize: "14px" }}>
                      Assigned ({allocation.assigned.length}):
                    </span>
                  </div>
                  {allocation.assigned.map((member, memberIdx) => (
                    <div key={memberIdx} style={{
                      backgroundColor: "#1A1A1A",
                      border: "1px solid #333333",
                      borderRadius: "6px",
                      padding: "8px 12px",
                      marginBottom: "5px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}>
                      <span style={{ color: "#FFFFFF" }}>{member}</span>
                      <button
                        onClick={() => handleDeleteResource(member)}
                        style={{
                          backgroundColor: "#ef4444",
                          color: "#FFFFFF",
                          border: "none",
                          borderRadius: "4px",
                          padding: "4px 8px",
                          fontSize: "12px",
                          cursor: "pointer"
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Add Resource Section */}
          <div style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #333333",
            borderRadius: "8px",
            padding: "20px"
          }}>
            <h3 style={{ margin: "0 0 15px 0", color: "#f97316" }}>➕ Add Resource</h3>
            <p style={{ color: "#9ca3af", marginBottom: "20px" }}>
              Add a new resource to the system
            </p>
            
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
              gap: "15px",
              marginBottom: "20px"
            }}>
              <div>
                <label style={{ 
                  display: "block", 
                  color: "#FFFFFF", 
                  marginBottom: "5px",
                  fontSize: "14px"
                }}>
                  Name
                </label>
                <input
                  type="text"
                  value={newResource.name}
                  onChange={(e) => setNewResource({...newResource, name: e.target.value})}
                  placeholder="Enter resource name"
                  style={{
                    width: "100%",
                    padding: "10px",
                    backgroundColor: "#000000",
                    border: "1px solid #333333",
                    borderRadius: "6px",
                    color: "#FFFFFF",
                    fontSize: "14px"
                  }}
                />
              </div>
              
              <div>
                <label style={{ 
                  display: "block", 
                  color: "#FFFFFF", 
                  marginBottom: "5px",
                  fontSize: "14px"
                }}>
                  Role
                </label>
                <select
                  value={newResource.role}
                  onChange={(e) => setNewResource({...newResource, role: e.target.value})}
                  style={{
                    width: "100%",
                    padding: "10px",
                    backgroundColor: "#000000",
                    border: "1px solid #333333",
                    borderRadius: "6px",
                    color: "#FFFFFF",
                    fontSize: "14px"
                  }}
                >
                  <option value="">Select Role</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Manager">Manager</option>
                  <option value="Senior">Senior</option>
                  <option value="Lead">Lead</option>
                  <option value="Intern">Intern</option>
                </select>
              </div>
              
              <div>
                <label style={{ 
                  display: "block", 
                  color: "#FFFFFF", 
                  marginBottom: "5px",
                  fontSize: "14px"
                }}>
                  Skills
                </label>
                <input
                  type="text"
                  value={newResource.skills}
                  onChange={(e) => setNewResource({...newResource, skills: e.target.value})}
                  placeholder="Enter skills (comma separated)"
                  style={{
                    width: "100%",
                    padding: "10px",
                    backgroundColor: "#000000",
                    border: "1px solid #333333",
                    borderRadius: "6px",
                    color: "#FFFFFF",
                    fontSize: "14px"
                  }}
                />
              </div>
              
              <div>
                <label style={{ 
                  display: "block", 
                  color: "#FFFFFF", 
                  marginBottom: "5px",
                  fontSize: "14px"
                }}>
                  Project
                </label>
                <select
                  value={newResource.project}
                  onChange={(e) => setNewResource({...newResource, project: e.target.value})}
                  style={{
                    width: "100%",
                    padding: "10px",
                    backgroundColor: "#000000",
                    border: "1px solid #333333",
                    borderRadius: "6px",
                    color: "#FFFFFF",
                    fontSize: "14px"
                  }}
                >
                  <option value="">Select Project</option>
                  {projectAllocations.map((allocation, idx) => (
                    <option key={idx} value={allocation.project}>
                      {allocation.project}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={handleAddResource}
              style={{
                backgroundColor: "#22c55e",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "6px",
                padding: "12px 24px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "background-color 0.2s ease"
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = "#16a34a"}
              onMouseOut={(e) => e.target.style.backgroundColor = "#22c55e"}
            >
              ➕ Add Resource
            </button>
          </div>
        </div>
      )}

      {/* Upload Resource Tab */}
      {activeTab === "resource" && (
        <div style={{
          backgroundColor: "#1A1A1A",
          border: "1px solid #333333",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px"
        }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#3b82f6" }}>👥 Upload Resource Data</h3>
          <p style={{ color: "#9ca3af", marginBottom: "15px" }}>
            Upload employee resource data in CSV format
          </p>
          
          <div style={{ marginBottom: "15px" }}>
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleResourceUpload}
              style={{
                padding: "10px",
                backgroundColor: "#000000",
                border: "1px solid #333333",
                borderRadius: "6px",
                color: "#FFFFFF",
                cursor: "pointer"
              }}
            />
          </div>
          
          {resourceFileName && (
            <div style={{
              backgroundColor: "#000000",
              border: "1px solid #333333",
              borderRadius: "6px",
              padding: "10px",
              marginBottom: "15px"
            }}>
              <p style={{ margin: "0", color: "#22c55e" }}>
                ✅ Uploaded File: {resourceFileName}
              </p>
            </div>
          )}

          {employees.length > 0 && (
            <div style={{
              backgroundColor: "#000000",
              border: "1px solid #333333",
              borderRadius: "8px",
              overflow: "auto",
              maxHeight: "400px"
            }}>
              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                color: "#FFFFFF"
              }}>
                <thead>
                  <tr style={{ backgroundColor: "#1A1A1A" }}>
                    {Object.keys(employees[0]).map((key) => (
                      <th key={key} style={{ 
                        padding: "10px", 
                        border: "1px solid #333333",
                        textAlign: "left"
                      }}>
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp, idx) => (
                    <tr key={idx} style={{
                      backgroundColor: idx % 2 === 0 ? "#000000" : "#1A1A1A"
                    }}>
                      {Object.values(emp).map((val, i) => (
                        <td key={i} style={{ 
                          padding: "10px", 
                          border: "1px solid #333333"
                        }}>
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Project Proposal Files Tab */}
      {activeTab === "project" && (
        <div style={{
          backgroundColor: "#1A1A1A",
          border: "1px solid #333333",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px"
        }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#22c55e" }}>📋 Project Proposal Files</h3>
          <p style={{ color: "#9ca3af", marginBottom: "15px" }}>
            Select multiple project proposal files (PDF, DOC, DOCX, TXT)
          </p>
          
          <div style={{ marginBottom: "15px" }}>
            <input 
              type="file" 
              accept=".pdf,.doc,.docx,.txt" 
              multiple
              onChange={handleProjectFileUpload}
              style={{
                padding: "10px",
                backgroundColor: "#000000",
                border: "1px solid #333333",
                borderRadius: "6px",
                color: "#FFFFFF",
                cursor: "pointer"
              }}
            />
          </div>
          
          {projectFileName && (
            <div style={{
              backgroundColor: "#000000",
              border: "1px solid #333333",
              borderRadius: "6px",
              padding: "10px",
              marginBottom: "15px"
            }}>
              <p style={{ margin: "0", color: "#22c55e" }}>
                ✅ {projectFileName}
              </p>
            </div>
          )}

          {projectFiles.length > 0 && (
            <div style={{
              backgroundColor: "#000000",
              border: "1px solid #333333",
              borderRadius: "8px",
              padding: "15px"
            }}>
              <h4 style={{ margin: "0 0 10px 0", color: "#FFFFFF" }}>Selected Files:</h4>
              {projectFiles.map((file, idx) => (
                <div key={idx} style={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid #333333",
                  borderRadius: "6px",
                  padding: "10px",
                  marginBottom: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <div>
                    <span style={{ color: "#FFFFFF", fontWeight: "bold" }}>{file.name}</span>
                    <span style={{ color: "#9ca3af", marginLeft: "10px" }}>
                      ({(file.size / 1024).toFixed(1)} KB)
                    </span>
                  </div>
                  <span style={{ 
                    color: "#22c55e", 
                    fontSize: "12px",
                    backgroundColor: "#1A1A1A",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    border: "1px solid #333333"
                  }}>
                    {file.type || "Unknown type"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default UploadData;
