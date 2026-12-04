// Dados da empresa usados em todo o site. Altere aqui e o site inteiro atualiza.
export const SITE = {
  nome: 'SOMMAR Soluções Sustentáveis',
  url: 'https://www.sommar.eco.br',
  telefone: '(81) 3040-3895',
  whatsapp: '558130403895',
  email: 'contato@sommar.eco.br',
  // ATENÇÃO: confirmar o endereço correto (o site antigo mostra também R. do Espinheiro, 280).
  endereco: 'Rua Paulo Guerra, 50, Caxangá, Recife - PE, 50800-200',
  instagram: 'https://www.instagram.com/sommar.eco/',
  youtube: 'https://www.youtube.com/@sommarsolucoes575',
  linkedin: 'https://br.linkedin.com/company/sommar',
  // Fotos da SOMMAR guardadas neste repositório (public/midia).
  midia: '/midia/',
  // Vídeos e o relatório do TJPE ainda vêm do site atual. Antes de desligá-lo, copie para public/midia.
  remoto: 'https://www.sommar.eco.br/home-premium-assets/',
};

export const wa = (msg = 'Olá! Quero uma avaliação gratuita do Nanolux.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
