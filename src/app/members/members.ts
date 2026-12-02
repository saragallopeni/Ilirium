import { Sara } from '../sara/sara';
import { Hadi } from '../hadi/hadi';
import { Mumin } from '../mumin/mumin';
import { Component } from '@angular/core';

@Component({
  selector: 'app-members',
  imports: [Sara, Hadi, Mumin],
  templateUrl: './members.html',
  styleUrl: './members.css',
})
export class Members {}


