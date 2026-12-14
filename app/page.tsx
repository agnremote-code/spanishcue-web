import { headers } from 'next/headers';
import Library from './Library';
import SiteSchema from './growth/SiteSchema';
import MaterialEleHomeLinks from './material-ele/HomeLinks';
import { isImmersiveWorld, recursoPathForLesson, recursoSlugForLesson } from './resource-seo';
import { catalogLessons as lessons } from './conversation-families/catalog';
import { fullAccessFromHeaders, isFreeLesson, localLessonPath, ownerFromHeaders, signedInFromHeaders } from './access-policy';
export const dynamic = 'force-dynamic';
export default async function Home({searchParams}: {searchParams:Promise<{vista?:string}>}) {
  const h=await headers();
  const owner=ownerFromHeaders(h);
  const signedIn=signedInFromHeaders(h);
  const preview=(await searchParams).vista==='profesor';
  const fullAccess=fullAccessFromHeaders(h)&&!preview;
  const catalog=lessons.filter(l=>fullAccess||!l.path?.startsWith('http')).map(l=>{
    // Only authorized, inline lessons need their teaching content in the browser.
    const inline=(fullAccess||isFreeLesson(l.id))&&!l.path&&!l.special;
    return {news:l.news,id:l.id,title:l.title,familyId:l.familyId,previewByLevel:l.previewByLevel,legacyLessonIds:l.legacyLessonIds,searchAliases:l.searchAliases,countrySequence:l.countrySequence,subtitle:l.subtitle,level:l.level,levels:l.levels,displayLevel:l.displayLevel,category:l.category,grammarTopic:l.grammarTopic,conversationMode:l.conversationMode,countryCollection:l.countryCollection,world3d:isImmersiveWorld(l),verbalSystem:l.verbalSystem,verbalMood:l.verbalMood,temporalPlane:l.temporalPlane,productiveStatus:l.productiveStatus,duration:l.duration,tag:l.tag,image:l.image,path:l.path,special:l.special,href:localLessonPath(l) || '/',free:isFreeLesson(l.id),recursoHref:fullAccess||signedIn||isFreeLesson(l.id)||!recursoSlugForLesson(l)?undefined:recursoPathForLesson(l),curriculumOrder:l.curriculumOrder,curriculumSequence:l.curriculumSequence,routeOrder:l.routeOrder,routeSequence:l.routeSequence,
      goals:inline?l.goals:[],warmup:inline?l.warmup:'',explanation:inline?l.explanation:'',practice:inline?l.practice:[],speaking:inline?l.speaking:[],homework:inline?l.homework:''};
  });
  return <><meta name="business-profile-verification" content="00o0uE-sYYpVHYiJq-jdKfmUYapOOBDweoc2Z2HmsjE" /><SiteSchema /><Library lessons={catalog} owner={owner} signedIn={signedIn} fullAccess={fullAccess} materialEle={fullAccess?null:<MaterialEleHomeLinks />} /></>;
}
