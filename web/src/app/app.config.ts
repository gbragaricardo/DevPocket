import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { SnippetRepository } from './core/repositories/snippet.repository';
import { LocalStorageSnippetRepository } from './core/repositories/local-storage-snippet.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {provide: SnippetRepository, useClass: LocalStorageSnippetRepository},
  ]
};
