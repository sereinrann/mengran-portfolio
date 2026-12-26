const dialog=document.querySelector('dialog'), article=document.querySelector('article')
const roles=['公关实习生','品牌活动实习生','海外电商实习生']
const extra=['跟踪新能源车市场和竞品传播，日常监测舆情，协调代理商处理内容风险。对接政务及财经媒体，为中外高管撰写媒体问答和演讲稿，统筹活动行程。','协调商家、设计与运营团队，跟进合同、物料采购和现场流程，独立办理立项、采购及报销审批。','协助搭建数据看板，跟踪竞品，通过 A/B 测试优化转化路径，转化率提升 18%。调整 Amazon PPC 关键词出价并结合 Facebook 和 Google 引流，整体广告转化率达 6.2%。协调海外展会物料并接待客户，展会吸引 200 多名潜客，约一半表达合作意向。']
const education='<h3>教育背景</h3><p>2026.09 — 2028.09　香港大学 · 市场营销硕士（在读）<br>2023.03 — 2025.12　墨尔本大学 · 传播与新媒体本科</p>'
const contact='<a href="mailto:'+email+'">'+email+' ↗</a>'
const jobs=data.slice(0,3)
function openPage(n,i){
document.querySelector('nav').innerHTML=['作品集','关于我','经历','简历'].map((x,j)=>'<button aria-current="'+(j===n)+'" onclick="openPage('+j+')">'+x+'</button>').join('')+'<button aria-label="关闭" onclick="dialog.close()">×</button>'
article.innerHTML=n===0?portfolio():
n===1?'<h2>Mengran Wang</h2><p>'+data[3][4]+'</p><p>'+data[3][5]+'</p>'+education+contact:
(n===3?'<h2>Mengran Wang</h2>'+contact+'<button onclick="window.print()">打印 / 存为 PDF ↓</button>':'<h2>Experience</h2>')+education+'<h3>实习经历</h3>'+jobs.map(([a,b,c,d,e,f,g],j)=>'<section><small>'+d+'</small><h3>'+b+' · '+roles[j]+'</h3>'+(n===3?'<p>'+f+g+'</p><p>'+extra[j]+'</p>':'<p>'+c+'</p><button onclick="openPage(3,'+j+')">查看工作详情 ↗</button>')+'</section>').join('')+(n===3?'<h3>工具与语言</h3>Excel、Amazon PPC、Photoshop、Premiere Pro、ChatGPT · 中英文工作沟通':'')
dialog.classList.toggle("collection",n===0)
if(!dialog.open)dialog.showModal()
dialog.scrollTop=0
if(i!==undefined)article.querySelectorAll('section')[i].scrollIntoView()
}
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const box=dialog.getBoundingClientRect()
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
}
dialog.addEventListener('close',()=>article.querySelector('video')?.pause())
