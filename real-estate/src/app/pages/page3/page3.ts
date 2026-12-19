import { Component } from '@angular/core';

@Component({
  selector: 'app-page3',
  imports: [],
  templateUrl: './page3.html',
  styleUrl: './page3.css'
})
export class Page3 {
  features = [
    { icon: 'feature1.png', title: 'Find Your Dream Home' },
    { icon: 'feature2.png', title: 'Unlock Property Value' },
    { icon: 'feature3.png', title: 'Effortless Property Management' },
    { icon: 'feature4.png', title: 'Smart Investments, Informed Decisions' }
  ];

  sections = [
    {
      title: 'Unlock Property Value',
      text: 'Selling your property should be a rewarding experience, and at Estatein, we make sure it is. Our Property Selling Service is designed to maximize the value of your property, ensuring you get the best deal possible. Explore the categories below to see how we can help you at every step of your selling journey',
      items: [
        { icon: 's1.png', title: 'Valuation Mastery', text: 'Discover the true worth of your property with our expert valuation services.' },
        { icon: 's2.png', title: 'Strategic Marketing', text: 'Selling a property requires more than just a listing; it demands a strategic marketing approach.' },
        { icon: 's3.png', title: 'Negotiation Wizardry', text: 'Negotiating the best deal is an art, and our negotiation experts are masters of it.' },
        { icon: 's4.png', title: 'Closing Success', text: 'A successful sale is not complete until the closing. We guide you through the intricate closing process.' }
      ],
      ctaTitle: 'Unlock the Value of Your Property Today',
      ctaText: 'Ready to unlock the true value of your property? Explore our Property Selling Service categories and let us help you achieve the best deal possible for your valuable asset.'
    },
    {
      title: 'Effortless Property Management',
      text: "Owning a property should be a pleasure, not a hassle. Estatein's Property Management Service takes the stress out of property ownership, offering comprehensive solutions tailored to your needs. Explore the categories below to see how we can make property management effortless for you",
      items: [
        { icon: 's5.png', title: 'Tenant Harmony', text: 'Our Tenant Management services ensure that your tenants have a smooth and reducing vacancies.' },
        { icon: 's6.png', title: 'Maintenance Ease', text: 'Say goodbye to property maintenance headaches. We handle all aspects of property upkeep.' },
        { icon: 's7.png', title: 'Financial Peace of Mind', text: 'Managing property finances can be complex. Our financial experts take care of rent collection' },
        { icon: 's8.png', title: 'Legal Guardian', text: 'Stay compliant with property laws and regulations effortlessly.' }
      ],
      ctaTitle: 'Experience Effortless Property Management',
      ctaText: 'Ready to experience hassle-free property management? Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership.'
    }
  ];

  investments = [
    { icon: 's9.png', title: 'Market Insight', text: 'Stay ahead of market trends with our expert Market Analysis. We provide in-depth insights into real estate market conditions' },
    { icon: 's10.png', title: 'ROI Assessment', text: 'Make investment decisions with confidence. Our ROI Assessment services evaluate the potential returns on your investments' },
    { icon: 's11.png', title: 'Customized Strategies', text: 'Every investor is unique, and so are their goals. We develop Customized Investment Strategies tailored to your specific needs' },
    { icon: 's12.png', title: 'Diversification Mastery', text: 'Diversify your real estate portfolio effectively. Our experts guide you in spreading your investments across various property types and locations' }
  ];
}