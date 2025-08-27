import React, { useEffect, useRef } from 'react';

export default function AdSlot({id}:{id:string}){
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    // Placeholder: integrate your ad network here.
  },[]);
  return <div id={id} ref={ref} style={{minHeight:120}} />;
}
