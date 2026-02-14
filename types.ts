export interface UserInput {
    user_name: string;
    dream_role: string;
    time_per_day_hours: string;
    resume_text: string;
    linkedin_text: string;
    github_text: string;
    uploaded_files_summary: string;
    custom_notes: string;
    user_request: string;
}

export interface AgentOutput {
    student_profile_summary: {
        name: string;
        current_level: string;
        strongest_domains: string[];
        weakest_domains: string[];
        education: string;
        experience_summary: string;
    };
    extracted_skills: {
        programming_languages: string[];
        frameworks_libraries: string[];
        databases: string[];
        tools_platforms: string[];
        cloud_devops: string[];
        ai_ml_skills: string[];
        soft_skills: string[];
        certifications: string[];
        projects_detected: string[];
    };
    dream_role_analysis: {
        dream_role: string;
        role_requirements: {
            must_have_skills: string[];
            good_to_have_skills: string[];
            tools_expected: string[];
            project_expectations: string[];
            soft_skills_required: string[];
        };
    };
    gap_analysis: {
        resume_score_out_of_100: number;
        role_match_percentage: number;
        missing_high_priority_skills: string[];
        missing_medium_priority_skills: string[];
        missing_optional_skills: string[];
        missing_keywords_for_ats: string[];
        missing_projects_experience: string[];
        resume_improvement_suggestions: string[];
        confidence_score: number;
    };
    recommended_projects: {
        project_title: string;
        difficulty: string;
        objective: string;
        tech_stack: string[];
        features: string[];
        deliverables: string[];
        estimated_days: number;
    }[];
    roadmap_30_days: Record<string, {
        goal: string;
        days: {
            day: number;
            title: string;
            tasks: {
                task_name: string;
                description: string;
                time_minutes: number;
                deliverable: string;
            }[];
            checkpoint: string;
        }[];
    }>;
    weekly_checkpoints: {
        week: number;
        checkpoint_test: string;
        expected_output: string;
    }[];
    daily_progress_tracking: {
        progress_method: string;
        how_to_measure: string[];
    };
    agent_next_actions: string[];
}
