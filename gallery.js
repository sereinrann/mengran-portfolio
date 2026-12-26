function showContact(){
openPage(1)
article.innerHTML='<h2>Contact</h2><p>联系 Mengran Wang</p>'+contact+'<button id="copy">复制邮箱</button>'
document.querySelector('#copy').onclick=async function(){
try{await navigator.clipboard.writeText(email);this.textContent='已复制'}catch{const range=document.createRange();range.selectNodeContents(article.querySelector('a'));getSelection().removeAllRanges();getSelection().addRange(range);this.textContent='请复制选中的邮箱'}}
document.querySelector('nav [aria-current=true]').removeAttribute('aria-current')
}
