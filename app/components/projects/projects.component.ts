import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  template: `
    <section id="projects" class="section">
      <div class="section-title"><h2>Projects</h2></div>
      <div class="projects-grid">
        <div class="project-card" *ngFor="let p of projects">
          <div class="project-header">
            <span class="project-title">{{p.title}}</span>
          </div>
          <p class="project-desc">{{p.desc}}</p>
          <div class="tags">
            <span *ngFor="let t of p.tags" class="tag">{{t}}</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px;
    }
    .project-card {
      background: #081225;
      border: 1px solid rgba(0,255,234,0.1);
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.6);
      font-family: monospace;
    }
    .project-header {
      border-bottom: 1px dashed rgba(255,255,255,0.1);
      margin-bottom: 10px;
      padding-bottom: 6px;
    }
    .project-title {
      color: #00ffea;
      font-size: 14px;
      font-weight: bold;
    }
    .project-desc {
      font-size: 12px;
      line-height: 1.4;
      color: #9aa7b2;
    }
    .tags {
      margin-top: 8px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tag {
      font-size: 11px;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(255,77,109,0.1);
      color: #ff4d6d;
      border: 1px solid rgba(255,77,109,0.2);
    }
  `]
})
export class ProjectsComponent {
  projects = [
    {
      title: "Insurance App Modernization",
      desc: "Migrated monolithic insurance system to microservices with Docker & GKE. Improved scalability by 40% and response times by 25%.",
      tags: ["Spring Boot", "Docker", "Kubernetes", "Microservices"]
    },
    {
      title: "Resilience & Monitoring",
      desc: "Implemented Resilience4j patterns, Grafana dashboards, and Prometheus monitoring. Reduced downtime by 30%.",
      tags: ["Resilience4j", "Grafana", "Prometheus"]
    },
    {
      title: "Stripe Payment Microservice",
      desc: "Building secure payment provider microservice integrated with insurance app. Supports JWT auth and scalable transaction flow.",
      tags: ["Stripe", "Spring Boot", "REST API"]
    }
  ];
}
