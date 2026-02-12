import { Injectable, signal, computed } from '@angular/core';
import { AppState, ResumeData, AnalysisResults, HistoryItem } from '../models/resume.model';

@Injectable({
    providedIn: 'root'
})
export class ResumeStore {
    private state = signal<AppState>({
        resume: null,
        jobDescription: '',
        analysisResults: null,
        history: JSON.parse(localStorage.getItem('resume_history') || '[]'),
        isLoading: false,
        isAiLoading: false,
        error: null,
        theme: (localStorage.getItem('app_theme') as 'light' | 'dark') || 'light'
    });

    // Selectors
    readonly resume = computed(() => this.state().resume);
    readonly jobDescription = computed(() => this.state().jobDescription);
    readonly analysisResults = computed(() => this.state().analysisResults);
    readonly history = computed(() => this.state().history);
    readonly isLoading = computed(() => this.state().isLoading);
    readonly error = computed(() => this.state().error);
    readonly theme = computed(() => this.state().theme);
    readonly isAiLoading = computed(() => this.state().isAiLoading);
    readonly aiSuggestions = computed(() => this.state().analysisResults?.aiSuggestions || []);

    // Actions
    setResume(resume: ResumeData) {
        this.state.update(s => ({ ...s, resume }));
    }

    setJobDescription(jd: string) {
        this.state.update(s => ({ ...s, jobDescription: jd }));
    }

    setAnalysisResults(results: AnalysisResults) {
        this.state.update(s => {
            const newHistory: HistoryItem = {
                id: crypto.randomUUID(),
                date: new Date().toISOString(),
                fileName: s.resume?.fileName || 'Unknown',
                matchPercentage: results.matchPercentage,
                results: results
            };
            const history = [newHistory, ...s.history].slice(0, 10);
            localStorage.setItem('resume_history', JSON.stringify(history));
            return { ...s, analysisResults: results, history, isLoading: false };
        });
    }

    setLoading(isLoading: boolean) {
        this.state.update(s => ({ ...s, isLoading }));
    }

    setError(error: string | null) {
        this.state.update(s => ({ ...s, error, isLoading: false, isAiLoading: false }));
    }

    setAiLoading(isAiLoading: boolean) {
        this.state.update(s => ({ ...s, isAiLoading }));
    }

    setAiSuggestions(suggestions: string[]) {
        this.state.update(s => ({
            ...s,
            isAiLoading: false,
            analysisResults: s.analysisResults ? {
                ...s.analysisResults,
                aiSuggestions: suggestions
            } : null
        }));
    }

    toggleTheme() {
        this.state.update(s => {
            const theme = s.theme === 'light' ? 'dark' : 'light';
            localStorage.setItem('app_theme', theme);
            return { ...s, theme };
        });
    }

    reset() {
        this.state.set({
            resume: null,
            jobDescription: '',
            analysisResults: null,
            history: this.state().history,
            isLoading: false,
            isAiLoading: false,
            error: null,
            theme: this.state().theme
        });
    }
}
