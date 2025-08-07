import { Component, Input } from '@angular/core';
import { NgIf, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div *ngIf="side === 'front'; else back">
      <ng-container *ngTemplateOutlet="front"></ng-container>
    </div>

    <ng-template #front>
      <div
        class="w-8 h-12 sm:w-10 sm:h-16 md:w-12 md:h-18 rounded-lg border shadow-md select-none card-enter transition-all flex flex-col justify-between p-0.5 sm:p-1"
        style="background: white; border-color: var(--charcoal-main); box-shadow: 0 2px 4px rgba(0,0,0,0.2);"
      >
        <!-- Esquina superior izquierda -->
        <div class="flex flex-col items-center text-[8px] sm:text-xs font-bold leading-none"
             [style.color]="getPaloColor(palo)">
          <div>{{ getValorDisplay(valor) }}</div>
          <div>{{ getPaloSymbol(palo) }}</div>
        </div>

        <div class="flex-1 flex items-center justify-center">
          <div class="text-xs sm:text-sm"
               [style.color]="getPaloColor(palo)">
            {{ getPaloSymbol(palo) }}
          </div>
        </div>

        <div class="flex flex-col items-center text-[8px] sm:text-xs font-bold leading-none transform rotate-180"
             [style.color]="getPaloColor(palo)">
          <div>{{ getValorDisplay(valor) }}</div>
          <div>{{ getPaloSymbol(palo) }}</div>
        </div>
      </div>
    </ng-template>

    <ng-template #back>
      <div
        class="w-8 h-12 sm:w-10 sm:h-16 md:w-12 md:h-18 rounded-lg border shadow-md select-none card-enter transition-all flex items-center justify-center"
        style="border-color: var(--gold-main); background: linear-gradient(45deg, var(--casino-red-main) 0%, var(--casino-red-dark) 50%, var(--casino-red-main) 100%); box-shadow: 0 2px 4px rgba(0,0,0,0.3);"
      >
        <div class="text-xs sm:text-sm text-yellow-300 font-bold drop-shadow-lg">🎰</div>
      </div>
    </ng-template>
  `,
  imports: [NgIf, NgTemplateOutlet],
})
export class CardComponent {
  @Input() valor: string = '';
  @Input() palo: string = '';
  @Input() side: 'front' | 'back' = 'front';

  getPaloColor(palo: string): string {
    const colorMap: Record<string, string> = {
      'treboles': '#2d5016', 
      'picas': '#1a1a1a', 
      'corazones': '#dc2626', 
      'diamantes': '#dc2626', 
    };
    return colorMap[palo?.toLowerCase?.()] || '#1a1a1a';
  }

  getPaloSymbol(palo: string): string {
    const symbolMap: Record<string, string> = {
      'treboles': '♣',
      'picas': '♠',
      'corazones': '♥',
      'diamantes': '♦',
    };
    return symbolMap[palo?.toLowerCase?.()] || '♠';
  }

  getValorDisplay(valor: string): string {
    return valor;
  }
}
