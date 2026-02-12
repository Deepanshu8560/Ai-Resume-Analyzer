import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LucideAngularModule, Upload, FileText, CheckCircle, Search, ArrowRight, Loader2 } from 'lucide-angular';
import { ResumeStore } from '../../store/resume.store';
import { AnalysisService } from '../../services/analysis.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-resume-upload',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressBarModule,
    LucideAngularModule
  ],
  template: `
    <div class="wizard-wrapper glass-card">
      <mat-stepper #stepper [linear]="true">
        <!-- Step 1: Upload Resume -->
        <mat-step [stepControl]="resumeForm">
          <ng-template matStepLabel>Upload Resume</ng-template>
          <div class="step-content">
            <div class="upload-area" (click)="fileInput.click()" [class.has-file]="selectedFile()">
              <input #fileInput type="file" (change)="onFileSelected($event)" accept=".pdf,.docx" hidden>
              <lucide-icon [name]="selectedFile() ? 'CheckCircle' : 'Upload'" class="upload-icon"></lucide-icon>
              <h3>{{ selectedFile() ? selectedFile()?.name : 'Click to upload your resume' }}</h3>
              <p>Supports PDF and DOCX formats</p>
            </div>
            <div class="actions">
              <button mat-flat-button color="primary" matStepperNext [disabled]="!selectedFile()">
                Next Step <lucide-icon name="ArrowRight" class="btn-icon"></lucide-icon>
              </button>
            </div>
          </div>
        </mat-step>

        <!-- Step 2: Job Description -->
        <mat-step [stepControl]="jdForm">
          <ng-template matStepLabel>Paste Job Description</ng-template>
          <div class="step-content">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Job Description</mat-label>
              <textarea matInput placeholder="Paste the job description here..." rows="10" [formControl]="jdControl"></textarea>
            </mat-form-field>
            <div class="actions">
              <button mat-button matStepperPrevious>Back</button>
              <button mat-flat-button color="primary" matStepperNext [disabled]="jdForm.invalid">
                Review & Confirm
              </button>
            </div>
          </div>
        </mat-step>

        <!-- Step 3: Review & Confirm -->
        <mat-step>
          <ng-template matStepLabel>Analyze</ng-template>
          <div class="step-content confirmation">
            <div class="review-card">
              <div class="review-item">
                <lucide-icon name="FileText"></lucide-icon>
                <div>
                  <strong>Resume:</strong>
                  <span>{{ selectedFile()?.name }}</span>
                </div>
              </div>
              <hr>
              <div class="review-item">
                <lucide-icon name="Search"></lucide-icon>
                <div>
                  <strong>Job Description:</strong>
                  <p class="jd-preview">{{ jdControl.value | slice:0:150 }}...</p>
                </div>
              </div>
            </div>

            <div class="analysis-status" *ngIf="isAnalyzing()">
              <lucide-icon name="Loader2" class="spin"></lucide-icon>
              <p>AI Matching Engine is analyzing your profile...</p>
              <mat-progress-bar mode="indeterminate"></mat-progress-bar>
            </div>

            <div class="actions" *ngIf="!isAnalyzing()">
              <button mat-button matStepperPrevious>Back</button>
              <button mat-flat-button color="accent" (click)="startAnalysis()">
                Start Analysis
              </button>
            </div>
          </div>
        </mat-step>
      </mat-stepper>

      <!-- History Section (Visible when not in the middle of a process) -->
      <div class="history-section" *ngIf="store.history().length > 0 && !isAnalyzing()">
        <header class="section-header">
          <h3>Recent Analyses</h3>
          <lucide-icon name="Search"></lucide-icon>
        </header>
        <div class="history-grid">
          <div class="history-item glass-card" *ngFor="let item of store.history()" (click)="loadFromHistory(item)">
            <div class="item-info">
              <span class="file-name">{{ item.fileName }}</span>
              <span class="date">{{ item.date | date:'short' }}</span>
            </div>
            <div class="item-score" [style.color]="getMatchColor(item.matchPercentage)">
              {{ item.matchPercentage }}%
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .wizard-wrapper {
      max-width: 900px;
      margin: 0 auto;
      overflow: hidden;
      animation: fadeIn 0.5s ease-out;
    }

    .step-content {
      padding: 3rem;
      display: flex;
      flex-direction: column;
      gap: 2.5rem;
    }

    .upload-area {
      border: 2px dashed rgba(148, 163, 184, 0.5);
      border-radius: 1.25rem;
      padding: 5rem 3rem;
      text-align: center;
      cursor: pointer;
      transition: var(--transition);
      background: rgba(248, 250, 252, 0.5);
    }

    .upload-area:hover, .upload-area.has-file {
      border-color: var(--primary);
      background: rgba(99, 102, 241, 0.05);
      transform: translateY(-2px);
    }

    .upload-icon {
      width: 60px;
      height: 60px;
      color: var(--primary);
      margin-bottom: 1.5rem;
    }

    .full-width {
      width: 100%;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 1.25rem;
      margin-top: 1.5rem;
      padding: 0 0.5rem;
    }

    .btn-icon {
      width: 20px;
      height: 20px;
      margin-left: 0.625rem;
    }

    .review-card {
      background: rgba(248, 250, 252, 0.5);
      padding: 2.5rem;
      border-radius: 1.25rem;
      border: 1px solid var(--glass-border);
    }

    .review-item {
      display: flex;
      align-items: flex-start;
      gap: 1.25rem;
      margin: 1.5rem 0;
    }

    .jd-preview {
      color: var(--text-muted);
      font-size: 1rem;
      margin-top: 0.5rem;
      line-height: 1.6;
    }

    .analysis-status {
      text-align: center;
      padding: 4rem 2rem;
    }

    .spin {
      animation: spin 2s linear infinite;
      width: 48px;
      height: 48px;
      color: var(--primary);
      margin-bottom: 2rem;
    }

    .confidence-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 1rem;
      background: rgba(16, 185, 129, 0.08);
      color: #10b981;
      border-radius: 2rem;
      font-size: 0.875rem;
      font-weight: 700;
      margin-top: 2rem;
      border: 1px solid rgba(16, 185, 129, 0.15);
    }

    .history-section {
      padding: 4rem var(--container-padding);
      border-top: 1px dashed var(--glass-border);
      background: rgba(0, 0, 0, 0.01);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2.5rem;
    }

    .section-header h2 {
      font-size: 1.75rem;
      font-weight: 800;
    }

    .history-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.5rem;
    }

    .history-item {
      padding: 1.25rem 1.5rem;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: var(--transition);
      border-radius: 1rem;
    }

    .history-item:hover {
      transform: translateY(-4px);
      border-color: var(--primary);
      box-shadow: 0 10px 20px rgba(0,0,0,0.05);
    }

    .item-info {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    }

    .file-name {
      font-weight: 700;
      font-size: 1rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 160px;
    }

    .date {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .item-score {
      font-weight: 900;
      font-size: 1.25rem;
      color: var(--primary);
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ResumeUploadComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  public store = inject(ResumeStore);
  private analysisService = inject(AnalysisService);
  private toastr = inject(ToastrService);

  selectedFile = signal<File | null>(null);
  isAnalyzing = signal(false);

  resumeForm = this.fb.group({
    file: [null, Validators.required]
  });

  jdControl = this.fb.control('', [Validators.required, Validators.minLength(50)]);
  jdForm = this.fb.group({
    jd: this.jdControl
  });

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile.set(file);
      this.resumeForm.patchValue({ file });
      this.toastr.success('Resume uploaded successfully!');
    }
  }

  startAnalysis() {
    const file = this.selectedFile();
    const jd = this.jdControl.value;

    if (!file || !jd) return;

    this.isAnalyzing.set(true);
    this.store.setLoading(true);
    this.store.setJobDescription(jd);

    // First parse the file
    this.analysisService.parseFile(file).subscribe({
      next: (parsedData) => {
        this.store.setResume(parsedData);

        // Then analyze
        this.analysisService.analyzeResume(parsedData, jd).subscribe({
          next: (results) => {
            this.store.setAnalysisResults(results);
            this.isAnalyzing.set(false);
            this.toastr.success('Analysis complete!');
            this.router.navigate(['/dashboard']);
          },
          error: (err) => {
            this.handleError(err);
          }
        });
      },
      error: (err) => {
        this.handleError(err);
      }
    });
  }

  loadFromHistory(item: any) {
    this.store.setAnalysisResults(item.results);
    this.router.navigate(['/dashboard']);
  }

  getMatchColor(score: number): string {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#3b82f6';
    return '#f59e0b';
  }

  private handleError(err: any) {
    this.isAnalyzing.set(false);
    this.store.setError(err.message);
    this.toastr.error('Analysis failed: ' + err.message);
  }
}
