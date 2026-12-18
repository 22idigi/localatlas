"use client";
import { useRef, useState } from "react";

type Check = {question: string; detail: string; action: string};
const labels = [["yes","Yes"],["no","No"],["unknown","Not sure"]] as const;
type Answer = typeof labels[number][0];

export function Assessment({items}: {items: Check[]}) {
  const [answers,setAnswers] = useState<Partial<Record<number,Answer>>>({});
  const [result,setResult] = useState(false);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const complete = Object.keys(answers).length === items.length;
  const actions = items.filter((_,i) => answers[i] !== "yes");
  return <form onSubmit={(e) => {e.preventDefault(); if(complete){setResult(true); requestAnimationFrame(() => resultRef.current?.focus());}}} className="space-y-4">
    {items.map((item,i) => <fieldset key={item.question} className="rounded-xl border border-slate-200 p-4 sm:p-5"><legend className="px-2 text-base font-semibold leading-6">{i+1}. {item.question}</legend><p id={`detail-${i}`} className="mb-3 text-sm leading-6 text-slate-700">{item.detail}</p><div className="flex flex-wrap gap-2">{labels.map(([value,label]) => <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm hover:border-blue-600 has-[:checked]:border-blue-700 has-[:checked]:bg-blue-50"><input className="h-4 w-4 accent-blue-700" type="radio" name={`answer-${i}`} value={value} required aria-describedby={`detail-${i}`} checked={answers[i]===value} onChange={() => {setAnswers({...answers,[i]:value});setResult(false);}} />{label}</label>)}</div></fieldset>)}
    <div className="flex flex-wrap items-center gap-3"><button type="submit" className="min-h-11 rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800">Show my next steps</button><button type="button" onClick={() => {setAnswers({});setResult(false);}} className="min-h-11 rounded-lg px-3 py-2 text-sm font-semibold text-blue-800 underline underline-offset-4">Clear answers</button><span className="text-sm text-slate-600">{Object.keys(answers).length} of {items.length} answered</span></div>
    {result && <section aria-labelledby="assessment-result" className="rounded-xl border border-blue-200 bg-blue-50 p-5"><h2 id="assessment-result" ref={resultRef} tabIndex={-1} className="text-xl font-semibold">Your next steps</h2><p className="mt-2 text-sm leading-6 text-slate-700">{items.length-actions.length} of {items.length} practices marked as in place. This is a self-assessment, not a scan or assurance rating.</p>{actions.length ? <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7 text-slate-800">{actions.map(({action}) => <li key={action}>{action}</li>)}</ol> : <p className="mt-3 leading-7 text-slate-800">Set a date to review these practices again. Check the evidence with your team before relying on an answer.</p>}</section>}
  </form>;
}
