import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DetoxPlanService } from '../../services/detox-plan.service';
import { ALL_PRODUCTS } from '../../models/detox-data';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './onboarding.html',
  styleUrl: './onboarding.css'
})
export class OnboardingComponent {
  private authService = inject(AuthService);
  private planService = inject(DetoxPlanService);
  private router = inject(Router);

  step = signal(1);
  totalSteps = 3;
  loading = signal(false);
  error = signal('');

  // Step 1: Start date
  startDate = '';
  minDate = new Date().toISOString().split('T')[0];

  // Step 2: Products
  allProducts = ALL_PRODUCTS;
  selectedProducts: string[] = ALL_PRODUCTS.map(p => p.id); // pre-select all

  // Step 3: Lifestyle baseline
  sleepQuality = '';
  sugarHabits = '';
  movementFreq = '';
  selectedGoals: string[] = [];

  goals = [
    'Reduce bloating',
    'Increase energy',
    'Mental clarity',
    'Better sleep',
    'Hormone balance',
    'Digestive comfort',
    'Skin clarity',
    'Weight management'
  ];

  toggleProduct(productId: string) {
    const idx = this.selectedProducts.indexOf(productId);
    if (idx > -1) {
      this.selectedProducts.splice(idx, 1);
    } else {
      this.selectedProducts.push(productId);
    }
  }

  isProductSelected(productId: string): boolean {
    return this.selectedProducts.includes(productId);
  }

  toggleGoal(goal: string) {
    const idx = this.selectedGoals.indexOf(goal);
    if (idx > -1) {
      this.selectedGoals.splice(idx, 1);
    } else {
      this.selectedGoals.push(goal);
    }
  }

  isGoalSelected(goal: string): boolean {
    return this.selectedGoals.includes(goal);
  }

  nextStep() {
    this.error.set('');

    if (this.step() === 1 && !this.startDate) {
      this.error.set('Please select a start date.');
      return;
    }
    if (this.step() === 2 && this.selectedProducts.length === 0) {
      this.error.set('Please select at least one product.');
      return;
    }

    if (this.step() < this.totalSteps) {
      this.step.update(s => s + 1);
    }
  }

  prevStep() {
    if (this.step() > 1) {
      this.step.update(s => s - 1);
    }
  }

  async finish() {
    this.error.set('');
    this.loading.set(true);

    try {
      await this.planService.createPlan({
        startDate: this.startDate,
        selectedProducts: [...this.selectedProducts],
        goals: [...this.selectedGoals],
        sleepBaseline: this.sleepQuality || 'fair',
        sugarBaseline: this.sugarHabits || 'moderate',
        movementBaseline: this.movementFreq || 'low',
      });

      await this.authService.markOnboardingComplete();
      this.router.navigate(['/dashboard']);
    } catch (err: any) {
      this.error.set(err.message || 'Something went wrong. Please try again.');
    } finally {
      this.loading.set(false);
    }
  }
}
