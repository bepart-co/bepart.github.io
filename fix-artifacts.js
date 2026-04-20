import fs from 'fs';
import path from 'path';

const files = [
  'src/components/Header.tsx',
  'src/components/PartnerCard.tsx',
  'src/components/EventCard.tsx',
  'src/components/PartnersView.tsx',
  'src/components/EventsView.tsx',
  'src/App.tsx'
];

const replacements = [
  { from: /hover:text-teal-500:text-teal-400/g, to: 'hover:text-teal-500' },
  { from: /hover:bg-gray-100:bg-slate-800/g, to: 'hover:bg-gray-100' },
  { from: /hover:bg-gray-50:bg-slate-800/g, to: 'hover:bg-gray-50' },
  { from: /hover:bg-white\/50:bg-slate-800\/50/g, to: 'hover:bg-white/50' },
  { from: /hover:text-gray-700:text-gray-200/g, to: 'hover:text-gray-700' },
  { from: /hover:bg-teal-100:bg-teal-900\/50/g, to: 'hover:bg-teal-100' },
  { from: /hover:text-cyan-500:text-cyan-400/g, to: 'hover:text-cyan-500' },
  { from: /hover:bg-cyan-100:bg-cyan-900\/50/g, to: 'hover:bg-cyan-100' },
  { from: /hover:text-teal-600:text-teal-400/g, to: 'hover:text-teal-600' },
  { from: /hover:text-cyan-600:text-cyan-400/g, to: 'hover:text-cyan-600' }
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  fs.writeFileSync(file, content);
});
