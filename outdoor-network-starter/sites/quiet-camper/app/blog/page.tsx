import fs from 'fs';
import path from 'path';

export const dynamic = 'force-static';

export default function BlogIndex(){
  const dir = path.join(process.cwd(), 'content', 'blog');
  const files = fs.readdirSync(dir).filter(f=>f.endsWith('.mdx'));
  return (
    <div>
      <h1>Blog</h1>
      <ul className="list-disc ml-6">
        {files.map(f=>{
          const slug = f.replace(/\.mdx$/, '');
          return <li key={slug}><a href={`/blog/${slug}`}>{slug}</a></li>
        })}
      </ul>
    </div>
  );
}
