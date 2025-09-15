import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  template: `
    <div class="header-pixel"></div>
    <div class="container">
      <app-navbar></app-navbar>
      <app-hero></app-hero>
      <app-about></app-about>
      <app-experience></app-experience>
      <app-projects></app-projects>
      <app-skills></app-skills>
      <app-contact></app-contact>
      <div class="footer">© {{year}} Soumyajit Das — Retro Portfolio</div>
    </div>
  `
})
export class AppComponent {
  year = new Date().getFullYear();
}
