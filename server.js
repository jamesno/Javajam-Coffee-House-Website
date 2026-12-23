// Optional loopback-only demonstration receiver. No dependencies.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const host='127.0.0.1:4173'
const types={'html':'text/html','css':'text/css','js':'text/javascript','webp':'image/webp'}
const files=['index.html','home.html','music.html','jobs.html','menu.html','javajam.css','app.js','model.js','hills.webp','menu.webp']
http.createServer(async(req,res)=>{
 const reply=(status,text='')=>{res.writeHead(status);res.end(text)}
 res.setHeader('X-Frame-Options','DENY')
 res.setHeader('Cache-Control','no-store')
 if(req.headers.host!==host)return reply(403)
 const file=req.url==='/'?'index.html':req.url.slice(1)
 try{
  if(req.method==='GET'&&files.includes(file)){
   res.setHeader('Content-Type',types[file.split('.').pop()])
   return reply(200,fs.readFileSync(path.join(__dirname,file)))
  }
  if(req.url==='/mode')return reply(200,'javajam-local')
  if(req.url!=='/applications'||req.method!=='POST')return reply(404)
  if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return reply(403)
  let body=''
  req.setEncoding('utf8')
  for await(const chunk of req){body+=chunk;if(body.length>10000)return reply(413)}
  const {name,email,experience}=JSON.parse(body)
  if([name,email,experience].some((v,i)=>typeof v!=='string'||!v.trim()||v.length>[80,200,1500][i])||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email)||email.split('@').length!==2)return reply(400)
  const dir=path.join(require('node:os').homedir(),'.javajam-demo')
  fs.mkdirSync(dir,{recursive:true,mode:0o700})
  fs.appendFileSync(path.join(dir,'applications.jsonl'),JSON.stringify({name,email,experience})+'\n',{mode:0o600})
  reply(201)
 }catch(e){reply(e instanceof SyntaxError?400:500)}
}).listen(4173,'127.0.0.1',()=>console.log('http://'+host))
