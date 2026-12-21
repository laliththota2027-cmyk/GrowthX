/*
  Everything company-specific lives here.
  Retarget the page by editing this object. Open index.html?for=none
  to see the page without the GrowthX layer.

  Leave a field as '' to hide it (or to show the fallback line).
*/
window.APPLICATION = {
  company: 'GrowthX',
  role: 'People Lead',
  jdUrl: 'https://careers.growthx.club/people-lead',

  // TODO(Lalith): confirm before sharing. Shown in "Practicals" when filled.
  // e.g. 'Ready to move to Bengaluru and work in office.'
  location: '',

  // TODO(Lalith): one real line on Claude Code / the terminal, if true.
  // e.g. 'I already run small builds from the terminal with Claude Code.'
  claudeCode: '',

  // The JD asks for these. Two or three sentences each, no names.
  // Empty = the page says you'll tell it in the form / on a call.
  stories: {
    bestHire: '',   // the role, how you found them, how they did
    foughtFor: '',  // a hire you fought for
    saidNo: ''      // a hire you said no to
  },

  // Show the honest-gaps box in the Screen section and in the Q&A.
  showGaps: true
};
