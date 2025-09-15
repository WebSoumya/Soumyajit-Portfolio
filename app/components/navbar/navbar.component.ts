import { Component } from '@angular/core';
@Component({
  selector: 'app-navbar',
  template: `
    <header class="header">
      <div class="brand">
        <div class="logo">SD</div>
        <div>
          <div style="font-weight:700">Soumyajit Das</div>
          <div style="font-size:12px;color:var(--muted)">Java Full Stack & UI Developer</div>
        </div>
      </div>
      <nav class="nav">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  `
})
export class NavbarComponent {}
