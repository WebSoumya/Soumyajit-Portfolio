import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" class="about section">
      <div class="card">
        <h2>About Me</h2>
        <p>
          I am a Java Developer with 3+ years of experience
          working on insurance and enterprise applications. Skilled in building
          scalable, reliable, and modern applications with Spring Boot,
          Microservices, Docker, Kubernetes.
        </p>
        <p>
          Passionate about technology, problem solving, and Rest-APIs.
        </p>
      </div>
    </section>
  `,
  styles: [`
    h2 { margin-bottom: 12px; }
  `]
})
export class AboutComponent {}
