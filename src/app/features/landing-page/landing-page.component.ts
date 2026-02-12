import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Sparkles, Target, Zap, ShieldCheck, BarChart3, FileDown, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <div class="landing-container">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <div class="badge glass-card">
            <lucide-icon name="Sparkles" class="icon-sm"></lucide-icon>
            <span>Powered by Advanced AI Matching</span>
          </div>
          <h1>Optimize Your Resume for <span class="gradient-text">Success</span></h1>
          <p class="lead">
            Beat the ATS, showcase your strengths, and land more interviews with our AI-powered resume optimizer. 
            Designed for modern professionals and enterprise-ready.
          </p>
          <div class="hero-actions">
            <button class="btn-primary-lg" routerLink="/wizard">
              Start Optimization <lucide-icon name="ArrowRight"></lucide-icon>
            </button>
            <button class="btn-secondary-lg">Watch Demo</button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="dashboard-preview glass-card">
            <div class="preview-header">
              <div class="dots"><span></span><span></span><span></span></div>
              <div class="address-bar">ai-resume-optimizer.io/dashboard</div>
            </div>
            <div class="preview-content">
              <div class="chart-mock">
                <!-- Visual mock of a chart -->
                <div class="ring">
                  <div class="ring-inner">85%</div>
                </div>
              </div>
              <div class="stats-mock">
                <div class="line short"></div>
                <div class="line long"></div>
                <div class="line medium"></div>
              </div>
            </div>
          </div>
          <div class="floating-badge top glass-card">
            <lucide-icon name="Target" class="icon-accent"></lucide-icon>
            <span>98% Match Rate</span>
          </div>
          <div class="floating-badge bottom glass-card">
            <lucide-icon name="Zap" class="icon-primary"></lucide-icon>
            <span>Instant Analysis</span>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features">
        <div class="section-header">
          <h2>Everything You Need to <span class="accent">Win</span></h2>
          <p>Advanced features designed to give you a competitive edge in your job search.</p>
        </div>
        <div class="features-grid">
          <div class="feature-card glass-card" *ngFor="let f of featureList">
            <div class="feature-icon" [style.background]="f.color">
              <lucide-icon [name]="f.icon"></lucide-icon>
            </div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </section>

      <!-- How it Works -->
      <section class="how-it-works">
        <div class="section-header">
          <h2>How It Works</h2>
          <p>Get your resume ready in three simple steps.</p>
        </div>
        <div class="steps-container">
          <div class="step" *ngFor="let s of steps; let i = index">
            <div class="step-num">{{ i + 1 }}</div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.desc }}</p>
          </div>
        </div>
      </section>

      <!-- Stats / Trust -->
      <section class="cta-section glass-card">
        <div class="cta-content">
          <h2>Ready to Land Your Dream Job?</h2>
          <p>Join thousands of professionals who have optimized their careers.</p>
          <button class="btn-primary-lg" routerLink="/wizard">Get Started for Free</button>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .landing-container {
      display: flex;
      flex-direction: column;
      gap: var(--section-gap);
      padding-bottom: 2rem;
    }

    /* Hero */
    .hero {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      align-items: center;
      gap: 5rem;
      padding-top: 2rem;
    }

    @media (max-width: 1024px) {
      .hero { grid-template-columns: 1fr; text-align: center; gap: 3rem; }
      .hero-visual { display: none; }
      .hero-actions { justify-content: center; }
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0.625rem 1.25rem;
      border-radius: 2rem;
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: 2rem;
      background: rgba(99, 102, 241, 0.08);
      border: 1px solid rgba(99, 102, 241, 0.15);
    }

    h1 {
      font-size: 4.5rem;
      line-height: 1.05;
      margin-bottom: 2rem;
      font-weight: 900;
      letter-spacing: -0.04em;
    }

    .lead {
      font-size: 1.35rem;
      color: var(--text-muted);
      margin-bottom: 3rem;
      line-height: 1.5;
      max-width: 600px;
    }

    @media (max-width: 1024px) {
      .lead { margin: 0 auto 3rem; }
    }

    .gradient-text {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-actions {
      display: flex;
      gap: 1.5rem;
    }

    .btn-primary-lg {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      padding: 1.125rem 2.25rem;
      border-radius: 0.875rem;
      font-size: 1.15rem;
      font-weight: 800;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.875rem;
      transition: var(--transition);
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.25);
    }

    .btn-primary-lg:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 24px rgba(99, 102, 241, 0.35);
      filter: brightness(1.1);
    }

    .btn-secondary-lg {
      background: var(--bg-light);
      border: 1px solid var(--glass-border);
      padding: 1.125rem 2.25rem;
      border-radius: 0.875rem;
      font-size: 1.15rem;
      font-weight: 700;
      cursor: pointer;
      transition: var(--transition);
    }

    .btn-secondary-lg:hover { 
      background: #e2e8f0; 
      transform: translateY(-2px);
    }

    /* Visual Mock */
    .hero-visual {
      position: relative;
    }

    .dashboard-preview {
      width: 100%;
      height: 420px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transform: perspective(1200px) rotateY(-12deg) rotateX(4deg);
      box-shadow: 30px 50px 80px rgba(0,0,0,0.15);
      border-radius: 1rem;
    }

    .preview-header {
      background: rgba(0,0,0,0.05);
      padding: 1rem;
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .dots { display: flex; gap: 0.5rem; }
    .dots span { width: 10px; height: 10px; border-radius: 50%; background: #cbd5e1; }
    .address-bar { font-size: 0.8rem; color: #94a3b8; flex: 1; text-align: center; }

    .preview-content {
      flex: 1;
      padding: 3rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2.5rem;
    }

    .chart-mock .ring {
      width: 140px;
      height: 140px;
      border-radius: 50%;
      border: 16px solid var(--primary);
      border-right-color: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ring-inner { font-size: 1.75rem; font-weight: 900; color: var(--primary); }

    .stats-mock { width: 100%; display: flex; flex-direction: column; gap: 1rem; }
    .line { height: 10px; border-radius: 5px; background: rgba(226, 232, 240, 0.8); }
    .line.short { width: 45%; }
    .line.long { width: 85%; }
    .line.medium { width: 65%; }

    .floating-badge {
      position: absolute;
      padding: 1.125rem 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.875rem;
      font-weight: 800;
      z-index: 10;
      border-radius: 1rem;
    }

    .floating-badge.top { top: -25px; right: -10px; }
    .floating-badge.bottom { bottom: 30px; left: -30px; }
    .floating-badge lucide-icon { width: 22px; height: 22px; }

    /* Features */
    .section-header {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 5rem;
    }

    .section-header h2 { font-size: 3rem; margin-bottom: 1.25rem; font-weight: 800; }
    .section-header p { color: var(--text-muted); font-size: 1.2rem; line-height: 1.6; }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2.5rem;
    }

    .feature-card {
      padding: 3rem;
      transition: var(--transition);
    }

    .feature-card:hover { 
      transform: translateY(-8px); 
      border-color: var(--primary);
      box-shadow: 0 20px 40px rgba(0,0,0,0.05);
    }

    .feature-icon {
      width: 60px;
      height: 60px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      margin-bottom: 2rem;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }

    .feature-icon lucide-icon { width: 28px; height: 28px; }

    .feature-card h3 { margin-bottom: 1.25rem; font-size: 1.35rem; font-weight: 800; }
    .feature-card p { color: var(--text-muted); line-height: 1.7; font-size: 1rem; }

    /* Steps */
    .steps-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4rem;
    }

    @media (max-width: 768px) { .steps-container { grid-template-columns: 1fr; gap: 3rem; } }

    .step { text-align: center; position: relative; }
    .step-num {
      width: 56px;
      height: 56px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 1.5rem;
      margin: 0 auto 2rem;
      box-shadow: 0 10px 25px rgba(99, 102, 241, 0.35);
    }

    .step h3 { margin-bottom: 1.25rem; font-size: 1.35rem; font-weight: 800; }
    .step p { color: var(--text-muted); font-size: 1.05rem; line-height: 1.6; }

    /* CTA Section */
    .cta-section {
      text-align: center;
      padding: 6rem 3rem;
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(168, 85, 247, 0.08));
      border-radius: 2rem;
    }

    .cta-content h2 { font-size: 3rem; margin-bottom: 1.5rem; font-weight: 800; }
    .cta-content p { font-size: 1.35rem; color: var(--text-muted); margin-bottom: 3.5rem; }
    .cta-content .btn-primary-lg { margin: 0 auto; }
  `]
})
export class LandingPageComponent {
  featureList = [
    { title: 'AI Matching Engine', desc: 'Industry-leading algorithms analyze your resume against specific job requirements.', icon: 'Zap', color: '#a855f7' },
    { title: 'ATS Score Scanner', desc: 'See exactly how Applicant Tracking Systems see your resume and fix issues instantly.', icon: 'ShieldCheck', color: '#10b981' },
    { title: 'Skill Gap Analysis', desc: 'Identify critical missing keywords and skills required to land the interview.', icon: 'BarChart3', color: '#6366f1' },
    { title: 'Professional Export', desc: 'Generate and download detailed analysis reports in high-quality PDF format.', icon: 'FileDown', color: '#ec4899' }
  ];

  steps = [
    { title: 'Upload Resume', desc: 'Upload your existing resume in PDF or DOCX format.' },
    { title: 'Paste Job Details', desc: 'Provide the job description you are targeting.' },
    { title: 'Get Analysis', desc: 'Receive instant insights and optimization tips.' }
  ];
}
