import treatmentLayouts from './demo-treatment-templates.js';

const layouts = {
  'home-start-your-journey-with-zepbound-tirzepatide-injection': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-hero"><div cla'
      + 'ss="demo-media " data-demo-slot="media"></div'
      + '><span class="replica-mobile-art-note"><span '
      + 'class="demo-text demo-plain" data-demo-slot="'
      + 'p"></span></span><div class="replica-brand"><'
      + 'div class="demo-media " data-demo-slot="media'
      + '"></div><div class="demo-media " data-demo-sl'
      + 'ot="media"></div></div><article class="replic'
      + 'a-hero-copy">\n            <div class="heading'
      + '-1">\n              <div class="demo-text demo'
      + '-h1 demo-copy-9 heading-1 measured-0" data-de'
      + 'mo-slot="heading"></div>\n            </div>\n '
      + '         \n            <div class="heading-6">'
      + '<div class="demo-text demo-p demo-copy-11 hea'
      + 'ding-6" data-demo-slot="p"></div></div>\n     '
      + '     <span class="demo-text demo-cta demo-cta'
      + '-arrow measured-2" data-demo-slot="cta" data-'
      + 'open-modal="quiz"></span></article></div></di'
      + 'v>',
    units: [],
    section: {},
    name: 'demo-hero',
  },
  'home-highlights': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      <div class="replica-accor'
      + 'dion">\n            <div class="heading-2">\n  '
      + '            <div class="demo-text demo-h2 dem'
      + 'o-copy-46 heading-2 measured-4" data-demo-slo'
      + 't="heading"></div>\n            </div>\n       '
      + '   <demo-rows></demo-rows></div></div>',
    units: [
      '<details open=""><summary>\n              <div class="demo-text demo-h6 demo-copy-15 heading-4 measured-6" data-demo-slot="heading"></div>\n            </summary><div class="replica-accordion-body">\n              <div class="demo-text demo-p demo-copy-17 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-ul demo-copy-18 body-large" data-demo-slot="list"></div>\n              <div class="demo-text demo-p demo-copy-19 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-20 body-large measured-8" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-21 body-large" data-demo-slot="p"></div>\n            <span class="demo-text demo-cta demo-cta-arrow measured-10" data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></div></details>',
      '<details><summary>\n              <div class="demo-text demo-h6 demo-copy-26 heading-4 measured-12" data-demo-slot="heading"></div>\n            </summary><div class="replica-accordion-body"><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></div></details>',
      '<details><summary>\n              <div class="demo-text demo-h6 demo-copy-32 heading-4 measured-14" data-demo-slot="heading"></div>\n            </summary><div class="replica-accordion-body"><div class="demo-text demo-p demo-copy-34 body-large" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></div></details>',
      '<details><summary>\n              <div class="demo-text demo-h6 demo-copy-38 heading-4 measured-16" data-demo-slot="heading"></div>\n            </summary><div class="replica-accordion-body"><div class="demo-text demo-p demo-copy-40 body-large" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></div></details>',
    ],
    section: {
      id: 'highlights',
    },
    name: 'demo-accordion',
  },
  'home-zepbound-is-an-injectable-prescription-medicine-that-may-help-adults': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      \n            <div class="demo-text'
      + ' demo-p demo-copy-49 " data-demo-slot="p"></d'
      + 'iv>\n          <div class="heading-1"><div cla'
      + 'ss="demo-text demo-h2 demo-copy-51 measured-1'
      + '8 demo-accent-green" data-demo-slot="heading"'
      + '></div></div></div>',
    units: [],
    name: null,
    section: {},
  },
  'home-section-4': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:40px" data-demo-slot="media"></div>\n            <div class="demo-text demo-p demo-copy-54 measured-20" data-demo-slot="p"></div>\n          \n              <div class="demo-text demo-p demo-copy-55 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-56 body-large" data-demo-slot="p"></div>\n            <span class="demo-text demo-cta demo-cta-arrow measured-24" data-demo-slot="cta"></span></article>',
      '<article class="replica-column"><div class="demo-media replica-image" style="width:40px" data-demo-slot="media"></div>\n            <div class="demo-text demo-p demo-copy-60 " data-demo-slot="p"></div>\n          \n              <div class="demo-text demo-p demo-copy-61 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-62 body-large" data-demo-slot="p"></div>\n            <span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {},
    name: 'demo-columns',
  },
  'home-checkyourcoverage': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div class="replica-'
      + 'grid replica-grid-2"><demo-rows></demo-rows><'
      + '/div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image replica-image-desktop" data-demo-slot="media"></div><div class="demo-media replica-image replica-image-mobile" data-demo-slot="media"></div><div class="body-medium" hidden=""></div><div class="centered"><div class="demo-text demo-p demo-copy-72 body-small" data-demo-slot="p"></div></div></article>',
      '<article class="replica-column">\n            \n              <div class="demo-text demo-h2 demo-copy-74 measured-26" data-demo-slot="heading"></div>\n            \n          <div class="demo-text demo-p demo-copy-75 heading-6" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'checkyourcoverage',
    },
    name: 'demo-columns',
  },
  'home-tools-and-tips-to-help-guide-your-journey': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="heading-2"><div class='
      + '"demo-text demo-h2 demo-copy-84 measured-28" '
      + 'data-demo-slot="heading"></div></div><div cla'
      + 'ss="heading-6"><span class="demo-text demo-pl'
      + 'ain" data-demo-slot="p"></span></div><span cl'
      + 'ass="demo-text demo-cta demo-cta-arrow measur'
      + 'ed-30" data-demo-slot="cta"></span></div>',
    units: [],
    name: null,
    section: {},
  },
  'home-find-care': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="replica-grid replica-grid-1"><article class="replica-card"><div class="demo-media replica-card-picture replica-card-picture-photo replica-image" data-demo-slot="media"></div></article></div><div class="demo-text demo-p demo-copy-91 " data-demo-slot="p"></div><div class="demo-empty-paragraph" aria-hidden="true"></div>\n            <div class="demo-text demo-p demo-copy-93 " data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-94 body-large" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
      '<article class="replica-column"><div class="replica-grid replica-grid-1"><article class="replica-card"><div class="demo-media replica-card-picture replica-card-picture-photo replica-image" data-demo-slot="media"></div></article></div><div class="demo-text demo-p demo-copy-100 " data-demo-slot="p"></div><div class="demo-empty-paragraph" aria-hidden="true"></div>\n            <div class="demo-text demo-p demo-copy-102 " data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-103 body-large" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'find-care',
    },
    name: 'demo-columns',
  },
  'home-section-8': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      <div class="demo'
      + '-empty-paragraph" aria-hidden="true"></div><d'
      + 'iv class="demo-text demo-p demo-copy-111 body'
      + '-medium" data-demo-slot="p"></div></div>',
    units: [],
    name: null,
    section: {},
  },
  'home-do-you-have-insurance': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <dialog class="replica-dialog" dat'
      + 'a-modal="quiz"><button type="button" class="r'
      + 'eplica-close" data-close-dialog="" aria-label'
      + '="Close dialog"><span class="demo-text demo-p'
      + 'lain" data-demo-slot="p"></span></button><div'
      + ' class="demo-text demo-p demo-copy-115 replic'
      + 'a-demo-note demo-boxed-text" data-demo-slot="'
      + 'p"></div><div class="demo-text demo-p demo-co'
      + 'py-116 replica-demo-note demo-boxed-text" dat'
      + 'a-demo-slot="p" data-quiz-status=""></div>\n  '
      + '  \n      \n      \n        \n        \n          '
      + '<div class="demo-text demo-h2 demo-copy-117 "'
      + ' data-demo-slot="heading"></div>\n          <f'
      + 'ieldset>\n            \n          <label><span '
      + 'class="demo-text demo-plain" data-demo-slot="'
      + 'p"></span><input name="zgq-question" type="ra'
      + 'dio" value="0" autocomplete="off">\n          '
      + '</label>\n        \n          <label><span clas'
      + 's="demo-text demo-plain" data-demo-slot="p"><'
      + '/span><input name="zgq-question" type="radio"'
      + ' value="1" autocomplete="off">\n          </la'
      + 'bel>\n        \n            <div class="demo-em'
      + 'pty-paragraph" aria-hidden="true"></div>\n    '
      + '      </fieldset>\n          <div class="demo-'
      + 'text demo-p demo-copy-124 " data-demo-slot="p'
      + '"></div>\n        \n        \n          <button '
      + 'type="button" data-demo-control=""><span clas'
      + 's="demo-text demo-plain" data-demo-slot="p"><'
      + '/span></button>\n        \n        <div class="'
      + 'demo-text demo-p demo-copy-126 " data-demo-sl'
      + 'ot="p"></div>\n      \n    \n    \n  </dialog></d'
      + 'iv>',
    units: [],
    section: {},
    name: 'demo-dialog',
  },
  'home-safety-summary-with-warnings-for-zepbound-tirzepatide-and-indication': {
    frame:
      '<div class="replica-container"><details class'
      + '="replica-safety"><summary><div class="demo-t'
      + 'ext demo-h2 demo-copy-130 measured-32 demo-ac'
      + 'cent-green" data-demo-slot="heading"></div><s'
      + 'pan aria-hidden="true"><span class="demo-text'
      + ' demo-plain" data-demo-slot="p"></span></span'
      + '></summary><div class="replica-safety-copy"><'
      + 'article class="replica-column"><div class="de'
      + 'mo-text demo-h2 demo-copy-134 measured-34" da'
      + 'ta-demo-slot="heading"></div><div class="demo'
      + '-text demo-p demo-copy-135 " data-demo-slot="'
      + 'p"></div><div class="demo-text demo-ul demo-c'
      + 'opy-136 " data-demo-slot="list"></div><div cl'
      + 'ass="demo-text demo-p demo-copy-137 " data-de'
      + 'mo-slot="p"></div><div class="demo-text demo-'
      + 'ul demo-copy-138 " data-demo-slot="list"></di'
      + 'v><div class="demo-text demo-p demo-copy-139 '
      + '" data-demo-slot="p"></div><div class="demo-t'
      + 'ext demo-ul demo-copy-140 " data-demo-slot="l'
      + 'ist"></div><div class="demo-text demo-p demo-'
      + 'copy-141 " data-demo-slot="p"></div><div clas'
      + 's="demo-text demo-p demo-copy-142 " data-demo'
      + '-slot="p"></div></article><article class="rep'
      + 'lica-column"><div class="demo-text demo-h2 de'
      + 'mo-copy-144 measured-36" data-demo-slot="head'
      + 'ing"></div><div class="demo-text demo-p demo-'
      + 'copy-145 " data-demo-slot="p"></div><div clas'
      + 's="demo-text demo-ul demo-copy-146 " data-dem'
      + 'o-slot="list"></div><div class="demo-text dem'
      + 'o-p demo-copy-147 " data-demo-slot="p"></div>'
      + '</article></div></details></div>',
    units: [],
    section: {},
    name: 'demo-safety',
  },
  'demo-nav': {
    frame:
      '<header class="replica-header"><div class="re'
      + 'plica-announcement"><span class="demo-text de'
      + 'mo-plain" data-demo-slot="p"></span><span cla'
      + 'ss="demo-text demo-link " data-demo-slot="p">'
      + '</span></div><button type="button" class="rep'
      + 'lica-menu-toggle" aria-label="Open menu" aria'
      + '-controls="replica-menu" aria-expanded="false'
      + '"><span aria-hidden="true"><span class="demo-'
      + 'text demo-plain" data-demo-slot="p"></span></'
      + 'span></button><nav id="replica-menu" class="r'
      + 'eplica-menu" aria-label="Site navigation" hid'
      + 'den=""><span class="demo-text demo-link " dat'
      + 'a-demo-slot="p"></span><span class="demo-text'
      + ' demo-link " data-demo-slot="p"></span><span '
      + 'class="demo-text demo-link " data-demo-slot="'
      + 'p"></span><span class="demo-text demo-link " '
      + 'data-demo-slot="p"></span><span class="demo-t'
      + 'ext demo-link " data-demo-slot="p"></span><sp'
      + 'an class="demo-text demo-link " data-demo-slo'
      + 't="p"></span></nav></header>',
    units: [],
    name: 'demo-nav',
  },
  'demo-footer': {
    frame:
      '<footer class="replica-footer" data-evidence-'
      + 'mobile="inferred"><div class="replica-footer-'
      + 'layout"><div class="demo-media " data-demo-sl'
      + 'ot="media"></div><div class="replica-footer-g'
      + 'roups"><section><div class="demo-text demo-h2'
      + ' demo-copy-165 " data-demo-slot="heading"></d'
      + 'iv><span class="demo-text demo-link " data-de'
      + 'mo-slot="p"></span><span class="demo-text dem'
      + 'o-link " data-demo-slot="p"></span><span clas'
      + 's="demo-text demo-link " data-demo-slot="p"><'
      + '/span><span class="demo-text demo-link " data'
      + '-demo-slot="p"></span><span class="demo-text '
      + 'demo-link " data-demo-slot="p"></span><span c'
      + 'lass="demo-text demo-link " data-demo-slot="p'
      + '"></span><span class="demo-text demo-link " d'
      + 'ata-demo-slot="p"></span><span class="demo-te'
      + 'xt demo-link " data-demo-slot="p"></span><spa'
      + 'n class="demo-text demo-link " data-demo-slot'
      + '="p"></span></section><section><div class="de'
      + 'mo-text demo-h2 demo-copy-176 " data-demo-slo'
      + 't="heading"></div><span class="demo-text demo'
      + '-link " data-demo-slot="p"></span><span class'
      + '="demo-text demo-link " data-demo-slot="p"></'
      + 'span><span class="demo-text demo-link " data-'
      + 'demo-slot="p"></span></section><section><div '
      + 'class="demo-text demo-h2 demo-copy-181 " data'
      + '-demo-slot="heading"></div><span class="demo-'
      + 'text demo-link " data-demo-slot="p"></span><s'
      + 'pan class="demo-text demo-link " data-demo-sl'
      + 'ot="p"></span><span class="demo-text demo-lin'
      + 'k " data-demo-slot="p"></span><span class="de'
      + 'mo-text demo-link " data-demo-slot="p"></span'
      + '><span class="demo-text demo-link " data-demo'
      + '-slot="p"></span></section><section><div clas'
      + 's="demo-text demo-h2 demo-copy-188 " data-dem'
      + 'o-slot="heading"></div><span class="demo-text'
      + ' demo-link " data-demo-slot="p"></span><span '
      + 'class="demo-text demo-link " data-demo-slot="'
      + 'p"></span><span class="demo-text demo-link " '
      + 'data-demo-slot="p"></span><span class="demo-t'
      + 'ext demo-link " data-demo-slot="p"></span><sp'
      + 'an class="demo-text demo-link " data-demo-slo'
      + 't="p"></span></section><section><div class="d'
      + 'emo-text demo-h2 demo-copy-195 " data-demo-sl'
      + 'ot="heading"></div><span class="demo-text dem'
      + 'o-link " data-demo-slot="p"></span><span clas'
      + 's="demo-text demo-link " data-demo-slot="p"><'
      + '/span><span class="demo-text demo-link " data'
      + '-demo-slot="p"></span><span class="demo-text '
      + 'demo-link " data-demo-slot="p"></span></secti'
      + 'on><section><div class="demo-text demo-h2 dem'
      + 'o-copy-201 " data-demo-slot="heading"></div><'
      + 'span class="demo-text demo-link " data-demo-s'
      + 'lot="p"></span><span class="demo-text demo-li'
      + 'nk " data-demo-slot="p"></span><span class="d'
      + 'emo-text demo-link " data-demo-slot="p"></spa'
      + 'n><span class="demo-text demo-link " data-dem'
      + 'o-slot="p"></span><span class="demo-text demo'
      + '-link " data-demo-slot="p"></span></section><'
      + 'section><div class="demo-text demo-h2 demo-co'
      + 'py-208 " data-demo-slot="heading"></div><span'
      + ' class="demo-text demo-link " data-demo-slot='
      + '"p"></span><span class="demo-text demo-link "'
      + ' data-demo-slot="p"></span><span class="demo-'
      + 'text demo-link " data-demo-slot="p"></span><s'
      + 'pan class="demo-text demo-link " data-demo-sl'
      + 'ot="p"></span></section><section><div class="'
      + 'demo-text demo-h2 demo-copy-214 " data-demo-s'
      + 'lot="heading"></div><span class="demo-text de'
      + 'mo-link " data-demo-slot="p"></span><span cla'
      + 'ss="demo-text demo-link " data-demo-slot="p">'
      + '</span><span class="demo-text demo-link " dat'
      + 'a-demo-slot="p"></span></section></div></div>'
      + '<div class="replica-footer-legal"><span class'
      + '="demo-text demo-link " data-demo-slot="p"></'
      + 'span><span class="demo-text demo-link " data-'
      + 'demo-slot="p"></span><span class="demo-text d'
      + 'emo-link " data-demo-slot="p"></span><span cl'
      + 'ass="demo-text demo-link " data-demo-slot="p"'
      + '></span><span class="demo-text demo-link " da'
      + 'ta-demo-slot="p"></span><span class="demo-tex'
      + 't demo-link " data-demo-slot="p"></span><span'
      + ' class="demo-text demo-link " data-demo-slot='
      + '"p"></span><span class="demo-text demo-link "'
      + ' data-demo-slot="p"></span><span class="demo-'
      + 'text demo-link " data-demo-slot="p"></span><d'
      + 'iv class="demo-text demo-p demo-copy-228 " da'
      + 'ta-demo-slot="p"></div><div class="demo-text '
      + 'demo-p demo-copy-229 " data-demo-slot="p"></d'
      + 'iv><div class="demo-text demo-p demo-copy-230'
      + ' " data-demo-slot="p"></div><div class="demo-'
      + 'text demo-p demo-copy-231 " data-demo-slot="p'
      + '"></div></div></footer>',
    units: [],
    name: 'demo-footer',
  },
  'weight-weight-management': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-hero"><div cla'
      + 'ss="demo-media demo-responsive-media "><div c'
      + 'lass="demo-desktop-picture" data-demo-slot="m'
      + 'edia"></div><div class="demo-mobile-picture" '
      + 'data-demo-slot="media"></div></div><div class'
      + '="replica-brand"><div class="demo-media " dat'
      + 'a-demo-slot="media"></div><div class="demo-me'
      + 'dia " data-demo-slot="media"></div></div><art'
      + 'icle class="replica-hero-copy">\n            <'
      + 'div class="heading-1">\n              <div cla'
      + 'ss="demo-text demo-h1 demo-copy-240 heading-1'
      + ' measured-165" data-demo-slot="heading"></div'
      + '>\n            </div>\n          \n            <'
      + 'div class="heading-6"><div class="demo-text d'
      + 'emo-p demo-copy-242 heading-6" data-demo-slot'
      + '="p"></div></div>\n          <span class="demo'
      + '-text demo-cta demo-cta-arrow measured-167" d'
      + 'ata-demo-slot="cta"></span>\n            <div '
      + 'class="body-small"><div class="demo-text demo'
      + '-p demo-copy-245 body-small" data-demo-slot="'
      + 'p"></div></div>\n          <span class="demo-t'
      + 'ext demo-cta measured-169 replica-cta-outline'
      + '" data-demo-slot="cta"></span><span class="de'
      + 'mo-text demo-cta replica-cta-outline" data-de'
      + 'mo-slot="cta"></span><span class="demo-text d'
      + 'emo-cta replica-cta-outline" data-demo-slot="'
      + 'cta"></span></article></div></div>',
    units: [],
    section: {},
    name: 'demo-hero',
  },
  'weight-weight-management-alternate': {
    frame:
      '<div class="replica-container"><div hidden=""'
      + '>\n        \n        \n      <div class="replica'
      + '-hero"><div class="demo-media demo-responsive'
      + '-media "><div class="demo-desktop-picture" da'
      + 'ta-demo-slot="media"></div><div class="demo-m'
      + 'obile-picture" data-demo-slot="media"></div><'
      + '/div><div class="replica-brand"><div class="d'
      + 'emo-media " data-demo-slot="media"></div><div'
      + ' class="demo-media " data-demo-slot="media"><'
      + '/div></div><article class="replica-hero-copy"'
      + '>\n            <div class="heading-1">\n       '
      + '       <div class="demo-text demo-h1 demo-cop'
      + 'y-258 heading-1 measured-171" data-demo-slot='
      + '"heading"></div>\n            </div>\n         '
      + ' \n            <div class="heading-6"><div cla'
      + 'ss="demo-text demo-p demo-copy-260 heading-6"'
      + ' data-demo-slot="p"></div></div>\n          <s'
      + 'pan class="demo-text demo-cta demo-cta-arrow '
      + '" data-demo-slot="cta"></span>\n            <d'
      + 'iv class="body-small"><div class="demo-text d'
      + 'emo-p demo-copy-263 body-small" data-demo-slo'
      + 't="p"></div></div>\n          <span class="dem'
      + 'o-text demo-cta measured-173 replica-cta-outl'
      + 'ine" data-demo-slot="cta"></span><span class='
      + '"demo-text demo-cta replica-cta-outline" data'
      + '-demo-slot="cta"></span><span class="demo-tex'
      + 't demo-cta replica-cta-outline" data-demo-slo'
      + 't="cta"></span></article></div></div></div>',
    units: [],
    section: {
      hidden: '',
    },
    name: 'demo-hero',
  },
  'weight-medicare': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n        \n        \n    '
      + '  <div class="demo-text demo-p demo-copy-268 '
      + 'body-large measured-175" data-demo-slot="p"><'
      + '/div><div class="heading-1"><div class="demo-'
      + 'text demo-h2 demo-copy-270 measured-177" data'
      + '-demo-slot="heading"></div></div><div class="'
      + 'body-large"><span class="demo-text demo-plain'
      + '" data-demo-slot="p"></span></div><span class'
      + '="demo-text demo-cta demo-cta-arrow measured-'
      + '179" data-demo-slot="cta"></span></div>',
    units: [],
    name: null,
    section: {
      id: 'medicare',
    },
  },
  'weight-checkyourcoveragepersonalized': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div hidden=""><div '
      + 'class="replica-grid replica-grid-2"><article '
      + 'class="replica-column"><div class="demo-media'
      + ' replica-image replica-image-desktop" data-de'
      + 'mo-slot="media"></div><div class="demo-media '
      + 'replica-image replica-image-mobile" data-demo'
      + '-slot="media"></div><div class="body-medium" '
      + 'hidden=""></div><div class="centered"><div cl'
      + 'ass="demo-text demo-p demo-copy-282 body-smal'
      + 'l" data-demo-slot="p"></div></div></article><'
      + 'article class="replica-column">\n            \n'
      + '              <div class="demo-text demo-h2 d'
      + 'emo-copy-284 measured-181" data-demo-slot="he'
      + 'ading"></div>\n            \n          <div cla'
      + 'ss="demo-text demo-p demo-copy-285 heading-6"'
      + ' data-demo-slot="p"></div><span class="demo-t'
      + 'ext demo-cta demo-cta-arrow " data-demo-slot='
      + '"cta"></span><span class="demo-text demo-cta '
      + 'demo-cta-arrow " data-demo-slot="cta"></span>'
      + '</article></div></div></div>',
    units: [],
    name: null,
    section: {
      id: 'checkyourcoveragepersonalized',
      hidden: '',
    },
  },
  'weight-zepbound-tips-facts-andinspiration': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      <div class="replica-photo'
      + '-banner replica-photo-banner-light" style="--'
      + 'replica-photo-position-mobile:center center">'
      + '<div class="demo-media replica-photo-banner-m'
      + 'edia replica-photo-banner-image" data-demo-sl'
      + 'ot="media"></div><div class="replica-photo-ba'
      + 'nner-content"><div class="demo-media replica-'
      + 'image" style="width:48px" data-demo-slot="med'
      + 'ia"></div><div class="display-extra">\n       '
      + '     <div class="display-extra">\n            '
      + '  <div class="demo-text demo-h2 demo-copy-295'
      + ' display-extra measured-183" data-demo-slot="'
      + 'heading"></div>\n            </div>\n          '
      + '</div><div class="replica-banner-description"'
      + '>\n            <div class="body-large"><div cl'
      + 'ass="demo-text demo-p demo-copy-298 body-larg'
      + 'e" data-demo-slot="p"></div></div>\n          '
      + '</div><span class="demo-text demo-cta demo-ct'
      + 'a-arrow " data-demo-slot="cta" data-open-moda'
      + 'l="signup"></span></div></div><dialog class="'
      + 'replica-dialog" data-modal="signup"><button t'
      + 'ype="button" class="replica-close" data-close'
      + '-dialog="" aria-label="Close dialog"><span cl'
      + 'ass="demo-text demo-plain" data-demo-slot="p"'
      + '></span></button><div class="demo-text demo-p'
      + ' demo-copy-302 replica-demo-note demo-boxed-t'
      + 'ext" data-demo-slot="p"></div>\n    \n      \n  '
      + '      <div id="formStep">\n          \n        '
      + '    <div class="demo-text demo-h2 demo-copy-3'
      + '04 " data-demo-slot="heading"></div>\n        '
      + '  \n          \n          \n            <div cla'
      + 'ss="demo-text demo-p demo-copy-305 " data-dem'
      + 'o-slot="p"></div>\n          \n          \n     '
      + '     <form id="crmSignUpForm" class="replica-'
      + 'form" autocomplete="off" data-demo-form=""><d'
      + 'iv class="demo-text demo-p demo-copy-307 repl'
      + 'ica-demo-note demo-boxed-text" data-demo-slot'
      + '="p"></div>\n            \n              \n     '
      + '           <label><span class="demo-text demo'
      + '-plain" data-demo-slot="p"></span><input id="'
      + 'firstName" name="first-name" required="" type'
      + '="text" autocomplete="off">\n                <'
      + '/label>\n              \n              \n       '
      + '         <label><span class="demo-text demo-p'
      + 'lain" data-demo-slot="p"></span><input id="la'
      + 'stName" name="last-name" required="" type="te'
      + 'xt" autocomplete="off">\n                </lab'
      + 'el>\n              \n            \n            \n'
      + '            \n              \n                <'
      + 'label><span class="demo-text demo-plain" data'
      + '-demo-slot="p"></span><input id="email" name='
      + '"email" required="" type="email" autocomplete'
      + '="off">\n                </label>\n            '
      + '  \n              \n                <label><spa'
      + 'n class="demo-text demo-plain" data-demo-slot'
      + '="p"></span><input id="confirmEmail" name="co'
      + 'nfirm-email" required="" type="email" autocom'
      + 'plete="off">\n                </label>\n       '
      + '       \n            \n            \n           '
      + ' \n              \n                <label><span'
      + ' class="demo-text demo-plain" data-demo-slot='
      + '"p"></span><input id="phone" name="phone" typ'
      + 'e="tel" autocomplete="off">\n                <'
      + '/label>\n              \n              \n       '
      + '         \n              \n            \n       '
      + '     \n            <div class="demo-text demo-'
      + 'p demo-copy-318 " data-demo-slot="p"></div>\n '
      + '           \n            <div id="prescription'
      + 'Group">\n              <div class="demo-text d'
      + 'emo-p demo-copy-320 " data-demo-slot="p"></di'
      + 'v>\n              \n                <label>\n   '
      + '               <input name="zepboundPrescript'
      + 'ion" type="radio" value="pickedUp" autocomple'
      + 'te="off"><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span></label>\n           '
      + '     <label>\n                  <input name="z'
      + 'epboundPrescription" type="radio" value="notP'
      + 'ickedUp" autocomplete="off"><span class="demo'
      + '-text demo-plain" data-demo-slot="p"></span><'
      + '/label>\n                <label>\n             '
      + '     <input name="zepboundPrescription" type='
      + '"radio" value="No" autocomplete="off"><span c'
      + 'lass="demo-text demo-plain" data-demo-slot="p'
      + '"></span></label>\n              \n            '
      + '</div>\n\n            <div id="insuranceGroup">'
      + '\n              <div class="demo-text demo-p d'
      + 'emo-copy-328 " data-demo-slot="p"></div>\n    '
      + '          \n                <label>\n          '
      + '        <input name="zepInsurance" type="radi'
      + 'o" value="Private" autocomplete="off"><span c'
      + 'lass="demo-text demo-plain" data-demo-slot="p'
      + '"></span></label>\n                <label>\n   '
      + '               <input name="zepInsurance" typ'
      + 'e="radio" value="Medicare" autocomplete="off"'
      + '><span class="demo-text demo-plain" data-demo'
      + '-slot="p"></span></label>\n                <la'
      + 'bel>\n                  <input name="zepInsura'
      + 'nce" type="radio" value="Medicaid" autocomple'
      + 'te="off"><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span></label>\n           '
      + '     <label>\n                  <input name="z'
      + 'epInsurance" type="radio" value="Veterans" au'
      + 'tocomplete="off"><span class="demo-text demo-'
      + 'plain" data-demo-slot="p"></span></label>\n   '
      + '             <label>\n                  <input'
      + ' name="zepInsurance" type="radio" value="No I'
      + 'nsurance" autocomplete="off"><span class="dem'
      + 'o-text demo-plain" data-demo-slot="p"></span>'
      + '</label>\n              \n            </div>\n  '
      + '          \n            <div id="deviceGroup" '
      + 'hidden="">\n              <div class="demo-tex'
      + 't demo-p demo-copy-340 " data-demo-slot="p"><'
      + '/div>\n              \n                <label>\n'
      + '                  <input name="zepboundDevice'
      + '" type="radio" value="Pen" autocomplete="off"'
      + '><span class="demo-text demo-plain" data-demo'
      + '-slot="p"></span></label>\n                <la'
      + 'bel>\n                  <input name="zepboundD'
      + 'evice" type="radio" value="Vial" autocomplete'
      + '="off"><span class="demo-text demo-plain" dat'
      + 'a-demo-slot="p"></span></label>\n             '
      + ' \n            </div>\n            \n           '
      + ' <div id="communicationGroup" hidden="">\n    '
      + '          <div class="demo-text demo-p demo-c'
      + 'opy-346 " data-demo-slot="p"></div>\n         '
      + '     \n                <label>\n               '
      + '   <input name="preferredCommunication" type='
      + '"radio" value="Email" autocomplete="off"><spa'
      + 'n class="demo-text demo-plain" data-demo-slot'
      + '="p"></span></label>\n                <label>\n'
      + '                  <input name="preferredCommu'
      + 'nication" type="radio" value="Text" autocompl'
      + 'ete="off"><span class="demo-text demo-plain" '
      + 'data-demo-slot="p"></span></label>\n          '
      + '    \n            </div>\n            \n        '
      + '    <div class="demo-text demo-p demo-copy-35'
      + '1 " data-demo-slot="p"></div>\n            \n  '
      + '          <div class="demo-text demo-p demo-c'
      + 'opy-352 " data-demo-slot="p"></div>\n         '
      + '   \n            \n              <div id="loadi'
      + 'ngSpinner" hidden=""><span class="demo-text d'
      + 'emo-plain" data-demo-slot="p"></span></div>\n '
      + '             <button id="submitButton" type="'
      + 'button" data-demo-control=""><span class="dem'
      + 'o-text demo-plain" data-demo-slot="p"></span>'
      + '</button>\n            \n          <div class="'
      + 'demo-text demo-p demo-copy-355 replica-form-s'
      + 'tatus demo-boxed-text" data-demo-slot="p" rol'
      + 'e="status"></div></form>\n        </div>\n     '
      + '   \n        <div id="confirmStep" hidden="">\n'
      + '          \n            \n              \n      '
      + '      \n            <div class="demo-text demo'
      + '-h2 demo-copy-357 " data-demo-slot="heading">'
      + '</div>\n            <div class="demo-text demo'
      + '-h3 demo-copy-358 " data-demo-slot="heading">'
      + '</div>\n            <div class="demo-text demo'
      + '-p demo-copy-359 " data-demo-slot="p"></div>\n'
      + '          \n        </div>\n        \n        <d'
      + 'iv id="errorMessage" hidden="">\n          <di'
      + 'v class="demo-text demo-h3 demo-copy-361 " da'
      + 'ta-demo-slot="heading"></div>\n          <div '
      + 'class="demo-text demo-p demo-copy-362 " data-'
      + 'demo-slot="p"></div>\n        </div>\n      \n  '
      + '  \n  </dialog></div>',
    units: [],
    section: {
      hidden: '',
    },
    name: 'demo-banner',
  },
  'weight-1': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n        \n        \n    '
      + '    \n        \n      \n            <div class="'
      + 'demo-text demo-p demo-copy-364 measured-185" '
      + 'data-demo-slot="p"></div>\n          <div clas'
      + 's="display-extra"><div class="demo-text demo-'
      + 'h2 demo-copy-366 measured-187 demo-accent-gre'
      + 'en" data-demo-slot="heading"></div></div><div'
      + ' class="demo-text demo-p demo-copy-367 body-m'
      + 'edium" data-demo-slot="p"></div></div>',
    units: [],
    name: null,
    section: {
      id: '1',
    },
  },
  'weight-section-7': {
    frame: '<div class="replica-container">\n        \n        \n      </div>',
    units: [],
    name: null,
    section: {},
  },
  'weight-what-is-zepbound': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n        \n        \n    '
      + '  \n            \n              <div class="dem'
      + 'o-text demo-h2 demo-copy-370 measured-189" da'
      + 'ta-demo-slot="heading"></div>\n            \n  '
      + '        \n              <div class="demo-text '
      + 'demo-p demo-copy-371 body-large" data-demo-sl'
      + 'ot="p"></div>\n              <div class="demo-'
      + 'text demo-p demo-copy-372 body-large" data-de'
      + 'mo-slot="p"></div>\n            </div>',
    units: [],
    name: null,
    section: {
      id: 'what-is-zepbound',
    },
  },
  'weight-section-9': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="demo-media replica-ima'
      + 'ge" style="width:32px" data-demo-slot="media"'
      + '></div>\n            <div class="demo-text dem'
      + 'o-p demo-copy-375 measured-191" data-demo-slo'
      + 't="p"></div>\n          <div class="demo-text '
      + 'demo-p demo-copy-376 body-large" data-demo-sl'
      + 'ot="p"></div></div>',
    units: [],
    name: null,
    section: {},
  },
  'weight-for-adults-with-obesity': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div class="replica-'
      + 'grid replica-grid-2"><demo-rows></demo-rows><'
      + '/div></div>',
    units: [
      '<article class="replica-column">\n            \n              <div class="demo-text demo-h2 demo-copy-378 measured-193" data-demo-slot="heading"></div>\n            \n          <div class="heading-3"><div class="demo-text demo-h2 demo-copy-380 measured-195 demo-accent-lime" data-demo-slot="heading"></div></div><span class="demo-text demo-cta demo-cta-arrow measured-197" data-demo-slot="cta"></span></article>',
      '<article class="replica-column"></article>',
    ],
    section: {},
    name: 'demo-columns',
  },
  'weight-what-is-obesity': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      <div class="demo'
      + '-text demo-p demo-copy-388 " data-demo-slot="'
      + 'p"></div>\n              <div class="demo-text'
      + ' demo-h3 demo-copy-389 heading-4 measured-198'
      + '" data-demo-slot="heading"></div>\n           '
      + ' <div class="demo-text demo-p demo-copy-390 b'
      + 'ody-large" data-demo-slot="p"></div><span cla'
      + 'ss="demo-text demo-cta demo-cta-arrow measure'
      + 'd-200" data-demo-slot="cta"></span><div class'
      + '="demo-text demo-p demo-copy-392 " data-demo-'
      + 'slot="p"></div>\n              <div class="dem'
      + 'o-text demo-h3 demo-copy-393 heading-4 measur'
      + 'ed-202" data-demo-slot="heading"></div>\n     '
      + '       <div class="demo-text demo-p demo-copy'
      + '-394 body-large" data-demo-slot="p"></div><sp'
      + 'an class="demo-text demo-cta demo-cta-arrow "'
      + ' data-demo-slot="cta"></span></div>',
    units: [],
    name: null,
    section: {
      id: 'what-is-obesity',
    },
  },
  'weight-section-12': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      \n            <di'
      + 'v class="demo-text demo-p demo-copy-397 " dat'
      + 'a-demo-slot="p"></div>\n          <div class="'
      + 'demo-text demo-p demo-copy-398 body-large" da'
      + 'ta-demo-slot="p"></div><span class="demo-text'
      + ' demo-cta demo-cta-arrow " data-demo-slot="ct'
      + 'a"></span></div>',
    units: [],
    name: null,
    section: {},
  },
  'weight-zepbound-tips-facts-andinspiration-continued': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      <div class="replica-photo'
      + '-banner replica-photo-banner-medium" style="-'
      + '-replica-photo-position-mobile:center center"'
      + '><div class="demo-media replica-photo-banner-'
      + 'media replica-photo-banner-image" data-demo-s'
      + 'lot="media"></div><div class="replica-photo-b'
      + 'anner-content"><div class="demo-media replica'
      + '-image" style="width:48px" data-demo-slot="me'
      + 'dia"></div><div class="display-extra">\n      '
      + '      <div class="display-extra">\n           '
      + '   <div class="demo-text demo-h2 demo-copy-40'
      + '7 display-extra measured-204" data-demo-slot='
      + '"heading"></div>\n            </div>\n         '
      + ' </div><div class="replica-banner-description'
      + '">\n            <div class="body-large"><div c'
      + 'lass="demo-text demo-p demo-copy-410 body-lar'
      + 'ge" data-demo-slot="p"></div></div>\n         '
      + ' </div><span class="demo-text demo-cta demo-c'
      + 'ta-arrow " data-demo-slot="cta" data-open-mod'
      + 'al="signup"></span></div></div><dialog class='
      + '"replica-dialog" data-modal="signup"><button '
      + 'type="button" class="replica-close" data-clos'
      + 'e-dialog="" aria-label="Close dialog"><span c'
      + 'lass="demo-text demo-plain" data-demo-slot="p'
      + '"></span></button><div class="demo-text demo-'
      + 'p demo-copy-414 replica-demo-note demo-boxed-'
      + 'text" data-demo-slot="p"></div>\n    \n      \n '
      + '       \n          \n            <div class="de'
      + 'mo-text demo-h2 demo-copy-415 " data-demo-slo'
      + 't="heading"></div>\n          \n          \n    '
      + '      \n            <div class="demo-text demo'
      + '-p demo-copy-416 " data-demo-slot="p"></div>\n'
      + '          \n          \n          <form class="'
      + 'replica-form" autocomplete="off" data-demo-fo'
      + 'rm=""><div class="demo-text demo-p demo-copy-'
      + '418 replica-demo-note demo-boxed-text" data-d'
      + 'emo-slot="p"></div>\n            \n            '
      + '  \n                <label><span class="demo-t'
      + 'ext demo-plain" data-demo-slot="p"></span><in'
      + 'put name="first-name" required="" type="text"'
      + ' autocomplete="off">\n                </label>'
      + '\n              \n              \n              '
      + '  <label><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span><input name="last-na'
      + 'me" required="" type="text" autocomplete="off'
      + '">\n                </label>\n              \n  '
      + '          \n            \n            \n        '
      + '      \n                <label><span class="de'
      + 'mo-text demo-plain" data-demo-slot="p"></span'
      + '><input name="email" required="" type="email"'
      + ' autocomplete="off">\n                </label>'
      + '\n              \n              \n              '
      + '  <label><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span><input name="confirm'
      + '-email" required="" type="email" autocomplete'
      + '="off">\n                </label>\n            '
      + '  \n            \n            \n            \n   '
      + '           \n                <label><span clas'
      + 's="demo-text demo-plain" data-demo-slot="p"><'
      + '/span><input name="phone" type="tel" autocomp'
      + 'lete="off">\n                </label>\n        '
      + '      \n              \n                \n      '
      + '        \n            \n            \n          '
      + '  <div class="demo-text demo-p demo-copy-429 '
      + '" data-demo-slot="p"></div>\n            \n    '
      + '        \n              <div class="demo-text '
      + 'demo-p demo-copy-430 " data-demo-slot="p"></d'
      + 'iv>\n              \n                <label>\n  '
      + '                <input name="zepboundPrescrip'
      + 'tion" type="radio" value="pickedUp" autocompl'
      + 'ete="off"><span class="demo-text demo-plain" '
      + 'data-demo-slot="p"></span></label>\n          '
      + '      <label>\n                  <input name="'
      + 'zepboundPrescription" type="radio" value="not'
      + 'PickedUp" autocomplete="off"><span class="dem'
      + 'o-text demo-plain" data-demo-slot="p"></span>'
      + '</label>\n                <label>\n            '
      + '      <input name="zepboundPrescription" type'
      + '="radio" value="No" autocomplete="off"><span '
      + 'class="demo-text demo-plain" data-demo-slot="'
      + 'p"></span></label>\n              \n           '
      + ' \n\n            \n              <div class="dem'
      + 'o-text demo-p demo-copy-437 " data-demo-slot='
      + '"p"></div>\n              \n                <la'
      + 'bel>\n                  <input name="zepInsura'
      + 'nce" type="radio" value="Private" autocomplet'
      + 'e="off"><span class="demo-text demo-plain" da'
      + 'ta-demo-slot="p"></span></label>\n            '
      + '    <label>\n                  <input name="ze'
      + 'pInsurance" type="radio" value="Medicare" aut'
      + 'ocomplete="off"><span class="demo-text demo-p'
      + 'lain" data-demo-slot="p"></span></label>\n    '
      + '            <label>\n                  <input '
      + 'name="zepInsurance" type="radio" value="Medic'
      + 'aid" autocomplete="off"><span class="demo-tex'
      + 't demo-plain" data-demo-slot="p"></span></lab'
      + 'el>\n                <label>\n                 '
      + ' <input name="zepInsurance" type="radio" valu'
      + 'e="Veterans" autocomplete="off"><span class="'
      + 'demo-text demo-plain" data-demo-slot="p"></sp'
      + 'an></label>\n                <label>\n         '
      + '         <input name="zepInsurance" type="rad'
      + 'io" value="No Insurance" autocomplete="off"><'
      + 'span class="demo-text demo-plain" data-demo-s'
      + 'lot="p"></span></label>\n              \n      '
      + '      \n            \n            <div hidden="'
      + '">\n              <div class="demo-text demo-p'
      + ' demo-copy-449 " data-demo-slot="p"></div>\n  '
      + '            \n                <label>\n        '
      + '          <input name="zepboundDevice" type="'
      + 'radio" value="Pen" autocomplete="off"><span c'
      + 'lass="demo-text demo-plain" data-demo-slot="p'
      + '"></span></label>\n                <label>\n   '
      + '               <input name="zepboundDevice" t'
      + 'ype="radio" value="Vial" autocomplete="off"><'
      + 'span class="demo-text demo-plain" data-demo-s'
      + 'lot="p"></span></label>\n              \n      '
      + '      </div>\n            \n            <div hi'
      + 'dden="">\n              <div class="demo-text '
      + 'demo-p demo-copy-455 " data-demo-slot="p"></d'
      + 'iv>\n              \n                <label>\n  '
      + '                <input name="preferredCommuni'
      + 'cation" type="radio" value="Email" autocomple'
      + 'te="off"><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span></label>\n           '
      + '     <label>\n                  <input name="p'
      + 'referredCommunication" type="radio" value="Te'
      + 'xt" autocomplete="off"><span class="demo-text'
      + ' demo-plain" data-demo-slot="p"></span></labe'
      + 'l>\n              \n            </div>\n        '
      + '    \n            <div class="demo-text demo-p'
      + ' demo-copy-460 " data-demo-slot="p"></div>\n  '
      + '          \n            <div class="demo-text '
      + 'demo-p demo-copy-461 " data-demo-slot="p"></d'
      + 'iv>\n            \n            \n              <'
      + 'div hidden=""><span class="demo-text demo-pla'
      + 'in" data-demo-slot="p"></span></div>\n        '
      + '      <button type="button" data-demo-control'
      + '=""><span class="demo-text demo-plain" data-d'
      + 'emo-slot="p"></span></button>\n            \n  '
      + '        <div class="demo-text demo-p demo-cop'
      + 'y-464 replica-form-status demo-boxed-text" da'
      + 'ta-demo-slot="p" role="status"></div></form>\n'
      + '        \n        \n        <div hidden="">\n   '
      + '       \n            \n              \n         '
      + '   \n            <div class="demo-text demo-h2'
      + ' demo-copy-466 " data-demo-slot="heading"></d'
      + 'iv>\n            <div class="demo-text demo-h3'
      + ' demo-copy-467 " data-demo-slot="heading"></d'
      + 'iv>\n            <div class="demo-text demo-p '
      + 'demo-copy-468 " data-demo-slot="p"></div>\n   '
      + '       \n        </div>\n        \n        <div '
      + 'hidden="">\n          <div class="demo-text de'
      + 'mo-h3 demo-copy-470 " data-demo-slot="heading'
      + '"></div>\n          <div class="demo-text demo'
      + '-p demo-copy-471 " data-demo-slot="p"></div>\n'
      + '        </div>\n      \n    \n  </dialog></div>',
    units: [],
    section: {},
    name: 'demo-banner',
  },
  'weight-checkyourcoverage': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div class="replica-'
      + 'grid replica-grid-2"><demo-rows></demo-rows><'
      + '/div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image replica-image-desktop" data-demo-slot="media"></div><div class="demo-media replica-image replica-image-mobile" data-demo-slot="media"></div><div class="body-medium" hidden=""></div><div class="centered"><div class="demo-text demo-p demo-copy-477 body-small" data-demo-slot="p"></div></div></article>',
      '<article class="replica-column">\n            \n              <div class="demo-text demo-h2 demo-copy-479 measured-206" data-demo-slot="heading"></div>\n            \n          <div class="demo-text demo-p demo-copy-480 heading-6" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'checkyourcoverage',
    },
    name: 'demo-columns',
  },
  'weight-checkyourcoveragemedicare': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div hidden=""><div '
      + 'class="replica-grid replica-grid-2"><article '
      + 'class="replica-column"><div class="demo-media'
      + ' replica-image replica-image-desktop" data-de'
      + 'mo-slot="media"></div><div class="demo-media '
      + 'replica-image replica-image-mobile" data-demo'
      + '-slot="media"></div><div class="body-medium" '
      + 'hidden=""></div><div class="centered"><div cl'
      + 'ass="demo-text demo-p demo-copy-496 body-smal'
      + 'l" data-demo-slot="p"></div></div></article><'
      + 'article class="replica-column">\n            \n'
      + '              <div class="demo-text demo-h2 d'
      + 'emo-copy-498 measured-208" data-demo-slot="he'
      + 'ading"></div>\n            \n          <div cla'
      + 'ss="demo-text demo-p demo-copy-499 heading-6"'
      + ' data-demo-slot="p"></div><span class="demo-t'
      + 'ext demo-cta demo-cta-arrow " data-demo-slot='
      + '"cta"></span><span class="demo-text demo-cta '
      + 'demo-cta-arrow " data-demo-slot="cta"></span>'
      + '</article></div></div></div>',
    units: [],
    name: null,
    section: {
      id: 'checkyourcoveragemedicare',
      hidden: '',
    },
  },
  'weight-section-16': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      \n            <div class="'
      + 'demo-text demo-p demo-copy-503 " data-demo-sl'
      + 'ot="p"></div>\n          <div class="heading-2'
      + '"><div class="demo-text demo-p demo-copy-505 '
      + '" data-demo-slot="p"></div></div><div class="'
      + 'heading-6"><span class="demo-text demo-plain"'
      + ' data-demo-slot="p"></span></div><span class='
      + '"demo-text demo-cta demo-cta-arrow " data-dem'
      + 'o-slot="cta"></span></div>',
    units: [],
    name: null,
    section: {},
  },
  'weight-find-care': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="replica-grid replica-grid-1"><article class="replica-card"><div class="demo-media replica-card-picture replica-card-picture-photo replica-image" data-demo-slot="media"></div></article></div><div class="demo-text demo-p demo-copy-512 " data-demo-slot="p"></div><div class="demo-empty-paragraph" aria-hidden="true"></div>\n            <div class="demo-text demo-p demo-copy-514 " data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-515 body-large" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
      '<article class="replica-column"><div class="replica-grid replica-grid-1"><article class="replica-card"><div class="demo-media replica-card-picture replica-card-picture-photo replica-image" data-demo-slot="media"></div></article></div><div class="demo-text demo-p demo-copy-522 " data-demo-slot="p"></div><div class="demo-empty-paragraph" aria-hidden="true"></div>\n            <div class="demo-text demo-p demo-copy-524 " data-demo-slot="p"></div>\n          \n              <div class="demo-text demo-p demo-copy-525 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-526 body-large" data-demo-slot="p"></div>\n            <span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'find_care',
    },
    name: 'demo-columns',
  },
  'weight-section-18': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      <div class="demo-text dem'
      + 'o-p demo-copy-533 body-medium" data-demo-slot'
      + '="p"></div></div>',
    units: [],
    name: null,
    section: {},
  },
  'weight-safety-summary-with-warnings-for-zepbound-tirzepatide-and-indication': {
    frame:
      '<div class="replica-container"><details class'
      + '="replica-safety"><summary><div class="demo-t'
      + 'ext demo-h2 demo-copy-537 measured-210 demo-a'
      + 'ccent-green" data-demo-slot="heading"></div><'
      + 'span aria-hidden="true"><span class="demo-tex'
      + 't demo-plain" data-demo-slot="p"></span></spa'
      + 'n></summary><div class="replica-safety-copy">'
      + '<article class="replica-column"><div class="d'
      + 'emo-text demo-h2 demo-copy-541 measured-212" '
      + 'data-demo-slot="heading"></div><div class="de'
      + 'mo-text demo-p demo-copy-542 " data-demo-slot'
      + '="p"></div><div class="demo-text demo-ul demo'
      + '-copy-543 " data-demo-slot="list"></div><div '
      + 'class="demo-text demo-p demo-copy-544 " data-'
      + 'demo-slot="p"></div><div class="demo-text dem'
      + 'o-ul demo-copy-545 " data-demo-slot="list"></'
      + 'div><div class="demo-text demo-p demo-copy-54'
      + '6 " data-demo-slot="p"></div><div class="demo'
      + '-text demo-ul demo-copy-547 " data-demo-slot='
      + '"list"></div><div class="demo-text demo-p dem'
      + 'o-copy-548 " data-demo-slot="p"></div><div cl'
      + 'ass="demo-text demo-p demo-copy-549 " data-de'
      + 'mo-slot="p"></div></article><article class="r'
      + 'eplica-column"><div class="demo-text demo-h2 '
      + 'demo-copy-551 measured-214" data-demo-slot="h'
      + 'eading"></div><div class="demo-text demo-p de'
      + 'mo-copy-552 " data-demo-slot="p"></div><div c'
      + 'lass="demo-text demo-ul demo-copy-553 " data-'
      + 'demo-slot="list"></div><div class="demo-text '
      + 'demo-p demo-copy-554 " data-demo-slot="p"></d'
      + 'iv></article></div></details></div>',
    units: [],
    section: {},
    name: 'demo-safety',
  },
  'sleep-apnea-obstructive-sleep-apnea': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-hero"><div cla'
      + 'ss="demo-media " data-demo-slot="media"></div'
      + '><span class="replica-mobile-art-note"><span '
      + 'class="demo-text demo-plain" data-demo-slot="'
      + 'p"></span></span><div class="replica-brand"><'
      + 'div class="demo-media " data-demo-slot="media'
      + '"></div><div class="demo-media " data-demo-sl'
      + 'ot="media"></div></div><article class="replic'
      + 'a-hero-copy">\n            <div class="demo-te'
      + 'xt demo-p demo-copy-563 measured-66" data-dem'
      + 'o-slot="p"></div>\n          \n            <div'
      + ' class="heading-1">\n              <div class='
      + '"demo-text demo-h1 demo-copy-565 heading-1 me'
      + 'asured-68" data-demo-slot="heading"></div>\n  '
      + '          </div>\n          \n            <div '
      + 'class="heading-6"><div class="demo-text demo-'
      + 'p demo-copy-567 heading-6" data-demo-slot="p"'
      + '></div></div>\n          <span class="demo-tex'
      + 't demo-cta demo-cta-arrow measured-70" data-d'
      + 'emo-slot="cta"></span><span class="demo-text '
      + 'demo-cta demo-cta-arrow " data-demo-slot="cta'
      + '"></span>\n            <div class="body-small"'
      + '><div class="demo-text demo-p demo-copy-571 b'
      + 'ody-small" data-demo-slot="p"></div></div>\n  '
      + '        <span class="demo-text demo-cta measu'
      + 'red-72 replica-cta-outline" data-demo-slot="c'
      + 'ta"></span></article></div></div>',
    units: [],
    section: {},
    name: 'demo-hero',
  },
  'sleep-apnea-section-2': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="heading-2"><div class='
      + '"demo-text demo-p demo-copy-575 " data-demo-s'
      + 'lot="p"></div></div><span class="demo-text de'
      + 'mo-cta demo-cta-arrow measured-74" data-demo-'
      + 'slot="cta"></span></div>',
    units: [],
    name: null,
    section: {},
  },
  'sleep-apnea-section-3': {
    frame: '<div class="replica-container">\n        \n        \n      </div>',
    units: [],
    name: null,
    section: {},
  },
  'sleep-apnea-section-4': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column">\n            <div class="demo-text demo-p demo-copy-579 measured-75" data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-580 heading-6" data-demo-slot="p"></div><div class="demo-text demo-p demo-copy-581 body-medium measured-77" data-demo-slot="p"></div></article>',
      '<article class="replica-column"><div class="demo-media replica-image replica-image-desktop" data-demo-slot="media"></div><div class="demo-media replica-image replica-image-mobile" data-demo-slot="media"></div><div class="body-medium" hidden=""></div></article>',
    ],
    section: {},
    name: 'demo-columns',
  },
  'sleep-apnea-what-is-zepbound': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      <div class="demo'
      + '-empty-paragraph" aria-hidden="true"></div>\n '
      + '           \n              <div class="demo-te'
      + 'xt demo-h2 demo-copy-591 measured-79" data-de'
      + 'mo-slot="heading"></div>\n            \n       '
      + '   \n              <div class="demo-text demo-'
      + 'p demo-copy-592 body-large" data-demo-slot="p'
      + '"></div>\n              <div class="demo-text '
      + 'demo-ul demo-copy-593 body-large" data-demo-s'
      + 'lot="list"></div>\n            </div>',
    units: [],
    name: null,
    section: {},
  },
  'sleep-apnea-breathe-better-during-sleep': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2 replica-treatment-g'
      + 'rid"><article class="replica-column"><div cla'
      + 'ss="demo-media replica-image" data-demo-slot='
      + '"media"></div></article><article class="repli'
      + 'ca-column"><div class="demo-text demo-h2 demo'
      + '-copy-600 heading-2 measured-81" data-demo-sl'
      + 'ot="heading"></div><div class="replica-treatm'
      + 'ent-description"><div class="demo-text demo-p'
      + ' demo-copy-601 heading-6" data-demo-slot="p">'
      + '</div></div><div class="replica-treatment-foo'
      + 'tnote"><div class="demo-text demo-p demo-copy'
      + '-602 body-medium" data-demo-slot="p"></div></'
      + 'div></article></div></div>',
    units: [],
    section: {},
    name: 'demo-feature',
  },
  'sleep-apnea-section-7': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-photo-banner r'
      + 'eplica-photo-banner-light" style="--replica-p'
      + 'hoto-position-mobile:center center"><div clas'
      + 's="demo-media replica-photo-banner-media repl'
      + 'ica-photo-banner-image" data-demo-slot="media'
      + '"></div><div class="replica-photo-banner-cont'
      + 'ent"><div class="display-extra">\n            '
      + '<div class="display-extra"><div class="demo-t'
      + 'ext demo-p demo-copy-609 display-extra measur'
      + 'ed-83" data-demo-slot="p"></div></div>\n      '
      + '    </div><div class="replica-banner-descript'
      + 'ion">\n            <div class="body-large"><di'
      + 'v class="demo-text demo-p demo-copy-612 body-'
      + 'large" data-demo-slot="p"></div></div>\n      '
      + '    </div><div class="demo-text demo-p demo-c'
      + 'opy-613 replica-photo-art-note demo-boxed-tex'
      + 't" data-demo-slot="p"></div></div></div></div'
      + '>',
    units: [],
    section: {},
    name: 'demo-banner',
  },
  'sleep-apnea-section-8': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="demo-media replica-ima'
      + 'ge" style="width:32px" data-demo-slot="media"'
      + '></div>\n            <div class="demo-text dem'
      + 'o-p demo-copy-616 " data-demo-slot="p"></div>'
      + '\n          <div class="demo-text demo-p demo-'
      + 'copy-617 body-medium" data-demo-slot="p"></di'
      + 'v></div>',
    units: [],
    name: null,
    section: {},
  },
  'sleep-apnea-zepbound-tips-facts-and-inspiration': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      <div class="replica-photo'
      + '-banner replica-photo-banner-dark replica-pho'
      + 'to-banner-slim replica-photo-banner-bottom" s'
      + 'tyle="--replica-photo-position-mobile:center '
      + 'right"><div class="demo-media replica-photo-b'
      + 'anner-media replica-photo-banner-image" data-'
      + 'demo-slot="media"></div><div class="replica-p'
      + 'hoto-banner-content"><div class="demo-media r'
      + 'eplica-image" style="width:48px" data-demo-sl'
      + 'ot="media"></div><div class="display-extra">\n'
      + '            <div class="display-extra">\n     '
      + '         <div class="demo-text demo-h2 demo-c'
      + 'opy-625 display-extra measured-85" data-demo-'
      + 'slot="heading"></div>\n            </div>\n    '
      + '      </div><div class="replica-banner-descri'
      + 'ption">\n            <div class="body-large"><'
      + 'div class="demo-text demo-p demo-copy-628 bod'
      + 'y-large" data-demo-slot="p"></div></div>\n    '
      + '      </div><span class="demo-text demo-cta d'
      + 'emo-cta-arrow " data-demo-slot="cta" data-ope'
      + 'n-modal="signup"></span><div class="demo-text'
      + ' demo-p demo-copy-630 replica-photo-art-note '
      + 'demo-boxed-text" data-demo-slot="p"></div></d'
      + 'iv></div><dialog class="replica-dialog" data-'
      + 'modal="signup"><button type="button" class="r'
      + 'eplica-close" data-close-dialog="" aria-label'
      + '="Close dialog"><span class="demo-text demo-p'
      + 'lain" data-demo-slot="p"></span></button><div'
      + ' class="demo-text demo-p demo-copy-633 replic'
      + 'a-demo-note demo-boxed-text" data-demo-slot="'
      + 'p"></div>\n    \n      \n        <div id="formSt'
      + 'ep">\n          \n            <div class="demo-'
      + 'text demo-h2 demo-copy-635 " data-demo-slot="'
      + 'heading"></div>\n          \n          \n       '
      + '   \n            <div class="demo-empty-paragr'
      + 'aph" aria-hidden="true"></div>\n          \n   '
      + '       \n          <form id="crmSignUpForm" cl'
      + 'ass="replica-form" autocomplete="off" data-de'
      + 'mo-form=""><div class="demo-text demo-p demo-'
      + 'copy-638 replica-demo-note demo-boxed-text" d'
      + 'ata-demo-slot="p"></div>\n            \n       '
      + '       \n                <label><span class="d'
      + 'emo-text demo-plain" data-demo-slot="p"></spa'
      + 'n><input id="firstName" name="first-name" req'
      + 'uired="" type="text" autocomplete="off">\n    '
      + '            </label>\n              \n         '
      + '     \n                <label><span class="dem'
      + 'o-text demo-plain" data-demo-slot="p"></span>'
      + '<input id="lastName" name="last-name" require'
      + 'd="" type="text" autocomplete="off">\n        '
      + '        </label>\n              \n            \n'
      + '            \n            \n              \n    '
      + '            <label><span class="demo-text dem'
      + 'o-plain" data-demo-slot="p"></span><input id='
      + '"email" name="email" required="" type="email"'
      + ' autocomplete="off">\n                </label>'
      + '\n              \n              \n              '
      + '  <label><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span><input id="confirmEm'
      + 'ail" name="confirm-email" required="" type="e'
      + 'mail" autocomplete="off">\n                </l'
      + 'abel>\n              \n            \n           '
      + ' \n            \n              \n               '
      + ' <label><span class="demo-text demo-plain" da'
      + 'ta-demo-slot="p"></span><input id="phone" nam'
      + 'e="phone" type="tel" autocomplete="off">\n    '
      + '            </label>\n              \n         '
      + '     \n                \n              \n       '
      + '     \n            \n            <div class="de'
      + 'mo-text demo-p demo-copy-649 " data-demo-slot'
      + '="p"></div>\n            \n            <div id='
      + '"prescriptionGroup">\n              <div class'
      + '="demo-text demo-p demo-copy-651 " data-demo-'
      + 'slot="p"></div>\n              \n              '
      + '  <label>\n                  <input name="zepb'
      + 'oundPrescription" type="radio" value="pickedU'
      + 'p" autocomplete="off"><span class="demo-text '
      + 'demo-plain" data-demo-slot="p"></span></label'
      + '>\n                <label>\n                  <'
      + 'input name="zepboundPrescription" type="radio'
      + '" value="notPickedUp" autocomplete="off"><spa'
      + 'n class="demo-text demo-plain" data-demo-slot'
      + '="p"></span></label>\n                <label>\n'
      + '                  <input name="zepboundPrescr'
      + 'iption" type="radio" value="No" autocomplete='
      + '"off"><span class="demo-text demo-plain" data'
      + '-demo-slot="p"></span></label>\n              '
      + '\n            </div>\n\n            <div id="ins'
      + 'uranceGroup">\n              <div class="demo-'
      + 'text demo-p demo-copy-659 " data-demo-slot="p'
      + '"></div>\n              \n                <labe'
      + 'l>\n                  <input name="zepInsuranc'
      + 'e" type="radio" value="Private" autocomplete='
      + '"off"><span class="demo-text demo-plain" data'
      + '-demo-slot="p"></span></label>\n              '
      + '  <label>\n                  <input name="zepI'
      + 'nsurance" type="radio" value="Medicare" autoc'
      + 'omplete="off"><span class="demo-text demo-pla'
      + 'in" data-demo-slot="p"></span></label>\n      '
      + '          <label>\n                  <input na'
      + 'me="zepInsurance" type="radio" value="Medicai'
      + 'd" autocomplete="off"><span class="demo-text '
      + 'demo-plain" data-demo-slot="p"></span></label'
      + '>\n                <label>\n                  <'
      + 'input name="zepInsurance" type="radio" value='
      + '"Veterans" autocomplete="off"><span class="de'
      + 'mo-text demo-plain" data-demo-slot="p"></span'
      + '></label>\n                <label>\n           '
      + '       <input name="zepInsurance" type="radio'
      + '" value="No Insurance" autocomplete="off"><sp'
      + 'an class="demo-text demo-plain" data-demo-slo'
      + 't="p"></span></label>\n              \n        '
      + '    </div>\n            \n            <div id="'
      + 'deviceGroup" hidden="">\n              <div cl'
      + 'ass="demo-text demo-p demo-copy-671 " data-de'
      + 'mo-slot="p"></div>\n              \n           '
      + '     <label>\n                  <input name="z'
      + 'epboundDevice" type="radio" value="Pen" autoc'
      + 'omplete="off"><span class="demo-text demo-pla'
      + 'in" data-demo-slot="p"></span></label>\n      '
      + '          <label>\n                  <input na'
      + 'me="zepboundDevice" type="radio" value="Vial"'
      + ' autocomplete="off"><span class="demo-text de'
      + 'mo-plain" data-demo-slot="p"></span></label>\n'
      + '              \n            </div>\n           '
      + ' \n            <div id="communicationGroup" hi'
      + 'dden="">\n              <div class="demo-text '
      + 'demo-p demo-copy-677 " data-demo-slot="p"></d'
      + 'iv>\n              \n                <label>\n  '
      + '                <input name="preferredCommuni'
      + 'cation" type="radio" value="Email" autocomple'
      + 'te="off"><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span></label>\n           '
      + '     <label>\n                  <input name="p'
      + 'referredCommunication" type="radio" value="Te'
      + 'xt" autocomplete="off"><span class="demo-text'
      + ' demo-plain" data-demo-slot="p"></span></labe'
      + 'l>\n              \n            </div>\n        '
      + '    \n            <div class="demo-text demo-p'
      + ' demo-copy-682 " data-demo-slot="p"></div>\n  '
      + '          \n            <div class="demo-text '
      + 'demo-p demo-copy-683 " data-demo-slot="p"></d'
      + 'iv>\n            \n            \n              <'
      + 'div id="loadingSpinner" hidden=""><span class'
      + '="demo-text demo-plain" data-demo-slot="p"></'
      + 'span></div>\n              <button id="submitB'
      + 'utton" type="button" data-demo-control=""><sp'
      + 'an class="demo-text demo-plain" data-demo-slo'
      + 't="p"></span></button>\n            \n         '
      + ' <div class="demo-text demo-p demo-copy-686 r'
      + 'eplica-form-status demo-boxed-text" data-demo'
      + '-slot="p" role="status"></div></form>\n       '
      + ' </div>\n        \n        <div id="confirmStep'
      + '" hidden="">\n          \n            \n        '
      + '      \n            \n            <div class="d'
      + 'emo-text demo-h2 demo-copy-688 " data-demo-sl'
      + 'ot="heading"></div>\n            <div class="d'
      + 'emo-text demo-h3 demo-copy-689 " data-demo-sl'
      + 'ot="heading"></div>\n            <div class="d'
      + 'emo-text demo-p demo-copy-690 " data-demo-slo'
      + 't="p"></div>\n          \n        </div>\n      '
      + '  \n        <div id="errorMessage" hidden="">\n'
      + '          <div class="demo-text demo-h3 demo-'
      + 'copy-692 " data-demo-slot="heading"></div>\n  '
      + '        <div class="demo-text demo-p demo-cop'
      + 'y-693 " data-demo-slot="p"></div>\n        </d'
      + 'iv>\n      \n    \n  </dialog></div>',
    units: [],
    section: {},
    name: 'demo-banner',
  },
  'sleep-apnea-checkyourcoverage': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div class="replica-'
      + 'grid replica-grid-2"><demo-rows></demo-rows><'
      + '/div></div>',
    units: [
      '<article class="replica-column"></article>',
      '<article class="replica-column">\n            <div class="demo-text demo-p demo-copy-696 " data-demo-slot="p"></div>\n          <div class="heading-2"><div class="demo-text demo-p demo-copy-698 " data-demo-slot="p"></div></div><div class="body-large"><span class="demo-text demo-plain" data-demo-slot="p"></span></div><span class="demo-text demo-cta demo-cta-arrow measured-87" data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'checkyourcoverage',
    },
    name: 'demo-columns',
  },
  'sleep-apnea-section-11': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      \n            <di'
      + 'v class="demo-text demo-p demo-copy-707 " dat'
      + 'a-demo-slot="p"></div>\n          <div class="'
      + 'heading-2"><div class="demo-text demo-p demo-'
      + 'copy-709 " data-demo-slot="p"></div></div><di'
      + 'v class="heading-6"><span class="demo-text de'
      + 'mo-plain" data-demo-slot="p"></span></div><sp'
      + 'an class="demo-text demo-cta demo-cta-arrow m'
      + 'easured-89" data-demo-slot="cta"></span></div'
      + '>',
    units: [],
    name: null,
    section: {},
  },
  'sleep-apnea-find-care': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="replica-grid replica-grid-1"><article class="replica-card"><div class="demo-media replica-card-picture replica-card-picture-photo replica-image" data-demo-slot="media"></div></article></div><div class="demo-text demo-p demo-copy-716 " data-demo-slot="p"></div><div class="demo-empty-paragraph" aria-hidden="true"></div>\n            <div class="demo-text demo-p demo-copy-718 " data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-719 body-large" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
      '<article class="replica-column"><div class="replica-grid replica-grid-1"><article class="replica-card"><div class="demo-media replica-card-picture replica-card-picture-photo replica-image" data-demo-slot="media"></div></article></div><div class="demo-text demo-p demo-copy-726 " data-demo-slot="p"></div><div class="demo-empty-paragraph" aria-hidden="true"></div>\n            <div class="demo-text demo-p demo-copy-728 " data-demo-slot="p"></div>\n          \n              <div class="demo-text demo-p demo-copy-729 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-ul demo-copy-730 body-large" data-demo-slot="list"></div>\n              <div class="demo-text demo-p demo-copy-731 body-large" data-demo-slot="p"></div>\n            <span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'find_care',
    },
    name: 'demo-columns',
  },
  'sleep-apnea-section-13': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="demo-text demo-p demo-'
      + 'copy-738 body-medium" data-demo-slot="p"></di'
      + 'v></div>',
    units: [],
    name: null,
    section: {},
  },
  'sleep-apnea-safety-summary-with-warnings-for-zepbound-tirzepatide-and-indication': {
    frame:
      '<div class="replica-container"><details class'
      + '="replica-safety"><summary><div class="demo-t'
      + 'ext demo-h2 demo-copy-742 measured-91 demo-ac'
      + 'cent-green" data-demo-slot="heading"></div><s'
      + 'pan aria-hidden="true"><span class="demo-text'
      + ' demo-plain" data-demo-slot="p"></span></span'
      + '></summary><div class="replica-safety-copy"><'
      + 'article class="replica-column"><div class="de'
      + 'mo-text demo-h2 demo-copy-746 measured-93" da'
      + 'ta-demo-slot="heading"></div><div class="demo'
      + '-text demo-p demo-copy-747 " data-demo-slot="'
      + 'p"></div><div class="demo-text demo-ul demo-c'
      + 'opy-748 " data-demo-slot="list"></div><div cl'
      + 'ass="demo-text demo-p demo-copy-749 " data-de'
      + 'mo-slot="p"></div><div class="demo-text demo-'
      + 'ul demo-copy-750 " data-demo-slot="list"></di'
      + 'v><div class="demo-text demo-p demo-copy-751 '
      + '" data-demo-slot="p"></div><div class="demo-t'
      + 'ext demo-ul demo-copy-752 " data-demo-slot="l'
      + 'ist"></div><div class="demo-text demo-p demo-'
      + 'copy-753 " data-demo-slot="p"></div><div clas'
      + 's="demo-text demo-p demo-copy-754 " data-demo'
      + '-slot="p"></div></article><article class="rep'
      + 'lica-column"><div class="demo-text demo-h2 de'
      + 'mo-copy-756 measured-95" data-demo-slot="head'
      + 'ing"></div><div class="demo-text demo-p demo-'
      + 'copy-757 " data-demo-slot="p"></div><div clas'
      + 's="demo-text demo-ul demo-copy-758 " data-dem'
      + 'o-slot="list"></div><div class="demo-text dem'
      + 'o-p demo-copy-759 " data-demo-slot="p"></div>'
      + '</article></div></details></div>',
    units: [],
    section: {},
    name: 'demo-safety',
  },
  'side-effects-managing-possible-side-effects': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-hero"><div cla'
      + 'ss="demo-media " data-demo-slot="media"></div'
      + '><span class="replica-mobile-art-note"><span '
      + 'class="demo-text demo-plain" data-demo-slot="'
      + 'p"></span></span><div class="replica-brand"><'
      + 'div class="demo-media " data-demo-slot="media'
      + '"></div><div class="demo-media " data-demo-sl'
      + 'ot="media"></div></div><article class="replic'
      + 'a-hero-copy">\n            <div class="heading'
      + '-1">\n              <div class="demo-text demo'
      + '-h1 demo-copy-769 heading-1 measured-37" data'
      + '-demo-slot="heading"></div>\n            </div'
      + '>\n          \n            <div class="heading-'
      + '6"><div class="demo-text demo-p demo-copy-771'
      + ' heading-6" data-demo-slot="p"></div></div>\n '
      + '         <span class="demo-text demo-cta demo'
      + '-cta-arrow measured-39" data-demo-slot="cta">'
      + '</span><span class="demo-text demo-cta demo-c'
      + 'ta-arrow " data-demo-slot="cta"></span>\n     '
      + '       <div class="body-small"><div class="de'
      + 'mo-text demo-p demo-copy-775 body-small" data'
      + '-demo-slot="p"></div></div>\n          <span c'
      + 'lass="demo-text demo-cta measured-41 replica-'
      + 'cta-outline" data-demo-slot="cta"></span><spa'
      + 'n class="demo-text demo-cta replica-cta-outli'
      + 'ne" data-demo-slot="cta"></span><span class="'
      + 'demo-text demo-cta replica-cta-outline" data-'
      + 'demo-slot="cta"></span></article></div></div>',
    units: [],
    section: {},
    name: 'demo-hero',
  },
  'side-effects-important': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      \n            \n  '
      + '            <div class="demo-text demo-h2 dem'
      + 'o-copy-780 measured-43" data-demo-slot="headi'
      + 'ng"></div>\n            \n          <div class='
      + '"heading-3"><div class="demo-text demo-p demo'
      + '-copy-782 " data-demo-slot="p"></div></div></'
      + 'div>',
    units: [],
    name: null,
    section: {},
  },
  'side-effects-section-3': {
    frame: '<div class="replica-container">\n        \n        \n        \n      </div>',
    units: [],
    name: null,
    section: {},
  },
  'side-effects-commonsideeffects': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="centered"><div class="'
      + 'centered">\n            \n              <div cl'
      + 'ass="demo-text demo-h2 demo-copy-787 measured'
      + '-45" data-demo-slot="heading"></div>\n        '
      + '    \n          <div class="heading-2"><div cl'
      + 'ass="demo-text demo-p demo-copy-789 measured-'
      + '47" data-demo-slot="p"></div></div><div class'
      + '="heading-6"><span class="demo-text demo-plai'
      + 'n" data-demo-slot="p"></span></div></div></di'
      + 'v></div>',
    units: [],
    name: null,
    section: {
      id: 'Commonsideeffects',
    },
  },
  'side-effects-section-5': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column">\n              <div class="demo-text demo-ul demo-copy-792 body-large" data-demo-slot="list"></div>\n            </article>',
      '<article class="replica-column">\n              <div class="demo-text demo-ul demo-copy-794 body-large" data-demo-slot="list"></div>\n            </article>',
    ],
    section: {},
    name: 'demo-columns',
  },
  'side-effects-sideeffectsovertime': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n        \n      \n      '
      + '      \n              <div class="demo-text de'
      + 'mo-h2 demo-copy-799 measured-53" data-demo-sl'
      + 'ot="heading"></div>\n            \n          \n '
      + '             <div class="demo-text demo-p dem'
      + 'o-copy-800 body-large" data-demo-slot="p"></d'
      + 'iv>\n              <div class="demo-text demo-'
      + 'p demo-copy-801 body-large" data-demo-slot="p'
      + '"></div>\n            <div class="demo-media r'
      + 'eplica-image" style="width:32px" data-demo-sl'
      + 'ot="media"></div>\n            <div class="dem'
      + 'o-text demo-p demo-copy-803 measured-55" data'
      + '-demo-slot="p"></div>\n          \n            '
      + '  <div class="demo-text demo-p demo-copy-804 '
      + 'body-large" data-demo-slot="p"></div>\n       '
      + '       <div class="demo-text demo-p demo-copy'
      + '-805 body-large" data-demo-slot="p"></div>\n  '
      + '            <div class="demo-text demo-p demo'
      + '-copy-806 body-large" data-demo-slot="p"></di'
      + 'v>\n            </div>',
    units: [],
    name: null,
    section: {
      id: 'Sideeffectsovertime',
    },
  },
  'side-effects-helpfultips': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n        \n        \n    '
      + '    \n      \n            <div class="demo-text'
      + ' demo-p demo-copy-808 " data-demo-slot="p"></'
      + 'div>\n          <div class="heading-4"><div cl'
      + 'ass="demo-text demo-p demo-copy-810 " data-de'
      + 'mo-slot="p"></div></div>\n            <div cla'
      + 'ss="body-medium"></div>\n          <div class='
      + '"demo-text demo-p demo-copy-812 " data-demo-s'
      + 'lot="p"></div><div class="demo-text demo-p de'
      + 'mo-copy-813 body-large" data-demo-slot="p"></'
      + 'div><div class="demo-text demo-p demo-copy-81'
      + '4 " data-demo-slot="p"></div><div class="demo'
      + '-text demo-p demo-copy-815 body-large" data-d'
      + 'emo-slot="p"></div><div class="demo-text demo'
      + '-p demo-copy-816 " data-demo-slot="p"></div><'
      + 'div class="demo-text demo-p demo-copy-817 bod'
      + 'y-large" data-demo-slot="p"></div><div class='
      + '"demo-text demo-p demo-copy-818 " data-demo-s'
      + 'lot="p"></div><div class="demo-text demo-p de'
      + 'mo-copy-819 body-large" data-demo-slot="p"></'
      + 'div><div class="heading-4"><div class="demo-t'
      + 'ext demo-p demo-copy-821 " data-demo-slot="p"'
      + '></div></div><div class="body-large"><span cl'
      + 'ass="demo-text demo-plain" data-demo-slot="p"'
      + '></span></div><div class="body-large">\n      '
      + '          <div class="demo-text demo-ul demo-'
      + 'copy-824 " data-demo-slot="list"></div>\n     '
      + '           \n                \n                '
      + '\n              </div></div>',
    units: [],
    name: null,
    section: {
      id: 'Helpfultips',
    },
  },
  'side-effects-checkyourcoverage': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div class="replica-'
      + 'grid replica-grid-2"><demo-rows></demo-rows><'
      + '/div></div>',
    units: [
      '<article class="replica-column"></article>',
      '<article class="replica-column"><div class="demo-text demo-p demo-copy-827 " data-demo-slot="p"></div>\n            <div class="demo-text demo-p demo-copy-828 " data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-829 heading-6" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow measured-57" data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'checkyourcoverage',
    },
    name: 'demo-columns',
  },
  'side-effects-section-9': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      <div class="demo-text dem'
      + 'o-p demo-copy-837 body-medium" data-demo-slot'
      + '="p"></div></div>',
    units: [],
    name: null,
    section: {},
  },
  'side-effects-safety-summary-with-warnings-for-zepbound-tirzepatide-and-indication': {
    frame:
      '<div class="replica-container"><details class'
      + '="replica-safety"><summary><div class="demo-t'
      + 'ext demo-h2 demo-copy-841 measured-59 demo-ac'
      + 'cent-green" data-demo-slot="heading"></div><s'
      + 'pan aria-hidden="true"><span class="demo-text'
      + ' demo-plain" data-demo-slot="p"></span></span'
      + '></summary><div class="replica-safety-copy"><'
      + 'article class="replica-column"><div class="de'
      + 'mo-text demo-h2 demo-copy-845 measured-61" da'
      + 'ta-demo-slot="heading"></div><div class="demo'
      + '-text demo-p demo-copy-846 " data-demo-slot="'
      + 'p"></div><div class="demo-text demo-ul demo-c'
      + 'opy-847 " data-demo-slot="list"></div><div cl'
      + 'ass="demo-text demo-p demo-copy-848 " data-de'
      + 'mo-slot="p"></div><div class="demo-text demo-'
      + 'ul demo-copy-849 " data-demo-slot="list"></di'
      + 'v><div class="demo-text demo-p demo-copy-850 '
      + '" data-demo-slot="p"></div><div class="demo-t'
      + 'ext demo-ul demo-copy-851 " data-demo-slot="l'
      + 'ist"></div><div class="demo-text demo-p demo-'
      + 'copy-852 " data-demo-slot="p"></div><div clas'
      + 's="demo-text demo-p demo-copy-853 " data-demo'
      + '-slot="p"></div></article><article class="rep'
      + 'lica-column"><div class="demo-text demo-h2 de'
      + 'mo-copy-855 measured-65" data-demo-slot="head'
      + 'ing"></div><div class="demo-text demo-p demo-'
      + 'copy-856 " data-demo-slot="p"></div><div clas'
      + 's="demo-text demo-ul demo-copy-857 " data-dem'
      + 'o-slot="list"></div><div class="demo-text dem'
      + 'o-p demo-copy-858 " data-demo-slot="p"></div>'
      + '</article></div></details></div>',
    units: [],
    section: {},
    name: 'demo-safety',
  },
  'support-resources-support-resources': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-hero"><div cla'
      + 'ss="demo-media " data-demo-slot="media"></div'
      + '><span class="replica-mobile-art-note"><span '
      + 'class="demo-text demo-plain" data-demo-slot="'
      + 'p"></span></span><div class="replica-brand"><'
      + 'div class="demo-media " data-demo-slot="media'
      + '"></div><div class="demo-media " data-demo-sl'
      + 'ot="media"></div></div><article class="replic'
      + 'a-hero-copy">\n            <div class="heading'
      + '-1">\n              <div class="demo-text demo'
      + '-h1 demo-copy-868 heading-1 measured-96" data'
      + '-demo-slot="heading"></div>\n            </div'
      + '>\n          \n            <div class="heading-'
      + '6"><div class="demo-text demo-p demo-copy-870'
      + ' heading-6" data-demo-slot="p"></div></div>\n '
      + '         <span class="demo-text demo-cta demo'
      + '-cta-arrow measured-98" data-demo-slot="cta">'
      + '</span><span class="demo-text demo-cta demo-c'
      + 'ta-arrow " data-demo-slot="cta"></span>\n     '
      + '       <div class="body-small"><div class="de'
      + 'mo-text demo-p demo-copy-874 body-small" data'
      + '-demo-slot="p"></div></div>\n          <span c'
      + 'lass="demo-text demo-cta measured-100 replica'
      + '-cta-outline" data-demo-slot="cta"></span><sp'
      + 'an class="demo-text demo-cta replica-cta-outl'
      + 'ine" data-demo-slot="cta"></span><span class='
      + '"demo-text demo-cta replica-cta-outline" data'
      + '-demo-slot="cta"></span></article></div></div'
      + '>',
    units: [],
    section: {},
    name: 'demo-hero',
  },
  'support-resources-support-is-here-explore-resources-to-help-guide-you-on-your-zepbound': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n        \n      <div cl'
      + 'ass="heading-1"><div class="demo-text demo-h2'
      + ' demo-copy-880 measured-102 demo-accent-green'
      + '" data-demo-slot="heading"></div></div></div>',
    units: [],
    name: null,
    section: {},
  },
  'support-resources-resources': {
    frame: '<div class="replica-container">\n        \n        \n        \n      </div>',
    units: [],
    name: null,
    section: {
      id: 'resources',
    },
  },
  'support-resources-section-4': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-tabs-wrap"><sp'
      + 'an class="demo-text demo-link replica-sr-only'
      + '" data-demo-slot="p"></span><span class="repl'
      + 'ica-sr-only"><span class="demo-text demo-plai'
      + 'n" data-demo-slot="p"></span></span><div clas'
      + 's="replica-tabs" role="tablist"><button type='
      + '"button" role="tab" aria-selected="true" data'
      + '-audience="default"><span class="demo-text de'
      + 'mo-plain" data-demo-slot="p"></span></button>'
      + '<button type="button" role="tab" aria-selecte'
      + 'd="false" data-audience="alternate"><span cla'
      + 'ss="demo-text demo-plain" data-demo-slot="p">'
      + '</span></button></div><div id="tab-content-se'
      + 'ction"></div></div></div>',
    units: [],
    section: {},
    name: 'demo-tabs',
  },
  'support-resources-lilly-health-app': {
    frame: '<div class="replica-container">\n        \n      </div>',
    units: [],
    name: null,
    section: {
      id: 'lilly-health-app',
    },
  },
  'support-resources-weightmanagement': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-893 measured-104" data-demo-slot="heading"></div>\n            \n          <div class="demo-text demo-p demo-copy-894 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-895 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-ul demo-copy-896 body-medium" data-demo-slot="list"></div>\n            <span class="demo-text demo-cta demo-cta-arrow measured-110" data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><div class="demo-text demo-p demo-copy-899 body-medium" data-demo-slot="p"></div></article>',
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-902 measured-112" data-demo-slot="heading"></div>\n            \n          \n            <div class="demo-text demo-p demo-copy-903 measured-114" data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-904 body-medium" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'weightmanagement',
      'data-audience-panel': 'default',
      'data-tab-group': '0',
    },
    name: 'demo-columns',
  },
  'support-resources-zepbound-tips': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-913 measured-116" data-demo-slot="heading"></div>\n            \n          <div class="body-large"><div class="demo-text demo-p demo-copy-915 measured-118" data-demo-slot="p"></div></div><div class="body-medium"><span class="demo-text demo-plain" data-demo-slot="p"></span></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta" data-open-modal="signup"></span></article>',
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-920 measured-120" data-demo-slot="heading"></div>\n            \n          <div class="demo-text demo-p demo-copy-921 body-large" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      'data-audience-panel': 'default',
      'data-tab-group': '0',
    },
    name: 'demo-columns',
  },
  'support-resources-doctor-discussion-guide': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-928 measured-122" data-demo-slot="heading"></div>\n            \n          <div class="body-large"><div class="demo-text demo-p demo-copy-930 " data-demo-slot="p"></div></div><div class="body-medium"><span class="demo-text demo-plain" data-demo-slot="p"></span></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-935 measured-124" data-demo-slot="heading"></div>\n            \n          <div class="body-large"><div class="demo-text demo-p demo-copy-937 " data-demo-slot="p"></div></div><div class="body-medium"><span class="demo-text demo-plain" data-demo-slot="p"></span><br><br><em><span class="demo-text demo-plain" data-demo-slot="p"></span></em></div></article>',
    ],
    section: {
      'data-audience-panel': 'default',
      'data-tab-group': '0',
    },
    name: 'demo-columns',
  },
  'support-resources-conversation-kit': {
    frame: '<div class="replica-container">\n        \n      </div>',
    units: [],
    name: null,
    section: {
      id: 'conversation-kit',
    },
  },
  'support-resources-coverage-conversation-kit': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-1"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-948 measured-126" data-demo-slot="heading"></div>\n            \n          <div class="body-large"><div class="demo-text demo-p demo-copy-950 " data-demo-slot="p"></div></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      'data-audience-panel': 'default',
      'data-tab-group': '0',
    },
    name: 'demo-columns',
  },
  'support-resources-obstructivesleepapnea': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-957 measured-128" data-demo-slot="heading"></div>\n            \n          <div class="demo-text demo-p demo-copy-958 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-959 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-ul demo-copy-960 body-medium" data-demo-slot="list"></div>\n            <span class="demo-text demo-cta demo-cta-arrow measured-134" data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><div class="demo-text demo-p demo-copy-963 body-medium" data-demo-slot="p"></div></article>',
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-966 measured-136" data-demo-slot="heading"></div>\n            \n          \n            <div class="demo-text demo-p demo-copy-967 measured-138" data-demo-slot="p"></div>\n          <div class="demo-text demo-p demo-copy-968 body-medium" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'obstructivesleepapnea',
      'data-audience-panel': 'alternate',
      'data-tab-group': '0',
      hidden: '',
    },
    name: 'demo-columns',
  },
  'support-resources-zepbound-tips-alternate': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-2"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-977 measured-140" data-demo-slot="heading"></div>\n            \n          <div class="body-large"><div class="demo-text demo-p demo-copy-979 measured-142" data-demo-slot="p"></div></div><div class="body-medium"><span class="demo-text demo-plain" data-demo-slot="p"></span></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta" data-open-modal="signup"></span></article>',
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-984 measured-144" data-demo-slot="heading"></div>\n            \n          <div class="body-large"><div class="demo-text demo-p demo-copy-986 " data-demo-slot="p"></div></div><div class="body-medium"><span class="demo-text demo-plain" data-demo-slot="p"></span></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      'data-audience-panel': 'alternate',
      'data-tab-group': '0',
      hidden: '',
    },
    name: 'demo-columns',
  },
  'support-resources-digital-starter-kit': {
    frame:
      '<div class="replica-container"><div class="re'
      + 'plica-grid replica-grid-1"><demo-rows></demo-'
      + 'rows></div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image" style="width:64px" data-demo-slot="media"></div>\n            \n              <div class="demo-text demo-h3 demo-copy-994 measured-146" data-demo-slot="heading"></div>\n            \n          <div class="body-large"><div class="demo-text demo-p demo-copy-996 " data-demo-slot="p"></div></div><div class="body-medium"><span class="demo-text demo-plain" data-demo-slot="p"></span><br><br><em><span class="demo-text demo-plain" data-demo-slot="p"></span></em></div></article>',
    ],
    section: {
      'data-audience-panel': 'alternate',
      'data-tab-group': '0',
      hidden: '',
    },
    name: 'demo-columns',
  },
  'support-resources-section-14': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n        \n        \n    '
      + '  <div class="centered"><div class="centered"'
      + '><div class="heading-1"><div class="demo-text'
      + ' demo-p demo-copy-1008 " data-demo-slot="p"><'
      + '/div></div></div></div><div class="centered">'
      + '<div class="demo-text demo-p demo-copy-1010 h'
      + 'eading-6" data-demo-slot="p"></div><div class'
      + '="demo-text demo-p demo-copy-1011 body-medium'
      + '" data-demo-slot="p"></div></div><div class="'
      + 'centered"><span class="demo-text demo-cta dem'
      + 'o-cta-arrow " data-demo-slot="cta"></span></d'
      + 'iv></div>',
    units: [],
    name: null,
    section: {},
  },
  'support-resources-advocacysupport': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="centered"><div class="'
      + 'centered">\n            \n              <div cl'
      + 'ass="demo-text demo-h2 demo-copy-1017 measure'
      + 'd-148" data-demo-slot="heading"></div>\n      '
      + '      \n          <div class="heading-1"><div '
      + 'class="demo-text demo-p demo-copy-1019 " data'
      + '-demo-slot="p"></div></div><div class="headin'
      + 'g-6"><span class="demo-text demo-plain" data-'
      + 'demo-slot="p"></span></div></div></div></div>',
    units: [],
    name: null,
    section: {
      id: 'advocacysupport',
    },
  },
  'support-resources-section-16': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="replica-tabs-wrap"><sp'
      + 'an class="demo-text demo-link replica-sr-only'
      + '" data-demo-slot="p"></span><span class="repl'
      + 'ica-sr-only"><span class="demo-text demo-plai'
      + 'n" data-demo-slot="p"></span></span><div clas'
      + 's="replica-tabs" role="tablist"><button type='
      + '"button" role="tab" aria-selected="true" data'
      + '-audience="default"><span class="demo-text de'
      + 'mo-plain" data-demo-slot="p"></span></button>'
      + '<button type="button" role="tab" aria-selecte'
      + 'd="false" data-audience="alternate"><span cla'
      + 'ss="demo-text demo-plain" data-demo-slot="p">'
      + '</span></button></div><div></div></div></div>',
    units: [],
    section: {},
    name: 'demo-tabs',
  },
  'support-resources-weightmanagement-1': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      <div class="repl'
      + 'ica-grid replica-grid-3"><demo-rows></demo-ro'
      + 'ws></div><div class="demo-text demo-p demo-co'
      + 'py-1048 body-small" data-demo-slot="p"></div>'
      + '</div>',
    units: [
      '<article class="replica-card"><div class="demo-media replica-card-picture replica-image" data-demo-slot="media"></div>\n              <div class="demo-text demo-h3 demo-copy-1031 heading-6 measured-150" data-demo-slot="heading"></div>\n            \n              <div class="demo-text demo-p demo-copy-1032 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-ul demo-copy-1033 body-medium" data-demo-slot="list"></div>\n              <div class="demo-text demo-p demo-copy-1034 body-medium" data-demo-slot="p"></div>\n            </article>',
      '<article class="replica-card"><div class="demo-media replica-card-picture replica-image" data-demo-slot="media"></div>\n              <div class="demo-text demo-h3 demo-copy-1037 heading-6 measured-152" data-demo-slot="heading"></div>\n            <div class="demo-text demo-p demo-copy-1038 body-medium" data-demo-slot="p"></div></article>',
      '<article class="replica-card"><div class="demo-media replica-card-picture replica-image" data-demo-slot="media"></div>\n              <div class="demo-text demo-h3 demo-copy-1041 heading-6 measured-154" data-demo-slot="heading"></div>\n            \n              <div class="demo-text demo-p demo-copy-1042 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1043 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1044 body-medium" data-demo-slot="p"></div>\n            </article>',
    ],
    section: {
      id: 'weightmanagement-1',
      'data-audience-panel': 'default',
      'data-tab-group': '1',
    },
    name: 'demo-columns',
  },
  'support-resources-osa-1': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      <div class="repl'
      + 'ica-grid replica-grid-2"><demo-rows></demo-ro'
      + 'ws></div><div class="demo-text demo-p demo-co'
      + 'py-1076 body-small" data-demo-slot="p"></div>'
      + '</div>',
    units: [
      '<article class="replica-card"><div class="demo-media replica-card-picture replica-image" data-demo-slot="media"></div>\n              <div class="demo-text demo-h3 demo-copy-1051 heading-6" data-demo-slot="heading"></div>\n            <div class="demo-text demo-p demo-copy-1052 body-medium" data-demo-slot="p"></div></article>',
      '<article class="replica-card"><div class="demo-media replica-card-picture replica-image" data-demo-slot="media"></div>\n              <div class="demo-text demo-h3 demo-copy-1055 heading-6 measured-156" data-demo-slot="heading"></div>\n            \n              <div class="demo-text demo-p demo-copy-1056 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1057 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1058 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1059 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1060 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1061 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1062 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1063 body-medium" data-demo-slot="p"></div>\n              <div class="demo-text demo-p demo-copy-1064 body-medium" data-demo-slot="p"></div>\n            </article>',
      '<article class="replica-card"><div class="demo-media replica-card-picture replica-image" data-demo-slot="media"></div>\n              <div class="demo-text demo-h3 demo-copy-1067 heading-6" data-demo-slot="heading"></div>\n            <div class="demo-text demo-p demo-copy-1068 body-medium" data-demo-slot="p"></div></article>',
      '<article class="replica-card"><div class="demo-media replica-card-picture replica-image" data-demo-slot="media"></div>\n              <div class="demo-text demo-h3 demo-copy-1071 heading-6" data-demo-slot="heading"></div>\n            <div class="demo-text demo-p demo-copy-1072 body-medium" data-demo-slot="p"></div></article>',
    ],
    section: {
      id: 'osa-1',
      'data-audience-panel': 'alternate',
      'data-tab-group': '1',
      hidden: '',
    },
    name: 'demo-columns',
  },
  'support-resources-checkyourcoverage': {
    frame:
      '<div class="replica-container"><div class="de'
      + 'mo-section-art" data-demo-background=""><div '
      + 'class="demo-background demo-media" data-demo-'
      + 'slot="media"></div></div><div class="replica-'
      + 'grid replica-grid-2"><demo-rows></demo-rows><'
      + '/div></div>',
    units: [
      '<article class="replica-column"><div class="demo-media replica-image replica-image-desktop" data-demo-slot="media"></div><div class="demo-media replica-image replica-image-mobile" data-demo-slot="media"></div><div class="body-medium" hidden=""></div><div class="centered"><div class="demo-text demo-p demo-copy-1082 body-small" data-demo-slot="p"></div></div></article>',
      '<article class="replica-column">\n            \n              <div class="demo-text demo-h2 demo-copy-1084 measured-158" data-demo-slot="heading"></div>\n            \n          <div class="demo-text demo-p demo-copy-1085 heading-6" data-demo-slot="p"></div><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span><span class="demo-text demo-cta demo-cta-arrow " data-demo-slot="cta"></span></article>',
    ],
    section: {
      id: 'checkyourcoverage',
    },
    name: 'demo-columns',
  },
  'support-resources-read-guide': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n        \n      <div class="head'
      + 'ing-3"><div class="demo-text demo-p demo-copy'
      + '-1106 " data-demo-slot="p"></div></div><div c'
      + 'lass="heading-6"><span class="demo-text demo-'
      + 'plain" data-demo-slot="p"></span></div><div c'
      + 'lass="replica-accordion"><demo-rows></demo-ro'
      + 'ws></div></div>',
    units: [
      '<details><summary><div class="demo-text demo-p demo-copy-1094 heading-6" data-demo-slot="p"></div></summary><div class="replica-accordion-body">\n              <div class="demo-text demo-p demo-copy-1096 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-ol demo-copy-1097 body-large" data-demo-slot="list"></div>\n            </div></details>',
      '<details><summary><div class="demo-text demo-p demo-copy-1100 heading-6" data-demo-slot="p"></div></summary><div class="replica-accordion-body">\n              <div class="demo-text demo-p demo-copy-1102 body-large" data-demo-slot="p"></div>\n              <div class="demo-text demo-ol demo-copy-1103 body-large" data-demo-slot="list"></div>\n            </div></details>',
    ],
    section: {
      id: 'read-guide',
    },
    name: 'demo-accordion',
  },
  'support-resources-step-forward-with-your-zepbound-tirzepatide-journey': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n        \n      <dialog class="replica-di'
      + 'alog" data-modal="signup"><button type="butto'
      + 'n" class="replica-close" data-close-dialog=""'
      + ' aria-label="Close dialog"><span class="demo-'
      + 'text demo-plain" data-demo-slot="p"></span></'
      + 'button><div class="demo-text demo-p demo-copy'
      + '-1113 replica-demo-note demo-boxed-text" data'
      + '-demo-slot="p"></div>\n    \n      \n        <di'
      + 'v id="formStep">\n          \n            <div '
      + 'class="demo-text demo-h2 demo-copy-1115 " dat'
      + 'a-demo-slot="heading"></div>\n          \n     '
      + '     \n          \n            <div class="demo'
      + '-text demo-p demo-copy-1116 " data-demo-slot='
      + '"p"></div>\n          \n          \n          <f'
      + 'orm id="crmSignUpForm" class="replica-form" a'
      + 'utocomplete="off" data-demo-form=""><div clas'
      + 's="demo-text demo-p demo-copy-1118 replica-de'
      + 'mo-note demo-boxed-text" data-demo-slot="p"><'
      + '/div>\n            \n              \n           '
      + '     <label><span class="demo-text demo-plain'
      + '" data-demo-slot="p"></span><input id="firstN'
      + 'ame" name="first-name" required="" type="text'
      + '" autocomplete="off">\n                </label'
      + '>\n              \n              \n             '
      + '   <label><span class="demo-text demo-plain" '
      + 'data-demo-slot="p"></span><input id="lastName'
      + '" name="last-name" required="" type="text" au'
      + 'tocomplete="off">\n                </label>\n  '
      + '            \n            \n            \n      '
      + '      \n              \n                <label>'
      + '<span class="demo-text demo-plain" data-demo-'
      + 'slot="p"></span><input id="email" name="email'
      + '" required="" type="email" autocomplete="off"'
      + '>\n                </label>\n              \n   '
      + '           \n                <label><span clas'
      + 's="demo-text demo-plain" data-demo-slot="p"><'
      + '/span><input id="confirmEmail" name="confirm-'
      + 'email" required="" type="email" autocomplete='
      + '"off">\n                </label>\n             '
      + ' \n            \n            \n            \n    '
      + '          \n                <label><span class'
      + '="demo-text demo-plain" data-demo-slot="p"></'
      + 'span><input id="phone" name="phone" type="tel'
      + '" autocomplete="off">\n                </label'
      + '>\n              \n              \n             '
      + '   \n              \n            \n            \n'
      + '            <div class="demo-text demo-p demo'
      + '-copy-1129 " data-demo-slot="p"></div>\n      '
      + '      \n            <div id="prescriptionGroup'
      + '">\n              <div class="demo-text demo-p'
      + ' demo-copy-1131 " data-demo-slot="p"></div>\n '
      + '             \n                <label>\n       '
      + '           <input name="zepboundPrescription"'
      + ' type="radio" value="pickedUp" autocomplete="'
      + 'off"><span class="demo-text demo-plain" data-'
      + 'demo-slot="p"></span></label>\n               '
      + ' <label>\n                  <input name="zepbo'
      + 'undPrescription" type="radio" value="notPicke'
      + 'dUp" autocomplete="off"><span class="demo-tex'
      + 't demo-plain" data-demo-slot="p"></span></lab'
      + 'el>\n                <label>\n                 '
      + ' <input name="zepboundPrescription" type="rad'
      + 'io" value="No" autocomplete="off"><span class'
      + '="demo-text demo-plain" data-demo-slot="p"></'
      + 'span></label>\n              \n            </di'
      + 'v>\n\n            <div id="insuranceGroup">\n   '
      + '           <div class="demo-text demo-p demo-'
      + 'copy-1139 " data-demo-slot="p"></div>\n       '
      + '       \n                <label>\n             '
      + '     <input name="zepInsurance" type="radio" '
      + 'value="Private" autocomplete="off"><span clas'
      + 's="demo-text demo-plain" data-demo-slot="p"><'
      + '/span></label>\n                <label>\n      '
      + '            <input name="zepInsurance" type="'
      + 'radio" value="Medicare" autocomplete="off"><s'
      + 'pan class="demo-text demo-plain" data-demo-sl'
      + 'ot="p"></span></label>\n                <label'
      + '>\n                  <input name="zepInsurance'
      + '" type="radio" value="Medicaid" autocomplete='
      + '"off"><span class="demo-text demo-plain" data'
      + '-demo-slot="p"></span></label>\n              '
      + '  <label>\n                  <input name="zepI'
      + 'nsurance" type="radio" value="Veterans" autoc'
      + 'omplete="off"><span class="demo-text demo-pla'
      + 'in" data-demo-slot="p"></span></label>\n      '
      + '          <label>\n                  <input na'
      + 'me="zepInsurance" type="radio" value="No Insu'
      + 'rance" autocomplete="off"><span class="demo-t'
      + 'ext demo-plain" data-demo-slot="p"></span></l'
      + 'abel>\n              \n            </div>\n     '
      + '       \n            <div id="deviceGroup" hid'
      + 'den="">\n              <div class="demo-text d'
      + 'emo-p demo-copy-1151 " data-demo-slot="p"></d'
      + 'iv>\n              \n                <label>\n  '
      + '                <input name="zepboundDevice" '
      + 'type="radio" value="Pen" autocomplete="off"><'
      + 'span class="demo-text demo-plain" data-demo-s'
      + 'lot="p"></span></label>\n                <labe'
      + 'l>\n                  <input name="zepboundDev'
      + 'ice" type="radio" value="Vial" autocomplete="'
      + 'off"><span class="demo-text demo-plain" data-'
      + 'demo-slot="p"></span></label>\n              \n'
      + '            </div>\n            \n            <'
      + 'div id="communicationGroup" hidden="">\n      '
      + '        <div class="demo-text demo-p demo-cop'
      + 'y-1157 " data-demo-slot="p"></div>\n          '
      + '    \n                <label>\n                '
      + '  <input name="preferredCommunication" type="'
      + 'radio" value="Email" autocomplete="off"><span'
      + ' class="demo-text demo-plain" data-demo-slot='
      + '"p"></span></label>\n                <label>\n '
      + '                 <input name="preferredCommun'
      + 'ication" type="radio" value="Text" autocomple'
      + 'te="off"><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span></label>\n           '
      + '   \n            </div>\n            \n         '
      + '   <div class="demo-text demo-p demo-copy-116'
      + '2 " data-demo-slot="p"></div>\n            \n  '
      + '          <div class="demo-text demo-p demo-c'
      + 'opy-1163 " data-demo-slot="p"></div>\n        '
      + '    \n            \n              <div id="load'
      + 'ingSpinner" hidden=""><span class="demo-text '
      + 'demo-plain" data-demo-slot="p"></span></div>\n'
      + '              <button id="submitButton" type='
      + '"button" data-demo-control=""><span class="de'
      + 'mo-text demo-plain" data-demo-slot="p"></span'
      + '></button>\n            \n          <div class='
      + '"demo-text demo-p demo-copy-1166 replica-form'
      + '-status demo-boxed-text" data-demo-slot="p" r'
      + 'ole="status"></div></form>\n        </div>\n   '
      + '     \n        <div id="confirmStep" hidden=""'
      + '>\n          \n            \n              \n    '
      + '        \n            <div class="demo-text de'
      + 'mo-h2 demo-copy-1168 " data-demo-slot="headin'
      + 'g"></div>\n            <div class="demo-text d'
      + 'emo-h3 demo-copy-1169 " data-demo-slot="headi'
      + 'ng"></div>\n            <div class="demo-text '
      + 'demo-p demo-copy-1170 " data-demo-slot="p"></'
      + 'div>\n          \n        </div>\n        \n     '
      + '   <div id="errorMessage" hidden="">\n        '
      + '  <div class="demo-text demo-h3 demo-copy-117'
      + '2 " data-demo-slot="heading"></div>\n         '
      + ' <div class="demo-text demo-p demo-copy-1173 '
      + '" data-demo-slot="p"></div>\n        </div>\n  '
      + '    \n    \n  </dialog>\n          \n            '
      + '\n          \n        </div>',
    units: [],
    section: {},
    name: 'demo-dialog',
  },
  'support-resources-section-22': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '    \n      <div class="demo-text demo-p demo-'
      + 'copy-1175 body-medium" data-demo-slot="p"></d'
      + 'iv></div>',
    units: [],
    name: null,
    section: {},
  },
  'support-resources-together-you-and-your-doctor-can-create-a-zepbound-treatment-plan-th': {
    frame:
      '<div class="replica-container">\n        \n    '
      + '  <dialog class="replica-dialog" data-modal="'
      + 'signup"><button type="button" class="replica-'
      + 'close" data-close-dialog="" aria-label="Close'
      + ' dialog"><span class="demo-text demo-plain" d'
      + 'ata-demo-slot="p"></span></button><div class='
      + '"demo-text demo-p demo-copy-1179 replica-demo'
      + '-note demo-boxed-text" data-demo-slot="p"></d'
      + 'iv>\n    \n      \n        \n          \n         '
      + '   <div class="demo-text demo-h2 demo-copy-11'
      + '80 " data-demo-slot="heading"></div>\n        '
      + '  \n          \n          \n            <div cla'
      + 'ss="demo-empty-paragraph" aria-hidden="true">'
      + '</div>\n          \n          \n          <form '
      + 'class="replica-form" autocomplete="off" data-'
      + 'demo-form=""><div class="demo-text demo-p dem'
      + 'o-copy-1183 replica-demo-note demo-boxed-text'
      + '" data-demo-slot="p"></div>\n            \n    '
      + '          \n                <label><span class'
      + '="demo-text demo-plain" data-demo-slot="p"></'
      + 'span><input name="first-name" required="" typ'
      + 'e="text" autocomplete="off">\n                '
      + '</label>\n              \n              \n      '
      + '          <label><span class="demo-text demo-'
      + 'plain" data-demo-slot="p"></span><input name='
      + '"last-name" required="" type="text" autocompl'
      + 'ete="off">\n                </label>\n         '
      + '     \n            \n            \n            \n'
      + '              \n                <label><span c'
      + 'lass="demo-text demo-plain" data-demo-slot="p'
      + '"></span><input name="email" required="" type'
      + '="email" autocomplete="off">\n                '
      + '</label>\n              \n              \n      '
      + '          <label><span class="demo-text demo-'
      + 'plain" data-demo-slot="p"></span><input name='
      + '"confirm-email" required="" type="email" auto'
      + 'complete="off">\n                </label>\n    '
      + '          \n            \n            \n        '
      + '    \n              \n                <label><s'
      + 'pan class="demo-text demo-plain" data-demo-sl'
      + 'ot="p"></span><input name="phone" type="tel" '
      + 'autocomplete="off">\n                </label>\n'
      + '              \n              \n               '
      + ' \n              \n            \n            \n  '
      + '          <div class="demo-text demo-p demo-c'
      + 'opy-1194 " data-demo-slot="p"></div>\n        '
      + '    \n            \n              <div class="d'
      + 'emo-text demo-p demo-copy-1195 " data-demo-sl'
      + 'ot="p"></div>\n              \n                '
      + '<label>\n                  <input name="zepbou'
      + 'ndPrescription" type="radio" value="pickedUp"'
      + ' autocomplete="off"><span class="demo-text de'
      + 'mo-plain" data-demo-slot="p"></span></label>\n'
      + '                <label>\n                  <in'
      + 'put name="zepboundPrescription" type="radio" '
      + 'value="notPickedUp" autocomplete="off"><span '
      + 'class="demo-text demo-plain" data-demo-slot="'
      + 'p"></span></label>\n                <label>\n  '
      + '                <input name="zepboundPrescrip'
      + 'tion" type="radio" value="No" autocomplete="o'
      + 'ff"><span class="demo-text demo-plain" data-d'
      + 'emo-slot="p"></span></label>\n              \n '
      + '           \n\n            \n              <div '
      + 'class="demo-text demo-p demo-copy-1202 " data'
      + '-demo-slot="p"></div>\n              \n        '
      + '        <label>\n                  <input name'
      + '="zepInsurance" type="radio" value="Private" '
      + 'autocomplete="off"><span class="demo-text dem'
      + 'o-plain" data-demo-slot="p"></span></label>\n '
      + '               <label>\n                  <inp'
      + 'ut name="zepInsurance" type="radio" value="Me'
      + 'dicare" autocomplete="off"><span class="demo-'
      + 'text demo-plain" data-demo-slot="p"></span></'
      + 'label>\n                <label>\n              '
      + '    <input name="zepInsurance" type="radio" v'
      + 'alue="Medicaid" autocomplete="off"><span clas'
      + 's="demo-text demo-plain" data-demo-slot="p"><'
      + '/span></label>\n                <label>\n      '
      + '            <input name="zepInsurance" type="'
      + 'radio" value="Veterans" autocomplete="off"><s'
      + 'pan class="demo-text demo-plain" data-demo-sl'
      + 'ot="p"></span></label>\n                <label'
      + '>\n                  <input name="zepInsurance'
      + '" type="radio" value="No Insurance" autocompl'
      + 'ete="off"><span class="demo-text demo-plain" '
      + 'data-demo-slot="p"></span></label>\n          '
      + '    \n            \n            \n            <d'
      + 'iv hidden="">\n              <div class="demo-'
      + 'text demo-p demo-copy-1214 " data-demo-slot="'
      + 'p"></div>\n              \n                <lab'
      + 'el>\n                  <input name="zepboundDe'
      + 'vice" type="radio" value="Pen" autocomplete="'
      + 'off"><span class="demo-text demo-plain" data-'
      + 'demo-slot="p"></span></label>\n               '
      + ' <label>\n                  <input name="zepbo'
      + 'undDevice" type="radio" value="Vial" autocomp'
      + 'lete="off"><span class="demo-text demo-plain"'
      + ' data-demo-slot="p"></span></label>\n         '
      + '     \n            </div>\n            \n       '
      + '     <div hidden="">\n              <div class'
      + '="demo-text demo-p demo-copy-1220 " data-demo'
      + '-slot="p"></div>\n              \n             '
      + '   <label>\n                  <input name="pre'
      + 'ferredCommunication" type="radio" value="Emai'
      + 'l" autocomplete="off"><span class="demo-text '
      + 'demo-plain" data-demo-slot="p"></span></label'
      + '>\n                <label>\n                  <'
      + 'input name="preferredCommunication" type="rad'
      + 'io" value="Text" autocomplete="off"><span cla'
      + 'ss="demo-text demo-plain" data-demo-slot="p">'
      + '</span></label>\n              \n            </'
      + 'div>\n            \n            <div class="dem'
      + 'o-text demo-p demo-copy-1225 " data-demo-slot'
      + '="p"></div>\n            \n            <div cla'
      + 'ss="demo-text demo-p demo-copy-1226 " data-de'
      + 'mo-slot="p"></div>\n            \n            \n'
      + '              <div hidden=""><span class="dem'
      + 'o-text demo-plain" data-demo-slot="p"></span>'
      + '</div>\n              <button type="button" da'
      + 'ta-demo-control=""><span class="demo-text dem'
      + 'o-plain" data-demo-slot="p"></span></button>\n'
      + '            \n          <div class="demo-text '
      + 'demo-p demo-copy-1229 replica-form-status dem'
      + 'o-boxed-text" data-demo-slot="p" role="status'
      + '"></div></form>\n        \n        \n        <di'
      + 'v hidden="">\n          \n            \n        '
      + '      \n            \n            <div class="d'
      + 'emo-text demo-h2 demo-copy-1231 " data-demo-s'
      + 'lot="heading"></div>\n            <div class="'
      + 'demo-text demo-h3 demo-copy-1232 " data-demo-'
      + 'slot="heading"></div>\n            <div class='
      + '"demo-text demo-p demo-copy-1233 " data-demo-'
      + 'slot="p"></div>\n          \n        </div>\n   '
      + '     \n        <div hidden="">\n          <div '
      + 'class="demo-text demo-h3 demo-copy-1235 " dat'
      + 'a-demo-slot="heading"></div>\n          <div c'
      + 'lass="demo-text demo-p demo-copy-1236 " data-'
      + 'demo-slot="p"></div>\n        </div>\n      \n  '
      + '  \n  </dialog></div>',
    units: [],
    section: {},
    name: 'demo-dialog',
  },
  'support-resources-safety-summary-with-warnings-for-zepbound-tirzepatide-and-indication': {
    frame:
      '<div class="replica-container"><details class'
      + '="replica-safety"><summary><div class="demo-t'
      + 'ext demo-h2 demo-copy-1240 measured-160 demo-'
      + 'accent-green" data-demo-slot="heading"></div>'
      + '<span aria-hidden="true"><span class="demo-te'
      + 'xt demo-plain" data-demo-slot="p"></span></sp'
      + 'an></summary><div class="replica-safety-copy"'
      + '><article class="replica-column"><div class="'
      + 'demo-text demo-h2 demo-copy-1244 measured-162'
      + '" data-demo-slot="heading"></div><div class="'
      + 'demo-text demo-p demo-copy-1245 " data-demo-s'
      + 'lot="p"></div><div class="demo-text demo-ul d'
      + 'emo-copy-1246 " data-demo-slot="list"></div><'
      + 'div class="demo-text demo-p demo-copy-1247 " '
      + 'data-demo-slot="p"></div><div class="demo-tex'
      + 't demo-ul demo-copy-1248 " data-demo-slot="li'
      + 'st"></div><div class="demo-text demo-p demo-c'
      + 'opy-1249 " data-demo-slot="p"></div><div clas'
      + 's="demo-text demo-ul demo-copy-1250 " data-de'
      + 'mo-slot="list"></div><div class="demo-text de'
      + 'mo-p demo-copy-1251 " data-demo-slot="p"></di'
      + 'v><div class="demo-text demo-p demo-copy-1252'
      + ' " data-demo-slot="p"></div></article><articl'
      + 'e class="replica-column"><div class="demo-tex'
      + 't demo-h2 demo-copy-1254 measured-164" data-d'
      + 'emo-slot="heading"></div><div class="demo-tex'
      + 't demo-p demo-copy-1255 " data-demo-slot="p">'
      + '</div><div class="demo-text demo-ul demo-copy'
      + '-1256 " data-demo-slot="list"></div><div clas'
      + 's="demo-text demo-p demo-copy-1257 " data-dem'
      + 'o-slot="p"></div></article></div></details></'
      + 'div>',
    units: [],
    section: {},
    name: 'demo-safety',
  },
};

export default { ...layouts, ...treatmentLayouts(layouts) };
