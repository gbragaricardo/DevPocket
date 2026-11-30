/** Categorias disponíveis para classificar snippets no DevPocket. */
export const SNIPPET_TAGS = ['Git', 'Docker', '.NET', 'SQL', 'Angular', 'Outros'] as const;
export type SnippetTag = (typeof SNIPPET_TAGS)[number];

/**
 * Representa um comando ou trecho de código salvo pelo usuário.
 */
export interface Snippet {
    id: string;
    userId: string;
    title: string;
    command: string;
    description?: string;
    tag: SnippetTag;
    isFavorite: boolean;
    createdAt: string;
    updatedAt?: string;
}

/** Dados necessários para criar um novo {@link Snippet} (campos gerados pelo sistema são omitidos). */
export type CreateSnippetDto = Omit<Snippet, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;

/** Dados aceitos para atualização parcial de um {@link Snippet} existente. */
export type UpdateSnippetDto = Partial<CreateSnippetDto>;