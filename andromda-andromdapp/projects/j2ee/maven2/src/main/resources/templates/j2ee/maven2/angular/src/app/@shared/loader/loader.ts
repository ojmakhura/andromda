import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoaderColor, LoaderSize, LoaderType } from '@app/store/loader-state';

/**
 * Loading indicator, e.g. <app-loader [isLoading]="loading()" [size]="'medium'" [message]="loaderMessage()">.
 * Bind the inputs to LoaderStateStore signals for a single application wide loader.
 */
@Component({
  selector: 'app-loader',
  templateUrl: './loader.html',
  styleUrls: ['./loader.scss'],
  imports: [CommonModule, MatProgressSpinnerModule, MatCardModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class Loader {

  isLoading = input<boolean>(false);
  type = input<LoaderType>('spinner');
  size = input<LoaderSize>('medium');
  color = input<LoaderColor>('primary');
  message = input<string | undefined>(undefined);
  overlay = input<boolean>(true);
  fullScreen = input<boolean>(true);

  diameter = computed(() => {
    switch (this.size()) {
      case 'small': return 32;
      case 'medium': return 48;
      default: return 64;
    }
  });

  spinnerColor = computed<'primary' | 'accent' | 'warn'>(() =>
    this.color() === 'white' ? 'primary' : this.color() as 'primary' | 'accent' | 'warn');
}
