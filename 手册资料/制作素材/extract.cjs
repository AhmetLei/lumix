const cp=require("child_process"),fs=require("fs"),sharp=require('sharp');
const boxes={31:[39,89,76,44],33:[39,58,76,48],104:[46,110,30,21],105:[46,138,30,23],174:[40,100,30,22],195:[46,133,30,21],196:[46,73,30,22],199:[40,86,30,19],233:[40,92,30,22],248:[46,73,30,22],251:[44,82,31,22],260:[46,68,30,23],281:[40,107,30,23],327:[46,120,30,20],377:[40,87,30,22],612:[40,80,30,21]};
(async()=>{let tiles=[];for(let [n,[x,y,w,h]] of Object.entries(boxes)){
let k=w>50?18:32;
let buf=cp.execFileSync("pdftoppm",["-singlefile","-f",n,"-scale-to",220*k,"-x",x*k,"-y",y*k,"-W",w*k,"-H",h*k,"-png","s5.pdf"],{maxBuffer:6000000});
await sharp(buf).webp({quality:91}).toFile(n+".webp");let i=tiles.length;
tiles.push({input:await sharp(buf).resize(214,150,{fit:'contain',background:'#ddd'}).png().toBuffer(),left:i%4*216,top:Math.floor(i/4)*152})
}await sharp({create:{width:864,height:608,channels:3,background:'#ddd'}}).composite(tiles).png().toFile('check.png')})();

