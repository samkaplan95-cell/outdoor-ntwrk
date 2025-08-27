import React from 'react';

export default function ProsCons({pros=[], cons=[]}:{pros?:string[]; cons?:string[]}){
  return (
    <div className="grid gap-4 md:grid-cols-2 my-6">
      <div>
        <h3>Pros</h3>
        <ul>{pros.map((p,i)=><li key={i}>• {p}</li>)}</ul>
      </div>
      <div>
        <h3>Cons</h3>
        <ul>{cons.map((c,i)=><li key={i}>• {c}</li>)}</ul>
      </div>
    </div>
  );
}
