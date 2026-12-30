
import {
  Component,
  AfterViewInit,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// In @Component:

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  stats = [
    { value: 0, target: 2, suffix: '+', label: 'Digital products' },
    { value: 0, target: 100, suffix: '%', label: 'Commitment to quality' },
    { value: 0, target: 24, suffix: '/7', label: 'Technology mindset' },
    { value: 0, target: 1, suffix: '', label: 'Vision for innovation' }
  ];

  ngAfterViewInit(): void {
    this.initAnimations();
  }

  initAnimations(): void {
    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            if (entry.target.classList.contains('stat-section')) {
              this.animateCounters();
            }

            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.reveal, .stat-section')
      .forEach(element => this.observer?.observe(element));
  }

  animateCounters(): void {
    this.stats.forEach((stat, index) => {
      const duration = 1500;
      const start = performance.now();

      const update = (current: number) => {
        const progress = Math.min((current - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        this.stats[index].value = Math.floor(stat.target * eased);

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}