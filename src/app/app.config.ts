import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { LUCIDE_ICONS, LucideIconProvider, Sparkles, Moon, Sun, UserCircle, Upload, CheckCircle, FileText, Search, ArrowRight, Loader2, Download, Share2, ArrowLeft, CheckCircle2, AlertCircle, Lightbulb, Trophy, Target, Zap, ShieldCheck, BarChart3, FileDown } from 'lucide-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-bottom-right',
      preventDuplicates: true,
    }),
    {
      provide: LUCIDE_ICONS,
      multi: true,
      useValue: new LucideIconProvider({
        Sparkles, Moon, Sun, UserCircle, Upload, CheckCircle, FileText, Search, ArrowRight, Loader2, Download, Share2, ArrowLeft, CheckCircle2, AlertCircle, Lightbulb, Trophy, Target, Zap, ShieldCheck, BarChart3, FileDown
      })
    }
  ]
};
