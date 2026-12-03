/**
 * Mensagens pré-escritas dos botões de WhatsApp da landing (D74). Rascunho do Claude a pedido do
 * Jonathan, para revisão (P40). Cada botão abre o WhatsApp do Hugo com a mensagem pronta.
 *
 * Para trocar uma mensagem, edite só aqui. A chave é o id do produto (src/content/produtos).
 */
import { linkWhatsApp } from './empresa';

export const mensagemGeral = 'Olá, Hugo! Vim pelo site e gostaria de conversar com você.';

const porProduto: Record<string, string> = {
  '10s': 'Olá, Hugo! Vim pelo site e quero saber mais sobre a Terapia intensiva (10S).',
  'potencial-humano': 'Olá, Hugo! Vim pelo site e quero saber mais sobre o Potencial Humano.',
  'potencial-corporativo':
    'Olá, Hugo! Vim pelo site e quero saber mais sobre o Potencial Corporativo.',
  'equipes-de-alta-performance-all-stars':
    'Olá! Vim pelo site do Hugo Martins e quero saber mais sobre o treinamento All Stars, de equipes de alta performance, para a minha empresa.',
  'inteligencia-emocional-e-leitura-corporal':
    'Olá! Vim pelo site do Hugo Martins e quero saber mais sobre o treinamento de inteligência emocional e leitura corporal para a minha empresa.',
  'lideranca-de-alta-performance':
    'Olá! Vim pelo site do Hugo Martins e quero saber mais sobre o treinamento de liderança de alta performance para a minha empresa.',
};

export const mensagemEmpresa =
  'Olá! Vim pelo site do Hugo Martins e quero saber mais sobre os treinamentos da Lumi para a minha empresa.';

/** Link de WhatsApp com a mensagem do produto (ou a geral). */
export const whatsappDoProduto = (id: string) => linkWhatsApp(porProduto[id] ?? mensagemGeral);
export const whatsappGeral = () => linkWhatsApp(mensagemGeral);
export const whatsappEmpresa = () => linkWhatsApp(mensagemEmpresa);
