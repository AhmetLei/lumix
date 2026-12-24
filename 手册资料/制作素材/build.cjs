const fs=require('fs'),sharp=require('sharp');
(async()=>{
let h=fs.readFileSync('start.txt','utf8');
let pics={
31:'机顶按键|① 驱动拨盘　② 热靴　④ 前拨盘　⑤ 快门<br>⑥ 白平衡　⑦ ISO　⑧ 曝光补偿<br>⑫ 后拨盘　⑬ 电源　⑭ 模式拨盘',
33:'机背按键|⑯ 回放　⑱ AF 模式键　⑲ 对焦拨杆<br>⑳ AF ON　㉑ 摇杆　㉒ Q 快速菜单<br>㉕ MENU/SET　㉖ DISP.　㉗ 返回／删除',
104:'选照片菜单|按 MENU/SET，移到最左列，选红色相机图标。按右键进入子菜单。',
105:'选图像质量|黄条表示当前选项。按 MENU/SET 打开「图像质量」，按需要选 RAW + FINE 或 FINE。',
174:'对焦拨杆|图示为 S，适合静物。拍走动的人拨到 C，拍星空拨到 MF。',
195:'打开 AF 模式|按对焦拨杆正中央的方框键，别按右侧的 AF ON。',
196:'选择对焦区域|左右切换图标，按 MENU/SET 确认。图中黄色单框为 1-区域。拍日常人像选全区域 AF。',
199:'确认对焦对象|示例里有多个人物和动物。拍人时将检测对象设为人物，触摸目标白框，确认它变黄。',
233:'找到驱动拨盘|图中红圈指着单张。拍延时时转动拨盘，让图中左上约 10 点方向的环形双箭头图标（在自拍计时图标上方）对准右侧刻线。',
248:'设置间隔|选「定时拍摄」，间隔设置选 ON。把图中的计数和间隔换成上面场景的数值。',
251:'按 DISP. 计算|在图像计数或拍摄间隔设置画面按 DISP.，填帧率、成片长度和拍摄总时长。图中 60 fps 是示例。',
260:'生成定时视频|先选录制质量、帧率和 NORMAL 顺序，再回到第一行「执行」。可用帧率取决于机身设置。',
281:'检查快门类型|进入「其他（照片）」选 MECH，静音模式设 OFF。同页底部就是「定时拍摄/动画」。',
327:'设置感光度|按 WB 与曝光补偿之间的 ISO 键，转动拨盘选择数值，半按快门返回。',
377:'取下热靴盖|相机和闪光灯先关机。按住盖子，依图中箭头向机背滑出，收好盖子再装灯。',
612:'调用预设|转动模式拨盘，将 C1、C2 或 C3 对准左侧白色标线。图示为 C1。',
panel:'主菜单与按键|⑨ 主菜单　⑩ 试闪　⑪ 触摸屏　⑬ 电源<br>左下 Speedlite 是机顶灯模式，右下 Setting 是基础设置。下方 ⑫ 是热靴锁环。',
speed:'Speedlite 机顶灯|<strong>原图为 CANON、M、9.0。</strong> 用松下时点左上品牌换为 LUMIX，点 MODE 切到 TTL，补偿从 0 EV 试起。上方闪电图标切同步方式，右下灯泡控制造型灯。',
settings:'Setting 基础设置|回主菜单点右下角 Setting。点数值框，用上下箭头调整，按 OK 确认。Backlight 是屏幕亮度，Sleep(m) 是休眠分钟数。Fac.Reset 会重置设置。',
brands:'品牌列表|<strong>图中 Lumix 为 OFF，请改成 ON。</strong> 如果机顶灯模式里找不到松下，在设置里找到品牌列表，开启 Lumix 并按 OK，再回 Speedlite 左上角选择 LUMIX。'};
let photos={};for(let [id,txt] of Object.entries(pics)){
let [label,caption]=txt.split('|'),p=Number(id)||({panel:29,speed:34,settings:35,brands:36})[id];
let src=Number(id)?fs.readFileSync(id+'.webp'):await sharp(id+'.png').webp({quality:94}).toBuffer();
let ref=(Number(id)?'松下':'金贝')+' · 第 '+p+' 页';
photos[id]='<figure><figcaption><b>'+label+'</b><small>'+ref+'</small></figcaption><button class="pic" aria-label="放大查看'+label+'"><img alt="'+label+'" src="data:image/webp;base64,'+src.toString('base64')+'"></button><div>'+caption+'</div></figure>';
}
let group=(...ids)=>ids.map(id=>photos[id]).join('');
function put(key,add){if(!h.includes(key))throw Error(key);h=h.replace(key,()=>key+add)}
put('<h3>相机怎么设</h3>','<details id="buttons"><summary>机顶和机背 · 按键编号对照</summary><section>'+group(31,33,327)+'</section></details>');
put('第一次使用 · 机身和镜头</summary><section>',group(104,105,281));
put('切换 C1、C2 和 C3 子模式</summary><section>',group(612));
put('装灯与 TTL 自动测光</summary><section>',group(377)+'<a class="liblink" href="#jinbei">查看金贝屏幕原图与操作 ↓</a>');
put('03　松下对焦与人物选择</summary><section>',group(174,195,196,199));
put('06　金贝 HD2 MAX 屏幕操作</summary><section>',group('panel','speed','settings','brands'));
put('① 机身操作 · 启动定时拍摄</summary><section>',group(233,248));
put('② 拍完合成 MP4 · 恢复日常设置</summary><section>',group(260));
h=h.replace(/<svg viewBox="0 0 320 116"[\s\S]*?<\/svg>/,()=>group(251));
h=h.replace('先选左侧驱动方式，再选右侧曝光模式。','先选左侧驱动方式，再选右侧曝光模式。拨盘位置见上方「启动定时拍摄」。');
put('<h1>随身拍摄手册</h1>','');
put('离线手册　定时 · 合成 · 对焦 · 预设 · 规格 · 闪光</a>','<div class="quick"><a href="#buttons">按键</a><a href="#basic">菜单</a><a href="#af">对焦</a><a href="#jinbei">金贝屏幕</a></div>');
h=h.replace('<details><summary>第一次使用','<details id="basic"><summary>第一次使用').replace('六份资料均为中文操作摘要，图解为示意。','图源包括松下 DC-S5M2X 中文说明书 DVQP3008 和金贝 HD-2 Max 德英说明书（2434）。图中数值为演示，菜单可能因固件版本而异。');
put('<style>',`
.quick{display:flex;gap:5px;margin:0 0 12px}.quick a{flex:auto;text-align:center;padding:10px 4px;font-size:14px;text-decoration:none;background:#f1e3d7;border-radius:9px}
figure{margin:4px 0 16px;background:#f6f5f1;border-radius:12px;padding:10px;font-size:14px}figcaption{display:flex;justify-content:space-between;margin-bottom:7px;flex-wrap:wrap}figure div{margin-top:9px}
.pic{position:relative;display:block;padding:0;border:0;width:100%;background:white;border-radius:7px;cursor:zoom-in}
.pic img{display:block;width:100%;max-height:305px;object-fit:contain}
.pic:after{content:'点击放大 ＋';display:block;color:#8a3d28;font-size:12px;padding:5px}
details{scroll-margin-top:10px}
dialog{padding:0;background:#14191d;color:white;border:none;width:100%;height:100%;max-width:none;max-height:none;overscroll-behavior:contain}
dialog[open]{display:flex;flex-direction:column}dialog .bar{display:flex;align-items:center;justify-content:space-between;padding:12px;padding-top:max(12px,env(safe-area-inset-top))}
dialog button{background:#36414b;color:white;border:none;border-radius:9px;padding:9px 13px;min-height:44px}
#viewer{overflow:auto;flex:1;display:flex;align-items:flex-start}
#viewer img{margin:auto;display:block;width:100%;max-height:100%;object-fit:contain;background:white}
#viewer.large img{width:200%;flex:none;max-height:none}
#legend{padding:14px 18px calc(16px + env(safe-area-inset-bottom));font-size:14px;max-height:32%;overflow:auto}#legend strong{color:#ffd7a8}
body:has(dialog[open]){overflow:hidden}`);
put('</main>',`<dialog id="zoom" aria-label="说明书原图"><div class="bar"><button id="scale">放大 2×</button><b id="titlePic"></b><button id="closePic">关闭</button></div><div id="viewer"><img alt=""></div><div id="legend"></div></dialog>`);
put('const scenes=[','');
put('choose(0);',`
document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{let d=el(a.hash.slice(1));if(d?.tagName==='DETAILS'){e.preventDefault();d.open=true;d.scrollIntoView()}});
const z=el('zoom'),v=el('viewer');
document.querySelectorAll('.pic').forEach(b=>b.onclick=()=>{
v.classList.remove('large');el('scale').textContent='放大 2×';
v.firstChild.src=b.firstChild.src;v.firstChild.alt=b.firstChild.alt;
el('titlePic').textContent=b.firstChild.alt;el('legend').innerHTML=b.nextElementSibling.innerHTML;
z.showModal();v.scrollTo(0,0)});
el('scale').onclick=v.firstChild.onclick=()=>{const big=v.classList.toggle('large');el('scale').textContent=big?'适应屏幕':'放大 2×';v.scrollTo(0,0)};
el('closePic').onclick=()=>z.close();
`);
fs.writeFileSync('Lumix.html',h)
})();

