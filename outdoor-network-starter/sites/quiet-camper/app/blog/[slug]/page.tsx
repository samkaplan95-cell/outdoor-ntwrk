import fs from 'fs';
import path from 'path';
import { MDXRemote } from 'next-mdx-remote/rsc';

export const dynamic = 'force-static';

export default function Post({ params }:{params:{slug:string}}){
  const file = path.join(process.cwd(), 'content', 'blog', `${params.slug}.mdx`);
  if(!fs.existsSync(file)) return <div>Not found.</div>;
  const source = fs.readFileSync(file, 'utf-8');
  return (
    <article className="prose max-w-none">
      {/* Simple MDX render (RSC) */}
      {/* @ts-expect-error Async Server Component */}
      <MDXRemote source={source} />
    </article>
  );
}
