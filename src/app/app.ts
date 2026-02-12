import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ResumeStore } from './store/resume.store';
import { LucideAngularModule, Sparkles, Moon, Sun, UserCircle } from 'lucide-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    LucideAngularModule
  ],
  template: `
    <div [class.dark-theme]="store.theme() === 'dark'" class="app-container">
      <header class="main-header glass-card">
        <div class="logo" routerLink="/">
          <lucide-icon name="Sparkles" class="logo-icon"></lucide-icon>
          <span>AI Resume <span class="accent">Optimizer</span></span>
        </div>
        
        <nav class="main-nav">
          <a routerLink="/wizard" routerLinkActive="active">Optimization</a>
          <a routerLink="/dashboard" routerLinkActive="active">Results</a>
        </nav>

        <div class="header-actions">
          <button class="btn-primary" routerLink="/wizard" *ngIf="store.analysisResults() === null">Get Started</button>
          <button class="theme-toggle" (click)="store.toggleTheme()" [title]="'Toggle ' + (store.theme() === 'light' ? 'Dark' : 'Light') + ' Mode'">
            <lucide-icon [name]="store.theme() === 'light' ? 'Moon' : 'Sun'"></lucide-icon>
          </button>
          <div class="user-profile">
            <lucide-icon name="UserCircle"></lucide-icon>
          </div>
        </div>
      </header>

      <main class="content-area">
        <router-outlet></router-outlet>
      </main>

      <footer class="main-footer">
        <p>&copy; 2024 AI Resume Optimizer. Production-Grade Angular Dashboard.</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background-color: var(--bg-light);
      color: var(--text-main);
      transition: var(--transition);
    }

    .main-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 2.5rem;
      margin: 1.5rem auto;
      max-width: calc(var(--container-max-width) + 2rem);
      width: calc(100% - 3rem);
      z-index: 100;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.875rem;
      font-size: 1.35rem;
      font-weight: 800;
      cursor: pointer;
      transition: var(--transition);
    }

    .logo:hover { transform: scale(1.02); }
    .logo-icon { color: var(--primary); width: 28px; height: 28px; }
    .accent { color: var(--primary); }

    .main-nav {
      display: flex;
      gap: 2.5rem;
    }

    .main-nav a {
      text-decoration: none;
      color: var(--text-muted);
      font-weight: 600;
      font-size: 0.95rem;
      transition: var(--transition);
      position: relative;
      padding: 0.5rem 0;
    }

    .main-nav a:hover, .main-nav a.active {
      color: var(--primary);
    }

    .main-nav a.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2px;
      border-radius: 2px;
      background: var(--primary);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 1.75rem;
    }

    .theme-toggle {
      background: none;
      border: none;
      color: var(--text-main);
      cursor: pointer;
      display: flex;
      align-items: center;
      padding: 0.5rem;
      border-radius: 50%;
      transition: var(--transition);
    }

    .theme-toggle:hover { 
      background: rgba(99, 102, 241, 0.1);
      color: var(--primary);
    }

    .content-area {
      flex: 1;
      max-width: var(--container-max-width);
      width: 100%;
      margin: 0 auto;
      padding: 3rem var(--container-padding) var(--section-gap);
    }

    .main-footer {
      padding: 4rem 2rem;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.95rem;
      border-top: 1px solid var(--glass-border);
    }
  `]
})
export class App {
  readonly store = inject(ResumeStore);
}
