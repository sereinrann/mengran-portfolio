const selectedProjects=[
 {
  name:'Sushiro', title:'寿司郎等位俱乐部', label:'等位体验设计', url:'sites/7025C/index.html',
  question:'怎样让顾客玩得投入，又不会错过叫号？',
  design:'顾客模拟取号后，可以查看前面还有几组人，并设置提前提醒。等位时可以玩三消、跳盘或模拟出餐。每局结束后，积分和收集到的寿司都会回到同一个账户。',
  detail:'如果每款游戏都要从头学规则，顾客很可能还没上手就被叫走了。团队把游戏拆成短局，用统一的积分和寿司图鉴串起不同玩法。顾客随时可以停下，再回来查看进度。',
  tryIt:'先取号，设置叫号提醒。玩完一局后，回到图鉴看看收集到了什么。',
  cta:'进入等位俱乐部'
 },
 {
  name:'Waymo', title:'新加坡首乘体验', label:'自动驾驶体验设计', url:'media/ride/booking.html',
  question:'第一次坐无人车，怎样让陌生的技术变成看得懂的体验？',
  design:'从选择上车地点和预约时段开始，乘客先确认自己的行程。确认页可以进入 Road Sense 道路挑战，遇到行人、骑行者或施工路段时，试着换道或刹车。',
  detail:'道路挑战用游戏解释路况，不能代表真实车辆的驾驶能力。体验结束后，乘客可以选择关键词、上传照片，在浏览器本地生成插画头像，把首乘感受做成一张带有新加坡地标的纪念卡。',
  tryIt:'完成模拟预约，点击确认页的 Play Road Sense。完成挑战或选择稍后再玩，即可进入制卡页。',
  cta:'体验首次预约',deck:'waymo-singapore.pdf'

 },
 {
  name:'Garden',title:'嘉顿 · Growing Up with Garden',label:'品牌研究与短片',
  question:'为什么用一个饼干罐，讲一对母女的故事？',
  design:'团队从小红书、Instagram 和 Threads 的 201 篇帖子中整理出 191 条编码记录。人们谈起嘉顿时，常会说起家里反复使用的饼干罐。我们把这个物件变成了整支短片的视角。',
  detail:'小时候，女儿等妈妈一起吃饼干。长大后，她把下一盒带回家，请妈妈坐下喝茶。每一次开盖，镜头都回到同一张餐桌，人物的年龄、光线和身边的座位却在变化。',
  film:'media/garden-film.mp4',poster:'media/garden-cover.jpg'
 },
 {
  name:'AI Social',title:'捷豹路虎 · 摩登英像编辑部',label:'微信视频号',
  posts:[
   ['2026.07.10','FE 上海围场最 IN 粉丝，集合！','AKoXQy5gVo'],
   ['2026.06.05','顶流首席背手官鼠鼠，入职捷豹路虎','AI1oQfPh8t'],
   ['2026.05.27','520 公益礼盒现已送达','AJRJF61ddu'],
   ['2026.05.04','五四青年节：「五」所畏惧，「肆」意青春','AFGWlp8V43'],
   ['2026.04.15','听说 MBTI 已经过时了，快来 pick 你的 JLR 人格','AvNnj5DH9z'],
   ['2026.04.14','从莎士比亚到 JK·罗琳，英伦从不缺造梦的人','AvyBs8dl3S']
  ]
 }
]
function projectMedia(p){
 if(p.film)return `<div class="film"><button type="button" class="play-cover" aria-label="播放嘉顿短片" onclick="playGarden(this)"><img src="${p.poster}" alt="嘉顿品牌短片"><span>▶　播放短片</span></button><video hidden controls playsinline preload="none" aria-label="嘉顿 All Grown Up 品牌短片" poster="${p.poster}" src="${p.film}"></video><a class="fallback" hidden href="${p.film}" target="_blank" rel="noopener">单独打开视频 ↗</a></div>`
 if(p.posts)return `<div class="wx-posts">${p.posts.map(([date,title,id])=>`<a href="https://weixin.qq.com/sph/${id}" target="_blank" rel="noopener noreferrer"><img src="media/post-${id}.svg" alt="微信扫码观看"><span><small>${date}</small><b>${title}</b><em>查看原帖 ↗　/　微信扫码看视频</em></span></a>`).join('')}</div>`
 return `<div class="route"><strong>建议体验路径</strong><p>${p.tryIt}</p></div>
 <div class="project-links"><a href="${p.url}" target="_blank" rel="noopener">${p.cta}　↗</a>${p.deck?`<a class="deck" href="${p.deck}" target="_blank" rel="noopener">查看提案 · PDF ↗</a>`:''}</div>`
}
async function playGarden(btn){
 const video=btn.nextElementSibling
 video.hidden=false
 btn.hidden=true
 try{await video.play()}catch{video.hidden=true;btn.hidden=false;video.nextElementSibling.hidden=false}
}
function portfolio(){
 return `<div class="folio"><small>MENGRAN WANG　 /　 ${String(selectedProjects.length).padStart(2,'0')} PROJECTS</small><h2>Selected Work</h2></div><div class="pair">${selectedProjects.map((p,i)=>`
 <section class="project${p.posts?' social':''}">
 <small>0${i+1}　/　${p.label}</small>
 <h3>${p.name}</h3><b>${p.title}</b>
 ${p.posts?'':`<p class="question">${p.question}</p><p>${p.design}</p><p>${p.detail}</p>`}
 ${projectMedia(p)}
 </section>`).join('')}</div>`
}
