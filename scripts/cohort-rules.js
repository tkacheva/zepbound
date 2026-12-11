/*
 * Cohort rules for the Zepbound demo replica. First matching rule decides the experience.
 * Rule ids are measurement keys: do not rename them once data exists.
 *
 * DEMO ONLY: the rule below is forced with ?cohort=meta-coverage-news. Its `when` cannot match
 * live traffic yet: it needs the Meta ad ID of the "CVS Caremark access" creative (Ad Library
 * 2326006824916443) from Lilly's Ads Manager. Replace `ad-id-pending` with that utm_content ad
 * ID (or a theme tag the media team adds) before the rule is allowed to match real visitors.
 */
export default {
  experiment: 'homepage-cohorts',
  intents: [],
  // nothing is stored on the device in this demo
  memory: { storeKey: 'cohorts-v1', sessionGapMs: 30 * 60 * 1000, requireConsent: true },
  experiences: {
    'shaq-osa': {
      label: 'Meta ad: Shaq and the first-and-only OSA claim',
      sub: 'The ad\'s picture and claim first · one step: ask your doctor · footnote and safety information stay in view',
    },
    'coverage-news': {
      label: 'Meta ad: CVS Caremark access news',
      sub: 'The ad\'s picture and words first · one step: find out if you\'re covered · safety information stays in view',
    },
  },
  rules: [
    {
      // Shaq video ads (Ad Library 2433407690727960 and its siblings): one Campaign Manager
      // campaign (34798967), landing on /sleep-apnea and /sleep-apnea/what-is-zepbound-osa.
      // The campaign holds four Shaq creatives; one ad cannot be isolated without its Meta ad ID.
      id: 'meta-shaq-osa',
      group: 'new',
      label: 'Clicked a Shaq OSA video ad on Facebook or Instagram',
      experience: 'shaq-osa',
      intent: false,
      when: { utm: { campaign: '^34798967$' } },
      goal: { click: 'find_care|find-care|telehealth|in-person' },
      goalLabel: 'go on to find a doctor',
    },
    {
      id: 'meta-coverage-news',
      group: 'new',
      label: 'Clicked the Meta ad "Zepbound and CVS Caremark are increasing patient access"',
      experience: 'coverage-news',
      intent: false,
      when: { utm: { content: '^ad-id-pending$' } },
      goal: { click: 'insurance-check|enrollment' },
      goalLabel: 'find out if they are covered',
    },
  ],
  scenarios: [
    ['No signal (original homepage)', {}],
    ['Meta ad: CVS Caremark access news', { cohort: 'meta-coverage-news' }],
    ['Meta ad: Shaq OSA video', { cohort: 'meta-shaq-osa' }],
  ],
};
