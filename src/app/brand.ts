import { Component, input } from '@angular/core';

/** Imagotipo horizontal de Gifka (isotipo + logotipo), el SVG vectorial del manual de marca. */
@Component({
  selector: 'app-wordmark',
  template: `<img src="/brand/logo.svg" alt="Gifka" class="inline-block w-auto align-middle" [class]="h[size()]">`,
})
export class Wordmark {
  readonly size = input<'xs' | 'sm' | 'lg'>('sm');
  protected readonly h = { xs: 'h-4', sm: 'h-8', lg: 'h-11' };
}
