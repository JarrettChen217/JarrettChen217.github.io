// Adapted from Between Frames (site/gallery.js). Each detail page is one gallery.
let viewer;

function downloadOptions({src,width,height}) {
  const format = src.endsWith('.svg') ? 'SVG' : 'WebP';
  const size = format === 'SVG' ? 'SVG' : width + ' × ' + height + ' px · ' + format;
  return '<span>' + esc(size) + '</span>' +
    '<a href="' + esc(src) + '" target="_blank" rel="noopener">' +
      label('Open full size','新窗口查看原图') + '<small>↗</small></a>' +
    '<a download href="' + esc(src) + '">' + label('Download','下载') + ' ' + esc(format) + '</a>';
}

function openGalleryPreview(trigger) {
  if (viewer) return;
  const originalScroll = window.scrollY;
  const links = Array.from(document.querySelectorAll('#main [data-gallery-preview]'));
  const title = document.title.replace(/ \| Hao Chen$/, '');
  const number = n => String(n).padStart(2, '0');
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dataSource = links.map(link => {
    const img = link.querySelector('img');
    return {
      src:link.getAttribute('href'), msrc:img.getAttribute('src'), alt:img.alt, element:img,
      width:Number(img.getAttribute('width')) || img.naturalWidth,
      height:Number(img.getAttribute('height')) || img.naturalHeight,
      caption:link.closest('figure')?.querySelector('figcaption')?.textContent || img.alt
    };
  });
  const index = links.indexOf(trigger);
  const ps = viewer = new PhotoSwipe({
    dataSource, index, bgOpacity:1, spacing:.075, preload:[1,1],
    counter:false, preloaderDelay:500, returnFocus:true, pinchToClose:true,
    allowPanToNext:false, closeOnVerticalDrag:true, wheelToZoom:true,
    // Small portfolio photos can already fit at native size on desktop.
    secondaryZoomLevel:({fit}) => Math.min(2, fit * 3),
    showHideAnimationType:motion?'zoom':'none', showAnimationDuration:290,
    hideAnimationDuration:240, zoomAnimationDuration:motion?240:0,
    // Keep controls legible above white diagrams on landscape phones.
    paddingFn:({y})=>({top:58,bottom:y<480?58:142,left:0,right:0}),
    // PhotoSwipe routes mouse clicks and touch gestures separately on hybrid devices.
    imageClickAction:'zoom', bgClickAction:'close',
    tapAction:'toggle-controls', doubleTapAction:'zoom',
    zoomTitle:label('Zoom','缩放'), closeTitle:label('Close','关闭'),
    arrowPrevTitle:label('Previous photo','上一张'),arrowNextTitle:label('Next photo','下一张'),
    errorMsg:label('Could not load image','图片加载失败'),
    closeSVG:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5"/></svg>',
    zoomSVG:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6M6.8 10h6.4"/><path class="plus" d="M10 6.8v6.4"/></svg>',
    arrowPrevSVG:'<svg viewBox="0 0 24 24"><path d="m15 3-9 9 9 9"/></svg>',
    arrowNextSVG:'<svg viewBox="0 0 24 24"><path d="m9 3 9 9-9 9"/></svg>'
  });
  ps.addFilter('thumbBounds', (bounds,item)=>{
    const box=item.element.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= innerHeight) return undefined;
    const scale=Math.min(box.width/item.width,box.height/item.height);
    return {x:box.left+(box.width-item.width*scale)/2,y:box.top+(box.height-item.height*scale)/2,w:item.width*scale};
  });
  const footer = document.createElement('div'), meta = document.createElement('div');
  footer.className='proof-footer pswp__hide-on-close';
  meta.className='proof-meta pswp__hide-on-close';
  footer.innerHTML='<p aria-live="polite"></p><div class="proof-roll"></div>';
  const roll=footer.lastChild;
  const files = document.createElement('details');
  files.className = 'full-files pswp__hide-on-close';
  files.innerHTML = '<summary>' + label('Full size','原图') + '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></summary><div></div>';
  const buttons=dataSource.map((p,i)=>{
    const el=document.createElement('button');
    el.setAttribute('aria-label',number(i+1)+' · '+p.alt);
    const image=new Image(); image.src=p.msrc;image.alt='';
    el.append(image);roll.append(el);
    el.onclick=()=>ps.goTo(i);return el;
  });
  let timer;
  function awaken(e) {
    if(!ps.element||e?.pointerType==='touch')return;
    ps.element.classList.remove('still');
    clearTimeout(timer);
    if(matchMedia('(hover:hover)').matches) timer=setTimeout(()=>ps.element?.classList.add('still'),2300);
  }
  function centre(){
    const active=buttons[ps.currIndex];
    roll.scrollTo({left:active.offsetLeft+(active.offsetWidth-roll.clientWidth)/2,behavior:motion&&ps.opener.isOpen?'smooth':'instant'});
  }
  ps.on('openingAnimationEnd',()=>{
    ps.element.setAttribute('data-ready','true');
    if (!trigger.isConnected) ps.close();
  });
  ps.on('afterInit',()=>{
    ps.element.append(meta,files,footer);
    ps.element.addEventListener('pointerdown', e => {
      if (!files.contains(e.target)) files.open = false;
    },true);
    ps.element.addEventListener('keydown', e => {
      if (files.open && e.key === 'Escape') {
        e.stopPropagation();
        e.preventDefault();
        files.open = false;
        files.firstChild.focus();
      }
    },true);
    ps.element.setAttribute('aria-label',title);
    meta.textContent=title;
    ps.element.addEventListener('pointermove',awaken);
    ps.element.addEventListener('keydown',awaken);
    awaken();centre();
  });
  ps.on('resize',centre);
  ps.on('change',()=>{
    const i=ps.currIndex,p=dataSource[i];
    files.open=false;
    files.lastChild.innerHTML=downloadOptions(p);
    footer.firstChild.textContent=p.caption;
    footer.firstChild.scrollTop=0;
    buttons.forEach((b,n)=>b.setAttribute('aria-current',String(n===i)));
    footer.dataset.position=number(i+1)+'  /  '+number(dataSource.length);
    centre();awaken();
  });
  const close = () => ps.close();
  window.addEventListener('hashchange', close);
  ps.on('destroy',()=>{
    clearTimeout(timer);
    window.removeEventListener('hashchange', close);
    viewer = undefined;
    if (trigger.isConnected) {
      trigger.focus({preventScroll:true});
      window.scrollTo({top:originalScroll,behavior:'instant'});
    }
  });
  ps.init();
}
