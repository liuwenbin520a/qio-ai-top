const https = require('https');
https.get('https://qio-ai.top', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // 提取关键 meta 标签
    const og = data.match(/<meta[^>]+property="og:[^"]*"[^>]*>/g) || [];
    const tw = data.match(/<meta[^>]+name="twitter:[^"]*"[^>]*>/g) || [];
    const desc = data.match(/<meta[^>]+name="description"[^>]*>/g) || [];
    const canon = data.match(/<link[^>]+rel="canonical"[^>]*>/g) || [];
    const title = data.match(/<title>[^<]*<\/title>/g) || [];
    
    console.log('=== TITLE ===');
    console.log(title.join('\n'));
    console.log('\n=== DESCRIPTION ===');
    console.log(desc.join('\n'));
    console.log('\n=== CANONICAL ===');
    console.log(canon.join('\n'));
    console.log('\n=== OPEN GRAPH ===');
    og.slice(0, 5).forEach(t => console.log(t));
    console.log('\n=== TWITTER CARD ===');
    tw.forEach(t => console.log(t));
  });
}).on('error', e => console.error(e.message));
