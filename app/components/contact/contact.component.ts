import { Component } from '@angular/core';
@Component({
  selector: 'app-contact',
  template: `
    <section id="contact" class="section">
      <div class="section-title"><h2>Contact</h2></div>
      <div class="card" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <h3>Get in touch</h3>
          <p style="color:var(--muted)">Email: <a href="mailto:rupamandsoumya98@gmail.com">Email</a></p>
          <p style="color:var(--muted)">LinkedIn: <a href="https://www.linkedin.com/in/soumyajit-das-3b89311b3/">soumyajit-das</a></p>
          <p style="color:var(--muted)">Portfolio: <a href="https://websoumya.github.io/My-Portfolio/home">websoumya.github.io</a></p>
        </div>
        <div style="flex:1;min-width:240px">
          <h4>Quick message</h4>
          <form (submit)="onSubmit($event)">
            <input name="name" placeholder="Your name" style="width:100%;padding:10px;margin-bottom:8px;border-radius:6px;border:1px solid var(--muted)" required>
            <input name="email" placeholder="Your email" style="width:100%;padding:10px;margin-bottom:8px;border-radius:6px;border:1px solid var(--muted)" required>
            <textarea name="message" placeholder="Message" style="width:100%;padding:10px;border-radius:6px;border:1px solid var(--muted)" rows="4" required></textarea>
            <div style="margin-top:8px"><button class="button" type="submit">Send</button></div>
          </form>
        </div>
      </div>
    </section>
  `
})
export class ContactComponent{
  onSubmit(e:any){
    e.preventDefault();
    alert('Thanks — message captured locally. Hook this up to a backend or Formspree.');
  }
}
