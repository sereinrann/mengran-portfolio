(() => {
  document.querySelectorAll('[data-demo-reset]').forEach(button => {
    button.addEventListener('click', () => {
      const keys=Array.from({length:localStorage.length},(_,index)=>localStorage.key(index));
      keys.filter(key=>key?.startsWith('waymoConcept')).forEach(key=>localStorage.removeItem(key));
      const url=new URL(location.href);
      url.searchParams.delete('collect');
      url.searchParams.delete('keyword');
      location.replace(url.href);
    });
  });
  document.querySelectorAll('[data-game-later]').forEach(button => {
    button.addEventListener('click', () => {
      localStorage.setItem('waymoConceptGameDeferred','1');
      if(button.dataset.gameLater==='stay') {
        document.dispatchEvent(new CustomEvent('waymo-game-deferred'));
      } else {
        location.assign('./card.html?screen=create');
      }
    });
  });
})();
