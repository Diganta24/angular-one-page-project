import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="topbar">
      <div class="container nav">
        <div class="brand">MyAngularSite</div>
        <nav>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <p class="eyebrow">Angular One Page Starter</p>
            <h1>Build and launch a clean one-page website fast.</h1>
            <p class="lead">
              This sample project uses a standalone Angular component and modern Angular setup.
              You can turn it into a portfolio, product landing page, agency site, or business homepage.
            </p>
            <div class="actions">
              <a class="btn btn-primary" href="#contact">Get Started</a>
              <a class="btn btn-secondary" href="#features">See Features</a>
            </div>
          </div>

          <div class="hero-card">
            <div class="stat">
              <span class="stat-number">01</span>
              <span>Single page layout</span>
            </div>
            <div class="stat">
              <span class="stat-number">02</span>
              <span>Responsive sections</span>
            </div>
            <div class="stat">
              <span class="stat-number">03</span>
              <span>Easy to customize</span>
            </div>
          </div>
        </div>
      </section>

      <section id="features" class="section">
        <div class="container">
          <p class="section-tag">Features</p>
          <h2>Everything you need for a starter landing page</h2>
          <div class="cards">
            <article class="card" *ngFor="let feature of features">
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="about" class="section alt-section">
        <div class="container about-grid">
          <div>
            <p class="section-tag">About</p>
            <h2>Simple structure, modern Angular style</h2>
            <p>
              This app is intentionally lightweight so you can understand the structure quickly.
              Replace the text, colors, and sections with your own content.
            </p>
          </div>
          <div class="checklist">
            <div *ngFor="let item of checklist">✓ {{ item }}</div>
          </div>
        </div>
      </section>

      <section id="contact" class="section">
        <div class="container contact-box">
          <div>
            <p class="section-tag">Contact</p>
            <h2>Ready to customize this project?</h2>
            <p>Update this section with your email, form, phone number, or social links.</p>
          </div>
          <a class="btn btn-primary" href="mailto:you@example.com">Email Me</a>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .container {
      width: min(1120px, calc(100% - 32px));
      margin: 0 auto;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      backdrop-filter: blur(12px);
      background: rgba(15, 23, 42, 0.72);
      border-bottom: 1px solid var(--border);
    }

    .nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 72px;
      gap: 16px;
    }

    .brand {
      font-weight: 800;
      letter-spacing: 0.4px;
    }

    nav {
      display: flex;
      gap: 18px;
      color: var(--muted);
      font-size: 0.95rem;
    }

    .hero {
      padding: 88px 0 60px;
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 28px;
      align-items: center;
    }

    .eyebrow,
    .section-tag {
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 1.8px;
      font-size: 0.8rem;
      font-weight: 700;
      margin-bottom: 12px;
    }

    h1 {
      font-size: clamp(2.4rem, 6vw, 4.6rem);
      line-height: 1.05;
      margin: 0 0 18px;
    }

    h2 {
      font-size: clamp(1.8rem, 4vw, 2.8rem);
      margin: 0 0 14px;
    }

    h3 {
      margin-top: 0;
      margin-bottom: 10px;
    }

    .lead,
    p {
      color: var(--muted);
      line-height: 1.7;
      font-size: 1rem;
    }

    .actions {
      display: flex;
      gap: 14px;
      margin-top: 28px;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 46px;
      padding: 0 20px;
      border-radius: 999px;
      border: 1px solid var(--border);
      font-weight: 700;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--primary), var(--primary-strong));
      color: #062033;
      border: none;
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.04);
    }

    .hero-card,
    .card,
    .contact-box,
    .checklist {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 24px;
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
    }

    .hero-card {
      padding: 26px;
      display: grid;
      gap: 16px;
    }

    .stat {
      padding: 18px;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.04);
      display: flex;
      align-items: center;
      gap: 14px;
      font-weight: 600;
    }

    .stat-number {
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: rgba(56, 189, 248, 0.18);
      color: var(--primary);
      font-weight: 800;
    }

    .section {
      padding: 48px 0 78px;
    }

    .alt-section {
      background: rgba(255, 255, 255, 0.03);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 28px;
    }

    .card {
      padding: 24px;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 22px;
      align-items: center;
    }

    .checklist {
      padding: 24px;
      display: grid;
      gap: 14px;
      font-weight: 600;
    }

    .contact-box {
      padding: 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }

    @media (max-width: 900px) {
      .hero-grid,
      .about-grid,
      .cards {
        grid-template-columns: 1fr;
      }

      .nav {
        flex-direction: column;
        justify-content: center;
        padding: 14px 0;
      }
    }

    @media (max-width: 560px) {
      nav {
        flex-wrap: wrap;
        justify-content: center;
      }

      .hero {
        padding-top: 54px;
      }
    }
  `]
})
export class AppComponent {
  features = [
    {
      title: 'Modern Angular setup',
      description: 'Uses a standalone root component so the project stays clean and easy to understand.'
    },
    {
      title: 'Responsive layout',
      description: 'The page adapts to desktop and mobile screens without extra libraries.'
    },
    {
      title: 'Easy customization',
      description: 'Update the content, branding, and sections to match your own website idea.'
    }
  ];

  checklist = [
    'Standalone component architecture',
    'Single-file root component for quick edits',
    'Reusable section-based layout',
    'Simple starter for portfolio or business site'
  ];
}
