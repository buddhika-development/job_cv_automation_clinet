export interface ApplicantForm {
    applicantName : string,
    applicantContact : string,
    applicantEmail : string,
    applicantCv : File,
    // id of the job post the applicant chose, as sent by the select field
    jobId : string
}

// a job the applicant can still apply for (GET /api/jobs/open)
export interface OpenJob {
    id : number,
    title : string,
    description : string,
    closes_at : string
}

// ---- details the backend extracted from the CV (same field names as the Flask ApplicantDetails schema) ----

export interface EducationDetails {
    educational_qualification : string | null,
    educational_institute : string | null,
    year : string | null
}

export interface ProjectDetails {
    project_name : string | null,
    project_description : string | null,
    related_links : string[],
    used_technological_stack : string[]
}

export interface ExperienceDetails {
    company_name : string | null,
    working_duration : string | null,
    position_worked : string | null,
    // what the applicant did in the role (duties, technologies, results)
    responsibilities ?: string | null
}

export interface ApplicantDetails {
    applicant_name : string | null,
    applicant_contact_number : string | null,
    applicant_email_address : string | null,
    applicant_linkedin_profile : string | null,
    applicant_github_profile : string | null,
    other_links : string[],
    applicant_education_experience : EducationDetails[],
    projects : ProjectDetails[],
    applicant_job_experience : ExperienceDetails[],
    skills ?: string[],
    professional_summary ?: string | null
}

// response of the Flask endpoint POST /api/form_data_handling
export interface BackendResponse {
    message ?: string,
    details ?: ApplicantDetails | null
}

export interface ApplicantFormResponse {
    success : boolean,
    message ?: string,
    error?: {
        applicantEmail ?: string,
        applicantContact ?: string
    },
    // extracted CV details, null when the CV was received but could not be analyzed
    details ?: ApplicantDetails | null
}
