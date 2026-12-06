import { Component, signal } from '@angular/core';

// Ngjit këtu adresën nga Formspree
const FORM_URL = 'https://formspree.io/f/maejyvzn';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async send(event: Event): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form);

    if (data.get('_gotcha')) return;

    this.status.set('sending');
    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        this.status.set('sent');
        form.reset();
      } else {
        this.status.set('error');
      }
    } catch {
      this.status.set('error');
    }
  }
}