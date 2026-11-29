import { h } from '../core.js';
import { ic } from '../icons.js';
import { createKri, MASCOT } from '../mascot.js';

const tile = (tone, pat, i, title, text) => h('article', { class: 'tile ' + tone }, ic(i, 26), h('h3', {}, title), h('p', {}, text));

export function renderLanding({ onLogin, onSignup }) {
  const tuck = createKri({ size: 208 });
  const wave = h('button', { type: 'button', class: 'pond-wave', 'aria-label': 'Acenar para o Tuck',
    onclick: () => { tuck.setMood('happy', 1100); tuck.say('Bora estudar?', 1600); } }, tuck.el);
  return h('div', { class: 'landing quack' },
    h('header', { class: 'quack-nav' },
      h('a', { href: '#', class: 'quack-logo' }, h('i', { 'aria-hidden': 'true' }), 'eduquack'),
      h('button', { class: 'quack-login', onclick: onLogin }, 'Entrar', ic('arrow', 16))),
    h('main', {},
      h('section', { class: 'pond-hero' },
        h('div', { class: 'pond-copy' },
          h('h1', {}, 'Sua prova,', h('br'), h('em', {}, 'sua trilha.')),
          h('p', {}, 'Escolha o vestibular ou concurso. O Tuck te acompanha em aulas curtas, da primeira questão à revisão.'),
          h('button', { class: 'pond-cta', onclick: onSignup }, 'Criar minha trilha', ic('arrow', 20))),
        h('div', { class: 'pond-scene' },
          h('div', { class: 'pond-sun', 'aria-hidden': 'true' }),
          h('div', { class: 'pond-cloud', 'aria-hidden': 'true' }),
          h('div', { class: 'pond-hills', 'aria-hidden': 'true' }),
          h('div', { class: 'pond-water', 'aria-hidden': 'true' }), wave)),
      h('h2', { class: 'quack-heading' }, 'Seu espaço de estudo'),
      h('section', { class: 'land-grid', 'aria-label': 'Recursos' },
        tile('lime', 'dots', 'scan', 'Leia editais em segundos', 'Cole o link, o texto ou o PDF e receba datas, vagas, requisitos e pontos de atenção.'),
        tile('sky', 'stripes', 'book', 'Páginas como no Notion', 'Planos de estudo, resumos e cadernos de erros com blocos, listas e tarefas.'),
        tile('butter', 'checks', 'cards', 'Cartões de revisão', 'Revise no momento certo com repetição espaçada e fixe o que cai na prova.'),
        tile('blush', 'waves', 'timer', 'Foco e constância', 'Pomodoro, missões diárias e sequência para transformar estudo em hábito.')),
      h('section', { class: 'land-how' }, h('h2', {}, 'O que só o Eduquack tem'),
        h('div', { class: 'diffs' },
          h('div', { class: 'tile yellow pat pat-dots' }, ic('wand', 24), h('h3', {}, 'Captura mágica'), h('p', {}, 'Cole, envie um PDF, dite por voz ou compartilhe de outro app. A IA cria página, cartões e tarefas sozinha.')),
          h('div', { class: 'tile pat pat-stripes' }, ic('calendar', 24), h('h3', {}, 'Radar de prazos'), h('p', {}, 'Lê as datas dos editais que você salva, conta os dias e cria a tarefa com um toque.')),
          h('div', { class: 'tile pat pat-waves' }, ic('chat', 24), h('h3', {}, 'Tutor ' + MASCOT), h('p', {}, 'Pergunte qualquer dúvida e receba resposta com base nas suas próprias páginas.')),
          h('div', { class: 'tile pat pat-checks' }, ic('command', 24), h('h3', {}, 'Barra de comando'), h('p', {}, 'Escreva "tarefa: revisar química amanhã" ou busque em tudo. Atalho: Ctrl+K.')),
          h('div', { class: 'tile pat pat-dots' }, ic('cards', 24), h('h3', {}, 'Anotação que vira cartão'), h('p', {}, 'Qualquer bloco das suas páginas vira um cartão de revisão em dois toques.')),
          h('div', { class: 'tile pat pat-stripes' }, ic('trophy', 24), h('h3', {}, 'Missões e sequência'), h('p', {}, 'Metas pequenas por dia, XP, níveis e o ' + MASCOT + ' comemorando cada conquista.')))),
      h('section', { class: 'land-faq' }, h('h2', {}, 'Perguntas frequentes'),
        h('details', {}, h('summary', {}, 'O Eduquack é gratuito?'), h('p', {}, 'Sim. Leitura de editais, radar de prazos, páginas, tarefas, cartões e foco são gratuitos. Os recursos de IA (captura mágica, plano de estudos, cartões por IA e tutor) ficam no plano Plus, que será lançado em breve.')),
        h('details', {}, h('summary', {}, 'Funciona como app no celular?'), h('p', {}, 'Sim. Abra pelo navegador, toque para entrar em tela cheia e, se quiser, instale na tela inicial.')),
        h('details', {}, h('summary', {}, 'Quem é o ' + MASCOT + '?'), h('p', {}, 'O mascote do Eduquack. Ele acompanha seus estudos, comemora suas conquistas e dá dicas. Encontre o Tuck na trilha e no seu perfil.')),
        h('details', {}, h('summary', {}, 'Meus dados ficam seguros?'), h('p', {}, 'Cada conta só acessa os próprios dados, e você pode excluir sua conta quando quiser.')))),
    h('footer', { class: 'muted', style: 'margin-top:48px;font-weight:600' }, 'Eduquack · Confira sempre o documento oficial do edital.'));
}
