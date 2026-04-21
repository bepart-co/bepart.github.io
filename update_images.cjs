const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');

data = data.replace(/https:\/\/images\.unsplash\.com\/(photo-[a-zA-Z0-9\-]+)\?auto=format&fit=crop&q=80&w=(\d+)/g,
  'https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto/https://images.unsplash.com/$1?w=$2'
);

fs.writeFileSync('src/data.ts', data);
