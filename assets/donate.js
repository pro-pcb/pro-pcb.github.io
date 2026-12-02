(() => {
  'use strict';
  const qrUrl = new URL('donate-qr.png', document.currentScript.src);
  const copy = {
    ru: {
      title: 'Поддержать разработку',
      intro: 'Все программные продукты, инженерные калькуляторы и утилиты предоставляются бесплатно.',
      invite: 'Если проект оказался полезен, вы можете поддержать его дальнейшее развитие добровольным взносом.',
      bank: 'Поддержать через Т-Банк',
      qrAlt: 'QR-код для поддержки разработки через Т-Банк',
      scan: 'Отсканируйте этот QR-код в вашем банковском приложении.',
      open: 'Открыть QR-код',
      amount: '100 ₽ · 300 ₽ · 500 ₽ · 1000 ₽ · Любая сумма',
      terms: 'Добровольно · Безвозмездно · Без обязательств',
      use: 'Средства направляются на развитие проектов, разработку новых инструментов, тестирование, поддержку и обновление программного обеспечения.',
      disclaimer: 'Перечисление средств не является оплатой товаров, работ, услуг или программных лицензий и не предусматривает встречных обязательств.',
      thanks: 'Спасибо за поддержку!'
    },
    uk: {
      title: 'Підтримати розробку',
      intro: 'Усі програмні продукти, інженерні калькулятори та утиліти доступні безкоштовно.',
      invite: 'Якщо проєкт був корисним, ви можете підтримати його подальший розвиток добровільним внеском.',
      bank: 'Підтримати через Т-Банк',
      qrAlt: 'QR-код для підтримки розробки через Т-Банк',
      scan: 'Відскануйте QR-код у банківському застосунку.',
      open: 'Відкрити QR-код',
      amount: '100 ₽ · 300 ₽ · 500 ₽ · 1000 ₽ · Будь-яка сума',
      terms: 'Добровільно · Безоплатно · Без зобов’язань',
      use: 'Кошти спрямовуються на розвиток проєктів, створення нових інструментів, тестування, підтримку й оновлення програмного забезпечення.',
      disclaimer: 'Переказ не є оплатою за товари, роботи, послуги чи програмні ліцензії та не передбачає зустрічних зобов’язань.',
      thanks: 'Дякуємо за підтримку!'
    },
    en: {
      title: 'Support development',
      intro: 'All software, engineering calculators, and utilities are available free of charge.',
      invite: 'If you found a project useful, you can make a voluntary contribution to support its continued development.',
      bank: 'Donate via T-Bank',
      qrAlt: 'QR code for supporting development via T-Bank',
      scan: 'Scan the QR code in your banking app.',
      open: 'Open QR code',
      amount: '100 ₽ · 300 ₽ · 500 ₽ · 1000 ₽ · Any amount',
      terms: 'Voluntary · Unconditional · No obligations',
      use: 'Contributions support project development, new tools, testing, maintenance, and software updates.',
      disclaimer: 'A contribution is not payment for goods, work, services, or software licences and creates no obligation in return.',
      thanks: 'Thank you for your support!'
    },
    fr: {
      title: 'Soutenir le développement',
      intro: 'Tous les logiciels, calculateurs techniques et utilitaires sont disponibles gratuitement.',
      invite: 'Si un projet vous a été utile, vous pouvez soutenir son développement par une contribution volontaire.',
      bank: 'Faire un don via T-Bank',
      qrAlt: 'Code QR pour soutenir le développement via T-Bank',
      scan: 'Scannez le code QR dans votre application bancaire.',
      open: 'Ouvrir le code QR',
      amount: '100 ₽ · 300 ₽ · 500 ₽ · 1000 ₽ · Montant libre',
      terms: 'Volontaire · Sans contrepartie · Sans obligation',
      use: 'Les contributions financent le développement des projets, de nouveaux outils, les tests, la maintenance et les mises à jour.',
      disclaimer: 'Un don ne constitue pas un paiement pour des biens, des travaux, des services ou des licences et ne crée aucune obligation en retour.',
      thanks: 'Merci pour votre soutien !'
    }
  };

  class LvDonate extends HTMLElement {
    connectedCallback() {
      if (!this.querySelector('.lv-donate-panel')) {
        this.innerHTML = `
          <section class="lv-donate-panel" aria-labelledby="${this.id}-title">
            <h2 id="${this.id}-title" data-donate-text="title"></h2>
            <div class="lv-donate-grid">
              <div class="lv-donate-bank">
                <h3 data-donate-text="bank"></h3>
                <img width="1088" height="1073" loading="lazy" decoding="async">
                <p data-donate-text="scan"></p>
                <a class="lv-donate-qr-link" data-donate-text="open" target="_blank" rel="noopener noreferrer"></a>
                <p class="lv-donate-amount" data-donate-text="amount"></p>
                <p class="lv-donate-note" data-donate-text="terms"></p>
              </div>
              <div class="lv-donate-copy">
                <p data-donate-text="intro"></p>
                <p data-donate-text="invite"></p>
                <p data-donate-text="use"></p>
                <p class="lv-donate-note" data-donate-text="disclaimer"></p>
                <p><strong data-donate-text="thanks"></strong></p>
              </div>
            </div>
          </section>`;
        this.querySelector('img').src = qrUrl.href;
        this.querySelector('a').href = qrUrl.href;
      }
      const localize = () => {
        const lang = document.documentElement.lang.toLowerCase().split('-')[0];
        const strings = copy[lang] || copy.ru;
        this.querySelectorAll('[data-donate-text]').forEach(node => {
          node.textContent = strings[node.dataset.donateText];
        });
        this.querySelector('img').alt = strings.qrAlt;
      };
      localize();
      this.languageObserver = new MutationObserver(localize);
      this.languageObserver.observe(document.documentElement, {
        attributes: true, attributeFilter: ['lang']
      });
    }

    disconnectedCallback() {
      this.languageObserver?.disconnect();
    }
  }

  customElements.define('lv-donate', LvDonate);
})();
