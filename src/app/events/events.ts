import { Component } from '@angular/core';

type EventCategory = 'ongoing' | 'upcoming' | 'past';

interface CampusEvent {
  category: EventCategory;
  label: string;
  date: string;
  title: string;
  description: string;
  location: string;
  icon: string;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  activeCategory: EventCategory = 'ongoing';

  events: CampusEvent[] = [
    {
      category: 'ongoing',
      label: 'ONGOING NOW',
      date: '21–23 JUL',
      title: 'CodeSprint 2026',
      description:
        'Test your problem-solving skills in an exciting competitive coding challenge.',
      location: 'Computer Lab 2',
      icon: '⌘',
    },
    {
      category: 'ongoing',
      label: 'ONGOING NOW',
      date: '20–25 JUL',
      title: 'AI Unlocked',
      description:
        'Explore Artificial Intelligence tools, prompt writing, and real-world AI projects.',
      location: 'Innovation Lab',
      icon: '✦',
    },
    {
      category: 'upcoming',
      label: 'UPCOMING',
      date: '02 AUG',
      title: 'HackVerse',
      description:
        'Build a creative solution with your team during a high-energy campus hackathon.',
      location: 'Main Auditorium',
      icon: '⚡',
    },
    {
      category: 'upcoming',
      label: 'UPCOMING',
      date: '10 AUG',
      title: 'CyberShield',
      description:
        'Learn cybersecurity basics and compete in fun capture-the-flag style challenges.',
      location: 'Seminar Hall',
      icon: '◈',
    },
    {
      category: 'past',
      label: 'COMPLETED',
      date: '12 JUL',
      title: 'WebCraft Workshop',
      description:
        'Students designed responsive websites and learned modern frontend basics.',
      location: 'Computer Lab 1',
      icon: '◌',
    },
    {
      category: 'past',
      label: 'COMPLETED',
      date: '05 JUL',
      title: 'Debug Arena',
      description:
        'A fast-paced debugging contest where participants fixed real coding errors.',
      location: 'Programming Club Room',
      icon: '↗',
    },
  ];

  get filteredEvents(): CampusEvent[] {
    return this.events.filter(
      (event) => event.category === this.activeCategory
    );
  }

  selectCategory(category: EventCategory): void {
    this.activeCategory = category;
  }
}