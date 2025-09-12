import React, { useEffect, useState } from 'react';
import MemoryGame from '../Games/MemoryGame';
import BreathingExercise from '../Games/BreathingExercise';
import ReactionTimer from '../Games/ReactionTimer';
import GratitudeJournal from '../Exercises/GratitudeJournal';
import { motion, useAnimation } from 'framer-motion';

export default function ResultsPage(){
  const raw = localStorage.getItem('eqResult');
  const [result, setResult] = useState<any>(null);
  const controls = useAnimation();
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(()=>{
    if(raw) {
      const r = JSON.parse(raw);
      setResult(r);
      // animate counter
      let start = 0;
      const end = r.score || 0;
      const dur = 800;
      const step = Math.max(1, Math.round(end/20));
      const iv = setInterval(()=>{
        start += step;
        if(start >= end){ setDisplayScore(end); clearInterval(iv); } else setDisplayScore(start);
      }, dur/20);
    }
  },[raw]);

  if(!result) return <div className="card">No EQ result found. Please take the test.</div>;
  const pct = Math.round(result.pct);
  const cat = result.category || scoreToCategory(pct);

  return (
    <div className="space-y-6">
      <motion.div initial={{ scale:0.96, opacity:0 }} animate={{ scale:1, opacity:1 }} className="card text-center">
        <div className="text-sm text-gray-500">Your EQ Score</div>
        <div className="text-5xl font-bold my-2">{displayScore}</div>
        <div className="inline-block px-3 py-1 rounded-full" style={{ background: categoryColor(cat), color:'white' }}>{cat}</div>
        <div className="mt-3 text-sm text-gray-600">{pct}%</div>
      </motion.div>

      <div className="card">
        <h3 className="text-lg font-semibold">Recommended</h3>
        <p className="text-sm text-gray-500">Activities tailored to your EQ level</p>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {renderByCategory(cat)}
        </div>
      </div>
    </div>
  );
}

function scoreToCategory(pct:number){
  if(pct>=80) return 'High';
  if(pct>=60) return 'Above Average';
  if(pct>=40) return 'Average';
  return 'Needs Improvement';
}

function categoryColor(cat:string){
  if(cat==='High') return '#059669'; // green
  if(cat==='Above Average') return '#f59e0b'; // amber
  if(cat==='Average') return '#3b82f6'; // blue
  return '#ef4444'; // red
}

function renderByCategory(cat:string){
  if(cat==='High') return (<><MemoryGame /><div className="card"><h4 className="font-semibold">Leadership Challenge</h4><p className="text-sm text-gray-600">Lead a 30-min peer reflection session.</p></div></>);
  if(cat==='Above Average') return (<><ReactionTimer /><BreathingExercise /></>);
  if(cat==='Average') return (<><BreathingExercise /><GratitudeJournal /></>);
  return (<><BreathingExercise /><GratitudeJournal /></>);
}
