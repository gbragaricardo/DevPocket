import { Observable } from "rxjs";
import { CreateSnippetDto, Snippet, UpdateSnippetDto } from "../models/snippet.model";

/**
 * Contrato de persistência para snippets.
 *
 * Definido como `abstract class` (e não `interface`) para atuar também como token
 * de Injeção de Dependência no Angular, permitindo trocar `localStorage` por HTTP
 * na Fase 4 sem alterar os componentes.
 */
export abstract class SnippetRepository {
    abstract getAll(): Observable<Snippet[]>;
    abstract getById(id: string): Observable<Snippet | undefined>;
    abstract create(dto: CreateSnippetDto): Observable<Snippet>;
    abstract update(id: string, dto: UpdateSnippetDto): Observable<Snippet>;
    abstract delete(id: string): Observable<void>;
}