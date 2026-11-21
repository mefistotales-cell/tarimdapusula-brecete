/* B-Reçete matching boundary. No model output can grant eligibility.
 * Production inputs must be obtained and verified by an authenticated server.
 * Pilot data is deliberately segregated and never accepted in production mode.
 */
(function(root){
 'use strict';
 function assess(product, context, evidence, now=Date.now()) {
  const rejected=[];
  if(!context.crop || !context.pest) rejected.push('Bitki ve hedef organizma gerekli.');
  if(!evidence || evidence.source!=='BKU' || evidence.verified!==true || evidence.status!=='ACTIVE') rejected.push('Güncel BKÜ ruhsatı doğrulanmadı.');
  const checked=Date.parse(evidence?.checkedAt),until=Date.parse(evidence?.validUntil);
  if(!Number.isFinite(checked)||!Number.isFinite(until)||checked>now||until<=now) rejected.push('Kaynak doğrulaması eksik veya süresi dolmuş.');
  if(!evidence?.sourceUrl?.startsWith('https://bku.tarimorman.gov.tr/')||!evidence?.licenseId||!evidence?.sourceVersion) rejected.push('Kaynak ve ruhsat sürümü gerekli.');
  if(evidence?.productId!==product.id || evidence?.gtin!==product.gtin) rejected.push('Ruhsat ve stok ürünü eşleşmedi.');
  if(context.activeIngredient && product.activeIngredient!==context.activeIngredient) rejected.push('Etken madde eşleşmedi.');
  if(!product.formulation || !product.concentration) rejected.push('Formülasyon / konsantrasyon eksik.');
  const use=evidence?.uses?.find(u=>u.crop===context.crop&&(!context.pest||u.pest===context.pest));
  if(!use) rejected.push('Bitki ve hedef organizma için ruhsatlı kullanım bulunamadı.');
  const doseTamam=use && ((typeof use.doseText==='string' && use.doseText.trim().length>0) || (use.dose>0 && !!use.doseUnit));
  const phiTamam=use && (use.phiState==='eksik' ? false : use.phiState==='yok' ? true : use.phiState==='metin' ? typeof use.phiText==='string' && use.phiText.trim().length>0 : Number.isFinite(use.phiDays) && use.phiDays>=0);
  if(use && (!doseTamam || !phiTamam)) rejected.push('Doz veya hasat aralığı eksik.');
  if(!(product.availableUnits>0)) rejected.push('Kullanılabilir stok yok.');
  return Object.freeze({eligible:rejected.length===0,reasons:rejected,use:rejected.length?null:{...use},licenseId:evidence?.licenseId||null,sourceVersion:evidence?.sourceVersion||null,requiresAuthorizedReview:true});
 }
 root.TPBkuRules=Object.freeze({assess});
})(globalThis);
