document.addEventListener('DOMContentLoaded', () => {
  const back = document.getElementById('backBtn');
  const close = document.getElementById('closeBtn');

  if(back){
    back.addEventListener('click', () => {
      if(window.history.length > 1) window.history.back();
      else window.location.href = 'index.html';
    });
  }
  if(close){
    close.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});
