import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-page2',
  imports: [ReactiveFormsModule],
  templateUrl: './page2.html',
  styleUrl: './page2.css'
})
export class Page2 {
  private fb = inject(FormBuilder);

  query = signal('');

  properties = [
    { image: 'property1.png', tag: 'Coastal Escapes - Where Waves Beckon', title: 'Seaside Serenity Villa', text: 'Wake up to the soothing melody of waves. This beachfront villa offers...', price: '$1,250,000' },
    { image: 'property2.png', tag: 'Urban Oasis - Life in the Heart of the City', title: 'Metropolitan Haven', text: 'Immerse yourself in the energy of the city. This modern apartment in the heart...', price: '$650,000' },
    { image: 'property3.png', tag: "Countryside Charm - Escape to Nature's Embrace", title: 'Rustic Retreat Cottage', text: 'Find tranquility in the countryside. This charming cottage is nestled amidst rolling hills...', price: '$350,000' }
  ];

  filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    return this.properties.filter(p =>
      p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)
    );
  });

  sent = false;

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{7,15}$/)]],
    location: ['', Validators.required],
    propertyType: ['', Validators.required],
    bathrooms: ['', Validators.required],
    bedrooms: ['', Validators.required],
    budget: ['', Validators.required],
    contact: ['phone'],
    message: ['', [Validators.required, Validators.minLength(10)]],
    agree: [false, Validators.requiredTrue]
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sent = true;
    this.form.reset({ contact: 'phone', agree: false });
  }
}