import { Component, inject, ElementRef, ViewChild, AfterViewInit, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ResumeStore } from '../../store/resume.store';
import { LucideAngularModule, Download, Share2, ArrowLeft, CheckCircle2, AlertCircle, Lightbulb, Trophy, Target, Sparkles, Zap } from 'lucide-angular';
import { Chart, registerables } from 'chart.js';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { GroqService } from '../../services/groq.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="dashboard-wrapper" *ngIf="store.analysisResults() as results; else noData">
      <header class="dashboard-header">
        <button class="btn-back" (click)="goBack()">
          <lucide-icon name="ArrowLeft"></lucide-icon> Back to Edit
        </button>
        <div class="header-actions">
          <button class="btn-secondary" (click)="getAiSuggestions()" [disabled]="store.isAiLoading()">
            <lucide-icon name="Sparkles" class="btn-icon" [class.spin]="store.isAiLoading()"></lucide-icon>
            {{ store.isAiLoading() ? 'Analyzing...' : 'AI Suggestion' }}
          </button>
          <button class="btn-secondary" (click)="exportToPDF()" [disabled]="isExporting()">
            <lucide-icon name="Download"></lucide-icon> 
            {{ isExporting() ? 'Exporting...' : 'Export PDF Report' }}
          </button>
          <button class="btn-primary">
            <lucide-icon name="Share2"></lucide-icon> Share
          </button>
        </div>
      </header>

      <div class="ai-suggestions-banner" *ngIf="store.aiSuggestions().length > 0">
        <div class="banner-header">
          <lucide-icon name="Zap"></lucide-icon>
          <h3>AI-Powered Optimization Tips</h3>
        </div>
        <ul class="ai-tips-grid">
          <li *ngFor="let tip of store.aiSuggestions()" class="ai-tip-card">
            <span class="tip-dot"></span>
            <p>{{ tip }}</p>
          </li>
        </ul>
      </div>

      <div class="dashboard-grid" id="report-content">
        <!-- Match Score Card -->
        <div class="glass-card score-card">
          <div class="card-header">
            <h3>Overall Match Score</h3>
            <lucide-icon name="Target" class="icon-primary"></lucide-icon>
          </div>
          <div class="chart-container">
            <canvas #scoreChart></canvas>
            <div class="score-overlay">
              <span class="score-value">{{ results.matchPercentage }}%</span>
              <span class="score-label">Match</span>
            </div>
          </div>
          <p class="score-desc">Your profile matches <strong>{{ results.matchPercentage }}%</strong> of the job requirements.</p>
        </div>

        <!-- ATS Score Card -->
        <div class="glass-card ats-card">
          <div class="card-header">
            <h3>ATS Compatibility</h3>
            <lucide-icon name="Trophy" class="icon-secondary"></lucide-icon>
          </div>
          <div class="ats-stats">
            <div class="stat-item">
              <span class="stat-val">{{ results.atsScore }}%</span>
              <span class="stat-name">Scan Score</span>
            </div>
            <div class="stat-item">
              <span class="stat-val text-success">Pass</span>
              <span class="stat-name">Validation</span>
            </div>
          </div>
          <div class="section-scores">
            <div class="sec-score" *ngFor="let sec of getSectionKeys(results)">
              <span class="sec-name">{{ sec | titlecase }}</span>
              <div class="sec-bar-bg">
                <div class="sec-bar-fill" [style.width.%]="getSectionValue(results, sec)" [style.background]="getScoreColor(getSectionValue(results, sec))"></div>
              </div>
              <span class="sec-val">{{ getSectionValue(results, sec) }}%</span>
            </div>
          </div>
          <div class="confidence-badge">
            <lucide-icon name="CheckCircle2"></lucide-icon>
            AI Confidence: {{ (results.confidenceScore * 100).toFixed(0) }}%
          </div>
        </div>

        <!-- Skills Gap Card -->
        <div class="glass-card charts-card full-width">
          <div class="card-header">
            <h3>Keyword Analysis & Skills Gap</h3>
            <lucide-icon name="AlertCircle" class="icon-warning"></lucide-icon>
          </div>
          <div class="skills-grid">
            <div class="chart-box">
              <canvas #skillsChart></canvas>
            </div>
            <div class="skills-lists">
              <div class="skill-list matching">
                <h4><lucide-icon name="CheckCircle2"></lucide-icon> Matching Skills</h4>
                <ul>
                  <li *ngFor="let skill of store.resume()?.extractedSkills | slice:0:5">
                    {{ skill }}
                  </li>
                </ul>
              </div>
              <div class="skill-list missing">
                <h4><lucide-icon name="AlertCircle"></lucide-icon> Missing Skills</h4>
                <ul>
                  <li *ngFor="let skill of results.missingSkills">
                    {{ skill }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Recommendations Card -->
        <div class="glass-card tips-card">
          <div class="card-header">
            <h3>Optimization Tips</h3>
            <lucide-icon name="Lightbulb" class="icon-accent"></lucide-icon>
          </div>
          <ul class="tips-list">
            <li *ngFor="let tip of results.suggestions">
              <lucide-icon name="CheckCircle2" class="text-success"></lucide-icon>
              <span>{{ tip }}</span>
            </li>
          </ul>
        </div>

        <!-- Radar Analysis Card -->
        <div class="glass-card radar-card">
          <div class="card-header">
            <h3>Competency Radar</h3>
            <lucide-icon name="Target" class="icon-primary"></lucide-icon>
          </div>
          <div class="radar-container">
            <canvas #radarChart></canvas>
          </div>
        </div>
      </div>
    </div>

    <ng-template #noData>
      <div class="empty-state glass-card">
        <lucide-icon name="AlertCircle" class="empty-icon"></lucide-icon>
        <h2>No Analysis Found</h2>
        <p>Please upload your resume and job description first.</p>
        <button class="btn-primary" (click)="goBack()">Go to Optimization</button>
      </div>
    </ng-template>
  `,
  styles: [`
    .dashboard-wrapper {
      animation: fadeIn 0.5s ease-out;
      padding: 1rem 0;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 3rem;
      padding: 0 0.5rem;
    }

    .header-actions {
      display: flex;
      gap: 1.25rem;
    }

    .btn-back {
      background: none;
      border: none;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: var(--text-muted);
      cursor: pointer;
      font-weight: 600;
      transition: var(--transition);
    }

    .btn-back:hover {
      color: var(--primary);
      transform: translateX(-4px);
    }

    .btn-secondary {
      background-color: var(--bg-light);
      border: 1px solid var(--glass-border);
      color: var(--text-main);
      padding: 0.875rem 1.75rem;
      border-radius: 0.75rem;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.625rem;
      transition: var(--transition);
    }

    .btn-secondary:hover:not(:disabled) {
      background-color: #e2e8f0;
      transform: translateY(-2px);
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 2.5rem;
    }

    .full-width {
      grid-column: 1 / -1;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .card-header h3 {
      font-size: 1.25rem;
      margin: 0;
      font-weight: 800;
    }

    .icon-primary { color: var(--primary); width: 24px; height: 24px; }
    .icon-secondary { color: var(--secondary); width: 24px; height: 24px; }
    .icon-warning { color: #f59e0b; width: 24px; height: 24px; }
    .icon-accent { color: #10b981; width: 24px; height: 24px; }

    .chart-container {
      position: relative;
      height: 280px;
      display: flex;
      justify-content: center;
      margin: 1.5rem 0;
    }

    .score-overlay {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
      display: flex;
      flex-direction: column;
    }

    .score-value {
      font-size: 3.5rem;
      font-weight: 800;
      color: var(--primary);
      line-height: 1;
    }

    .score-label {
      font-size: 1rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-top: 0.25rem;
    }

    .score-desc {
      text-align: center;
      margin-top: 2rem;
      color: var(--text-muted);
      font-size: 1.1rem;
      line-height: 1.6;
    }

    .ats-stats {
      display: flex;
      gap: 3rem;
      margin-bottom: 2.5rem;
      padding: 0 0.5rem;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .stat-val {
      font-size: 2.25rem;
      font-weight: 800;
    }

    .stat-name {
      color: var(--text-muted);
      font-size: 0.875rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .text-success { color: #10b981; }

    .section-scores {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      padding: 0 0.5rem;
    }

    .sec-score {
      display: grid;
      grid-template-columns: 120px 1fr 50px;
      align-items: center;
      gap: 1.5rem;
      font-size: 1rem;
      font-weight: 600;
    }

    .sec-name {
      color: var(--text-main);
    }

    .sec-bar-bg {
      height: 10px;
      background: rgba(226, 232, 240, 0.5);
      border-radius: 5px;
      overflow: hidden;
    }

    .sec-bar-fill {
      height: 100%;
      transition: width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .sec-val {
      text-align: right;
      font-weight: 800;
      color: var(--primary);
    }

    .skills-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 3rem;
      padding: 1rem 0;
    }

    @media (max-width: 968px) {
      .skills-grid { grid-template-columns: 1fr; }
    }

    .chart-box {
      height: 320px;
    }

    .skill-list h4 {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 1.1rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
    }

    .skill-list ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .skill-list li {
      background: var(--bg-light);
      padding: 0.5rem 1rem;
      border-radius: 2rem;
      font-size: 0.9rem;
      font-weight: 600;
      border: 1px solid var(--glass-border);
      box-shadow: 0 2px 4px rgba(0,0,0,0.02);
      transition: var(--transition);
    }

    .skill-list li:hover {
      transform: translateY(-2px);
      border-color: var(--primary);
    }

    .matching h4 { color: #10b981; }
    .missing h4 { color: #f59e0b; }

    .tips-list {
      list-style: none;
      padding: 0 0.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .tips-list li {
      display: flex;
      gap: 1.25rem;
      align-items: flex-start;
      font-size: 1.05rem;
      line-height: 1.5;
      font-weight: 500;
      color: var(--text-main);
    }

    .tips-list li lucide-icon {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      margin-top: 2px;
    }

    .radar-container {
      height: 350px;
      margin: 1rem 0;
    }

    .empty-state {
      text-align: center;
      padding: 6rem 2rem;
      margin-top: 2rem;
    }

    .empty-icon {
      width: 80px;
      height: 80px;
      color: var(--text-muted);
      margin-bottom: 2rem;
      opacity: 0.5;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .confidence-badge {
      margin-top: 2.5rem;
      padding: 1rem 1.25rem;
      background: rgba(16, 185, 129, 0.08);
      color: #10b981;
      border-radius: 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 1rem;
      font-weight: 700;
      border: 1px solid rgba(16, 185, 129, 0.15);
    }

    .ai-suggestions-banner {
      background: linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(99, 102, 241, 0.1));
      border: 1px solid rgba(168, 85, 247, 0.2);
      border-radius: 1.5rem;
      padding: 2.5rem;
      margin-bottom: 3rem;
      backdrop-filter: blur(10px);
    }

    .banner-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .banner-header h3 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, #a855f7, #6366f1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .ai-tips-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .ai-tip-card {
      background: rgba(255, 255, 255, 0.5);
      padding: 1.5rem;
      border-radius: 1rem;
      border: 1px solid rgba(255, 255, 255, 0.5);
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      transition: var(--transition);
    }

    .ai-tip-card:hover {
      transform: translateY(-4px);
      background: rgba(255, 255, 255, 0.8);
      border-color: #a855f7;
    }

    .tip-dot {
      width: 8px;
      height: 8px;
      background: #a855f7;
      border-radius: 50%;
      margin-top: 0.6rem;
      flex-shrink: 0;
      box-shadow: 0 0 10px rgba(168, 85, 247, 0.5);
    }

    .ai-tip-card p {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.5;
    }

    .spin {
      animation: spin 2s linear infinite;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `]
})
export class DashboardComponent implements AfterViewInit {
  readonly store = inject(ResumeStore);
  private router = inject(Router);
  private groqService = inject(GroqService);

  @ViewChild('scoreChart') scoreChartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('skillsChart') skillsChartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('radarChart') radarChartCanvas!: ElementRef<HTMLCanvasElement>;

  isExporting = signal(false);

  constructor() {
    // Effect to re-render charts when analysis results change or theme changes
    effect(() => {
      const results = this.store.analysisResults();
      if (results) {
        // Use a small timeout to ensure DOM is ready
        setTimeout(() => this.renderCharts(results), 0);
      }
    });
  }

  ngAfterViewInit() {
    const results = this.store.analysisResults();
    if (results) {
      this.renderCharts(results);
    }
  }

  getSectionKeys(results: any): string[] {
    return Object.keys(results.sectionScores);
  }

  getSectionValue(results: any, key: string): number {
    return (results.sectionScores as any)[key];
  }

  getScoreColor(score: number): string {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#3b82f6';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  }

  renderCharts(results: any) {
    this.renderScoreChart(results.matchPercentage);
    this.renderSkillsChart(results.keywordDensity);
    this.renderRadarChart();
  }

  renderScoreChart(score: number) {
    if (!this.scoreChartCanvas) return;
    const ctx = this.scoreChartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    // Destroy existing chart if any
    const existingChart = Chart.getChart(this.scoreChartCanvas.nativeElement);
    if (existingChart) existingChart.destroy();

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [score, 100 - score],
          backgroundColor: ['#6366f1', '#e2e8f0'],
          borderWidth: 0,
          circumference: 270,
          rotation: 225,
        }]
      },
      options: {
        cutout: '80%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { enabled: false } }
      }
    });
  }

  renderSkillsChart(density: any) {
    if (!this.skillsChartCanvas) return;
    const ctx = this.skillsChartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    const existingChart = Chart.getChart(this.skillsChartCanvas.nativeElement);
    if (existingChart) existingChart.destroy();

    const labels = Object.keys(density);
    const data = Object.values(density);

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Keyword Density',
          data: data,
          backgroundColor: '#a855f7',
          borderRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, grid: { display: false } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  renderRadarChart() {
    if (!this.radarChartCanvas) return;
    const ctx = this.radarChartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    const existingChart = Chart.getChart(this.radarChartCanvas.nativeElement);
    if (existingChart) existingChart.destroy();

    new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Experience', 'Education', 'Hard Skills', 'Soft Skills', 'Presentation'],
        datasets: [{
          label: 'Current Profile',
          data: [85, 90, 75, 80, 85],
          backgroundColor: 'rgba(99, 102, 241, 0.2)',
          borderColor: '#6366f1',
          pointBackgroundColor: '#6366f1',
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            angleLines: { display: true },
            suggestedMin: 0,
            suggestedMax: 100,
            ticks: { display: false }
          }
        }
      }
    });
  }

  goBack() {
    this.router.navigate(['/wizard']);
  }

  getAiSuggestions() {
    const resume = this.store.resume();
    const jd = this.store.jobDescription();

    if (!resume || !jd) return;

    this.store.setAiLoading(true);
    try {
      this.groqService.getSuggestions(resume.parsedText, jd).subscribe({
        next: (suggestions) => {
          this.store.setAiSuggestions(suggestions);
        },
        error: (err) => {
          console.error('AI Suggestion Error:', err);
          this.store.setError('Failed to fetch AI suggestions. Please check your API key in .env');
        }
      });
    } catch (error: any) {
      console.error('Synchronous AI Error:', error);
      this.store.setError(error.message || 'AI service configuration error.');
    }
  }

  async exportToPDF() {
    this.isExporting.set(true);
    try {
      const element = document.getElementById('report-content');
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: this.store.theme() === 'dark' ? '#0f172a' : '#f8fafc'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`AI-Resume-Analysis-${new Date().getTime()}.pdf`);
    } catch (error) {
      console.error('PDF Export failed', error);
    } finally {
      this.isExporting.set(false);
    }
  }
}
