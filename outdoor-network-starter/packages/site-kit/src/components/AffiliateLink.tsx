import React from 'react';

type Props = React.PropsWithChildren<{url:string; store?:string; product?:string; sku?:string;}>;

export default function AffiliateLink({url, store, product, sku, children}:Props){
  const href = url;
  return (
    <a href={href} rel="sponsored noopener" target="_blank" data-store={store} data-product={product} data-sku={sku}>
      {children}
    </a>
  );
}
