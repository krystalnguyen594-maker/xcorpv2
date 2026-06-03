import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  activeModal = signal<'freetrial' | 'demo' | 'sales' | null>(null);

  openModal(type: 'freetrial' | 'demo' | 'sales'): void {
    this.activeModal.set(type);
  }

  closeModal(): void {
    this.activeModal.set(null);
  }
}
