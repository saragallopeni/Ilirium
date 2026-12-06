import {  Component } from '@angular/core';
import { Coin } from '../coin/coin';

@Component({
  selector: 'app-hero',
  imports: [Coin],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero{}