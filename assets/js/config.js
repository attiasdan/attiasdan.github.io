/* ============================================================
   CONFIGURAÇÃO TÉCNICA — integrações
   Os dados comerciais (WhatsApp, horário, serviços, galeria)
   ficam em data.js e podem ser editados pelo painel.
   ============================================================ */

window.SITE_CONFIG = {
  // URL pública do site (usada em canonical, Open Graph e sitemap).
  siteUrl: "https://attiasdan.github.io/",

  // CONFIGURAR: Google Analytics 4, ex.: "G-XXXXXXXXXX". Vazio = não carrega.
  gaMeasurementId: "",

  // CONFIGURAR: código de verificação do Google Search Console.
  searchConsoleVerification: "",

  // CONFIGURAR (opcional): endpoint de formulário (Formspree, Getform...).
  // Vazio = as solicitações seguem apenas pelo WhatsApp.
  formEndpoint: "",

  // Senha do painel local. Ela é comparada por hash no navegador e não
  // protege um servidor (o site é estático). Troque após o primeiro acesso.
  adminPassHash: "", // vazio = usa a senha padrão "attias2026"
  adminDefaultPass: "attias2026"
};
