import { Injectable } from "@angular/core";
import { SnippetRepository } from "./snippet.repository";
import { Observable, of, throwError } from "rxjs";
import { Snippet, CreateSnippetDto, UpdateSnippetDto } from "../models/snippet.model";


/**
 * Implementação local para o SnippetRepository
 * 
 * Implementa a interface {@link SnippetRepository} e faz o crud dos snippets 
 * a partir do local storage
*/
@Injectable()
export class LocalStorageSnippetRepository extends SnippetRepository {

    private readonly storageKey: string = 'devpocket_snippets'

    override getAll(): Observable<Snippet[]> {
        const snippets = this.readAll();
        return of(snippets);
    }
    override getById(id: string): Observable<Snippet | undefined> {
        const snippets = this.readAll();
        return of(snippets.find(s => s.id === id));
    }
    override create(dto: CreateSnippetDto): Observable<Snippet> {
        const newSnippet: Snippet = {
            ...dto,
            id: crypto.randomUUID(),
            userId: 'local-user',
            createdAt: new Date().toISOString(),
        }

        const snippets = this.readAll();
        snippets.push(newSnippet);
        this.saveAll(snippets);
        return of(newSnippet);
    }
    override update(id: string, dto: UpdateSnippetDto): Observable<Snippet> {
        const snippets = this.readAll();
        const index = snippets.findIndex((s) => s.id === id);

        if (index === -1) {
            return throwError(() => new Error(`Snippet não encontrado: ${id}`))
        }

        const updated: Snippet = {
            ...snippets[index],
            ...dto,
            updatedAt: new Date().toISOString(),
        };

        snippets[index] = updated;
        this.saveAll(snippets);

        return of(updated);

    }
    override delete(id: string): Observable<void> {
        const snippets = this.readAll();

        const updatedList = snippets.filter((s) => s.id !== id);
        this.saveAll(updatedList);
        return of(undefined)
    }

    private readAll(): Snippet[] {
        const raw = localStorage.getItem(this.storageKey);
        if (!raw) {
            return [];
        }

        try {
            const parsed: unknown = JSON.parse(raw);
            return Array.isArray(parsed) ? (parsed as Snippet[]) : [];
        } catch {
            return [];
        }
    }

    private saveAll(snippets: Snippet[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(snippets))
    }

}