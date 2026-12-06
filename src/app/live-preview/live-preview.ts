import { Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-live-preview',
  templateUrl: './live-preview.html',
  styleUrl: './live-preview.css',
})
export class LivePreview {
  private sanitizer = inject(DomSanitizer);

  title = input.required<string>();
  url = input.required<string>();
  poster = input<string>('');
  description = input<string>('');

  opened = signal(false);

  safeUrl = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.url()));
}