const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')
http.createServer((req, res) => {
  const url = req.url.split('?')[0]
  if (!['/', '/index.html', '/bagan.jpg'].includes(url)) {
    res.writeHead(404).end()
    return
  }
  const jpg = url === '/bagan.jpg'
  res.setHeader('Content-Type', jpg ? 'image/jpeg' : 'text/html; charset=utf-8')
  res.end(fs.readFileSync(path.join(__dirname, jpg ? 'bagan.jpg' : 'index.html')))
}).listen(3000,'127.0.0.1',()=>console.log('Preview at http://localhost:3000'))
