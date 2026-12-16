"use client";
import {useState} from "react";
const questions=[
 {q:"Pourquoi exporter toutes les pistes depuis le même point de départ ?",a:["Pour normaliser leur volume","Pour conserver leur alignement","Pour supprimer les silences"],correct:1,why:"Un départ commun conserve les positions temporelles, même lorsque chaque instrument commence à un moment différent."},
 {q:"Une voix sature avant d’entrer dans le logiciel. Que faire ?",a:["Baisser le gain d’entrée et refaire la prise","Ajouter un limiteur après l’enregistrement","Monter le niveau du casque"],correct:0,why:"Une saturation à la conversion ne disparaît pas en baissant le niveau numérique après coup. Il faut préserver une marge à la captation."},
 {q:"Comment comparer deux traitements de mixage ?",a:["Garder systématiquement le plus fort","Comparer uniquement la forme d’onde","Rapprocher leurs niveaux perçus puis écouter"],correct:2,why:"Un écart de niveau peut donner une impression trompeuse de qualité. Une comparaison à niveau comparable aide à juger le timbre et la dynamique."}
];
export default function MixLesson(){
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const score=questions.filter((q,i)=>answers[i]===q.correct).length;
 return <section className="content-section" aria-labelledby="mix-lab"><p className="eyebrow">TaLP / PRACTICE LAB · 01</p><h2 id="mix-lab">Avant le mix : les réflexes essentiels.</h2><p>Mini-leçon gratuite. Trois situations concrètes pour préparer une session propre.</p>{questions.map((q,i)=><fieldset key={i} style={{marginBlock:"1rem",padding:"1rem",border:"1px solid currentColor"}}><legend>{i+1}. {q.q}</legend>{q.a.map((a,j)=><label key={j} style={{display:"block",padding:".4rem"}}><input type="radio" name={"mix-"+i} checked={answers[i]===j} onChange={()=>setAnswers(prev=>({...prev,[i]:j}))}/> {a}</label>)}{answers[i]!==undefined&&<p role="status"><strong>{answers[i]===q.correct?"Correct.":"À revoir."}</strong> {q.why}</p>}</fieldset>)}<p aria-live="polite">{Object.keys(answers).length} / {questions.length} réponses · {score} bonnes réponses.</p><button className="button button--ink" type="button" onClick={()=>setAnswers({})}>Recommencer</button></section>
}
