import { Component } from '@angular/core';
import { NgIf, NgClass, NgFor } from '@angular/common';
import { ModalService } from '../../services/modal.service';

interface PricingTier {
  monthly: number;
  sixmonths: number;
  yearly: number;
}

interface FAQItem {
  q: string;
  a: string;
  open: boolean;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [NgIf, NgClass, NgFor],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css'
})
export class PricingComponent {
  pricingCycle: 'monthly' | 'sixmonths' | 'yearly' = 'monthly';

  pricingData: Record<string, PricingTier> = {
    free: { monthly: 0, sixmonths: 0, yearly: 0 },
    basic: { monthly: 99, sixmonths: 505, yearly: 891 },
    advance: { monthly: 299, sixmonths: 1521, yearly: 2691 }
  };

  faqContent: FAQItem[] = [
    {
      q: 'Is there a free trial available?',
      a: 'Yes! All paid plans come with a free 30-day trial. No credit card required to start. You can cancel anytime before the trial ends.',
      open: false
    },
    {
      q: 'Do you offer annual discounts?',
      a: 'Yes! Pay annually and save 25%. Pay for 6 months and save 15%. The discount is automatically applied when you select your billing cycle.',
      open: false
    },
    {
      q: 'Can I see a demo before subscribing?',
      a: 'Absolutely! Schedule a personalized demo with our team. We\'ll walk you through all features and answer any questions about the plan that fits your needs.',
      open: false
    },
    {
      q: 'Do you offer discounts for nonprofits or startups?',
      a: 'Yes, we do! Contact our sales team to discuss special pricing for nonprofits, startups (Y Combinator or equivalent), and educational institutions.',
      open: false
    },
    {
      q: 'What happens to my data if I cancel?',
      a: 'Your data remains yours. You can export all your data for 30 days after cancellation. After 30 days, data is permanently deleted unless you request an extension.',
      open: false
    },
    {
      q: 'Is there a minimum contract length?',
      a: 'No minimum contract. All plans are month-to-month or annual (your choice). Cancel anytime, no questions asked.',
      open: false
    }
  ];

  constructor(private modalService: ModalService) {}

  setPricingCycle(cycle: 'monthly' | 'sixmonths' | 'yearly'): void {
    this.pricingCycle = cycle;
  }

  toggleFaq(item: FAQItem): void {
    item.open = !item.open;
  }

  openFreeTrial(): void {
    this.modalService.openModal('freetrial');
  }

  openContactSales(): void {
    this.modalService.openModal('sales');
  }

  openScheduleDemo(): void {
    this.modalService.openModal('demo');
  }
}
