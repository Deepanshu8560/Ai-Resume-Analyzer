import { Injectable } from '@angular/core';
import Groq from 'groq-sdk';
import { from, Observable, map } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class GroqService {
    // Read from .env via @ngx-env/builder
    private apiKey = (import.meta as any).env?.['NG_APP_GROQ_API_KEY'];
    private groq: Groq | null = null;

    constructor() {
        if (this.apiKey) {
            this.groq = new Groq({
                apiKey: this.apiKey,
                dangerouslyAllowBrowser: true // Required for client-side API calls
            });
        }
    }

    getSuggestions(resumeText: string, jobDescription: string): Observable<string[]> {
        if (!this.groq) {
            throw new Error('Groq API Key not configured. Please add your key to GroqService.');
        }

        const prompt = `
      As an expert career coach and ATS specialist, analyze the following resume against the job description.
      Identify 4-5 specific, actionable suggestions to improve the resume match score.
      Keep each suggestion concise and impactful.
      
      Resume text: ${resumeText.substring(0, 3000)}
      
      Job Description: ${jobDescription.substring(0, 2000)}
      
      Return only a JSON array of strings, like this: ["Suggestion 1", "Suggestion 2", ...]
    `;

        return from(this.groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.1-8b-instant',
            response_format: { type: 'json_object' }
        })).pipe(
            map(response => {
                const content = response.choices[0]?.message?.content || '{}';
                try {
                    const parsed = JSON.parse(content);
                    // Handle different possible JSON structures from LLM
                    if (Array.isArray(parsed)) return parsed;
                    if (parsed.suggestions) return parsed.suggestions;
                    return Object.values(parsed).find(v => Array.isArray(v)) as string[] || [];
                } catch (e) {
                    console.error('Failed to parse Groq response', e);
                    return ['Focus on quantifying your impact with metrics.', 'Optimize for cloud-native keywords mentioned in the JD.'];
                }
            })
        );
    }
}
