export interface KeywordDensity {
    [keyword: string]: number;
}

export interface AnalysisResults {
    matchPercentage: number;
    missingSkills: string[];
    strengths: string[];
    suggestions: string[];
    keywordDensity: KeywordDensity;
    atsScore: number;
    confidenceScore: number;
    sectionScores: {
        skills: number;
        experience: number;
        education: number;
        formatting: number;
    };
    aiSuggestions?: string[];
}

export interface HistoryItem {
    id: string;
    date: string;
    fileName: string;
    matchPercentage: number;
    results: AnalysisResults;
}

export interface ResumeData {
    fileName: string;
    fileSize: number;
    parsedText: string;
    extractedSkills: string[];
    extractedExperience: string[];
    extractedEducation: string[];
}

export interface AppState {
    resume: ResumeData | null;
    jobDescription: string;
    analysisResults: AnalysisResults | null;
    history: HistoryItem[];
    isLoading: boolean;
    isAiLoading: boolean;
    error: string | null;
    theme: 'light' | 'dark';
}
