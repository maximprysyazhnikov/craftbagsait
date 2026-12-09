import updates from './photo-update.json' with { type: 'json' };

// Only replace the original galleries. Admin-uploaded galleries take precedence.
export function updateApprovedPhotos(content) {
 const result=structuredClone(content);
 for(const update of updates) {
  const bag=result.bags.find(b=>b.id===update.id);
  if(!bag || JSON.stringify(bag.images)!==JSON.stringify(update.oldImages))continue;
  bag.images=[...update.images];
  for(const [lang,alts] of Object.entries(update.imageAlts))
   if(bag.translations[lang])bag.translations[lang].imageAlts=[...alts];
 }
 return result;
}
