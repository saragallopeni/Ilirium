import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './hero/hero';
import { GlowUp } from './glow-up/glow-up';



@Component({
  imports: [RouterOutlet, Hero, GlowUp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App{}