"use client";

import { useEffect, useMemo, useState } from "react";
import { questions } from "@/lib/questions";
import { createClient } from "@supabase/supabase-js";

type Score = { name: string; score: number; date: string };

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

export default function Home() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [board, setBoard] = useState<Score[]>([]);
  const [tab, setTab] = useState<"quiz"|"leaderboard">("quiz");
  const [saved, setSaved] = useState(false);

  const todayQuestions = useMemo(() => {
    // Rotate the order daily so the quiz is not always presented in the same sequence.
    const offset = new Date().getDate() % questions.length;
    return [...questions.slice(offset), ...questions.slice(0, offset)];
  }, []);

  useEffect(() => {
    const local = localStorage.getItem("wfq-leaderboard");
    if (local) setBoard(JSON.parse(local));
    if (supabase) {
      supabase.from("quiz_scores").select("player_name, score, played_on")
        .eq("played_on", todayKey()).order("score", { ascending: false }).limit(20)
        .then(({ data }) => {
          if (data) setBoard(data.map((r: any) => ({ name: r.player_name, score: r.score, date: r.played_on })));
        });
    }
  }, []);

  const current = todayQuestions[index];

  function answer(n: number) {
    if (choice !== null) return;
    setChoice(n);
    if (n === current.answer) setScore(s => s + 10);
  }

  function next() {
    if (index === todayQuestions.length - 1) setFinished(true);
    else { setIndex(i => i + 1); setChoice(null); }
  }

  async function submitScore() {
    if (saved || !name.trim()) return;
    const entry = { name: name.trim().slice(0, 18), score, date: todayKey() };
    const nextBoard = [...board, entry].sort((a,b) => b.score-a.score).slice(0,20);
    setBoard(nextBoard);
    localStorage.setItem("wfq-leaderboard", JSON.stringify(nextBoard));
    if (supabase) {
      const { error } = await supabase.from("quiz_scores").insert({
        player_name: entry.name, score: entry.score, played_on: entry.date
      });
      if (error) alert("Your score is saved on this device, but the online leaderboard could not be updated yet.");
    }
    setSaved(true);
  }

  function restart() {
    setStarted(false); setIndex(0); setChoice(null); setScore(0); setFinished(false); setSaved(false);
  }

  return (
    <main>
      <header className="topbar"><div className="brand-mark">WF</div><div><strong>THE WEEKLY</strong><b>FURLONG QUIZ</b></div><button className="nav-button" onClick={() => setTab(tab === "quiz" ? "leaderboard" : "quiz")}>{tab === "quiz" ? "Leaderboard" : "Play quiz"}</button></header>
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">A FREE QUIZ FOR RACING FANS</p><h1>One quiz.<br/><em>Every racing fan.</em></h1><p className="tagline">How far will you go?</p><p className="intro">Test your knowledge of British horse racing — from legendary champions and famous courses to the latest racing action.</p></div>
        <div className="horse-art" role="img" aria-label="Horse racing illustration"><span>🏇</span><small>BRITISH RACING • EST. FOR FUN</small></div>
      </section>

      {tab === "leaderboard" ? <section className="panel"><p className="eyebrow">TODAY'S TOP SCORES</p><h2>Leaderboard</h2><p className="muted">The best scores from today's quiz.</p>{board.length ? <ol className="leaderboard">{board.map((r,i)=><li key={`${r.name}-${i}`}><span className="rank">{i+1}</span><strong>{r.name}</strong><b>{r.score}/100</b></li>)}</ol> : <p className="empty">No scores yet today. Be the first on the board!</p>}<button className="primary" onClick={() => setTab("quiz")}>Back to quiz</button></section> :
      <section className="panel">
        {!started ? <><p className="eyebrow">YOUR DAILY CHALLENGE</p><h2>Ready to take your place?</h2><p className="muted">10 questions. 100 points. A mix of easy, tricky and expert racing knowledge.</p><label className="field-label" htmlFor="player">Choose a player name</label><input id="player" maxLength={18} value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Racing Legend"/><button className="primary" disabled={!name.trim()} onClick={()=>setStarted(true)}>Let's play</button><p className="small">No account. No profile. No entry fee. Just racing fun.</p></> :
        !finished ? <><div className="quiz-meta"><span>QUESTION {index+1} OF {todayQuestions.length}</span><span>{current.difficulty.toUpperCase()}</span></div><div className="progress"><i style={{width:`${(index/todayQuestions.length)*100}%`}}/></div><h2>{current.question}</h2><div className="answers">{current.options.map((opt,i)=><button key={opt} className={`answer ${choice===i?"selected":""} ${choice!==null && i===current.answer?"correct":""} ${choice===i && i!==current.answer?"wrong":""}`} onClick={()=>answer(i)} disabled={choice!==null}><span>{String.fromCharCode(65+i)}</span>{opt}</button>)}</div>{choice!==null && <div className="feedback"><strong>{choice===current.answer?"Well done! That's right.":"Not quite!"}</strong><p>{current.explanation}</p><button className="primary" onClick={next}>{index===todayQuestions.length-1?"See my score":"Next question"}</button></div>}<p className="small score-live">Your score: {score}/100</p></> :
        <><p className="eyebrow">CHALLENGE COMPLETE</p><h2>{score>=80?"A cracking performance!":score>=50?"A respectable round!":"There's always the next race!"}</h2><div className="big-score">{score}<small>/100</small></div><p className="muted">Thanks for playing, {name}.</p>{!saved ? <button className="primary" onClick={submitScore}>Save my score to the leaderboard</button> : <p className="success">Your score has been submitted. Good luck on the leaderboard!</p>}<button className="secondary" onClick={restart}>Play again</button></>}
      </section>}
      <footer><span>THE WEEKLY FURLONG QUIZ</span><span>FREE TO PLAY • MADE FOR RACING FANS</span></footer>
    </main>
  );
}
