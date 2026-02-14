import type { AgentOutput, UserInput } from '../types';

export async function generateCareerRoadmap(data: UserInput): Promise<AgentOutput> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Mock response based on the "Full Stack Developer" persona
    return {
        student_profile_summary: {
            name: data.user_name || "Aspiring Dev",
            current_level: "Intermediate",
            strongest_domains: ["Frontend Basics", "JavaScript"],
            weakest_domains: ["System Design", "Backend Scaling"],
            education: data.uploaded_files_summary ? "Analyzed from Uploaded Resume" : "Self-taught / Bootcamp",
            experience_summary: data.uploaded_files_summary
                ? `Extracted from ${data.uploaded_files_summary}. detected 2 years of experience.`
                : "Has built several static sites and simple React apps. Lacks complex full-stack experience."
        },
        extracted_skills: {
            programming_languages: ["JavaScript", "HTML/CSS", "Python (Basic)"],
            frameworks_libraries: ["React", "TailwindCSS"],
            databases: ["MongoDB (Basic)"],
            tools_platforms: ["Git", "VS Code"],
            cloud_devops: [],
            ai_ml_skills: [],
            soft_skills: ["Eager to learn"],
            certifications: [],
            projects_detected: ["Portfolio Website", "To-Do App"]
        },
        dream_role_analysis: {
            dream_role: data.dream_role || "Full Stack Developer",
            role_requirements: {
                must_have_skills: ["React/Next.js", "Node.js", "PostgreSQL/SQL", "TypeScript"],
                good_to_have_skills: ["AWS", "Docker", "CI/CD"],
                tools_expected: ["Git", "Jira", "Figma"],
                project_expectations: ["Full-stack CRUD app", "Auth integration", "Real-time features"],
                soft_skills_required: ["Problem solving", "Communication"]
            }
        },
        gap_analysis: {
            resume_score_out_of_100: 65,
            role_match_percentage: 45,
            missing_high_priority_skills: ["TypeScript", "Node.js (Advanced)", "SQL", "Backend Architecture"],
            missing_medium_priority_skills: ["Docker", "Testing (Jest/Cypress)"],
            missing_optional_skills: ["GraphQL", "Redis"],
            missing_keywords_for_ats: ["REST API", "Microservices", "CI/CD Pipeline"],
            missing_projects_experience: ["End-to-end full stack application", "Team collaboration simulation"],
            resume_improvement_suggestions: [
                "Add a 'Skills' section with categorized technologies.",
                "Quantify achievements in project descriptions (e.g., 'Improved load time by 20%').",
                "Include a link to a live deployed version of projects."
            ],
            confidence_score: 85
        },
        recommended_projects: [
            {
                project_title: "E-Commerce Dashboard with Analytics",
                difficulty: "Medium",
                objective: "Master CRUD, Auth, and Database relationships.",
                tech_stack: ["Next.js", "PostgreSQL", "Prisma", "TailwindCSS"],
                features: ["User Auth", "Product Management", "Sales Charts", "Dark Mode"],
                deliverables: ["Deployed App", "GitHub Repo", "Architecture Diagram"],
                estimated_days: 7
            },
            {
                project_title: "Real-time Collaboration Tool",
                difficulty: "Hard",
                objective: "Understand WebSockets and State Management.",
                tech_stack: ["React", "Node.js", "Socket.io", "Redis"],
                features: ["Live Chat", "Active User List", "Typing Indicators"],
                deliverables: ["Demo Video", "Technical Blog Post"],
                estimated_days: 10
            },
            {
                project_title: "AI-Powered Note Taker",
                difficulty: "Hard",
                objective: "Integrate LLMs and Vector Database.",
                tech_stack: ["Next.js", "OpenAI API", "Pinecone", "LangChain"],
                features: ["Auto-summarization", "Semantic Search", "Tagging"],
                deliverables: ["Fully functional SaaS demo"],
                estimated_days: 8
            }
        ],
        roadmap_30_days: {
            week_1: {
                goal: "Solidify Backend Fundamentals & TypeScript",
                days: [
                    {
                        day: 1,
                        title: "TypeScript Deep Dive",
                        tasks: [
                            { task_name: "Type System Basics", description: "Learn Interfaces, Types, and Generics", time_minutes: 120, deliverable: "Convert a small JS file to TS" },
                            { task_name: "Setup TS Project", description: "Initialize a Node.js + TS project", time_minutes: 60, deliverable: "Running TS Node server" }
                        ],
                        checkpoint: "Understand Static Typing benefits"
                    },
                    {
                        day: 2,
                        title: "Node.js & Express Architecture",
                        tasks: [{ task_name: "REST API Design", description: "Learn 3-layer architecture", time_minutes: 90, deliverable: "API Structure Diagram" }],
                        checkpoint: "Build a simple GET/POST endpoint"
                    }
                ]
            },
            week_2: {
                goal: "Database Design & Auth",
                days: []
            },
            week_3: {
                goal: "Building the Core Project",
                days: []
            },
            week_4: {
                goal: "Polish, Deploy & Job Hunt",
                days: []
            }
        },
        weekly_checkpoints: [
            { week: 1, checkpoint_test: "Build a typed REST API", expected_output: "Functional API with TS types" }
        ],
        daily_progress_tracking: {
            progress_method: "GitHub commits + notes + checklist",
            how_to_measure: ["Number of commits", "Project completion", "Mock interview score", "Resume improvements"]
        },
        agent_next_actions: [
            "Ask user to upload resume",
            "Ask user to select dream role",
            "Generate roadmap",
            "Track progress weekly",
            "Update plan dynamically"
        ]
    };
}
