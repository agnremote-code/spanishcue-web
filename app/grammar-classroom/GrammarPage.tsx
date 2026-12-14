import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {notFound} from 'next/navigation';
import Classroom from './Classroom';
import {coursePosition} from './curriculum';
import LiveClassroom from './live/LiveClassroom';
import {freeWallCut} from './live/free-wall';
import {getLiveLessonInfo,loadLiveLesson} from './live/registry';
import {withoutPdf} from './live/without-pdf';
import type {VisualKey} from './live/types';
import Observatory from './observatory/Observatory';
import ArticleClassroom from './studio/ArticleClassroom';
import AdjectiveScene from './studio/AdjectiveScene';
import ArticleScene from './studio/ArticleScene';
import NounScene from './studio/NounScene';
import {getClassroomLesson} from './lessons';
import {isFreeLesson} from '../access-policy';
import {headers} from 'next/headers';
import {ownedLessonFromHeaders} from '../lesson-sale';
import {lessonPurchasable} from '../lesson-packs';

/** The class this visitor bought (alone or in its pack); null outside a request (static render, tests). */
async function ownedLessonInRequest(){try{return ownedLessonFromHeaders(await headers());}catch(error){if(String((error as Error)?.message).includes("outside a request scope"))return null;throw error;}}
import {lessons as catalogLessons} from '../lesson-catalog';
import {SITE_NAME,SITE_ORIGIN} from '../seo';
import {serializeJsonLd} from '../growth/schema';

export type GrammarPageProps={searchParams:Promise<Record<string,string|string[]|undefined>>};
/** Catalog facts for a FREE grammar class, the only grammar pages that are
 *  search landing pages. PRO classes keep the neutral metadata below. */
export function freeGrammarClass(id:number){
  if(!isFreeLesson(id))return undefined;
  const entry=catalogLessons.find(l=>l.id===id&&l.category==='Gramática');
  return entry?.path?entry:undefined;
}
const clip=(text:string,max:number)=>text.length<=max?text:`${text.slice(0,max-1).replace(/[\s,;:.]+\S*$/,'')}…`;
export function grammarPageMetadata(id:number):Metadata{
  const lesson=getClassroomLesson(id)??getLiveLessonInfo(id);
  if(!lesson)return {};
  const free=freeGrammarClass(id);
  if(free){
    const lead=`Clase gratis de español ${free.level}, lista para proyectar, con teoría y práctica: `;
    const subtitle=free.subtitle.charAt(0).toLowerCase()+free.subtitle.slice(1);
    return {title:`${lesson.title} · clase gratis ${free.level} | SPANISHCUE`,description:`${lead}${clip(subtitle,160-lead.length)}`};
  }
  return {title:`${lesson.title} · ${lesson.level} | SPANISHCUE`,description:`Clase guiada de 60 minutos: lectura, audio, explicación, conversación y escritura. ${lesson.title}.`};
}
/** LearningResource + BreadcrumbList for free classes: only facts the catalog states. */
function FreeClassSchema({id}:{id:number}){
  const free=freeGrammarClass(id);if(!free)return null;
  const url=`${SITE_ORIGIN}${free.path}`;
  const data=[{'@context':'https://schema.org','@type':'LearningResource',name:free.title,description:free.subtitle,url,inLanguage:'es',educationalLevel:`MCER ${free.level}`,learningResourceType:'Clase interactiva',isAccessibleForFree:true,teaches:free.goals.length?free.goals:undefined,timeRequired:'PT60M',audience:{'@type':'EducationalAudience',educationalRole:'teacher'},provider:{'@type':'Organization','@id':`${SITE_ORIGIN}/#organization`,name:SITE_NAME,url:SITE_ORIGIN}},
    {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:SITE_NAME,item:`${SITE_ORIGIN}/`},{'@type':'ListItem',position:2,name:'Material ELE',item:`${SITE_ORIGIN}/material-ele`},{'@type':'ListItem',position:3,name:free.title,item:url}]}];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(data)}}/>;
}
/** Interactive studio scenes kept inside the live class. Passed from the server so they stay out of the shared live-class chunk. */
const liveScenes:Record<number,Partial<Record<VisualKey,ReactNode>>>={40:{'noun-workbench':<NounScene/>},41:{'adjective-workbench':<AdjectiveScene/>},42:{'article-gallery':<ArticleScene/>}};
export default async function GrammarPage({id,reference=false,children}:{id:number;reference?:boolean;children?:ReactNode}){
  // A class bought alone (app/lesson-sale.ts) offers its PDF; the Worker sets this header only for the buyer.
  // Only sale-batch classes (all PRO, rendered per request) read headers; free pages stay static.
  const ownedPdf=lessonPurchasable(id)&&await ownedLessonInRequest()===id?<a href={`/api/billing/lesson/pdf?id=${id}`} target="_blank" rel="noopener" style={{position:'fixed',right:14,bottom:14,zIndex:40,padding:'9px 14px',borderRadius:999,background:'#041327',color:'#fff',font:'700 13px/1 system-ui,sans-serif',textDecoration:'none',boxShadow:'0 6px 18px #0004'}}>Descargar PDF</a>:null;
  const lesson=getClassroomLesson(id);
  // Live-only classes (239 onwards) carry everything in their live lesson: no legacy classroom context.
  const full=await loadLiveLesson(id);
  // The topic PDF button shows once the class's sheet (vocabulary + English) is written.
  const pdfReady=Boolean(full?.pdf);
  const loaded=withoutPdf(full);
  // A free class opens up to 60 %: the rest never reaches this page (owner plan 2026-12-01, phase 3).
  const cut=loaded&&isFreeLesson(id)?freeWallCut(loaded):undefined;
  const live=cut?cut.lesson:loaded;const freeWall=cut?.wall;
  if(!lesson){if(!live)notFound();return <><FreeClassSchema id={id}/>{ownedPdf}<LiveClassroom lesson={live} course={coursePosition(id)} freeWall={freeWall} pdf={pdfReady}/></>;}
  if(reference&&children)return <><div className="gc-reference"><a href={lesson.originalPath}>← Volver a la clase guiada de 60 minutos</a><p>Banco de consulta anterior. Contiene actividades adicionales y extensiones fuera del recorrido de hoy.</p></div>{children}</>;
  return <><FreeClassSchema id={id}/>{ownedPdf}{live?<LiveClassroom lesson={live} scenes={liveScenes[id]} course={coursePosition(id)} freeWall={freeWall} pdf={pdfReady}/>:id===42?<ArticleClassroom lesson={lesson}/>:id===43?<Observatory lesson={lesson}/>:<Classroom key={id} lesson={lesson}/>}{children&&<details className="gc-reference"><summary>Material de consulta y ampliación</summary><p>El banco original conserva explicaciones y ejercicios adicionales. Su duración y alcance corresponden al material de referencia, fuera de esta clase de 60 minutos.</p><a href={`${lesson.originalPath}?reference=1`}>Abrir banco de referencia →</a></details>}</>;
}
