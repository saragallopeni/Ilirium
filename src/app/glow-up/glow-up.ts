import { Component } from '@angular/core';
import { Members } from '../members/members';
import { WhatWeCreate } from '../what-we-create/what-we-create';
import { Contact } from '../contact/contact';

@Component({
  imports: [Members, WhatWeCreate, Contact],
  selector: 'app-glow-up',
  styleUrl: './glow-up.css',
  templateUrl: './glow-up.html',
})
export class GlowUp {}
