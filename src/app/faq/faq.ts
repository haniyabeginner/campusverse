import { Component } from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  faqs: FaqItem[] = [
    {
      question: 'What is CampusVerse?',
      answer:
        'CampusVerse is a platform where students can discover campus events, workshops, competitions, and opportunities.',
      isOpen: true,
    },
    {
      question: 'Who can join CampusVerse?',
      answer:
        'Any college student can create an account and explore the events happening on campus.',
      isOpen: false,
    },
    {
      question: 'How can I register for an event?',
      answer:
        'Open an event card, check its details, and use the registration option when it becomes available.',
      isOpen: false,
    },
    {
      question: 'Can I see past events?',
      answer:
        'Yes. Go to the Events section and select the Past Events tab to view completed events and highlights.',
      isOpen: false,
    },
  ];

  toggleFaq(selectedFaq: FaqItem): void {
    selectedFaq.isOpen = !selectedFaq.isOpen;
  }
}