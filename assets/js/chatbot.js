/* CiViO on-site chatbot (rule-based, no server needed). Answers come from content already on the site. */
(function(){
  if(window.__civioBot) return; window.__civioBot=true;
  var LINE='https://line.me/R/oaMessage/@933snjae/?'+encodeURIComponent('สวัสดีครับ สนใจสอบถามข้อมูล CiViO');
  var L_LINE={label:'แชทกับทีมงานทาง LINE',href:LINE,line:true,ext:true};
  var ANS={
    machine:{t:'เครื่องกำจัดขยะเศษอาหาร CiViO ใส่เศษอาหารเข้าไป ระบบ Compost จะบดย่อยและควบคุมกระบวนการอัตโนมัติ ด้วยจุลินทรีย์ที่เติมเพียงครั้งเดียวและความร้อน 70 องศาเซลเซียส จนได้วัสดุที่ใช้เป็นสารปรับปรุงดินได้',l:[{label:'ดูรายละเอียดเครื่อง',href:'product-civio.html'}]},
    models:{t:'มี 9 รุ่นมาตรฐาน ได้แก่ CV15, CV25, CV50, CV100, CV150, CV250, CV500, CV750 และ CV1000 รองรับ 15 ถึง 1,000 กิโลกรัมต่อวัน เลือกตามปริมาณเศษอาหารต่อวันของคุณ ดูขนาดและน้ำหนักได้ในตารางหน้าสินค้า',l:[{label:'ดูตารางรุ่น',href:'product-civio.html#top'},L_LINE]},
    time:{t:'โดยประมาณแปรรูปได้ภายใน 24 ชั่วโมง* และลดปริมาณเศษอาหารได้ราว 80–90%* ทั้งนี้ขึ้นอยู่กับรุ่นเครื่อง ประเภทและความชื้นของวัตถุดิบ ปริมาณที่ใส่ และเงื่อนไขการใช้งาน',l:[{label:'ดูรายละเอียดเครื่อง',href:'product-civio.html'}]},
    price:{t:'ราคาขึ้นอยู่กับรุ่นเครื่องและรายละเอียดการติดตั้ง ทีมงานจะประเมินและเสนอราคาให้ตามปริมาณเศษอาหารของคุณ แจ้งทีมงานทาง LINE หรือโทรได้เลยครับ',l:[L_LINE,{label:'โทร 086-351-7534',href:'tel:0863517534'}]},
    kaibin:{t:'KAIBIN คือถังขยะอัจฉริยะคัดแยกขยะ ใช้กล้อง AI ตรวจจับประเภทขยะ ทำงานร่วมกับหน้าจอควบคุมและถาดเอียงอัตโนมัติ ส่งขยะลงถังรองรับ 4 ช่องภายในเครื่อง ตัวเครื่องภายนอกเป็นสเตนเลส',l:[{label:'ดูรายละเอียด KAIBIN',href:'product-kaibin.html'}]},
    farm:{t:'CiViO รับสร้างฟาร์มผักและโรงเรือนเกษตร ออกแบบให้เหมาะกับพื้นที่ ชนิดพืช และการใช้งานจริง บอกขนาดพื้นที่และความต้องการกับทีมงานเพื่อรับคำปรึกษาได้เลยครับ',l:[{label:'ดูบริการสร้างฟาร์ม',href:'index.html#farm'},L_LINE]},
    course:{t:'มีคอร์สเรียนรู้และฝึกอบรมปลูกผัก เน้นลงมือทำจริง ดูรายละเอียดและสอบถามรอบเรียนได้ที่หน้าคอร์ส',l:[{label:'ดูหน้าคอร์ส',href:'product-course.html'},L_LINE]},
    veg:{t:'CiViO ฟาร์มปลูกผักด้วยดินที่ได้จากกระบวนการของเรา ดูเรื่องราวและสอบถามผักสดได้ที่หน้านี้',l:[{label:'ดูผักสดจาก CiViO ฟาร์ม',href:'product-vegetables.html'},L_LINE]},
    addr:{t:'CIVIO CO., LTD. (บริษัท ซีวีโอ้ จำกัด) 935/168 ซอยลาดพร้าว 101 แขวงคลองเจ้าคุณสิงห์ เขตวังทองหลาง กรุงเทพฯ 10310',l:[{label:'เปิดแผนที่',href:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('CIVIO CO., LTD. 935/168 ซอยลาดพร้าว 101 แขวงคลองเจ้าคุณสิงห์ เขตวังทองหลาง กรุงเทพฯ 10310'),ext:true}]},
    contact:{t:'ติดต่อทีมงานได้ที่ โทร 086-351-7534 หรือ 02-136-1950 อีเมล civioteam@massdyna.com หรือแชทผ่าน LINE ได้เลยครับ',l:[L_LINE,{label:'โทร 086-351-7534',href:'tel:0863517534'}]},
    install:{t:'รายละเอียดการติดตั้งขึ้นอยู่กับรุ่นเครื่องและพื้นที่หน้างาน ทีมงานจะช่วยแนะนำรุ่นที่พอดีและรายละเอียดการติดตั้งให้ตามปริมาณเศษอาหารของคุณ แจ้งข้อมูลพื้นที่กับทีมงานได้เลยครับ',l:[L_LINE,{label:"โทร 086-351-7534",href:'tel:0863517534'}]},
    hello:{t:'สวัสดีครับ 😊 ยินดีที่ได้คุยด้วยนะครับ วันนี้สนใจเรื่องไหน เลือกจากเมนูด้านล่างได้เลย หรือพิมพ์ถามได้เลยครับ',l:[],menu:true},
    thanks:{t:'ยินดีครับ 😊 ถ้ามีอะไรอยากสอบถามเพิ่มเติม พิมพ์ถามได้เลยนะครับ',l:[]},
    bye:{t:'ขอบคุณที่แวะมาครับ 🌿 ไว้กลับมาคุยกันใหม่ได้เสมอ ถ้าต้องการคุยกับทีมงานโดยตรง แชททาง LINE ได้เลยครับ',l:[L_LINE]},
    who:{t:'ผมเป็นน้องบอท ผู้ช่วยอัตโนมัติของ CiViO Thailand ครับ ช่วยตอบข้อมูลเบื้องต้นเกี่ยวกับเครื่องกำจัดขยะเศษอาหาร ถังขยะอัจฉริยะ KAIBIN คอร์ส ผักสด และบริการสร้างฟาร์ม ผมไม่ใช่เจ้าหน้าที่ตัวจริง ถ้าต้องการคุยกับทีมงานแชททาง LINE ได้เลยครับ',l:[L_LINE],menu:true},
    menu:{t:'ผมช่วยตอบเรื่องเหล่านี้ได้ครับ เลือกหัวข้อที่สนใจได้เลย',l:[],menu:true},
    ok:{t:'ครับผม 😊 มีอะไรให้ช่วยอีก บอกได้เลยครับ',l:[]},
    fallback:{t:'ขออภัยครับ ผมยังไม่แน่ใจว่าตอบคำถามนี้ได้ตรงหรือไม่ ลองเลือกจากเมนูด้านล่าง หรือสอบถามทีมงานโดยตรงเพื่อให้ได้ข้อมูลที่ถูกต้องครับ',l:[L_LINE,{label:'โทร 086-351-7534',href:'tel:0863517534'}],menu:true}
  };
  var RULES=[
    ['menu',/เมนู|หัวข้อ|ช่วยอะไร|ทำอะไรได้|ตอบอะไรได้|มีอะไรบ้าง|แนะนำ/i],
    ['install',/ติดตั้ง|หน้างาน/i],
    ['price',/ราคา|เท่าไหร่|เท่าไร|กี่บาท|ค่าใช้จ่าย|งบ|เสนอราคา|price|cost/i],
    ['models',/รุ่น|ขนาด|กี่กิโล|กี่กก|กิโลกรัม|กก\.|ความจุ|cv\s?\d|model|น้ำหนักเครื่อง/i],
    ['time',/นาน|กี่ชั่วโมง|24|ชั่วโมง|ชม\.|ลดปริมาณ|ย่อยสลายเร็ว|ใช้เวลา/i],
    ['kaibin',/kaibin|ไก่บิน|ถังขยะ|คัดแยก|smart ?bin|กล้อง ?ai/i],
    ['course',/คอร์ส|อบรม|เรียน|สอน|workshop|เวิร์กช็อป/i],
    ['farm',/สร้างฟาร์ม|โรงเรือน|เกษตร|ปลูกผัก/i],
    ['veg',/ผักสด|ซื้อผัก|ผัก|ออร์แกนิก|ออแกนิก|ฟาร์ม/i],
    ['addr',/ที่อยู่|ที่ตั้ง|แผนที่|อยู่ที่ไหน|ไปยังไง|เดินทาง|ลาดพร้าว|ออฟฟิศ|สำนักงาน/i],
    ['contact',/ติดต่อ|เบอร์|โทร|อีเมล|email|line|ไลน์|เวลาทำการ|นัด|สาธิต/i],
    ['machine',/เครื่อง|กำจัด|เศษอาหาร|เศษขยะ|ขยะอินทรีย์|คอมโพสต์|compost|civio|ซีวีโอ|ปุ๋ย|สารปรับปรุงดิน|ดิน/i]
  ];
  /* คุยเล่น: ใช้เมื่อไม่ตรงหัวข้อธุรกิจ (ข้อความสั้น ๆ เช่น ทักทาย ขอบคุณ ลาก่อน) */
  var SOCIAL=[
    ['who',/ชื่ออะไร|ใครเหรอ|คุณคือใคร|เป็นใคร|เป็นบอท|คนหรือบอท|หุ่นยนต์|who are you|your name/i],
    ['thanks',/ขอบคุณ|ขอบใจ|thank|thx|เยี่ยม|ดีมาก|เก่งมาก|สุดยอด/i],
    ['bye',/บาย|ลาก่อน|แล้วเจอกัน|ไปก่อน|bye|see you|ไว้คุยใหม่/i],
    ['hello',/สวัสดี|หวัดดี|ดีครับ|ดีค่ะ|ดีคับ|ดีจ้า|ดีจ๊ะ|ทักทาย|ฮัลโหล|\bhello\b|\bhi\b|\bhey\b|good (morning|afternoon|evening)|อรุณสวัสดิ์/i],
    ['ok',/^(ok|okay|โอเค|ได้|ครับ|ค่ะ|คับ|รับทราบ|เข้าใจแล้ว|555+|ฮ่า+|ว่าไง|อืม|อ๋อ)[\s!.ๆ]*$/i]
  ];
  var CHIPS=[['เครื่องกำจัดขยะ CiViO','machine'],['มีรุ่นอะไรบ้าง','models'],['ถังขยะอัจฉริยะ KAIBIN','kaibin'],['ราคา','price'],['ติดต่อทีมงาน','contact']];
  function match(q){
    q=q.trim();
    var short=q.length<=40;
    for(var i=0;i<RULES.length;i++){if(RULES[i][1].test(q))return RULES[i][0];}
    for(var j=0;j<SOCIAL.length;j++){if(SOCIAL[j][1].test(q))return SOCIAL[j][0];}
    return 'fallback';
  }
  var ROBOT='<svg class="rb" viewBox="0 0 120 120" aria-hidden="true" focusable="false">'
   +'<g class="rb-ant"><path d="M60 24V12" stroke="#fffefa" stroke-width="4" stroke-linecap="round"/><g class="rb-leaf"><path d="M60 12C60 4 68 0 76 2C76 10 70 16 60 12Z" fill="#d9ef79"/><path d="M60 12C64 8 69 5 74 4" stroke="#2f6047" stroke-width="1.6" fill="none" stroke-linecap="round"/></g></g>'
   +'<rect x="13" y="45" width="11" height="20" rx="5.5" fill="#d9ef79"/><rect x="96" y="45" width="11" height="20" rx="5.5" fill="#d9ef79"/>'
   +'<rect x="21" y="23" width="78" height="62" rx="27" fill="#fffefa"/>'
   +'<rect x="31" y="33" width="58" height="40" rx="20" fill="#163b2d"/>'
   +'<ellipse class="rb-eye" cx="47" cy="52" rx="6.5" ry="8" fill="#d9ef79"/><ellipse class="rb-eye" cx="73" cy="52" rx="6.5" ry="8" fill="#d9ef79"/>'
   +'<circle cx="44.5" cy="49" r="2" fill="#fffefa"/><circle cx="70.5" cy="49" r="2" fill="#fffefa"/>'
   +'<path d="M52 63Q60 70 68 63" stroke="#d9ef79" stroke-width="3" fill="none" stroke-linecap="round"/>'
   +'<circle cx="37" cy="64" r="3.2" fill="#d9ef79" opacity=".35"/><circle cx="83" cy="64" r="3.2" fill="#d9ef79" opacity=".35"/>'
   +'<rect x="40" y="88" width="40" height="24" rx="12" fill="#fffefa"/><rect x="50" y="95" width="20" height="10" rx="5" fill="#163b2d"/><circle cx="60" cy="100" r="2.6" fill="#d9ef79"/>'
   +'<circle cx="31" cy="100" r="6" fill="#d9ef79"/><g class="rb-hand"><circle cx="89" cy="100" r="6" fill="#d9ef79"/></g>'
   +'</svg>';
  var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/></svg>';
  var SEND='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>';
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
  var TOPICS=[
    ['🌿','เครื่องกำจัดขยะเศษอาหาร CiViO','machine','#2f6047'],
    ['♻️','ถังขยะอัจฉริยะ KAIBIN','kaibin','#1f8a70'],
    ['🏡','รับสร้างฟาร์มและโรงเรือน','farm','#8a9a2f'],
    ['🌱','คอร์สปลูกผักกินเอง ลงมือทำจริง','course','#4c8a3a'],
    ['🥬','ผักสดจาก CiViO ฟาร์ม','veg','#6b8f3a'],
    ['📋','รุ่นและขนาดเครื่อง','models','#2d5a6b'],
    ['🛠️','การติดตั้ง','install','#4a5a48'],
    ['📍','ที่อยู่ / แผนที่','addr','#8a6a3a']
  ];
  var CTA=['💬','ขอใบเสนอราคา / ติดต่อทีมงาน','price'];
  var REFRESH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg>';
  var LINEIC='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1.1 1 .6 1.2-.5 6.4-3.8 8.7-6.5C22.3 13.8 22 12.4 22 11c0-4.4-4.5-8-10-8z"/></svg>';
  function build(){
    var fab=el('button','cb-fab','<span class="cb-ring" aria-hidden="true"></span><span class="cb-bot-wrap">'+ROBOT+'</span>');
    fab.type='button';fab.setAttribute('aria-label','เปิดแชทบอท CiViO');fab.setAttribute('aria-expanded','false');fab.setAttribute('aria-controls','cbPanel');
    var panel=el('div','cb-panel');panel.id='cbPanel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','แชทบอท CiViO');
    var head=el('div','cb-head');
    head.appendChild(el('div','cb-head-ic','<span class="cb-head-av">'+ROBOT+'</span><i class="cb-online" aria-hidden="true"></i>'));
    head.appendChild(el('div','cb-head-tx','<b>น้องบอท CiViO</b><small>ผู้ช่วยอัตโนมัติ · CiViO Thailand</small>'));
    var acts=el('div','cb-head-acts');
    var lineBtn=el('a','cb-hbtn cb-hline',LINEIC+'<span>LINE</span>');lineBtn.href=LINE;lineBtn.target='_blank';lineBtn.rel='noopener noreferrer';lineBtn.setAttribute('aria-label','แชทกับทีมงานทาง LINE');
    var refresh=el('button','cb-hbtn cb-hicon',REFRESH);refresh.type='button';refresh.setAttribute('aria-label','เริ่มบทสนทนาใหม่');refresh.title='เริ่มใหม่';
    var close=el('button','cb-hbtn cb-hicon','<span aria-hidden="true">&times;</span>');close.type='button';close.setAttribute('aria-label','ปิดแชทบอท');close.title='ปิด';
    acts.appendChild(lineBtn);acts.appendChild(refresh);acts.appendChild(close);head.appendChild(acts);
    var body=el('div','cb-body');body.setAttribute('role','log');body.setAttribute('aria-live','polite');
    var chips=el('div','cb-chips');chips.hidden=true;
    var form=el('form','cb-form');
    var input=el('input','cb-in');input.type='text';input.placeholder='พิมพ์คำถาม เช่น ราคา, ติดตั้ง, CiViO';input.setAttribute('aria-label','พิมพ์คำถาม');input.maxLength=200;input.autocomplete='off';
    var send=el('button','cb-send',SEND);send.type='submit';send.setAttribute('aria-label','ส่งข้อความ');
    form.appendChild(input);form.appendChild(send);
    var note=el('div','cb-note','บอทตอบข้อมูลเบื้องต้นจากเนื้อหาในเว็บไซต์ · โปรดยืนยันรายละเอียดกับทีมงานอีกครั้ง');
    panel.appendChild(head);panel.appendChild(body);panel.appendChild(chips);panel.appendChild(form);panel.appendChild(note);
    document.body.appendChild(panel);document.body.appendChild(fab);

    var tip=el('div','cb-tip','<span>สวัสดีครับ! ถามน้องบอทได้เลย</span>');tip.setAttribute('role','status');var tx=el('button','cb-tip-x','&times;');tx.type='button';tx.setAttribute('aria-label','ปิดข้อความ');tip.appendChild(tx);document.body.appendChild(tip);
    var tipSeen=false;try{tipSeen=sessionStorage.getItem('cbTip')==='1';}catch(e){}
    function hideTip(){tip.classList.remove('cb-tip-on');try{sessionStorage.setItem('cbTip','1');}catch(e){}}
    if(!tipSeen){setTimeout(function(){if(!panel.classList.contains('cb-open'))tip.classList.add('cb-tip-on');},3500);setTimeout(hideTip,13000);}
    tx.addEventListener('click',function(e){e.stopPropagation();hideTip();});
    tip.addEventListener('click',function(){hideTip();open();});

    function scroll(){body.scrollTop=body.scrollHeight;}
    function addUser(t){var m=el('div','cb-msg cb-user');m.textContent=t;body.appendChild(m);scroll();}
    function addBot(a){
      var row=el('div','cb-row');row.appendChild(el('span','cb-av',ROBOT));
      var m=el('div','cb-msg cb-bot');m.textContent=a.t;
      if(a.l&&a.l.length){var w=el('div','cb-links');a.l.forEach(function(x){var A=document.createElement('a');A.href=x.href;A.textContent=x.label;if(x.line)A.className='cb-line';if(x.ext||/^https?:/.test(x.href)){A.target='_blank';A.rel='noopener noreferrer';}w.appendChild(A);});m.appendChild(w);}
      row.appendChild(m);body.appendChild(row);scroll();
    }
    function reply(key){
      chips.hidden=false;
      var ty=el('div','cb-row','<span class="cb-av">'+ROBOT+'</span><div class="cb-msg cb-bot"><span class="cb-typing"><i></i><i></i><i></i></span></div>');body.appendChild(ty);scroll();
      setTimeout(function(){body.removeChild(ty);addBot(ANS[key]);if(ANS[key].menu){setTimeout(addGrid,200);}},450);
    }
    function pick(label,key){addUser(label);reply(key);}
    function addGrid(){
      var g=el('div','cb-grid');
      TOPICS.forEach(function(t,i){
        var b=el('button','cb-card','<span class="cb-card-ic" aria-hidden="true">'+t[0]+'</span><span class="cb-card-tx"></span>');
        b.type='button';b.style.setProperty('--ac',t[3]);b.style.animationDelay=(i*50)+'ms';b.lastChild.textContent=t[1];
        b.addEventListener('click',function(){pick(t[1],t[2]);});g.appendChild(b);
      });
      var c=el('button','cb-card cb-cta','<span class="cb-card-ic" aria-hidden="true">'+CTA[0]+'</span><span class="cb-card-tx"></span>');
      c.type='button';c.style.animationDelay=(TOPICS.length*50)+'ms';c.lastChild.textContent=CTA[1];
      c.addEventListener('click',function(){pick(CTA[1],CTA[2]);});g.appendChild(c);
      body.appendChild(g);scroll();
    }
    function addChip(label,fn){var b=el('button','cb-chip');b.type='button';b.textContent=label;b.addEventListener('click',fn);chips.appendChild(b);}
    addChip('ดูหัวข้อทั้งหมด',function(){addUser('ดูหัวข้อทั้งหมด');setTimeout(function(){addBot({t:'เลือกหัวข้อที่สนใจได้เลยครับ',l:[]});addGrid();},300);});
    addChip('ราคา',function(){pick('ราคา','price');});
    addChip('ติดต่อทีมงาน',function(){pick('ติดต่อทีมงาน','contact');});

    function start(){
      body.innerHTML='';chips.hidden=true;
      addBot({t:'สวัสดีครับ 👋 ผมน้องบอท ผู้ช่วยอัตโนมัติของ CiViO Thailand',l:[]});
      setTimeout(function(){addBot({t:'วันนี้สนใจเรื่องไหนครับ? เลือกหัวข้อด้านล่าง หรือพิมพ์ถามได้เลย',l:[]});addGrid();body.scrollTop=0;},350);
    }
    form.addEventListener('submit',function(e){e.preventDefault();var q=input.value.trim();if(!q)return;input.value='';addUser(q);reply(match(q));});
    var started=false;
    function open(){hideTip();panel.classList.add('cb-open');fab.setAttribute('aria-expanded','true');if(!started){started=true;start();}setTimeout(function(){input.focus();},50);}
    function shut(){panel.classList.remove('cb-open');fab.setAttribute('aria-expanded','false');fab.focus();}
    fab.addEventListener('click',open);close.addEventListener('click',shut);
    refresh.addEventListener('click',function(){start();input.focus();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&panel.classList.contains('cb-open'))shut();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
