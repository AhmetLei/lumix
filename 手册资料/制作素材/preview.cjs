const sharp=require("sharp"),cp=require("child_process"),fs=require('fs');
let [file,...nums]=process.argv.slice(2),imgs=[],w=158,h=224;
(async()=>{for(let [i,n] of nums.entries()){let buf=cp.execFileSync("pdftoppm",["-singlefile","-f",n,"-scale-to","220","-png",file+".pdf"]);imgs.push({input:buf,left:i%6*w,top:Math.floor(i/6)*h});}
await sharp({create:{width:6*w,height:Math.ceil(nums.length/6)*h,channels:3,background:"#ddd"}}).composite(imgs).png().toFile(file+"prev.png")})();
