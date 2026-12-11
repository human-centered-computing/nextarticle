import {readFileSync} from "node:fs";
const routes = ["return_to_nextagora","return_to_author","prepare_publication"];
function plan(proposal, verifiedDecision, reviewState = {}) {
  if (!proposal || !routes.includes(proposal.proposedRoute) ||
      !["topicId","manuscriptRevision","researchRevision","provider","model"].every(k=>typeof proposal[k]==="string" && proposal[k].trim()) ||
      !Array.isArray(proposal.findings) || !proposal.findings.every(f=>f && ["id","kind","finding","evidenceLocation","requiredAction","confidence"].every(k=>typeof f[k]==="string"&&f[k].trim()))) throw new Error("invalid model proposal");
  if (!verifiedDecision) return {status:"await_human",choices:routes};
  if (verifiedDecision.authorityVerified!==true ||
      verifiedDecision.topicId!==proposal.topicId ||
      verifiedDecision.manuscriptRevision!==proposal.manuscriptRevision ||
      verifiedDecision.researchRevision!==proposal.researchRevision ||
      !routes.includes(verifiedDecision.route) || typeof verifiedDecision.actorLogin!=="string" || !verifiedDecision.actorLogin.trim())
      throw new Error("unverified or out-of-scope human decision");
  switch(verifiedDecision.route){
    case "return_to_nextagora":
      if (reviewState.publicSummaryApproved!==true || reviewState.restrictedContent===true) return {status:"hold_for_shareability"};
      return {status:"ready_for_nextagora_return",requiresNewAuthorDecision:true};
    case "return_to_author": return {status:"ready_for_author_revision"};
    case "prepare_publication":
      if (reviewState.independentReviewComplete!==true ||
          !reviewState.reviewerLogin || !reviewState.authorLogin ||
          reviewState.reviewerLogin===reviewState.authorLogin ||
          reviewState.requiredClearancesConfirmed!==true) return {status:"hold_for_independent_review_and_clearances"};
      return {status:"ready_for_publication_preparation",publishAuthorized:false};
  }
}

const args=process.argv.slice(2);
if(args[0]==="--test"){
const p={topicId:"N",manuscriptRevision:"m1",researchRevision:"r2",provider:"test",model:"fixture",proposedRoute:"return_to_nextagora",findings:[]};
const human={authorityVerified:true,topicId:"N",manuscriptRevision:"m1",researchRevision:"r2",actorLogin:"author",route:"return_to_nextagora"};
const eq=(a,b)=>{if(a!==b)throw new Error(a+" != "+b);};
eq(plan(p,null).status,"await_human");
eq(plan(p,human).status,"hold_for_shareability");
eq(plan(p,human,{publicSummaryApproved:true,restrictedContent:true}).status,"hold_for_shareability");
eq(plan(p,human,{publicSummaryApproved:true}).status,"ready_for_nextagora_return");
eq(plan(p,{...human,route:"return_to_author"}).status,"ready_for_author_revision");
eq(plan(p,{...human,route:"prepare_publication"},{independentReviewComplete:true,reviewerLogin:"author",authorLogin:"author",requiredClearancesConfirmed:true}).status,"hold_for_independent_review_and_clearances");
const next=plan(p,{...human,route:"prepare_publication"},{independentReviewComplete:true,reviewerLogin:"other",authorLogin:"author",requiredClearancesConfirmed:true});
eq(next.status,"ready_for_publication_preparation");eq(next.publishAuthorized,false);
for(const d of [{...human,researchRevision:"old"},{...human,authorityVerified:false}]){let failed=false;try{plan(p,d)}catch{failed=true}eq(failed,true);}

console.log("Routing tests passed");
}else{
  if(!args[0])throw new Error("Usage: node ReviewRouting/route.mjs proposal.json [trusted-decision.json] [trusted-state.json]");
  const read=p=>p?JSON.parse(readFileSync(p,"utf8")):undefined;
  console.log(JSON.stringify(plan(read(args[0]),read(args[1]),read(args[2])),null,2));
}
