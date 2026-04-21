const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');

// The matching looks for the URL without the query params
data = data.replace(/https:\/\/i0\.wp\.com\/images\.unsplash\.com\/(photo-[a-zA-Z0-9\-]+)/g,
  'https://i0.wp.com/images.unsplash.com/$1?w=800&q=80'
);

fs.writeFileSync('src/data.ts', data);
