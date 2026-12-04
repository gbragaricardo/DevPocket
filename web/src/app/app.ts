import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SnippetCard } from './features/snippets/snippet-card/snippet-card';
import { Snippet } from './core/models/snippet.model';

@Component({
  imports: [RouterOutlet, SnippetCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('dev-pocket');

  protected readonly mockSnippet = signal<Snippet>({
    id: '1',
    userId: 'local-user',
    title: 'Status compacto do Git',
    command: 'git status -sb',
    description: 'Mostra a branch atual e arquivos alterados de forma resumida.',
    tag: 'Git',
    isFavorite: false,
    createdAt: new Date().toISOString(),
  });

  protected toggleMockFavorite():void {
    this.mockSnippet.update(s => ({ ...s, isFavorite: !s.isFavorite }));
  }
}
