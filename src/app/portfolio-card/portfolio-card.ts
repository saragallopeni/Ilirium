import { Component, input } from '@angular/core';

@Component({
  selector: 'app-portfolio-card',
  templateUrl: './portfolio-card.html',
  styleUrl: './portfolio-card.css',
})
export class PortfolioCard {
  title = input.required<string>();
  image = input.required<string>();
  imageAlt = input<string>('');
  category = input<string>('');
  description = input<string>('');
  tags = input<string[]>([]);
  link = input<string>('');
  linkText = input<string>('Shiko projektin');
}