// Shapes returned by the company API of the Flask backend (see routes/jobs.py and routes/ranking.py).

export interface Criterion {
    id? : number,
    name : string,
    description : string,
    weight : number
}

export interface AdminJob {
    id : number,
    title : string,
    description : string,
    // ISO time in the company timezone, for example 2026-12-20T17:00:00+05:30
    closes_at : string,
    status : 'OPEN' | 'CLOSED' | 'RANKED',
    created_at : string,
    ranked_at : string | null,
    application_count : number,
    criteria : Criterion[]
}

export interface CriterionScore {
    criterion : string,
    weight : number,
    score : number,
    reason : string
}

export interface RankedApplicant {
    rank : number,
    application_id : string,
    status : 'NEW' | 'SCORED' | 'SCORING_FAILED',
    total_score : number | null,
    submitted_at : string | null,
    applicant : {
        name : string,
        contact : string,
        email : string,
        linkedin : string,
        github : string,
        education : string,
        projects : string,
        experience : string,
        other_links : string
    },
    scores : CriterionScore[]
}

export interface JobFormState {
    success : boolean,
    message : string,
    // field name -> message, as sent by the backend with a 422
    errors? : Record<string, string>
}
