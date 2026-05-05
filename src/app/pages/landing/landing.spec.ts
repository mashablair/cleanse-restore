import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { LandingComponent } from './landing';

describe('LandingComponent', () => {
  let component: LandingComponent;
  let fixture: ComponentFixture<LandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the hero headline', () => {
    const el: HTMLElement = fixture.nativeElement;
    const h1 = el.querySelector('h1');
    expect(h1?.textContent).toContain('30 Days to a');
    expect(h1?.textContent).toContain('Lighter');
  });

  it('should have a signup CTA button', () => {
    const el: HTMLElement = fixture.nativeElement;
    const cta = el.querySelector('a[href="/signup"]') as HTMLAnchorElement;
    expect(cta).toBeTruthy();
    expect(cta?.textContent).toContain('Start 30-Day Detox');
  });

  it('should display phase cards', () => {
    const el: HTMLElement = fixture.nativeElement;
    const phaseCards = el.querySelectorAll('.phase-card');
    expect(phaseCards.length).toBe(3);
  });

  it('should display feature cards', () => {
    const el: HTMLElement = fixture.nativeElement;
    const featureCards = el.querySelectorAll('.feature-card');
    expect(featureCards.length).toBe(4);
  });

  it('should have FAQ items', () => {
    expect(component.faqItems.length).toBeGreaterThan(0);
    expect(component.faqItems.length).toBeLessThanOrEqual(5);
  });

  it('should display step cards', () => {
    const el: HTMLElement = fixture.nativeElement;
    const steps = el.querySelectorAll('.step-card');
    expect(steps.length).toBe(3);
  });
});
