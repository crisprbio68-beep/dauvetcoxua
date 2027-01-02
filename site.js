{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),vn=(x,d)=>x.toFixed(d).replace('.',',');
const bar=(l,w,v,c='')=>`<div class="bar"><div>${l}</div><div class="trk"><i class="${c}" style="width:${w}%"></i><span>${v}</span></div></div>`;
if(innerWidth<=860)$$('.toc').forEach(t=>t.open=false);
// Trang chủ: lọc chủ đề
$('.filters')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x==b));const t=b.textContent;
$$('.list li').forEach(l=>l.hidden=t!='Tất cả'&&!l.dataset.tags.split('|').includes(t))});
if($('#stars')){let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;
$('#stars').innerHTML=Array.from({length:150},()=>`<circle cx="${rnd()*1200|0}" cy="${rnd()*430|0}" r="${(.5+rnd()**4*2).toFixed(1)}" opacity="${(.35+rnd()*.65).toFixed(2)}"/>`).join('')}
// Nhật ký 1
$$('.ages').forEach(e=>e.innerHTML=[['Jeanne Calment, đã xác thực',122],['Lý Thanh Vân, theo lời tự kể',197,'un'],['Lý Thanh Vân, theo hồ sơ 1827',256,'un']].map(([l,a,c])=>bar(l,a/256*80,a,c)).join(''));
if($('#rate'))$('#rate').innerHTML=[['110–111 tuổi',219,610],['111–112',109,372],['112–113',63,257],['113–114',27,190],['114–115',16,222],['115–120',5,188],['120–130',0,84]].map(([l,a,b])=>bar(l,a/b*150,`${vn(a/b*100,1)}% (${a}/${b})`)).join('');
if($('#age')){const sup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const big=x=>{if(x<1e6)return Math.round(x).toLocaleString('vi-VN');if(x<1e9)return vn(x/1e6,1)+' triệu';if(x<1e12)return vn(x/1e9,1)+' tỷ';let e=Math.floor(Math.log10(x)),m=(x/10**e).toFixed(1);if(m=='10.0'){m='1.0';e++}return m.replace('.',',')+' × 10'+sup(e)};
const calc=()=>{const n=+$('#age').value,s=+$('#sur').value;$('#ageo').textContent=n;$('#suro').textContent=s+'%';
$('#res').innerHTML=`Khoảng ${big((s/100)**-(n-110))} người<small>Để so sánh: Young và cs. ước tính năm 2010 cả thế giới có chừng 250–300 người đang sống ở tuổi 110 trở lên.</small>`};
$('#age').addEventListener('input',calc);$('#sur').addEventListener('input',calc);calc()}
// Nhật ký 2
const pos=x=>Math.log(x/.5)/Math.log(4)*100;
const forest=rows=>rows.map(([l,h,a,b])=>`<div class="fr"><div>${l}</div><div class="ax"><u style="left:50%"></u><i style="left:${pos(a)}%;width:${pos(b)-pos(a)}%"></i><b style="left:${pos(h)}%"></b></div><div class="v">${vn(h,2)} (${vn(a,2)}–${vn(b,2)})</div></div>`).join('')+'<div class="fscale"><span>← Ít tử vong hơn</span><span>1,0</span><span>Nhiều tử vong hơn →</span></div>';
const tc=[['Thượng Hải, thái cực quyền',.8,.72,.89],['Singapore, thái cực quyền',.89,.72,1.09],['Quảng Châu, thái cực quyền và khí công',.93,.51,1.72]];
$$('.f1').forEach(e=>e.innerHTML=forest(tc));
$$('.f2').forEach(e=>e.innerHTML=forest([...tc,['Thượng Hải, đi bộ',.77,.69,.86],['Thượng Hải, chạy bộ',.73,.59,.9]]));
if($('#crude'))$('#crude').innerHTML=[['Không tập',1306,39630],['Thái cực quyền',602,9726],['Đi bộ',548,10030],['Chạy bộ',99,3214]].map(([l,a,b])=>bar(l,a/b*800,`${vn(a/b*100,1)}% (${a.toLocaleString('vi-VN')} ca)`)).join('');
if($('#hid')){const c=()=>{const x=$('#hid').value/10,v=.8*x*x/(2*x-1);$('#hido').textContent=vn(x,1)+' lần';
$('#hres').innerHTML=`${vn(v,2)}<small>${x==1?'Không có yếu tố ẩn: giữ nguyên kết quả của nghiên cứu.':v<.995?'Vẫn còn dưới 1,0: mối liên hệ yếu đi nhưng chưa mất.':'Đã chạm hoặc vượt 1,0: yếu tố ẩn này đủ để xóa mối liên hệ.'}</small>`};$('#hid').addEventListener('input',c);c()}
// Nhật ký 3
const vua=[['Thuận Tông',46],['Hiến Tông',43],['Mục Tông',30],['Văn Tông',33],['Vũ Tông',33],['Tuyên Tông',50],['Ý Tông',41],['Hy Tông',27]];
const veVua=(ds,uong)=>ds.map(([t,a])=>bar(t,a/50*80,a,uong.includes(t)?'un':'')).join('');
const U=['Hiến Tông','Mục Tông','Vũ Tông'];
$$('.tuoi0').forEach(e=>e.innerHTML=veVua(vua.slice(1,6),U));
if($('#tuoi')){const tb=a=>a.reduce((x,y)=>x+y,0)/a.length;
const chon=(a,k)=>k?a.flatMap((x,i)=>chon(a.slice(i+1),k-1).map(c=>[x,...c])):[[]];
const ve=i=>{const ds=i==2?vua.filter(v=>v[0]!='Hiến Tông'):vua,u=i==1?[...U,'Tuyên Tông']:U;
const co=ds.filter(v=>u.includes(v[0])).map(v=>v[1]),kh=ds.filter(v=>!u.includes(v[0])).map(v=>v[1]),m=tb(co),al=chon(ds.map(v=>v[1]),co.length),n=al.filter(c=>tb(c)<=m+1e-9).length;
$('#tuoi').innerHTML=veVua(ds,u);
$('#tuoir').innerHTML=`${vn(m,1)} so với ${vn(tb(kh),1)} tuổi<small>Chọn ngẫu nhiên ${co.length} trong ${ds.length} người: ${n}/${al.length} cách (${Math.round(n/al.length*100)}%) cho nhóm trẻ bằng hoặc trẻ hơn nhóm uống thuốc.</small>`};
$('#dan').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const bs=[...$$('#dan button')];bs.forEach(x=>x.setAttribute('aria-pressed',x==b));ve(bs.indexOf(b))});ve(0)}
// Nhật ký 4
const lan=[['3 lần',31],['10 lần',21],['30 lần',22],['100 lần',2],['300 lần',8],['1.000 lần',9],['Khác',5]];
const veLan=a=>a.map(([t,n])=>bar(t,n/31*80,n)).join('');
$$('.lan0').forEach(e=>e.innerHTML=veLan(lan.slice(0,6)));
if($('#lan'))$('#lan').innerHTML=veLan(lan);
if($('#moc')){const x=y=>(600-y)/5;
$('#moc').innerHTML='<div class="forest">'+[['Ngọc khắc chữ về luyện thở',550,300,'giữa tk 6 – đầu tk 3 TCN'],['Dẫn Thư, mộ 247 Trương Gia Sơn',186,156,'186–156 TCN'],['Đạo Dẫn Đồ, mộ 3 Mã Vương Đôi',168,0,'168 TCN']].map(([l,a,b,v])=>`<div class="fr"><div>${l}</div><div class="ax">${b?`<i style="left:${x(a)}%;width:${x(b)-x(a)}%;height:12px;top:7px"></i>`:`<b style="left:${x(a)}%"></b>`}</div><div class="v">${v}</div></div>`).join('')+'<div class="fscale"><span>600 TCN</span><span>350 TCN</span><span>100 TCN</span></div></div>'}
if($('#nhip')){const c=()=>{const n=+$('#nhip').value,p=Math.round(4000/n),h=Math.floor(p/60);$('#nhipo').textContent=n+' lần mỗi phút';
$('#nhipr').innerHTML=`${h?h+' giờ ':''}${p%60} phút mỗi ngày<small>4.000 lần một ngày, và 40.000 lần sau mười ngày.</small>`};$('#nhip').addEventListener('input',c);c()}
// Nhật ký 5
$$('.wow0,#wow').forEach(e=>e.innerHTML=[['6',6],['E',14],['Q',26],['U',30],['J',19],['5',5]].map(([l,v],i)=>bar(`${l} <small>(giây ${i*12}–${i*12+12})</small>`,v/30*80,v)).join(''));
if($('#gio'))$('#gio').innerHTML=[['Big Ear, 1977–1984',3.6,'3,6 giờ'],['META',8,'8 giờ'],['Hobart',84,'84 giờ'],['Dàn kính Allen',100,'hơn 100 giờ'],['Cần nghe thêm',1488,'1.488 giờ (62 ngày)','un']].map(([l,h,v,c])=>bar(l,h/1488*(innerWidth<600?42:70),v,c)).join('');
if($('#nhat')){const N=[[.25,'6 giờ'],[.5,'12 giờ'],[1,'1 ngày'],[2,'2 ngày'],[5,'5 ngày'],[8,'8 ngày'],[12,'12 ngày'],[20,'20 ngày'],[30,'30 ngày'],[60,'60 ngày'],[100,'100 ngày'],[365,'1 năm']];
const f=x=>x<1e-4?'dưới 0,01%':x<.1?vn(x*100,2)+'%':vn(x*100,0)+'%';
const c=()=>{const [d,t]=N[+$('#nhat').value],m=.15/d,g=m*Math.exp(-m),s=Math.exp(-8/d);$('#nhato').textContent=t;$('#nhat').setAttribute('aria-valuetext',t);
$('#nhatb').innerHTML=bar('Big Ear gặp đúng một lần',g*80,f(g))+bar('192 giờ sau đó im lặng',s*80,f(s));
$('#nhatr').innerHTML=`${f(g*s)}<small>là khả năng cả hai điều cùng xảy ra. Nếu nghe thêm 62 ngày mà nguồn vẫn phát như vậy, khả năng gặp lại ít nhất một lần là ${1-Math.exp(-62/d)>.995?'trên 99%':f(1-Math.exp(-62/d))}.</small>`};$('#nhat').addEventListener('input',c);c()}
// Nhật ký 6
$$('.chuky0,#chuky').forEach(e=>e.innerHTML=[['3 năm, 37 tháng',3,37],['8 năm, 99 tháng',8,99],['11 năm, 136 tháng',11,136],['19 năm, 235 tháng',19,235]].map(([l,n,t])=>{const d=Math.abs(t*29.530589-n*365.24219)/n*100;return bar(l,d/100*70,d<1?vn(d,1)+' ngày (11 giờ)':vn(d,1)+' ngày',n==19?'':'un')}).join(''));
if($('#banh')){const G=[[0,64,0,1],[102,38,1,-64/38],[102,48,1,-64/38],[174,24,2,64/38*2],[174,127,2,64/38*2],[333,32,3,-254/19]];
const rang=(n)=>{let d='';for(let i=0;i<n;i++){const a=i/n*2*Math.PI,b=(i+.5)/n*2*Math.PI;d+=(i?'L':'M')+((n+1.4)*Math.cos(a)).toFixed(2)+' '+((n+1.4)*Math.sin(a)).toFixed(2)+'L'+((n-1.4)*Math.cos(b)).toFixed(2)+' '+((n-1.4)*Math.sin(b)).toFixed(2)}return d+'Z'};
const M=['#a5d6b0','#f2b6d6','#a9c6f0','#ff8d78'];
$('#banh').innerHTML='<svg viewBox="-70 -132 440 264" role="img" aria-label="Ba cặp bánh răng: 64 với 38, 48 với 24, 127 với 32" style="width:100%;height:auto;display:block">'+[4,2,0,1,3,5].map(i=>{const [x,n,m]=G[i];return `<g transform="translate(${x} 0)"><g class="q" data-i="${i}"><path d="${rang(n)}" fill="${M[m]}" fill-opacity=".14" stroke="${M[m]}" stroke-width="1"/><path d="M0 0H${n-4}" stroke="${M[m]}" stroke-width="2"/></g></g>`}).join('')+[[0,-40,64],[102,-18,38],[102,64,48],[174,17,24],[174,-100,127],[333,18,32]].map(([x,y,n])=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-weight="700" fill="#f1ecf2">${n}</text>`).join('')+'</svg>';
const c=()=>{const y=+$('#quay').value;$('#quayo').textContent=vn(y,2)+' năm';$$('#banh .q').forEach(g=>g.setAttribute('transform',`rotate(${(G[g.dataset.i][3]*y*360)%360})`));
$('#quayr').innerHTML=`Mặt Trăng đi ${vn(y*254/19,1)} vòng<small>Trừ đi ${vn(y,2)} vòng của Mặt Trời, còn ${vn(y*235/19,1)} tháng âm lịch.${y==19?' Cả hai kim cùng về đúng vạch cũ: hết một chu kỳ.':''}</small>`};$('#quay').addEventListener('input',c);c()}
// Nhật ký 7
$$('.doan0').forEach(e=>e.innerHTML=[['Đạo Xu, thế kỷ 12',6],['Sự Lâm Quảng Ký, thế kỷ 13–14',6],['Thân Báo, 1915',8]].map(([l,n])=>bar(l,n*10,n+' trên 8')).join(''));
if($('#dt')){const D=['Hai tay nâng trời','Giương cung bắn chim điêu','Nâng một tay','Ngoái nhìn phía sau','Lắc đầu vẫy đuôi','Nhón gót rồi hạ xuống','Nắm tay trừng mắt','Hai tay nắm chân'];
const B=[['Ngửa lòng bàn tay nâng lên, trị tam tiêu','Trái gan phải phổi, như bắn chim điêu','Đông tây nâng riêng, yên tỳ vị','Quay lại mà nhìn, chữa mệt mỏi tổn thương','Vẫy đuôi, trừ bệnh ở tim','','','Hai tay nắm chân, trị lưng eo'],
['Ngửa đầu nâng lên, thuận tam tiêu','Trái gan phải phổi, như bắn chim điêu','Đông tỳ nâng riêng, kiêm tây vị','Năm mệt ngoái nhìn, bảy tổn thương điều hòa','Cá vẫy đuôi, thông khí tim','','','Hai tay nắm chân, vững ở eo'],
['Nâng lên một lượt, điều lý tam tiêu','Trái gan phải phổi, như bắn chim điêu','~Nâng một tay, nhưng nói về gan và thận','Năm mệt ngoái nhìn, bảy tổn thương điều hòa','Cá bơi vẫy đuôi, thông tim','','','Tay nắm hai chân, chỉnh ở eo'],
['Đan tay nâng lên khoảng không','','','~Lắc nhẹ cổ, nhìn trái nhìn phải','','','','Cúi đầu nắm chân nhiều lần']];
const ve=i=>{const b=B[i],g=b.filter(x=>x[0]=='~').length,c=b.filter(x=>x).length-g;
$('#dt').innerHTML='<ul class="time">'+D.map((t,k)=>{const x=b[k];return `<li><b>${!x?'○':x[0]=='~'?'△':'●'} ${k+1}</b><span><b style="color:inherit">${t}</b><br>${x?x.replace('~',''):'Không thấy'}</span></li>`}).join('')+'</ul>';
$('#dtr').innerHTML=`${c+(i==2?g:0)} trên 8 động tác<small>${['Có thêm thế "chầu trời" và nuốt nước bọt, bản 1915 không còn.','Có thêm thế "chầu trời" và nuốt nước bọt, bản 1915 không còn.','Tính cả động tác thứ ba: cùng cách làm, khác nội tạng được nhắc tới.','Chưa tính một động tác gần giống. Phần lớn bài này là gõ răng, xoa lưng và khuấy lưỡi.'][i]}</small>`};
$('#ban').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=[...$$('#ban button')];s.forEach(x=>x.setAttribute('aria-pressed',x==b));ve(s.indexOf(b))});ve(0)}
// Nhật ký 8
$$('.xu0').forEach(e=>e.innerHTML=[['Tới tuổi 110',1119,'1.119 người'],['Tới 113',132,'khoảng 132'],['Tới 116',15.5,'khoảng 15'],['Tới 119',1.8,'khoảng 2']].map(([l,n,v])=>bar(l,n/1119*(innerWidth<600?45:62),v)).join(''));
if($('#so110')){const N=[500,1119,2000,5000,10000,20000,50000,100000];
const tinh=()=>{const n=N[+$('#so110').value],s=$('#qua').value/100,p=t=>(1-Math.pow(1-Math.pow(s,t-110),n))*100;
const f=x=>x>=99.5?'hơn 99%':x<.1?'dưới 0,1%':vn(x,x<10?1:0)+'%';
$('#so110o').textContent=n.toLocaleString('vi-VN');$('#quao').textContent=$('#qua').value+'%';
$('#kl').innerHTML=[['Vượt 122 tuổi 164 ngày',122+164/365.25],['Vượt 125 tuổi',125],['Vượt 130 tuổi',130]].map(([l,t])=>bar(l,p(t)*(innerWidth<600?.5:.75),f(p(t)))).join('');
$('#klr').innerHTML=`Kỷ lục thường gặp: ${vn(110+Math.log(1-Math.pow(.5,1/n))/Math.log(s),1)} tuổi<small>Ba thanh là khả năng có ít nhất một người vượt mỗi mốc.</small>`};
$('#so110').addEventListener('input',tinh);$('#qua').addEventListener('input',tinh);tinh()}
}

// Tổng lượt xem từ GoatCounter; ô này ẩn nếu không tải được
{const b=document.getElementById('luot-xem');if(b&&location.hostname.endsWith('github.io'))fetch('https://dauvetcoxua.goatcounter.com/counter/TOTAL.json').then(r=>r.ok?r.json():null).then(d=>{if(!d||!d.count)return;b.querySelector('dd').textContent=d.count.replace(/[^0-9]/g,'').replace(/\B(?=(\d{3})+$)/g,'.');b.hidden=false}).catch(()=>{})}
