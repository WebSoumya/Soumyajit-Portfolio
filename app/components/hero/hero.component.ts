import { Component } from '@angular/core';
@Component({
  selector: 'app-hero',
  template: `
    <section class="hero">
       <div class="hero-left">
    <h1>Soumyajit Das</h1>
    <p class="lead">
      Java Back-End Developer — building scalable insurance and enterprise solutions.  
      <br>Retro Enthusiast 🚀
    </p>
    <div style="margin-top:16px;display:flex;gap:12px">
      <a class="button" href="#projects">View Projects</a>
      <a class="button" href="mailto:rupamandsoumya98@gmail.com">Contact</a>
    </div>
  </div>
      <div class="hero-right">
        <div class="terminal">
<pre>
/* Consultant - LTIMindtree */
> role: Package Implementation
> stack: Java, Spring Boot, Microservices
</pre>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {}
