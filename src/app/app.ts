import { AfterViewInit, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './hero/hero';
import { GlowUp } from './glow-up/glow-up';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


@Component({
  imports: [RouterOutlet, Hero, GlowUp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  protected readonly title = signal('ilirium');

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo('.slider',            
  { yPercent: 100 },
  {
    yPercent: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.main',           
      start: 'top 5px',
      end: '+=100%',
      scrub: true,
      pin: true,
    },
  }
    );
  }
}
