import Image from './ResponsiveImage';
import {levels,educationSystem,courseEnglish,activities,tracks} from '@/content/education-system';
import type {Locale} from '@/content/site';
export function EducationSystem({locale,compact=false}:{locale:Locale;compact?:boolean}){
 const t=educationSystem[locale];
 const medalBounds=[[35,42,355,350],[41,40,348,343],[36,32,366,365],[41,16,367,368],[24,22,385,381]];
 return <section className={`wrap level-system${compact?' level-system-compact':''}`} aria-labelledby="level-system-title">
 <div className="section-heading"><p className="eyebrow">IPIB EDUCATION & CERTIFICATION</p><h2 id="level-system-title">{t.title}</h2>{(compact||locale!=='kr')&&<p className="lead">{t.intro}</p>}</div>
 <ol className="level-list">{levels.map((l,i)=><li key={l.level}>
 <span className="medal-frame"><span className="medal-art"><Image src={`/assets/ipib-level-${l.level}.png`} alt={`IPIB Level ${l.level} — ${locale==='kr'?courseEnglish[i]:l.english}`} width={426} height={426} style={{width:`${426/medalBounds[i][2]*100}%`,height:`${426/medalBounds[i][3]*100}%`,left:`${-medalBounds[i][0]/medalBounds[i][2]*100}%`,top:`${-medalBounds[i][1]/medalBounds[i][3]*100}%`}}/>{locale==="kr"&&<MedalCaption index={i} bounds={medalBounds[i]}/>}</span></span>
 <div className="level-copy"><p className="eyebrow">LEVEL {locale==="kr"?"0":""}{l.level} {locale!=="kr"&&<span className="level-code">IPIB {l.code}</span>}</p><h3>{t.names[i]}</h3><p className="level-english" lang="en">{locale==='kr'?courseEnglish[i]:l.english}</p>{!compact&&<p>{t.descriptions[i]}</p>}
 {locale==='kr' && !compact && (i===2 ?
 <div className="ipib-options"><strong>전문 분야 선택 (택 1)</strong>
 {tracks.map(track=><article key={track.title}>
 <h4>{track.title}</h4><p>{track.description}</p>
 <Activities items={track.items}/></article>)}</div>
 : <Activities items={activities[i]}/>)}
 {!compact&&i===2&&<p className="level-prerequisite">{t.prerequisite}</p>}</div>
 {!compact&&<p className="level-audience">{i<3?t.both:t.company}</p>}
 </li>)}</ol>
 {!compact&&<div className="level-membership"><h3>{t.membership}</h3><dl><div><dt>{t.personal}</dt><dd>{t.range1}</dd></div><div><dt>{t.corporate}</dt><dd>{t.range2}</dd></div></dl><p>{t.conditions}</p><p>{t.note}</p></div>}
 
 </section>;
}

function Activities({items}:{items:string[]}) {
 return <div className="ipib-activities"><strong>창업 및 활동 분야</strong>
 <ul>{items.map(item=><li key={item}>{item}</li>)}</ul></div>
}

type Caption = [number,number,number,number,string,string,string,string,[string,number][]];
// Coordinates in the 426px original artwork. Keep the engraved rim and divider clear.
const captions: (Caption)[] = [
 [211,218,111,274,'#faecd6','#f5e5c7','#e2c7a2','#69401b',[['PERSONAL COLOR',290],['SPECIALIST',308]]],
 [215,214,108,266,'#fac9bb','#fac8ba','#efad9b','#714528',[['FASHION STYLE',282],['SPECIALIST',300]]],
 [219,215,113,274,'#39471e','#283410','#232e0c','#eedba9',[['IMAGE MAKING',290],['SPECIALIST',308]]],
 [224,200,115,259,'#053350','#042135','#001d30','#eedba9',[['CERTIFIED',273],['EDUCATOR',291]]],
 [216,211,116,274,'#501d49','#390f33','#300b29','#eedba9',[['MASTER /',285],['CERTIFIED',299],['EXAMINER',313]]]
];
function MedalCaption({index,bounds}:{index:number;bounds:number[]}) {
 const id=index;
 const spec=captions[index];
 if(!spec) return null;
 const [x,y,r,top,left,mid,right,ink,lines]=spec;
 const half=Math.sqrt(r*r-(top-y)**2);
 return <svg aria-hidden="true" viewBox={bounds.join(' ')} preserveAspectRatio="none" style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none'}}>
  <defs><linearGradient id={'medal-'+id}>
   <stop stopColor={left}/><stop offset=".5" stopColor={mid}/><stop offset="1" stopColor={right}/>
  </linearGradient></defs>
  <path d={`M${x-half} ${top} H${x+half} A${r} ${r} 0 0 1 ${x-half} ${top}Z`} fill={`url(#medal-${id})`}/>
  {lines.map(([label,baseline])=><text key={label} transform={`translate(${x} ${baseline}) scale(${bounds[2]/360} ${bounds[3]/360})`} textAnchor="middle"  fill={ink} style={{fontFamily:'Arial,sans-serif',fontWeight:400,fontSize:12.5,letterSpacing:1.2,stroke:ink,strokeWidth:0.42}}>{label}</text>)}
 </svg>;
}
