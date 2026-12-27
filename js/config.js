/* =========================================================
   NEXA Intelligence — CONFIGURAÇÃO DE DESTINOS
   ---------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para ativar
   os botões do site. Enquanto um campo estiver vazio (""),
   os botões ligados a ele aparecem desabilitados, com o aviso
   "Destino em configuração" — nada finge funcionar.

   Como preencher:
   - diagnostico: link público do formulário de diagnóstico
                  (Google Apps Script, Google Forms ou outro, com https://)
   - whatsapp:    número com DDI e DDD, só dígitos
                  (ex.: "5511999999999")
   - email:       e-mail comercial (ex.: "contato@seudominio.com.br")
   - linkedin:    URL completa da página da empresa
   - instagram:   URL completa do perfil
   ========================================================= */
window.NEXA_CONFIG = {
  links: {
    diagnostico: "https://script.google.com/macros/s/AKfycbyEfJneb03KmhP1YK7LiHqenH-xgpwzODS3GGHXfBfaqroQ2LOu4ieF2tf50vUGbhpi1Q/exec",
    whatsapp: "5511975005804",
    email: "projetos.nexa.2026@gmail.com",
    linkedin: "https://www.linkedin.com/company/nexa-intelligence-solutions/",
    instagram: ""
  },

  /* Como o número aparece escrito no site (ex.: "(11) 99999-9999") */
  whatsappExibicao: "(11) 97500-5804",

  /* Mensagem que já vem digitada ao abrir o WhatsApp */
  whatsappMensagem: "Olá! Vim pelo site da NEXA Intelligence e gostaria de conversar sobre um projeto."
};
