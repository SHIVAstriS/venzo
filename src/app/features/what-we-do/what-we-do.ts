
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Service {
  number: string;
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-what-we-do',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './what-we-do.html',
  styleUrl: './what-we-do.scss'
})
export class WhatWeDo {

  showAllServices = false;

  services: Service[] = [
    {
      number: '01',
      icon: '⌘',
      title: 'Custom Software Development',
      description: 'Tailored software solutions designed to solve complex business challenges.'
    },
    {
      number: '02',
      icon: '◈',
      title: 'Web Development',
      description: 'Modern, scalable and high-performance web applications.'
    },
    {
      number: '03',
      icon: '✳',
      title: 'AI & Automation',
      description: 'Intelligent automation and AI-powered business solutions.'
    },
    {
      number: '04',
      icon: '☁',
      title: 'Cloud & DevOps',
      description: 'Scalable cloud infrastructure and streamlined deployment.'
    },
    {
      number: '05',
      icon: '▦',
      title: 'Enterprise Solutions',
      description: 'Integrated platforms to simplify business operations.'
    },
    {
      number: '06',
      icon: '✧',
      title: 'UI/UX & Product Design',
      description: 'User-focused digital experiences with intuitive interfaces.'
    },
    {
      number: '07',
      icon: '⌘',
      title: 'Mobile App Development',
      description: 'Powerful Android and iOS applications for modern businesses.'
    },
    {
      number: '08',
      icon: '⌁',
      title: 'API Development & Integration',
      description: 'Secure APIs and seamless third-party integrations.'
    },
    {
      number: '09',
      icon: '◉',
      title: 'Cybersecurity Solutions',
      description: 'Protecting applications, systems and business data.'
    },
    {
      number: '10',
      icon: '▤',
      title: 'Data Analytics & BI',
      description: 'Turning business data into meaningful insights.'
    },
    {
      number: '11',
      icon: '◇',
      title: 'Digital Transformation',
      description: 'Modernizing business processes through technology.'
    },
    {
      number: '12',
      icon: '⚙',
      title: 'IT Consulting & Support',
      description: 'Technology guidance and ongoing technical assistance.'
    }
  ];

  get visibleServices(): Service[] {
    return this.showAllServices
      ? this.services
      : this.services.slice(0, 6);
  }

  toggleServices(): void {
    this.showAllServices = !this.showAllServices;
  }
}
