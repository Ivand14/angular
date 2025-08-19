import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  templateUrl: './hero-page.component.html',
  imports: [UpperCasePipe],
})

export class HeroPageComponent {
  name = signal('iron man'); // senales
  age = signal(45); // senales

  // senales computadas- Tambien se puede desarrollar logica
  heroDescription = computed(() => `${this.name()} ${this.age()}`);

  changeHero = () => {
    this.name.update((v) => (v = 'spider man'));
    this.age.update((v) => (v = 22));
  };

  resetForm = () => {
    this.name.set('iron man');
    this.age.set(45);
  };

  changeAge = () => {
    this.age.update((v) => (v = 60));
  };
}
