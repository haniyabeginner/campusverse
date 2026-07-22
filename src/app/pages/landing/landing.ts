import { Component } from '@angular/core';
import { Navbar } from '../../navbar/navbar';
import { Hero } from '../../hero/hero';
import { About } from '../../about/about';
import { Events } from '../../events/events';
import { Faq } from '../../faq/faq';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [Navbar, Hero, About, Events, Faq],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {}