/**
 * Treinamento escolhido no botão "Solicitar proposta" (D119). O botão leva ao formulário no fim
 * da Home; o id do treinamento (`data-programa`) fica guardado na aba do navegador para o
 * formulário já abrir com ele escolhido, mesmo vindo de outra página.
 */
const CHAVE = 'proposta-programa';

/** Guarda o treinamento de qualquer `[data-programa]` clicado; `aoEscolher` roda na hora. */
export function guardaProgramaClicado(aoEscolher?: (id: string) => void) {
  document.addEventListener('click', (e) => {
    const botao = (e.target as Element | null)?.closest<HTMLElement>('[data-programa]');
    const id = botao?.dataset.programa;
    if (!id) return;
    sessionStorage.setItem(CHAVE, id);
    aoEscolher?.(id);
  });
}

/** Lê (e apaga) o treinamento guardado. */
export function programaGuardado(): string | null {
  const id = sessionStorage.getItem(CHAVE);
  sessionStorage.removeItem(CHAVE);
  return id;
}
