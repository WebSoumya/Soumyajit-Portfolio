import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  template: `
    <section id="skills" class="section">
      <div class="section-title"><h2>Skills</h2></div>
      <div class="card skills-card">
        <div *ngFor="let cat of skills" class="skill-category">
          <h4>{{cat.category}}</h4>
          <ul>
            <li *ngFor="let s of cat.items">{{s}}</li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-card { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
    .skill-category { background:#081225; padding:14px; border-radius:8px; border:1px solid rgba(0,255,234,0.1); }
    h4 { color:#00ffea; margin-bottom:8px; font-family:monospace; }
    ul { padding-left:18px; margin:0; }
    li { font-size:13px; color:#9aa7b2; margin-bottom:4px; }
  `]
})
export class SkillsComponent {
  skills = [
    { category: "Java", items: ["Core Java", "Java 8", "Collection Framework", "Exception Handling", "Threading"] },
    { category: "Spring", items: ["Spring Boot", "Dependency Injection", "Annotations", "Rest-API", "Spring Security", "Hibernate", "Spring Data JPA", "JDBC"] },
    { category: "Microservices", items: ["Spring Cloud", "Feign Client", "Naming Server", "API Gateway", "Spring Cloud Config"] },
    { category: "Servers", items: ["Oracle WebLogic", "Embedded Apache Tomcat"] },
    { category: "Build & Version Control", items: ["GIT", "GitHub", "Bitbucket", "Maven", "SourceTree"] },
    { category: "Logging / Caching / Resilience / Monitoring", items: ["Slf4j", "Redis", "Caffeine", "Resilience4j", "Zipkin", "Prometheus", "Grafana"] },
    { category: "AI-Paired Programming", items: ["GitHub Copilot", "ChatGPT"] },
    { category: "Testing", items: ["Junit", "Mockito", "Postman"] },
    { category: "IDE", items: ["Eclipse", "STS", "VS Code"] },
    { category: "Database", items: ["Oracle SQL", "MySQL"] },
    { category: "Deployments", items: ["Docker", "Kubernetes"] },
    { category: "Web Technologies", items: ["HTML", "CSS", "Basic Angular"] },
    { category: "Methodologies", items: ["Agile", "OOPs", "SAGA"] },
    { category: "Scrum Tool", items: ["Jira"] }
  ];
}
