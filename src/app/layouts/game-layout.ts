import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-game-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="relative min-h-screen w-full">
      <div class="fixed inset-0 w-full h-full z-0 pointer-events-none select-none"
           style="background: linear-gradient(135deg, var(--charcoal-dark) 0%, var(--casino-green-dark) 40%, var(--charcoal-dark) 100%);">
      </div>

      <main class="relative z-10 w-full h-screen">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class GameLayout {}
