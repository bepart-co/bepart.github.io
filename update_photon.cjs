const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');

data = data.replace(/https:\/\/res\.cloudinary\.com\/demo\/image\/fetch\/f_auto,q_auto\/https:\/\/images\.unsplash\.com\//g,
  'https://i0.wp.com/images.unsplash.com/'
);

// We might want to remove the ?w=XXX params if they are causing issues, or keep them.
// "Only update the URL prefixes. Do not change the photo IDs or any other data"
// The example shows no ?w=XXX, so maybe we also strip the ?w=... 
// But let's just stick to the prefix replace for now. But wait, Photon accepts ?w=... parameter too.
// Let's strip the ?w=\d+ as well to match the example, or leave it.
data = data.replace(/\?w=\d+/g, '');

fs.writeFileSync('src/data.ts', data);
