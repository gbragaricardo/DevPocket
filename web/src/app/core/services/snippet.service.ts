import { computed, inject, Injectable, signal, } from "@angular/core";
import { SnippetRepository } from "../repositories/snippet.repository";
import { CreateSnippetDto, Snippet, SnippetTag, UpdateSnippetDto } from "../models/snippet.model";

/**
 * Serviço de estado (Facade) para gerenciamento de snippets na aplicação.
 *
 * Centraliza a lista carregada em memória e os filtros ativos via Signals,
 * isolando os componentes de UI da camada de persistência ({@link SnippetRepository}).
 */
@Injectable({
    providedIn: 'root'
})
export class SnippetService {

    private readonly repository = inject(SnippetRepository);

    private readonly _snippets = signal<Snippet[]>([])
    private readonly _searchTerm = signal('');
    private readonly _selectedTag = signal<SnippetTag | null>(null);
    private readonly _onlyFavorites = signal(false);

    readonly snippets = this._snippets.asReadonly();
    readonly searchTerm = this._searchTerm.asReadonly();
    readonly selectedTag = this._selectedTag.asReadonly();
    readonly onlyFavorites = this._onlyFavorites.asReadonly();


    readonly filteredSnippets = computed(() => {
        const term = this._searchTerm().trim().toLowerCase();
        const tag = this._selectedTag();
        const onlyFavs = this._onlyFavorites();
        const allSnippets = this._snippets();

        return allSnippets.filter(snippet => {
            if (onlyFavs && !snippet.isFavorite)
                return false;

            if (tag !== null && snippet.tag !== tag)
                return false;

            if (
                term !== '' &&
                !snippet.title.toLowerCase().includes(term) &&
                !snippet.command.toLowerCase().includes(term) &&
                !(snippet.description?.toLowerCase() ?? '').includes(term)) {
                return false;
            }

            return true;
        })
    })

    /** Carrega todos os snippets do repositório e atualiza o estado em memória. */
    load(): void {
        this.repository.getAll().subscribe(snippets => {
            this._snippets.set(snippets);
        })
    }

    /**
     * Cria um novo snippet no repositório e o adiciona ao topo da lista em memória.
     * @param dto Dados preenchidos no formulário de criação.
     */
    create(dto: CreateSnippetDto): void {
        this.repository.create(dto).subscribe(created => {
            this._snippets.update(list => [created, ...list])
        })
    }

    /**
     * Atualiza parcialmente um snippet existente e sincroniza o item na lista em memória.
     * @param id Identificador único do snippet.
     * @param dto Campos a serem atualizados.
     */
    update(id: string, dto: UpdateSnippetDto): void {
        this.repository.update(id, dto).subscribe(updated => {
            this._snippets.update(list => list.map(s => s.id === id ? updated : s))
        })
    }

    /**
     * Remove um snippet do repositório e da lista em memória.
     * @param id Identificador único do snippet a ser excluído.
     */
    delete(id: string): void {
        this.repository.delete(id).subscribe(() =>
            this._snippets.update(list =>
                list.filter(s => s.id !== id)
            ))
    }

    toggleFavorite(snippet: Snippet): void {
        this.update(snippet.id, { isFavorite: !snippet.isFavorite });
    }

    setSearchTerm(term: string): void {
        this._searchTerm.set(term);
    }

    setSelectedTag(tag: SnippetTag | null): void {
        this._selectedTag.set(tag);
    }

    toggleOnlyFavorites(): void {
        this._onlyFavorites.update(current => !current);
    }

    clearFilters(): void {
        this.setSearchTerm('');
        this.setSelectedTag(null);
        this._onlyFavorites.set(false);
    }

}