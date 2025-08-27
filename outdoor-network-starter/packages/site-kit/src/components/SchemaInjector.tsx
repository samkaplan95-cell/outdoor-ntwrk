import React from 'react';

export default function SchemaInjector({json}:{json:unknown}){
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(json)}} />
  );
}
