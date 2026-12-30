/* Vật phẩm bản 7: chỉ số, kỹ năng, bộ trang bị, thành tựu. Nạp sau data.js */
const STAT={atk:['Sức đánh','%','bolt'],xp:['XP','%','up'],crit:['Chí mạng','%','star'],sh:['Vỏ sò','%','shell'],luk:['May mắn','%','clover'],hp:['Tim','','heart']};
/* k: loại kỹ năng, v: độ mạnh. Tính trong SKT ở dưới */
const SKT={bolt:v=>['Sấm Truyền',`Mỗi 3 câu đúng liền nhau, sét đánh trùm thêm ${v} sát thương`],
revive:()=>['Tái Sinh','Hết tim thì sống lại 1 lần với 2 tim'],
fifty:v=>['Mắt Thần',`Trong trận, ${v} câu chọn đầu tiên bớt 1 đáp án sai`],
shield:v=>['Khiên Sóng',`Chặn ${v} đòn phản công đầu tiên`],
time:v=>['Ngưng Giờ',`Thêm ${v} giây ở Đấu tốc độ và Xây cầu`],
keep:v=>['Giữ Nhịp',`Sai ${v} lần mỗi bài vẫn không mất chuỗi`],
dbl:v=>['Nhân Đôi',`${v}% cơ hội nhận gấp đôi vỏ sò mỗi câu đúng`],
flow:v=>['Đà Tiến',`Chuỗi từ 3 câu: thêm ${v}% XP`],
first:v=>['Khai Cuộc',`Đòn đầu tiên mạnh gấp ${v} lần`],
burn:v=>['Thiêu Đốt',`Mỗi câu trong chuỗi cộng ${v}% sát thương, tối đa 10 câu`],
heal:v=>['Hồi Sức',`Cứ ${v} câu đúng trong trận hồi 1 tim`],
box:v=>['Tay Săn Rương',`Xong chặng có ${v}% cơ hội thêm 1 rương gỗ`],
exec:v=>['Kết Liễu',`Trùm còn dưới 30% máu: thêm ${v}% sát thương`]};
const SETS={cang:{n:'Dân Cảng',c:'#7fc8c0',2:{xp:6,sh:10},4:{xp:14,hp:1}},bien:{n:'Hải Vương',c:'#3aa8ff',2:{atk:12,sh:10},4:{atk:28,hp:1}},rung:{n:'Rừng Xanh',c:'#8fd45a',2:{xp:10,luk:6},4:{xp:24,hp:1}},bang:{n:'Băng Vĩnh Cửu',c:'#7fe3ff',2:{crit:6,atk:10},4:{crit:14,hp:1}},
sao:{n:'Tinh Tú',c:'#b58bff',2:{xp:14,crit:5},4:{xp:36,luk:15}},troi:{n:'Thiên Quang',c:'#ffe9a8',2:{hp:1,xp:8},4:{hp:2,xp:24}},lua:{n:'Hừng Đông',c:'#ff9d2e',2:{atk:20,crit:5},4:{atk:48,crit:10}},bao:{n:'Bão Tố',c:'#ff4b6e',2:{atk:24,luk:8},4:{atk:60,crit:15}}};
{const D={ // id: tên (món mới), bậc, chỉ số, kỹ năng, bộ, lời kể
h1:['',0,'xp3','','cang','Bà ngoại Pip đan bằng len cứu từ tàu đắm.'],h2:['',0,'xp2 sh4','','','Che nắng, che cả tiếng thở dài.'],
h7:['Vòng hoa anh đào',1,'xp6 luk3','','rung','Mỗi cánh hoa nhớ một lời khen.'],h3:['',1,'xp5 atk4 hp1','','','Đội lên là nói to hơn hẳn.'],h8:['Mũ cướp biển',1,'sh12 atk5','','bien','Chủ cũ chỉ cướp thời gian rảnh.'],
h4:['',2,'xp11 crit3','flow12','','Chóp mũ luôn chỉ về phía màn sương.'],h9:['Mũ sừng Bắc Hải',2,'atk13 hp1','shield1','','Rèn trong tiếng hò của mười hai thủy thủ.'],h10:['Sừng hươu pha lê',2,'xp9 crit5','keep1','bang','Gõ nhẹ vào sẽ vang đúng nốt La.'],
h5:['',3,'xp18 atk12 hp1','flow25','lua','Chỉ sáng khi người đội nói thật lòng.'],h11:['Vầng hào quang thiên thần',3,'xp20 hp2','revive1','troi','Nhẹ đến mức quên là đang đội.'],
h6:['',4,'atk32 crit10 hp1','bolt300','bao','Bẻ được từ Rồng Bão trong đêm biển lặng.'],h12:['Vương miện Tinh Tú',4,'xp38 luk12 crit6','flow40','sao','Một hệ mặt trời nhỏ, vẫn còn quay.'],
w1:['',0,'atk6','','cang','Soi được cả chữ viết tay của bác sĩ.'],w2:['',0,'atk4 xp2','','','Vẫy một cái, cả bến quay lại nhìn.'],w7:['Cần câu ông Finn',0,'sh8 atk3','','','Câu được nhiều từ hơn cá.'],
w3:['',1,'atk12 crit2','','','San hô vẫn đang lớn thêm mỗi năm.'],w8:['Mỏ neo sắt',1,'atk15','','','Nặng bằng một câu xin lỗi.'],w9:['Cung lá non',1,'atk9 crit5','','rung','Mũi tên tự tìm đúng từ còn thiếu.'],
w4:['',2,'atk22 crit5','burn3','bien','Ba ngạnh: nghe, nói, nhớ.'],w10:['Lưỡi hái trăng khuyết',2,'atk18 crit9','exec40','sao','Gặt những lời nói dối.'],w11:['Sách phép biết nói',2,'xp12 atk12','fifty2','troi','Lật sai trang là nó tự ho.'],
w5:['',3,'atk38 crit8','first3','lua','Rút ra đúng lúc mặt trời chạm nước.'],w12:['Thương băng cực bắc',3,'atk32 crit14','burn5','bang','Không bao giờ tan, kể cả khi nổi giận.'],
w6:['',4,'atk55 crit12 xp10','fifty4','','Biển nghe lời người cầm nó.'],w13:['Búa sấm',4,'atk62 crit16','bolt450','bao','Người im lặng không nhấc nổi.'],
a7:['Vòng lá gió',0,'xp3 luk2','','cang','Lá không rơi, chỉ đi vòng.'],a1:['',1,'sh10 xp3','','bien','Mỗi bong bóng giữ một chữ.'],a8:['Tuyết đầu mùa',1,'crit4 xp4','','bang','Rơi quanh năm, không ướt áo.'],
a2:['',2,'luk9 xp6','box15','rung','Chúng tụ lại nơi có người đang cố.'],a3:['',2,'xp12 luk4','time12','','Mượn của biển, trả trước bình minh.'],a9:['Cánh bướm mộng',2,'crit8 sh12','dbl15','','Vỗ cánh ở đây, sóng nổi ở kia.'],a10:['Vòng pha lê hộ thể',2,'hp2 atk8','shield2','','Bảy viên, mỗi viên một ngày.'],
a4:['',3,'atk24 xp12','revive1','lua','Cháy hết rồi lại mọc.'],a11:['Cánh thiên thần',3,'xp20 hp2','heal5','troi','Lông vũ ghi bằng mực trắng.'],
a5:['',4,'xp34 luk15','box35','bao','Bầu trời nợ Pip một lời cảm ơn.'],a6:['',4,'atk34 xp20 crit8','fifty3','','Chữ trên vòng đổi theo người đọc.'],a12:['Hố đen nuốt sương',4,'atk30 luk18 sh25','exec80','sao','Màn sương sợ đúng một thứ này.'],
p1:['',0,'sh6','','cang','Đi ngang nhưng nghĩ thẳng.'],p2:['',0,'xp2 luk2','','','Ngủ 23 tiếng, tiếng còn lại để ngáp.'],p7:['Vịt vàng bồn tắm',0,'sh5 xp1','','','Quạc.'],
p3:['',1,'xp5 sh8','','','Trực đêm ở bến, trả công bằng cá.'],p8:['Rùa chở nhà',1,'hp1 xp4','','','Chậm mà chưa bao giờ trễ phà.'],
p4:['',2,'sh20 xp6','dbl15','bang','Bơi trên trời khi biển đông người.'],p9:['Sứa đèn lồng',2,'luk8 xp7','heal6','bien','Đèn đường của đáy biển.'],p10:['Cáo lửa',2,'atk14 crit5','burn3','rung','Đuôi cháy nhưng chăn không cháy.'],p11:['Dơi bão',2,'atk16 luk5','first2','bao','Nghe được cả chữ bạn định nói.'],
p5:['',3,'atk26 sh20','burn5','lua','Mới tập phun lửa, đứng xa một chút.'],p12:['Phượng hoàng con',3,'xp16 hp1 luk8','revive1','troi','Nở ra từ một câu chào buổi sáng.'],
p6:['',4,'xp30 sh35 luk12','dbl35','sao','Bờm là dải ngân hà thu nhỏ.']};
for(const id in D){const [n,r,s,k,set,t]=D[id];let i=ITEMS.find(x=>x.id===id);if(!i)ITEMS.push(i={id,g:'',s:{h:'hat',w:'hand',a:'aura',p:'pet'}[id[0]],isNew:1});if(n)i.n=n;i.r=r;i.t=t;i.set=set;i.st=Object.fromEntries(s.split(' ').map(x=>[x.match(/[a-z]+/)[0],+x.match(/\d+/)[0]]));if(k)i.k=[k.match(/[a-z]+/)[0],+k.match(/\d+/)[0]]}}
const ART=['h','w','a','p'].flatMap(s=>[...Array(13)].map((_,i)=>s+(i+1))).filter(id=>ITEMS.some(i=>i.id===id));
/* thành tựu: khóa, tên, mô tả, mốc */
const ACH=[['noi','Mở miệng','Luyện tổng cộng N câu',[50,200,600,1500,4000]],['nho','Trí nhớ dài','Nhớ lâu N mẫu câu',[5,20,60,150,300]],['ngay','Đều tay','Học N ngày, không cần liền nhau',[3,10,30,75,180]],['chuoi','Không vấp','Đạt chuỗi N câu đúng',[8,15,25,40,60]],['trum','Thợ săn sương','Hạ N trùm',[1,3,8,20,50]],['thap','Leo cao','Lên tầng N của Tháp vô tận',[5,10,20,35,50]],['do','Nhà sưu tầm','Có N món khác nhau',[5,12,24,36,49]],['bo','Đủ bộ','Có đủ 4 món của N bộ',[1,2,4,6,8]],['cuong','Lò rèn','Cường hóa N lần',[3,10,30,80,160]],['truyen','Người kể chuyện','Xem xong N tập truyện',[1,2,3,4,6]]];
/* phước lành trong tháp */
const BUFF=[['atk','Gió thuận','Thêm 25% sức đánh',{atk:25}],['crit','Mắt ưng','Thêm 12% chí mạng',{crit:12}],['heal','Canh nóng','Hồi 2 tim',{heal:2}],['sh','Túi vá','Vỏ sò trong tháp thêm 60%',{sh:60}],['fifty','Lời nhắc','4 câu chọn kế tiếp bớt 1 đáp án',{fifty:4}],['shield','Phao cứu sinh','Chặn 2 đòn kế tiếp',{shield:2}],['xp','Trang sách ướt','XP trong tháp thêm 40%',{xp:40}]];
const CHECK=[['15 vỏ sò',{sh:15}],['25 vỏ sò',{sh:25}],['1 rương gỗ',{w:1}],['35 vỏ sò',{sh:35}],['50 vỏ sò',{sh:50}],['1 rương gỗ',{w:1}],['1 rương vàng',{g:1}]];
const EVT=[['game','Đấu tốc độ'],['rain','Mưa từ'],['flip','Lật thẻ'],['bridge','Xây cầu'],['echo','Tiếng vang']];
SKINS.push({id:'snow',n:'Đảo tuyết',lv:4,sky:['#3a6ea5','#fff1e6'],w:['#5fb0d0','#1c5a80'],sun:'#fffbe8',hill:'#cfe3ee',top:'#123f63',v:{'--sea':'light-dark(#1d6a99,#9fdcff)','--sf':'light-dark(#e6f3fa,#12354f)','--bg':'light-dark(#fff,#08202f)','--line':'light-dark(#bcdcec,#235a7e)','--cta':'#c2361a'}},
{id:'heaven',n:'Đảo trên mây',lv:7,sky:['#3b7dd8','#fff0d2'],w:['#dcecff','#9cc4f5'],sun:'#fff4c4',hill:'#d6e8ff',top:'#1f4fa3',v:{'--sea':'light-dark(#2459b8,#a9caff)','--sf':'light-dark(#e8f0fd,#1a305c)','--bg':'light-dark(#fff,#0c1b3a)','--line':'light-dark(#c0d5f5,#2f4f8c)','--cta':'#b5521a'}},
{id:'neon',n:'Phố neon',lv:14,sky:['#0a0322','#ff3d8f'],w:['#5a0f7a','#12042e'],sun:'#ffd34d',hill:'#3b0f63',top:'#14062e',v:{'--sea':'light-dark(#a3148c,#ff7ae0)','--sf':'light-dark(#fbe6f8,#2c1050)','--bg':'light-dark(#fff,#0f0424)','--line':'light-dark(#eebfe6,#55268a)','--cta':'#d11272'}});
SKINS.sort((a,b)=>a.lv-b.lv);
