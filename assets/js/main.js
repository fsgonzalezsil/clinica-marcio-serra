(function () {
  // Menu no celular
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Formulário de contato: monta a mensagem e abre o WhatsApp da clínica
  var form = document.getElementById('form-contato');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = form.nome.value.trim();
      var telefone = form.telefone.value.trim();
      var assunto = form.assunto.value;
      var mensagem = form.mensagem.value.trim();
      var en = form.getAttribute('data-lang') === 'en';
      var t = en
        ? { oi: 'Hello! My name is ', assunto: 'Subject: ', tel: 'Contact phone: ' }
        : { oi: 'Olá! Meu nome é ', assunto: 'Assunto: ', tel: 'Telefone para contato: ' };
      var texto = t.oi + nome + '.';
      if (assunto) texto += '\n' + t.assunto + assunto;
      if (mensagem) texto += '\n' + mensagem;
      if (telefone) texto += '\n' + t.tel + telefone;
      var numero = form.getAttribute('data-whatsapp');
      window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
  }
})();
