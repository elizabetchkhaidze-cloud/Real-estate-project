import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page1',
  imports: [RouterLink],
  templateUrl: './page1.html',
  styleUrl: './page1.css'
})
export class Page1 {
  features = [
    { icon: 'feature1.png', title: 'Find Your Dream Home' },
    { icon: 'feature2.png', title: 'Unlock Property Value' },
    { icon: 'feature3.png', title: 'Effortless Property Management' },
    { icon: 'feature4.png', title: 'Smart Investments, Informed Decisions' }
  ];

  properties = [
    { image: 'property1.png', title: 'Seaside Serenity Villa', text: 'A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...', beds: 4, baths: 3, type: 'Villa', price: '$550,000' },
    { image: 'property2.png', title: 'Metropolitan Haven', text: 'A chic and fully-furnished 2-bedroom apartment with panoramic city views...', beds: 2, baths: 2, type: 'Villa', price: '$550,000' },
    { image: 'property3.png', title: 'Rustic Retreat Cottage', text: 'An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community...', beds: 3, baths: 3, type: 'Villa', price: '$550,000' }
  ];

  testimonials = [
    { title: 'Exceptional Service!', text: 'Our experience with Estatein was outstanding. Their team\'s dedication and professionalism made finding our dream home a breeze. Highly recommended!', name: 'Wade Warren', place: 'USA, California', avatar: 'avatar1.png' },
    { title: 'Efficient and Reliable', text: 'Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn\'t be happier with the results.', name: 'Emelie Thomson', place: 'USA, Florida', avatar: 'avatar2.png' },
    { title: 'Trusted Advisors', text: 'The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!', name: 'John Mans', place: 'USA, Nevada', avatar: 'avatar3.png' }
  ];

  faqs = [
    { question: 'How do I search for properties on Estatein?', text: 'Learn how to use our user-friendly search tools to find properties that match your criteria.' },
    { question: 'What documents do I need to sell my property through Estatein?', text: 'Find out about the necessary documentation for listing your property with us.' },
    { question: 'How can I contact an Estatein agent?', text: 'Discover the different ways you can get in touch with our experienced agents.' }
  ];

  stars = [1, 2, 3, 4, 5];
}