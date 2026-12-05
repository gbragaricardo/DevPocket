import { Component, input, output, signal } from '@angular/core';
import { Snippet } from '../../../core/models/snippet.model';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { fluentStar, fluentCopy, fluentPen, fluentDelete } from '@ng-icons/fluent-ui';
import { fluentStarFilled } from '@ng-icons/fluent-ui/filled';


@Component({
  imports: [NgIcon],
  viewProviders: [provideIcons(
    {
      fluentStar,
      fluentStarFilled,
      fluentCopy,
      fluentPen,
      fluentDelete
    })],
  selector: 'app-snippet-card',
  templateUrl: './snippet-card.html',
})
export class SnippetCard {
  readonly snippet = input.required<Snippet>();
  readonly toggleFavorite = output<Snippet>();
  readonly edit = output<Snippet>();
  readonly delete = output<Snippet>();

  readonly copied = signal(false);

  copyCommand(): void {
    navigator.clipboard.writeText(this.snippet().command);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
