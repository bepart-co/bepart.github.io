import fs from 'fs';

const files = [
  'src/components/Header.tsx',
  'src/components/PartnerCard.tsx',
  'src/components/EventCard.tsx',
  'src/components/PartnersView.tsx',
  'src/components/EventsView.tsx',
  'src/App.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\s*dark:[a-zA-Z0-9\[\]\-\/]+/g, '');
  fs.writeFileSync(file, content);
});
