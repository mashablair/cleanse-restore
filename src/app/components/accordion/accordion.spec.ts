import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccordionComponent } from './accordion';

describe('AccordionComponent', () => {
  let component: AccordionComponent;
  let fixture: ComponentFixture<AccordionComponent>;

  const testItems = [
    { question: 'Question 1', answer: 'Answer 1' },
    { question: 'Question 2', answer: 'Answer 2' },
    { question: 'Question 3', answer: 'Answer 3' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccordionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccordionComponent);
    component = fixture.componentInstance;
    component.items = testItems;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all FAQ items', () => {
    const el: HTMLElement = fixture.nativeElement;
    const items = el.querySelectorAll('.accordion-item');
    expect(items.length).toBe(3);
  });

  it('should start with no item open', () => {
    expect(component.openIndex).toBeNull();
  });

  it('should open an item when clicked', () => {
    component.toggle(0);
    expect(component.openIndex).toBe(0);
  });

  it('should close an item when clicked again', () => {
    component.toggle(0);
    component.toggle(0);
    expect(component.openIndex).toBeNull();
  });

  it('should switch to a different item', () => {
    component.toggle(0);
    component.toggle(2);
    expect(component.openIndex).toBe(2);
  });
});
