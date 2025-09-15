import { Component } from '@angular/core';
@Component({
  selector: 'app-experience',
  template: `
    <section class="section">
      <div class="section-title"><h2>Experience</h2></div>
      <div class="grid">
        <div class="card">
          <h3>LTIMindtree — Consultant</h3>
          <p style="color:var(--muted)">July 2022 — Present</p>
          <ul>
            <li>Led migration of monolithic insurance system to microservices on GKE, improving scalability by 40%.</li>
            <li>Implemented Resilience4j for circuit breaking and retries.</li>
            <li>Added Redis/Caffeine caching — throughput +20%.</li>
            <li>Integrated JWT-based authentication and Stripe payment microservice (in progress).</li>
          </ul>
        </div>
        <div class="card">
          <h3>Education</h3>
          <p style="color:var(--muted)">Netaji Subhash Engineering College — B.Tech (2018–2022)</p>
          <p>CGPA: 8.56/10</p>
        </div>
      </div>
    </section>
  `
})
export class ExperienceComponent {}
