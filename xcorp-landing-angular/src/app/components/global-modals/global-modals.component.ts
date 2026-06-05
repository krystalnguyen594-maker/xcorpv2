import { Component } from '@angular/core';
import { NgIf, NgClass, NgFor, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-global-modals',
  standalone: true,
  imports: [NgIf, NgClass, NgFor, UpperCasePipe, FormsModule],
  templateUrl: './global-modals.component.html',
  styleUrl: './global-modals.component.css'
})
export class GlobalModalsComponent {
  // Form models
  freeTrialData = {
    orgName: '',
    companyType: 'company',
    companyDomain: '',
    companySize: '',
    country: '',
    timezone: '',
    firstName: '',
    lastName: '',
    phone: '',
    password: ''
  };

  demoData = {
    firstName: '',
    lastName: '',
    workEmail: '',
    company: '',
    teamSize: ''
  };

  salesData = {
    firstName: '',
    lastName: '',
    workEmail: '',
    company: ''
  };

  quoteFormData = {
    name: '',
    email: '',
    company: ''
  };

  // State for success feedback
  showSuccess = false;
  successTitle = '';
  successDesc = '';

  // Multi-step form state
  currentStep = 1;

  constructor(public modalService: ModalService) {}

  close(): void {
    this.modalService.closeModal();
    this.showSuccess = false;
    this.currentStep = 1; // Reset step on close
  }

  nextStep(): void {
    if (this.currentStep < 2 && this.isCompanyStepValid()) {
      this.currentStep++;
    }
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  setStep(step: number): void {
    if (step === 1 || (step === 2 && this.isCompanyStepValid())) {
      this.currentStep = step;
    }
  }

  isCompanyStepValid(): boolean {
    return !!this.freeTrialData.orgName && !!this.freeTrialData.companyDomain;
  }

  handleFreeTrialSubmit(event: Event): void {
    event.preventDefault();
    this.successTitle = 'Account Created Successfully!';
    this.successDesc = `Your trial workspace ${this.freeTrialData.companyDomain || 'workspace'}.xcorp.app is ready. Welcome to xcorp, ${this.freeTrialData.firstName}!`;
    this.showSuccess = true;
    
    // Auto-close after 3 seconds
    setTimeout(() => {
      this.close();
    }, 4000);
  }

  handleScheduleDemoSubmit(event: Event): void {
    event.preventDefault();
    this.successTitle = 'Demo Booked!';
    this.successDesc = `Thank you, ${this.demoData.firstName}. We've sent a calendar invitation to ${this.demoData.workEmail} to confirm your demo.`;
    this.showSuccess = true;

    setTimeout(() => {
      this.close();
    }, 4000);
  }

  handleContactSalesSubmit(event: Event): void {
    event.preventDefault();
    this.successTitle = 'Message Sent!';
    this.successDesc = `We've received your request, ${this.salesData.firstName}. A member of our sales team will reach out to ${this.salesData.workEmail} within 24 hours.`;
    this.showSuccess = true;

    setTimeout(() => {
      this.close();
    }, 4000);
  }

  handleQuoteSubmit(event: Event): void {
    event.preventDefault();
    this.successTitle = 'Quote Request Received!';
    this.successDesc = `Thank you, ${this.quoteFormData.name}. We've received your custom configuration request. Our sales team will review it and contact you at ${this.quoteFormData.email} within 1 business day.`;
    this.showSuccess = true;

    // Reset Form
    this.quoteFormData = { name: '', email: '', company: '' };

    setTimeout(() => {
      this.close();
    }, 4500);
  }
}
