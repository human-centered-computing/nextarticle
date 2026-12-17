/* Read-only, synthetic design contracts. No service calls or record writes. */
(function (root, create) {
  'use strict';
  const model = Object.freeze(create());
  if (typeof module === 'object' && module.exports) module.exports = model;
  else Object.defineProperty(root, 'NextDesignIntegration', { value: model });
})(typeof window === 'undefined' ? globalThis : window, () => {
  const explicit = [
    ['NextVoice','NextDeveloper','Review the human need without opening a project automatically.'],
    ['NextSupport','NextDeveloper','Select the support issue separately for authorized review.'],
    ['NextProject','NextDeveloper','Carry over the project context and current step by reference.'],
    ['NextWater','NextData','Preserve the source and revision of authorized, non-personal water measurements.'],
    ['NextData','NextEvidence','Link the selected data and its source to the evidence.'],
    ['NextEvidence','NextApproval','A person approves only the exact revision linked to the evidence.'],
    ['NextEvidence','NextVote','Open the same revision to a vote for a binding community decision.'],
    ['NextVote','NextProject','A binding decision by the authorized group can approve a step; a survey cannot.'],
    ['NextApproval','NextProject','Transfer only a current approval from the authorized individual.'],
    ['NextProject','NextResult','Measure delivery and impact on people separately.'],
    ['NextAI','NextShield','Block transmission when no filter is available for protected data.'],
    ['NextRole','NextAI','Recheck the active agent’s individual or group permissions at runtime.'],
    ['NextID','NextRole','Strictly verify the signed institution and identity claims.']
  ];
  const canonical = (value) => value.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, '');
  function connections(items) {
    const byKey = new Map(items.map(m => [canonical(m.name),m.name]));
    const resolve = name => byKey.get(canonical(name));
    const edges = new Map();
    function add(from,to,rule,source){
      if (!from || !to || from === to) return;
      edges.set(from+'→'+to,Object.freeze({from,to,rule,source}));
    }
    for (const item of items) {
      const contacts = item.contacts.replace(/NextID\s*\/\s*Role/g,'NextID, NextRole');
      for (const c of contacts.matchAll(/\bNext[A-Z][A-Za-z0-9]*(?:-Framework)?\b/g)) {
        add(item.name,resolve(c[0]),item.handoff,'catalog');
      }
    }
    for (const [from,to,rule] of explicit) add(resolve(from),resolve(to),rule,'decision');
    return [...edges.values()];
  }
  function preview(edge, input) {
    if (!edge || !input || typeof input.caseId !== 'string' || !input.caseId.startsWith('EX-')) return {state:'invalid'};
    if (input.fromInstitution !== input.toInstitution || !input.permitted) return {state:'denied'};
    if (input.currentRevision !== input.requestedRevision) return {state:'stale'};
    if (input.personal && !input.specialPermission) return {state:'private'};
    if (edge.from === 'NextAI' && edge.to === 'NextShield' && input.protected && !input.shieldAvailable) return {state:'blocked'};
    if (edge.from === 'NextVote' && edge.to === 'NextProject' && input.decisionType !== 'binding-group') return {state:'not-approval'};
    if (!input.receiverAccepted) return {state:'pending'};
    return {state:'preview',reference:input.caseId+' / '+input.currentRevision,from:edge.from,to:edge.to};
  }
  return {connections,preview};
});
