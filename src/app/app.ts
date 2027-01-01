import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PROFILE,
  STATS,
  CV_DOWNLOADS,
  SKILL_GROUPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  EXPERIENCE,
  TRAINING,
  EDUCATION,
  REFERENCE,
  ProjectCategory,
  ProjectItem,
} from './data/portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  readonly profile = PROFILE;
  readonly stats = STATS;
  readonly cvDownloads = CV_DOWNLOADS;
  readonly skillGroups = SKILL_GROUPS;
  readonly categories = PROJECT_CATEGORIES;
  readonly experience = EXPERIENCE;
  readonly training = TRAINING;
  readonly education = EDUCATION;
  readonly reference = REFERENCE;
  readonly currentYear = new Date().getFullYear();

  readonly isDark = signal(false);
  readonly menuOpen = signal(false);
  readonly selectedCategory = signal<ProjectCategory>('All');
  readonly activeProject = signal<ProjectItem | null>(null);
  readonly copiedField = signal<'email' | 'phone' | null>(null);
  readonly formStatus = signal<'idle' | 'sending' | 'success' | 'error'>('idle');
  readonly formMessage = signal('');

  readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return PROJECTS;
    return PROJECTS.filter(
      (p) => p.category === cat || (p.secondaryCategories?.includes(cat) ?? false)
    );
  });

  ngOnInit(): void {
    const saved = localStorage.getItem('fh-portfolio-theme');
    if (saved === 'dark') {
      this.isDark.set(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }

  toggleTheme(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('fh-portfolio-theme', next ? 'dark' : 'light');
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  selectCategory(cat: ProjectCategory): void {
    this.selectedCategory.set(cat);
  }

  openProject(project: ProjectItem): void {
    this.activeProject.set(project);
    document.body.style.overflow = 'hidden';
  }

  closeProject(): void {
    this.activeProject.set(null);
    document.body.style.overflow = '';
  }

  copyText(text: string, field: 'email' | 'phone'): void {
    navigator.clipboard?.writeText(text).catch(() => {});
    this.copiedField.set(field);
    setTimeout(() => {
      if (this.copiedField() === field) {
        this.copiedField.set(null);
      }
    }, 2000);
  }

  async sendEmail(event: Event, form: HTMLFormElement, name: string, email: string, subject: string, message: string): Promise<void> {
    event.preventDefault();
    if (this.formStatus() === 'sending') return;

    this.formStatus.set('sending');
    this.formMessage.set('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${this.profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _subject: subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
          message: message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      const data = await res.json();
      if (data.success === 'true' || data.success === true) {
        this.formStatus.set('success');
        this.formMessage.set('Message sent successfully! Thank you — I will get back to you soon.');
        form.reset();
      } else {
        throw new Error(data.message || 'Could not send message');
      }
    } catch {
      this.formStatus.set('error');
      this.formMessage.set('Could not send automatically right now. Please email me directly at ' + this.profile.email);
    }
  }
}
