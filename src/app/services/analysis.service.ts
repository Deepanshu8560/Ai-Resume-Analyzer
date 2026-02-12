import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { AnalysisResults, ResumeData } from '../models/resume.model';

@Injectable({
    providedIn: 'root'
})
export class AnalysisService {

    analyzeResume(resume: ResumeData, jobDescription: string): Observable<AnalysisResults> {
        if (!resume || !jobDescription) {
            return throwError(() => new Error('Resume or Job Description missing'));
        }

        // Simulate AI processing delay
        return of(this.generateMockResults(resume, jobDescription)).pipe(delay(2000));
    }

    private generateMockResults(resume: ResumeData, jobDescription: string): AnalysisResults {
        // In a real app, this would be an API call to an AI backend
        const matchPercentage = Math.floor(Math.random() * (95 - 65 + 1)) + 65;

        return {
            matchPercentage: matchPercentage,
            missingSkills: ['Kubernetes', 'GraphQL', 'AWS Lambda', 'System Design'],
            strengths: ['Angular Architecture', 'TypeScript', 'Reactive Programming', 'Team Leadership'],
            suggestions: [
                'Quantify your achievements in the Experience section.',
                'Add more keywords related to Cloud Infrastructure.',
                'Shorten the Education section to focus on relevant degrees.',
                'Include a professional summary at the top.'
            ],
            keywordDensity: {
                'Angular': 8,
                'TypeScript': 6,
                'RxJS': 4,
                'REST API': 3,
                'UI/UX': 2
            },
            atsScore: matchPercentage - 5,
            confidenceScore: 0.94,
            sectionScores: {
                skills: 85,
                experience: 70,
                education: 90,
                formatting: 80
            }
        };
    }

    parseFile(file: File): Observable<ResumeData> {
        // Simulate file parsing logic
        return of({
            fileName: file.name,
            fileSize: file.size,
            parsedText: 'Mock parsed text content from ' + file.name,
            extractedSkills: ['Angular', 'JavaScript', 'HTML', 'CSS'],
            extractedExperience: ['Senior Developer at Tech Corp', 'Junior Developer at StartUp'],
            extractedEducation: ['BS in Computer Science']
        }).pipe(delay(1500));
    }
}
