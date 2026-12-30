// Nội dung truyện: thêm tập mới bằng cách thêm một object cùng cấu trúc.
// lines: [ai nói, câu tiếng Anh, nghĩa]; chunks: [câu mẫu, nghĩa, ghi chú]
const EPS=[
{id:'e1',t:'Nhầm va li',place:'Trên chuyến phà cuối',who:'Theo',clue:'Chìa khóa đồng',
sum:'Bạn lên chuyến phà cuối đến Port Lumen. Chiếc va li trong tay bạn không phải của bạn.',
lines:[['Theo','Good evening. Is everything all right?','Chào buổi tối. Mọi chuyện ổn chứ?'],
['You',"I think there's been a mistake.",'Tôi nghĩ có nhầm lẫn gì đó.'],
['Theo','What happened?','Có chuyện gì vậy?'],
['You',"This isn't my suitcase.",'Đây không phải va li của tôi.'],
['Theo','Hmm. It looks just like yours. What does yours have inside?','Hừm. Trông y hệt của bạn mà. Trong va li của bạn có gì?'],
['You','Mine has a red sticker on it.','Cái của tôi có dán một miếng sticker đỏ.'],
['Theo',"Nobody else is on this ferry tonight. Just you and me.",'Tối nay trên phà không có ai khác. Chỉ có bạn và tôi.'],
['You','Could you help me find it?','Anh giúp tôi tìm nó được không?']],
q:['Vì sao chuyện này kỳ lạ?',['Trên phà không có hành khách nào khác','Theo làm mất vé','Va li bị hỏng khóa'],0],
chunks:[["I think there's been a mistake.",'Tôi nghĩ có nhầm lẫn gì đó.','Cách báo lỗi lịch sự, không đổ lỗi cho ai.'],
["This isn't my suitcase.",'Đây không phải va li của tôi.','Thay “suitcase” bằng order, room, seat đều dùng được.'],
['Mine has a red sticker on it.','Cái của tôi có dán một miếng sticker đỏ.','“Mine” thay cho “my suitcase”, khỏi lặp từ.'],
['Could you help me find it?','Anh giúp tôi tìm nó được không?','“Could you…” mềm hơn “Can you…”.'],
["I'll be right back.",'Tôi quay lại ngay.','Nói khi rời đi một lát.']],
goal:'Giải thích cho Theo rằng bạn cầm nhầm va li, tả va li của bạn và nhờ anh giúp.',open:"You're back. So, tell me again. What's wrong with the suitcase?",
cliff:'Theo mở va li. Bên trong chỉ có một chiếc chìa khóa đồng và tấm ảnh cũ. Người trong ảnh có khuôn mặt giống hệt bạn.'},
{id:'e2',t:'Quán không ngủ',place:'Quán cà phê của Mara',who:'Mara',clue:'Tấm ảnh năm 1974',
sum:'Nửa đêm, chỉ một quán còn sáng đèn. Cô chủ quán nhìn bạn như thể đã quen từ lâu.',
lines:[['Mara',"Come in, it's freezing. What can I get you?",'Vào đi, lạnh cóng rồi. Bạn dùng gì nào?'],
['You','Could I get a hot chocolate, please?','Cho tôi một ly sô-cô-la nóng nhé?'],
['Mara','Sure. For here or to go?','Được. Uống tại đây hay mang đi?'],
['You',"For here, please. It's been a long day.",'Uống tại đây ạ. Hôm nay dài quá.'],
['Mara','You look familiar. Have we met before?','Trông bạn quen lắm. Mình gặp nhau chưa nhỉ?'],
['You',"I don't think so. It's my first time here.",'Tôi nghĩ là chưa. Đây là lần đầu tôi đến đây.'],
['Mara','That photo in your hand. Where did you get it?','Tấm ảnh trên tay bạn. Bạn lấy ở đâu ra?'],
['You','To be honest, I have no idea.','Thật lòng thì tôi chẳng biết nữa.']],
q:['Mara phản ứng thế nào khi gặp bạn?',['Thấy bạn quen mặt','Đuổi bạn ra ngoài','Không để ý đến bạn'],0],
chunks:[['Could I get a hot chocolate, please?','Cho tôi một ly sô-cô-la nóng nhé?','Mẫu gọi món tự nhiên: Could I get + món + please.'],
["For here, please. It's been a long day.",'Uống tại đây ạ. Hôm nay dài quá.','Câu trả lời cho “For here or to go?”.'],
["It's my first time here.",'Đây là lần đầu tôi đến đây.','Không cần “I come here”, chỉ cần “my first time”.'],
['To be honest, I have no idea.','Thật lòng thì tôi chẳng biết nữa.','“I have no idea” tự nhiên hơn “I don’t know” lặp lại.'],
['Can I pay by card?','Tôi trả bằng thẻ được không?','Đi với “by card”, còn tiền mặt là “in cash”.']],
goal:'Gọi đồ uống và một món ăn nhẹ, hỏi giá, rồi hỏi Mara về tấm ảnh.',open:"Take a seat anywhere you like. What can I get you tonight?",
cliff:'Mara lật mặt sau tấm ảnh. Có dòng chữ mờ: “Room 9, 1974.” Cô thì thầm: “Khách sạn đó không có phòng số 9.”'},
{id:'e3',t:'Phòng số 9',place:'Khách sạn Tern',who:'Ivy',clue:'Sổ khách bị xé trang',
sum:'Bạn cần chỗ ngủ, và cần biết vì sao một căn phòng lại biến mất khỏi sơ đồ.',
lines:[['Ivy','Welcome to the Tern Hotel. Do you have a reservation?','Chào mừng đến khách sạn Tern. Bạn có đặt phòng trước không?'],
['You',"No, I don't. Do you have any rooms available?",'Tôi không. Ở đây còn phòng trống không?'],
['Ivy','We have one left. How many nights?','Còn đúng một phòng. Bạn ở mấy đêm?'],
['You','Just two nights. Is breakfast included?','Hai đêm thôi. Có kèm bữa sáng không?'],
['Ivy',"Yes, it is. Here's your key. Room eight.",'Có ạ. Chìa khóa của bạn đây. Phòng số tám.'],
['You','What about room nine?','Còn phòng số chín thì sao?'],
['Ivy',"I'm sorry. There is no room nine.",'Xin lỗi. Không có phòng số chín.'],
['You','Are you sure? I have a key for it.','Cô chắc chứ? Tôi có chìa khóa phòng đó.']],
q:['Bạn nhận được phòng số mấy?',['Phòng 8','Phòng 9','Phòng 2'],0],
chunks:[['Do you have any rooms available?','Ở đây còn phòng trống không?','“Available” đứng sau danh từ.'],
['Is breakfast included?','Có kèm bữa sáng không?','Thay bằng wifi, tax, delivery để hỏi thứ khác.'],
['What about room nine?','Còn phòng số chín thì sao?','“What about…?” để hỏi thêm về một thứ khác.'],
['Are you sure? I have a key for it.','Cô chắc chứ? Tôi có chìa khóa phòng đó.','Hỏi lại lịch sự, xuống giọng nhẹ.'],
['Could I check out a little later?','Tôi trả phòng muộn hơn một chút được không?','Dùng “a little later” nghe nhẹ nhàng hơn.']],
goal:'Nhận phòng, hỏi về bữa sáng và wifi, rồi khéo léo hỏi Ivy chuyện phòng số 9.',open:"Good evening! Checking in? How many nights will you be staying?",
cliff:'Ba giờ sáng, bạn nghe tiếng gõ. Không phải từ cửa, mà từ bức tường cạnh giường. Chìa khóa đồng vừa khít một ổ khóa giấu sau tấm gương.'},
{id:'e4',t:'Đường ra bến cũ',place:'Chợ sáng Port Lumen',who:'Mara',clue:'Bản đồ vẽ tay',
sum:'Sau tấm gương là một bản đồ vẽ tay. Bạn phải hỏi đường, và không phải ai cũng muốn chỉ.',
lines:[['You','Excuse me, how do I get to the old pier?','Xin lỗi, đến bến tàu cũ đi đường nào ạ?'],
['Mara',"You again! It's not far. Go straight, then turn left at the bakery.",'Lại là bạn! Không xa đâu. Đi thẳng rồi rẽ trái ở tiệm bánh.'],
['You','Sorry, could you say that again?','Xin lỗi, cô nói lại được không?'],
['Mara',"Straight ahead, then left. It's across from the fish market.",'Đi thẳng, rồi rẽ trái. Nó đối diện chợ cá.'],
['You','How long does it take on foot?','Đi bộ mất bao lâu?'],
['Mara','About ten minutes. But nobody goes there anymore.','Khoảng mười phút. Nhưng chẳng ai tới đó nữa đâu.'],
['You','Why not?','Sao lại không?'],
['Mara','Ask Finn. He still turns on the light every night.','Hãy hỏi ông Finn. Đêm nào ông ấy cũng thắp đèn.']],
q:['Rẽ trái ở đâu?',['Ở tiệm bánh','Ở chợ cá','Ở khách sạn'],0],
chunks:[['Excuse me, how do I get to the old pier?','Xin lỗi, đến bến tàu cũ đi đường nào ạ?','“How do I get to…” là mẫu hỏi đường chuẩn nhất.'],
['Sorry, could you say that again?','Xin lỗi, cô nói lại được không?','Câu cứu nguy khi nghe không kịp. Hãy dùng thật nhiều.'],
['How long does it take on foot?','Đi bộ mất bao lâu?','Đổi thành “by taxi”, “by bus” khi cần.'],
["It's across from the fish market.",'Nó đối diện chợ cá.','“Across from” nghĩa là đối diện.'],
["I think I'm lost.",'Tôi nghĩ tôi bị lạc rồi.','Đọc rõ âm cuối /st/ của “lost”.']],
goal:'Hỏi đường ra bến tàu cũ, xin nói lại khi chưa rõ, hỏi mất bao lâu, rồi hỏi về ông Finn.',open:"Morning! You look a bit lost. Where are you trying to go?",
cliff:'Ở bến cũ, chiếc va li thật của bạn nằm ngay ngắn trên ghế. Sticker đỏ vẫn còn. Bên cạnh là một mảnh giấy: “Hãy đến báo với June trước khi trời tối.”'},
{id:'e5',t:'Người ở cửa sổ',place:'Đồn cảnh sát',who:'June',clue:'Bóng người trên tháp',
sum:'Thanh tra June muốn nghe toàn bộ câu chuyện. Bạn phải kể lại từ đầu, đúng thứ tự.',
lines:[['June','Start from the beginning. When did you arrive?','Kể từ đầu đi. Bạn đến đây khi nào?'],
['You','I got here last night, on the last ferry.','Tôi đến tối qua, trên chuyến phà cuối.'],
['June','And then what happened?','Rồi chuyện gì xảy ra?'],
['You','Someone took my bag while I was sleeping.','Ai đó đã lấy túi của tôi lúc tôi đang ngủ.'],
['June','Did you see their face?','Bạn có thấy mặt người đó không?'],
['You','Not really. He was tall, with a grey coat.','Không rõ lắm. Ông ấy cao, mặc áo khoác xám.'],
['June','A grey coat. That sounds like Finn.','Áo khoác xám. Nghe giống ông Finn.'],
['You',"He didn't look dangerous. He looked sad.",'Trông ông ấy không nguy hiểm. Ông ấy trông buồn.']],
q:['Người bạn thấy trông như thế nào?',['Cao, áo khoác xám','Thấp, đội mũ đỏ','Trẻ, tóc vàng'],0],
chunks:[['I got here last night.','Tôi đến đây tối qua.','“Got here” tự nhiên hơn “arrived here” khi nói chuyện.'],
['Someone took my bag while I was sleeping.','Ai đó đã lấy túi của tôi lúc tôi đang ngủ.','Kể chuyện: hành động ngắn (took) + bối cảnh (was sleeping).'],
['He was tall, with a grey coat.','Ông ấy cao, mặc áo khoác xám.','Tả người ngắn gọn bằng “with”.'],
["He didn't look dangerous. He looked sad.",'Trông ông ấy không nguy hiểm. Ông ấy trông buồn.','“Look + tính từ”, không cần “like”.'],
['And then I heard a noise.','Rồi tôi nghe thấy một tiếng động.','“And then” nối các sự việc khi kể.']],
goal:'Kể cho June nghe chuyện đã xảy ra theo thứ tự và tả người bạn nhìn thấy.',open:"Have a seat. I need the whole story. What happened on the ferry?",
cliff:'June đẩy một tờ báo năm 1974 về phía bạn. Tiêu đề: “Người giữ hải đăng mất tích trong bão.” Người phụ nữ trong ảnh có họ giống họ của bạn.'},
{id:'e6',t:'Ngọn hải đăng',place:'Đỉnh hải đăng',who:'Finn',clue:'Bức thư chưa gửi',
sum:'Hai trăm bậc thang. Ở trên cùng, Finn đã chờ bạn suốt năm mươi năm.',
lines:[['Finn','You came. I was afraid you would leave.','Cháu đến rồi. Ta cứ sợ cháu sẽ bỏ đi.'],
['You','Why did you switch my suitcase?','Vì sao ông tráo va li của cháu?'],
['Finn',"I'm sorry. I didn't know how else to bring you here.",'Ta xin lỗi. Ta không biết cách nào khác để đưa cháu đến đây.'],
['You','You could have just told me.','Ông đã có thể nói thẳng với cháu mà.'],
['Finn','Your grandmother saved my life. I never thanked her.','Bà của cháu đã cứu mạng ta. Ta chưa bao giờ cảm ơn bà.'],
['You',"I wish I had known her.",'Ước gì cháu đã được biết bà.'],
['Finn','She wrote you a letter. Before you were even born.','Bà viết cho cháu một bức thư. Từ trước cả khi cháu ra đời.'],
['You',"Thank you. It means a lot to me.",'Cảm ơn ông. Điều này rất có ý nghĩa với cháu.']],
q:['Vì sao Finn tráo va li?',['Để đưa bạn đến hải đăng','Để lấy tiền của bạn','Vì ông nhìn nhầm'],0],
chunks:[['You could have just told me.','Ông đã có thể nói thẳng với cháu mà.','Trách nhẹ về chuyện đã qua. Nói nhanh thành “could’ve”.'],
['I wish I had known her.','Ước gì cháu đã được biết bà.','Tiếc về quá khứ: I wish + had + V3.'],
['It means a lot to me.','Điều này rất có ý nghĩa với cháu.','Cảm ơn sâu sắc hơn “thank you very much”.'],
["I didn't mean to hurt you.",'Tôi không cố ý làm bạn tổn thương.','“Didn’t mean to” nghĩa là không cố ý.'],
["Let's keep in touch.",'Mình giữ liên lạc nhé.','Câu chia tay ấm áp, đọc nối “keep in”.']],
goal:'Hỏi Finn vì sao ông làm vậy, nói cảm xúc thật của bạn, rồi cảm ơn và chia tay.',open:"The light is warm up here. Ask me anything. I owe you the truth.",
cliff:'Thư viết: “Nếu cháu đọc được những dòng này, ngọn đèn vẫn sáng. Giờ đến lượt cháu kể tiếp.” Chìa khóa hải đăng nay là của bạn.'}
];
const SCENES=[['Phỏng vấn xin việc','a friendly hiring manager interviewing the learner for an office job'],
['Họp với khách nước ngoài','a foreign client in a project status meeting, asking about progress and a delay'],
['Làm quen bạn mới','a stranger at a friend’s party who enjoys small talk'],
['Ở sân bay','an airline agent handling a missed connection'],
['Đi khám bệnh','a doctor asking about simple symptoms; never give real medical advice'],
['Trả lại món hàng','a shop assistant handling a return without a receipt']];
const TOPICS=['Kể về một ngày làm việc của bạn','Kể về một chuyến đi đáng nhớ','Món ăn bạn thích và cách làm','Một người ảnh hưởng đến bạn','Điều bạn muốn thay đổi trong năm tới','Một bộ phim bạn vừa xem'];
// Cặp âm người Việt hay lẫn hoặc bỏ âm cuối
const PAIRS=[['rice','rise','Âm cuối /s/ và /z/'],['wife','wine','Âm cuối /f/ và /n/'],['ship','sheep','/ɪ/ ngắn và /iː/ dài'],['think','sink','/θ/ và /s/'],['back','bag','Âm cuối /k/ và /g/'],['light','right','/l/ và /r/'],['bat','bad','Âm cuối /t/ và /d/'],['pan','ban','/p/ bật hơi và /b/'],['full','fool','/ʊ/ và /uː/'],['bed','bad','/e/ và /æ/'],['three','tree','/θr/ và /tr/'],['wash','watch','/ʃ/ và /tʃ/'],['like','light','Âm cuối /k/ và /t/'],['they','day','/ð/ và /d/']];
// Mẫu câu theo chủ đề. aim: mục tiêu được ưu tiên trong buổi học hằng ngày.
const AIMS=[['life','Giao tiếp hằng ngày'],['work','Công việc'],['travel','Du lịch'],['exam','IELTS và phỏng vấn']];
const PACKS=[
{id:'p1',t:'Bắt chuyện',aim:'life',s:[["How's your day going?",'Hôm nay của bạn thế nào?','Tự nhiên hơn “How are you?” với người đã quen mặt.'],['What do you do for a living?','Bạn làm nghề gì?','Đừng hỏi “What is your job?”, nghe hơi cứng.'],["I'm originally from Vietnam.",'Tôi gốc ở Việt Nam.','“Originally” dùng khi hiện sống ở nơi khác.'],['How do you know Anna?','Sao bạn quen Anna?','Câu mở chuyện rất hợp ở bữa tiệc.'],['That sounds like fun.','Nghe vui đấy.','Phản hồi ngắn để giữ câu chuyện.'],['What do you do in your free time?','Lúc rảnh bạn thường làm gì?','Có thể đổi thành “for fun”.'],['It was great talking to you.','Nói chuyện với bạn rất vui.','Câu kết lịch sự trước khi rời đi.'],['Do you want to grab a coffee sometime?','Hôm nào đi cà phê không?','“Grab” nghe thoải mái hơn “drink”.']]},
{id:'p2',t:'Cảm xúc và ý kiến',aim:'life',s:[["I'm not in the mood today.",'Hôm nay tôi không có hứng.','“In the mood for + món/việc” nghĩa là đang thèm, đang muốn.'],['I totally agree with you.','Tôi hoàn toàn đồng ý với bạn.','Nói “I agree”, không nói “I am agree”.'],['I see it a little differently.','Tôi nhìn chuyện này hơi khác.','Cách không đồng ý mà vẫn nhẹ nhàng.'],["I'm really looking forward to it.",'Tôi rất mong đến lúc đó.','Sau “to” là danh từ hoặc V-ing.'],['That must be hard for you.','Chuyện đó hẳn là khó cho bạn.','Cách đồng cảm mà không phán xét.'],["I can't make up my mind.",'Tôi chưa quyết định được.','“Make up my mind” nghĩa là quyết định.'],["It's not a big deal.",'Không có gì to tát đâu.','Dùng để trấn an người khác.'],["I'm so proud of you.",'Tôi rất tự hào về bạn.','Đi với giới từ “of”.']]},
{id:'p3',t:'Họp hành',aim:'work',s:[["Let's get started.",'Mình bắt đầu nhé.','Câu mở đầu cuộc họp.'],["Could you walk me through it?",'Bạn giải thích từng bước cho tôi nhé?','“Walk someone through” nghĩa là hướng dẫn từng bước.'],["We're a little behind schedule.",'Chúng tôi hơi trễ tiến độ.','Ngược lại là “ahead of schedule”.'],["I'll look into it today.",'Hôm nay tôi sẽ xem xét việc đó.','“Look into” nghĩa là tìm hiểu, kiểm tra.'],["Can we go over that again?",'Mình xem lại phần đó được không?','“Go over” nghĩa là xem lại.'],["I'm not sure I follow you.",'Tôi chưa hiểu rõ ý bạn.','Lịch sự hơn “I don’t understand”.'],["Let me get back to you on that.",'Để tôi trả lời bạn việc đó sau.','Dùng khi chưa có câu trả lời ngay.'],["What are the next steps?",'Các bước tiếp theo là gì?','Câu chốt cuộc họp.']]},
{id:'p4',t:'Khách hàng và email',aim:'work',s:[["I'm calling about your order.",'Tôi gọi về đơn hàng của bạn.','“Calling about” nêu lý do gọi.'],["Sorry to keep you waiting.",'Xin lỗi vì để bạn chờ.','Dùng sau khi để khách giữ máy.'],["Could you send me a screenshot?",'Bạn gửi tôi ảnh chụp màn hình được không?','Rất hay dùng khi hỗ trợ lỗi.'],["We're working on it right now.",'Chúng tôi đang xử lý ngay đây.','Báo khách là việc đang được làm.'],["It should be fixed by tomorrow.",'Việc này chắc sẽ sửa xong trước ngày mai.','“By” nghĩa là trễ nhất vào lúc đó.'],["Is there anything else I can help with?",'Tôi còn giúp được gì nữa không?','Câu kết cuộc gọi hỗ trợ.'],["Just a quick reminder about the meeting.",'Nhắc nhanh bạn về cuộc họp.','Nhắc việc mà không gây áp lực.'],["Thanks for your patience.",'Cảm ơn bạn đã kiên nhẫn.','Tích cực hơn việc xin lỗi nhiều lần.']]},
{id:'p5',t:'Sân bay và di chuyển',aim:'travel',s:[["I'd like a window seat, please.",'Cho tôi ghế cạnh cửa sổ nhé.','Ghế lối đi là “aisle seat”, đọc /aɪl/.'],["Where is the boarding gate?",'Cổng lên máy bay ở đâu?','“Gate” là cổng lên máy bay.'],["My luggage hasn't arrived.",'Hành lý của tôi chưa đến.','“Luggage” không đếm được, không thêm s.'],["I'm here on vacation.",'Tôi đến đây du lịch.','Trả lời câu “What’s the purpose of your visit?”.'],["Could you take me to this address?",'Anh chở tôi đến địa chỉ này nhé?','Đưa địa chỉ cho tài xế xem.'],["Does this bus go downtown?",'Xe buýt này có vào trung tâm không?','“Downtown” không cần “to”.'],["How much is it to the airport?",'Đi ra sân bay hết bao nhiêu?','Hỏi giá trước khi lên taxi.'],["You can drop me off here.",'Cho tôi xuống đây được rồi.','“Drop off” là cho xuống, “pick up” là đón.']]},
{id:'p6',t:'Ăn uống và mua sắm',aim:'travel',s:[["A table for two, please.",'Cho tôi bàn hai người.','Nói khi vừa bước vào quán.'],["What do you recommend?",'Bạn gợi ý món nào?','Câu hỏi giúp bắt chuyện với phục vụ.'],["I'm allergic to peanuts.",'Tôi bị dị ứng đậu phộng.','Đi với “to”. Hãy luôn báo trước khi gọi món.'],["Could we get the bill, please?",'Cho chúng tôi xin hóa đơn.','Ở Mỹ thường nói “the check”.'],["Do you have this in a smaller size?",'Cái này có cỡ nhỏ hơn không?','Đổi “size” thành “color” để hỏi màu.'],["Can I try this on?",'Tôi thử cái này được không?','“Try on” chỉ dùng cho đồ mặc.'],["I'm just looking, thanks.",'Tôi chỉ xem thôi, cảm ơn.','Trả lời người bán một cách lịch sự.'],["I'd like to return this.",'Tôi muốn trả lại món này.','“Exchange” là đổi sang món khác.']]},
{id:'p7',t:'Trả lời IELTS Speaking',aim:'exam',s:[["To be honest, I've never thought about it.",'Thật lòng tôi chưa từng nghĩ về điều đó.','Câu mua thời gian rất tự nhiên.'],["It depends on the situation.",'Còn tùy tình huống.','Luôn là “depend on”.'],["What I like most is the food.",'Điều tôi thích nhất là đồ ăn.','Cấu trúc “What I like most is…” nhấn ý tốt.'],["I'd say it's about fifty-fifty.",'Tôi cho là khoảng năm mươi năm mươi.','“I’d say” giúp ý kiến nghe mềm hơn.'],["The main reason is that it saves time.",'Lý do chính là nó tiết kiệm thời gian.','Nêu ý rồi giải thích ngay.'],["For example, my sister works from home.",'Ví dụ, chị tôi làm việc ở nhà.','Ví dụ cụ thể giúp bài nói dài và rõ.'],["Compared to the past, life is easier.",'So với trước đây, cuộc sống dễ hơn.','Mở câu so sánh, hay gặp ở Part 3.'],["If I had the chance, I'd go back.",'Nếu có cơ hội, tôi sẽ quay lại.','Điều kiện loại 2, hợp để kết Part 2.']]},
{id:'p8',t:'Phỏng vấn xin việc',aim:'exam',s:[["I have three years of experience.",'Tôi có ba năm kinh nghiệm.','“Experience” ở đây không thêm s.'],["I'm responsible for customer support.",'Tôi phụ trách hỗ trợ khách hàng.','Sau “for” là danh từ hoặc V-ing.'],["I work well under pressure.",'Tôi làm việc tốt dưới áp lực.','Nên kèm theo một ví dụ thật.'],["One thing I'm proud of is my teamwork.",'Một điều tôi tự hào là khả năng làm việc nhóm.','Dẫn vào điểm mạnh mà không khoe.'],["I'm still working on my English.",'Tôi vẫn đang rèn tiếng Anh.','Nói điểm yếu theo hướng đang cải thiện.'],["I'm looking for a new challenge.",'Tôi đang tìm thử thách mới.','Trả lời câu vì sao đổi việc.'],["What does a typical day look like?",'Một ngày làm việc thường như thế nào?','Câu hỏi ngược cho nhà tuyển dụng.'],["When can I expect to hear back?",'Khi nào tôi sẽ nhận được phản hồi?','“Hear back” nghĩa là nhận hồi âm.']]}];
const EXAMS=[['IELTS Part 1',['Do you work or are you a student?','What do you like about your hometown?','How do you usually relax after a long day?']],
['IELTS Part 2',['Describe a journey you remember well. Say where you went, who you went with, what happened, and why you still remember it.']],
['IELTS Part 3',['Why do people enjoy travelling to other countries?','How has technology changed the way people travel?','Should tourists learn some of the local language?']],
['Phỏng vấn việc làm',['Tell me about yourself.','Tell me about a problem you solved at work.','Why should we hire you?']]];
// Kiểm tra nhanh, khó dần
const TEST=[['She ___ from Vietnam.',['is','are','be'],0],['I ___ coffee every morning.',['drink','drinking','am drink'],0],['We ___ to the beach last weekend.',['went','go','have gone'],0],['This bag is ___ than that one.',['cheaper','more cheap','cheapest'],0],["I've lived here ___ 2019.",['since','for','from'],0],['If it rains, we ___ at home.',['will stay','stayed','would have stayed'],0],['She asked me where I ___.',['lived','do I live','did live'],0],['I wish I ___ harder when I was at school.',['had studied','studied','have studied'],0]];
const RANKS=[[0,'Khách mới lên bờ'],[60,'Thủy thủ'],[250,'Hoa tiêu'],[700,'Thuyền trưởng'],[1500,'Người giữ hải đăng']];
// 90 câu lấy lại từ app "Shadowing mỗi ngày"
const BANK=[
{"id":"bA20","lv":"A2","t":"Buổi sáng","s":[["I usually wake up at six thirty.","Tôi thường thức dậy lúc sáu rưỡi."],["I drink a glass of water first.","Tôi uống một ly nước trước tiên."],["Then I make coffee for my wife.","Sau đó tôi pha cà phê cho vợ."],["We eat breakfast together at home.","Chúng tôi ăn sáng cùng nhau ở nhà."],["I leave the house before eight.","Tôi ra khỏi nhà trước tám giờ."]]},
{"id":"bA21","lv":"A2","t":"Ở văn phòng","s":[["Good morning, how are you today?","Chào buổi sáng, hôm nay bạn thế nào?"],["Can you send me the file, please?","Bạn gửi tôi file được không?"],["I have a meeting at ten.","Tôi có cuộc họp lúc mười giờ."],["Let me check my email first.","Để tôi kiểm tra email trước."],["Thanks a lot for your help.","Cảm ơn bạn nhiều vì đã giúp."]]},
{"id":"bA22","lv":"A2","t":"Đi chợ","s":[["How much are these apples?","Mấy quả táo này bao nhiêu tiền?"],["I would like two kilos, please.","Cho tôi hai ký."],["Do you have any fresh fish?","Chị có cá tươi không?"],["That is a little too expensive.","Cái đó hơi đắt một chút."],["Can I pay by card here?","Tôi trả bằng thẻ ở đây được không?"]]},
{"id":"bA23","lv":"A2","t":"Gia đình","s":[["My family lives in a small town.","Gia đình tôi sống ở một thị trấn nhỏ."],["I have one brother and two sisters.","Tôi có một anh trai và hai chị gái."],["My mother is a very good cook.","Mẹ tôi nấu ăn rất ngon."],["We visit my parents every weekend.","Chúng tôi thăm bố mẹ mỗi cuối tuần."],["My father likes to watch football.","Bố tôi thích xem bóng đá."]]},
{"id":"bA24","lv":"A2","t":"Thời tiết","s":[["It is very hot outside today.","Hôm nay ngoài trời rất nóng."],["Don't forget to bring an umbrella.","Đừng quên mang theo ô."],["It might rain this afternoon.","Chiều nay có thể mưa."],["I love the cool weather in autumn.","Tôi thích thời tiết mát mẻ mùa thu."],["The sky is clear and blue.","Bầu trời trong và xanh."]]},
{"id":"bA25","lv":"A2","t":"Cuối tuần","s":[["What did you do last weekend?","Cuối tuần trước bạn làm gì?"],["I went to the cinema with friends.","Tôi đi xem phim với bạn bè."],["We had dinner at a nice restaurant.","Chúng tôi ăn tối ở một nhà hàng ngon."],["On Sunday I stayed at home.","Chủ nhật tôi ở nhà."],["I cleaned my room and read a book.","Tôi dọn phòng và đọc sách."]]},
{"id":"bB10","lv":"B1","t":"Hỗ trợ khách hàng","s":[["Thank you for contacting us, how can I help you?","Cảm ơn đã liên hệ, tôi có thể giúp gì cho bạn?"],["Could you tell me what error message you see?","Bạn cho tôi biết thông báo lỗi bạn thấy được không?"],["I'm going to check this with our technical team.","Tôi sẽ kiểm tra việc này với đội kỹ thuật."],["It should be fixed by the end of the day.","Lỗi sẽ được sửa trước cuối ngày."],["Please let me know if the problem happens again.","Vui lòng báo tôi nếu lỗi xảy ra lần nữa."]]},
{"id":"bB11","lv":"B1","t":"Họp nhóm","s":[["Let's start the meeting, everyone is here now.","Bắt đầu họp thôi, mọi người đã đủ rồi."],["First, I'd like to review last week's tasks.","Đầu tiên tôi muốn xem lại việc tuần trước."],["We finished most of them on time.","Chúng ta đã xong phần lớn đúng hạn."],["There are still two reports we need to update.","Vẫn còn hai báo cáo cần cập nhật."],["Does anyone have questions before we finish?","Có ai có câu hỏi trước khi kết thúc không?"]]},
{"id":"bB12","lv":"B1","t":"Du lịch","s":[["I'm planning a short trip to the beach next month.","Tôi định đi biển một chuyến ngắn tháng sau."],["We booked a hotel that is close to the sea.","Chúng tôi đặt khách sạn gần biển."],["The flight takes about one hour and a half.","Chuyến bay mất khoảng một tiếng rưỡi."],["I want to try the local seafood there.","Tôi muốn thử hải sản địa phương ở đó."],["Could you recommend a good place to visit?","Bạn giới thiệu một nơi đáng đi được không?"]]},
{"id":"bB13","lv":"B1","t":"Sức khỏe","s":[["I've been trying to exercise three times a week.","Tôi đang cố tập thể dục ba lần một tuần."],["Walking after dinner helps me sleep better.","Đi bộ sau bữa tối giúp tôi ngủ ngon hơn."],["I should drink more water during the day.","Tôi nên uống nhiều nước hơn trong ngày."],["Sitting at a desk all day is bad for your back.","Ngồi bàn cả ngày không tốt cho lưng."],["Try to take a short break every hour.","Hãy cố nghỉ ngắn mỗi giờ."]]},
{"id":"bB14","lv":"B1","t":"Học tập","s":[["I'm learning English to improve my career.","Tôi học tiếng Anh để phát triển sự nghiệp."],["Listening is the hardest part for me.","Nghe là phần khó nhất với tôi."],["I practice for fifteen minutes every morning.","Tôi luyện mười lăm phút mỗi sáng."],["Watching videos with subtitles really helps.","Xem video có phụ đề thật sự có ích."],["The most important thing is to keep going.","Điều quan trọng nhất là kiên trì."]]},
{"id":"bB15","lv":"B1","t":"Mua sắm online","s":[["I ordered a new pair of shoes last night.","Tối qua tôi đặt một đôi giày mới."],["The delivery usually takes two or three days.","Giao hàng thường mất hai, ba ngày."],["Unfortunately, they sent me the wrong size.","Tiếc là họ gửi nhầm cỡ cho tôi."],["I'd like to return this item, please.","Tôi muốn trả lại món hàng này."],["When will I get my money back?","Khi nào tôi nhận lại tiền?"]]},
{"id":"bB20","lv":"B2","t":"Báo cáo sự cố","s":[["We've identified the cause of the issue and are working on a fix.","Chúng tôi đã tìm ra nguyên nhân và đang khắc phục."],["The problem only affects orders created after the latest update.","Lỗi chỉ ảnh hưởng đơn tạo sau bản cập nhật mới nhất."],["In the meantime, I'd suggest using the old report as a workaround.","Trong lúc chờ, tôi đề nghị dùng báo cáo cũ để tạm thời xử lý."],["I'll keep you updated as soon as there's any progress.","Tôi sẽ cập nhật ngay khi có tiến triển."],["We apologize for the inconvenience this has caused your team.","Xin lỗi vì sự bất tiện đã gây ra cho đội của bạn."]]},
{"id":"bB21","lv":"B2","t":"Quản lý thời gian","s":[["I've realized that checking email constantly kills my focus.","Tôi nhận ra kiểm tra email liên tục làm mất tập trung."],["Now I block two hours every morning for deep work.","Giờ tôi dành hai tiếng mỗi sáng cho việc cần tập trung."],["It's surprising how much more I get done that way.","Thật bất ngờ khi làm vậy tôi xong được nhiều việc hơn."],["The hardest part is saying no to unexpected requests.","Khó nhất là từ chối những yêu cầu bất chợt."],["But protecting your time is not the same as being rude.","Nhưng giữ thời gian không có nghĩa là bất lịch sự."]]},
{"id":"bB22","lv":"B2","t":"Công nghệ","s":[["Artificial intelligence is changing the way we work faster than expected.","AI đang thay đổi cách chúng ta làm việc nhanh hơn dự kiến."],["Many routine tasks can already be handled automatically.","Nhiều việc lặp lại đã có thể tự động xử lý."],["That doesn't mean people will become less important, though.","Tuy nhiên điều đó không có nghĩa con người kém quan trọng hơn."],["What matters is knowing which questions to ask.","Điều quan trọng là biết nên hỏi câu gì."],["Those who keep learning will benefit the most.","Người tiếp tục học hỏi sẽ được lợi nhiều nhất."]]},
{"id":"bB23","lv":"B2","t":"Góp ý công việc","s":[["I really appreciate the effort you put into this proposal.","Tôi rất trân trọng công sức bạn bỏ vào đề xuất này."],["Overall it's clear, but the budget section needs more detail.","Nhìn chung rõ ràng nhưng phần ngân sách cần chi tiết hơn."],["Would it be possible to add a short timeline as well?","Bạn có thể thêm một mốc thời gian ngắn không?"],["I think the client will want to see the risks up front.","Tôi nghĩ khách hàng muốn thấy rủi ro ngay từ đầu."],["Let's go through the revised version on Thursday.","Thứ năm mình cùng xem bản đã sửa nhé."]]},
{"id":"bB24","lv":"B2","t":"Thói quen tốt","s":[["Building a habit is less about motivation and more about consistency.","Xây thói quen ít phụ thuộc động lực, mà là sự đều đặn."],["Starting small makes it much easier to stick with something.","Bắt đầu nhỏ giúp dễ duy trì hơn nhiều."],["Even ten minutes a day adds up over a few months.","Mỗi ngày mười phút, vài tháng cũng thành nhiều."],["If you miss a day, just make sure you don't miss two.","Lỡ một ngày thì đừng để lỡ ngày thứ hai."],["Eventually it becomes part of who you are.","Rồi nó sẽ trở thành một phần con người bạn."]]},
{"id":"bB25","lv":"B2","t":"Đàm phán","s":[["We're interested in your offer, but the price is a bit higher than we expected.","Chúng tôi quan tâm đề xuất, nhưng giá hơi cao hơn dự kiến."],["Is there any flexibility if we sign a longer contract?","Có linh động không nếu chúng tôi ký hợp đồng dài hơn?"],["We could also consider paying part of it in advance.","Chúng tôi cũng có thể trả trước một phần."],["I'll need to discuss this with my manager before deciding.","Tôi cần trao đổi với quản lý trước khi quyết định."],["Can we schedule another call early next week?","Mình hẹn cuộc gọi khác đầu tuần sau được không?"]]},
];
/* ---------- phần game ---------- */
const RAR=[['Thường','#8fa3a6'],['Hiếm','#2f8cff'],['Sử thi','#b04dff'],['Truyền thuyết','#ffb020'],['Thần thoại','#ff3d6e']];
const PERK=[2,4,6,10,15];
const RATE={w:[60,26,10,3,1],g:[0,48,36,12,4]};
const SLOT={hat:'Mũ',hand:'Vũ khí',aura:'Hào quang',pet:'Bạn đồng hành'};
// Hình vẽ theo hệ tọa độ của Pip: đỉnh đầu ở (56,10), cánh trái ở (6,100)
const ITEMS=[
{id:'h1',n:'Mũ len ngư dân',s:'hat',r:0,g:'<path d="M26 20c0-32 60-32 60 0z" fill="#3f7d8c"/><path d="M23 14h66v10H23z" fill="#2b5b67"/><circle cx="56" cy="-7" r="6" fill="#f3d9a4"/>'},
{id:'h2',n:'Mũ rơm bến cảng',s:'hat',r:0,g:'<ellipse cx="56" cy="17" rx="46" ry="8" fill="#e6bd62"/><path d="M34 16c0-26 44-26 44 0z" fill="#f2d083"/><path d="M34 10h44v6H34z" fill="#d13d19"/>'},
{id:'h3',n:'Mũ thuyền trưởng',s:'hat',r:1,g:'<path d="M24 10c4-22 60-22 66 0z" fill="#fff"/><path d="M26 9h62v9H26z" fill="#123c5a"/><path d="M50 -6h12v14H50z" fill="#ffc933"/><path d="M56 18h40l-8 6H60z" fill="#0b2233"/>'},
{id:'h4',n:'Mũ phù thủy sương mù',s:'hat',r:2,g:'<ellipse cx="56" cy="17" rx="44" ry="7" fill="#3b1d66"/><path d="M34 15L64-34l14 49z" fill="#5a2c99"/><path d="M36 8h40l2 8H33z" fill="#ff7ad9"/><path class="tw" d="M64-16l2 5 5 1-4 3 1 5-4-3-5 3 2-5-4-3 5-1z" fill="#ffe08a"/>'},
{id:'h5',n:'Vương miện mặt trời',s:'hat',r:3,g:'<path d="M28 16l-4-30 16 13L56-22 72-1l16-13-4 30z" fill="#ffc21a"/><path d="M28 16h56v7H28z" fill="#d98a00"/><g class="tw"><circle cx="56" cy="8" r="5" fill="#ff3d3d"/><circle cx="38" cy="10" r="3" fill="#2fd1ff"/><circle cx="74" cy="10" r="3" fill="#2fd1ff"/></g>'},
{id:'h6',n:'Sừng Rồng Bão',s:'hat',r:4,g:'<path d="M32 14C10 6 8-18 18-34c2 18 14 26 28 34zM80 14c22-8 24-32 14-48-2 18-14 26-28 34z" fill="#ff3d6e"/><path d="M32 14C18 4 14-12 18-34c4 20 16 28 28 34zM80 14c14-10 18-26 14-48-4 20-16 28-28 34z" fill="#ffd1e0"/><path class="tw" d="M56-26l-8 17h7l-4 14 13-19h-8l6-12z" fill="#fff36b"/>'},
{id:'w1',n:'Đèn bão',s:'hand',r:0,g:'<path d="M4 96v14" stroke="#33474b" stroke-width="3"/><path d="M-6 110h20v24H-6z" fill="#ffd35c" stroke="#33474b" stroke-width="3"/>'},
{id:'w2',n:'Cờ hiệu đỏ',s:'hand',r:0,g:'<path d="M4 136V62" stroke="#8a5534" stroke-width="4"/><path d="M4 62l-28 10 28 12z" fill="#e6402a"/>'},
{id:'w3',n:'Kiếm san hô',s:'hand',r:1,g:'<path d="M2 104L-16 52l10-8 18 56z" fill="#7ec8ff"/><path d="M2 104L-6 44l18 56z" fill="#c9e9ff"/><path d="M-8 106l24-9 2 6-24 9z" fill="#ff7a5c"/><path d="M4 106l5-2 7 18-5 2z" fill="#5a3322"/>'},
{id:'w4',n:'Đinh ba biển sâu',s:'hand',r:2,g:'<path d="M4 138V58" stroke="#7d3cff" stroke-width="5"/><path d="M4 64c-20 0-20-10-20-30 6 6 8 14 12 16l8-26 8 26c4-2 6-10 12-16 0 20 0 30-20 30z" fill="#c79bff"/><circle class="tw" cx="4" cy="66" r="5" fill="#ff7ad9"/>'},
{id:'w5',n:'Trường kiếm Hừng Đông',s:'hand',r:3,g:'<path d="M0 104L-22 30l10-12L14 98z" fill="#fff3c4"/><path d="M0 104L-12 18l26 80z" fill="#ffc21a"/><path d="M-12 108l32-12 3 8-32 12z" fill="#b86a00"/><path d="M4 108l6-2 8 22-6 2z" fill="#6b2f12"/><circle class="tw" cx="5" cy="104" r="5" fill="#ff5d3a"/>'},
{id:'w6',n:'Quyền trượng Hải Vương',s:'hand',r:4,g:'<path d="M4 138V52" stroke="#ff3d6e" stroke-width="5"/><circle cx="4" cy="34" r="18" fill="#2b0b3d"/><circle class="tw" cx="4" cy="34" r="12" fill="#4df3ff"/><path d="M-18 40c-8-20 4-34 22-38-14 10-16 22-12 36zM26 40c8-20-4-34-22-38 14 10 16 22 12 36z" fill="#ff8fb0"/>'},
{id:'a1',n:'Bong bóng biển',s:'aura',r:1,g:'<g class="up" fill="none" stroke="#bfefff" stroke-width="3"><circle cx="-12" cy="90" r="8"/><circle cx="118" cy="60" r="10"/><circle cx="106" cy="120" r="6"/><circle cx="-4" cy="30" r="5"/></g>'},
{id:'a2',n:'Đàn đom đóm',s:'aura',r:2,g:'<g class="tw" fill="#eaff7a"><circle cx="-16" cy="70" r="4"/><circle cx="120" cy="40" r="4"/><circle cx="112" cy="104" r="3"/></g><g class="tw d" fill="#eaff7a"><circle cx="0" cy="14" r="3"/><circle cx="96" cy="-8" r="4"/><circle cx="-20" cy="118" r="3"/></g>'},
{id:'a3',n:'Vầng trăng bạc',s:'aura',r:2,g:'<circle cx="56" cy="50" r="76" fill="#e8e2ff" opacity=".35"/><path class="sp" d="M56-30a80 80 0 1 0 56 137A70 70 0 1 1 56-30z" fill="#d9ccff"/>'},
{id:'a4',n:'Cánh phượng hoàng',s:'aura',r:3,g:'<g class="fl"><path d="M22 74C-20 60-50 20-52-24c20 10 26 14 34 22-4-12-4-20 0-30 14 16 40 50 44 90z" fill="#ff7a1a"/><path d="M92 74c42-14 72-54 74-98-20 10-26 14-34 22 4-12 4-20 0-30-14 16-40 50-44 90z" fill="#ff7a1a"/><path d="M24 76C0 60-24 36-30 6c14 10 44 32 54 60zM90 76c24-16 48-40 54-70-14 10-44 32-54 60z" fill="#ffd34d"/></g>'},
{id:'a5',n:'Cực quang vĩnh cửu',s:'aura',r:4,g:'<circle class="tw" cx="56" cy="60" r="92" fill="#42ffd0" opacity=".28"/><g class="sp" fill="none" stroke-width="7" stroke-linecap="round"><path d="M-24 60a80 80 0 0 1 80-80" stroke="#42ffd0"/><path d="M136 60a80 80 0 0 1-80 80" stroke="#ff4fd8"/><path d="M56-20a80 80 0 0 1 80 80" stroke="#7a7dff"/><path d="M56 140a80 80 0 0 1-80-80" stroke="#fff36b"/></g>'},
{id:'a6',n:'Vòng sao cổ ngữ',s:'aura',r:4,g:'<circle cx="56" cy="60" r="84" fill="#ff3d6e" opacity=".2"/><g class="sp"><circle cx="56" cy="60" r="82" fill="none" stroke="#ff8fb0" stroke-width="3" stroke-dasharray="4 12"/><path d="M56-32l22 53 57 5-43 37 13 56-49-30-49 30 13-56-43-37 57-5z" fill="none" stroke="#ffd34d" stroke-width="3"/></g>'},
{id:'p1',n:'Cua tí hon',s:'pet',r:0,g:'<path d="M112 128l-8 8M144 128l8 8" stroke="#c0391b" stroke-width="4"/><ellipse cx="128" cy="124" rx="17" ry="11" fill="#e8603c"/><circle cx="108" cy="112" r="6" fill="#e8603c"/><circle cx="148" cy="112" r="6" fill="#e8603c"/><circle cx="123" cy="119" r="2" fill="#1a1210"/><circle cx="133" cy="119" r="2" fill="#1a1210"/>'},
{id:'p2',n:'Sao biển ngái ngủ',s:'pet',r:0,g:'<path d="M128 100l7 14 16 2-12 10 4 14-15-8-15 8 4-14-12-10 16-2z" fill="#ffb26b"/><path d="M121 121h5M131 121h5" stroke="#5a2b10" stroke-width="2"/>'},
{id:'p3',n:'Mèo giữ cảng',s:'pet',r:1,g:'<path d="M112 136c-2-22 4-30 16-30s18 8 16 30z" fill="#5a6b78"/><path d="M114 108l-2-14 9 6h14l9-6-2 14c0 12-28 12-28 0z" fill="#6f8290"/><circle class="tw" cx="122" cy="107" r="2.4" fill="#9dff7a"/><circle class="tw" cx="134" cy="107" r="2.4" fill="#9dff7a"/>'},
{id:'p4',n:'Cá voi mây',s:'pet',r:2,g:'<g class="bob"><path d="M104 40c0-22 46-26 52 0 6-2 8-8 6-14 8 4 12 14 4 22-8 14-62 18-62-8z" fill="#a98bff"/><path d="M106 44c10 14 40 14 50 2-6 14-44 16-50-2z" fill="#e6dcff"/><circle cx="118" cy="38" r="2.4" fill="#1d1038"/></g>'},
{id:'p5',n:'Rồng con giữ lửa',s:'pet',r:3,g:'<g class="bob"><path d="M128 50c20-14 34-6 36 8-10-4-16 0-20 8z" fill="#ff9d2e"/><ellipse cx="126" cy="64" rx="18" ry="16" fill="#e64a19"/><circle cx="112" cy="50" r="13" fill="#ff6a2b"/><path d="M104 40l-2-12 9 8M116 38l5-11 3 13" fill="#ffd34d"/><circle cx="108" cy="49" r="2.6" fill="#1a0a05"/><path class="tw" d="M98 56c-12 0-16 6-22 4 6 8 16 8 23 3z" fill="#ffd34d"/></g>'},
{id:'p6',n:'Kỳ lân tinh vân',s:'pet',r:4,g:'<g class="bob"><path d="M110 78c0-20 34-22 38-4l4 18h-7l-3-10h-20l-2 10h-7z" fill="#ffe3f1"/><path d="M112 74c-8-6-16-4-20 0 0-12 10-20 20-18l8 14z" fill="#ffe3f1"/><path class="tw" d="M104 56l-8-24 14 21z" fill="#fff36b"/><path d="M112 56c12-4 18 6 16 20-6-6-12-6-14-4zM148 74c12-2 14 8 10 18-4-6-8-8-12-8z" fill="#ff4fd8"/><circle cx="102" cy="65" r="2.2" fill="#2b0b3d"/></g>'}];
// Giao diện mở theo cấp. sky, sea: [trên, dưới]; fx: hạt bay trong cảnh
const SKINS=[
{id:'dusk',n:'Hoàng hôn',lv:1,sky:['#137f88','#ffb06b'],w:['#1a8b90','#07484f'],sun:'#ffe08a',hill:'#2a8d92',v:{}},
{id:'aurora',n:'Cực quang',lv:3,sky:['#0b1b4d','#1fae8e'],w:['#17637a','#071f3d'],sun:'#d8fff1',hill:'#1a5a7d',fx:'aur',top:'#0a2350',v:{'--sea':'light-dark(#1b4fa0,#56e0b8)','--sf':'light-dark(#e3eefc,#122c55)','--bg':'light-dark(#fff,#081a38)','--line':'light-dark(#b7cdee,#24457a)','--cta':'#7a35c9'}},
{id:'sakura',n:'Hoa anh đào',lv:5,sky:['#e87aa6','#ffd9c2'],w:['#c96a94','#6b2348'],sun:'#fff3e0',hill:'#c0638d',fx:'pet',top:'#6b2348',v:{'--sea':'light-dark(#a32c62,#ff9ec4)','--sf':'light-dark(#fde6ee,#481c33)','--bg':'light-dark(#fff,#2b0f1f)','--line':'light-dark(#f0bfd1,#6e3350)','--cta':'#b8255f'}},
{id:'deep',n:'Đáy đại dương',lv:8,sky:['#021b3a','#0b6fa3'],w:['#0a5b8c','#021226'],sun:'#7fe7ff',hill:'#0a4a78',fx:'bub',top:'#021b3a',v:{'--sea':'light-dark(#05629a,#5ad1ff)','--sf':'light-dark(#dff2fb,#0b2f4f)','--bg':'light-dark(#fff,#041a30)','--line':'light-dark(#a9d3ea,#1b4c74)','--cta':'#c23a12'}},
{id:'galaxy',n:'Ngân hà',lv:12,sky:['#12062e','#a1337f'],w:['#4b1d7a','#0d0424'],sun:'#ffd6f5',hill:'#4a1f78',fx:'star',top:'#12062e',v:{'--sea':'light-dark(#5b2aa8,#d59bff)','--sf':'light-dark(#eee4fb,#2b1650)','--bg':'light-dark(#fff,#150830)','--line':'light-dark(#cfb8ee,#4a2a80)','--cta':'#c21f66'}}];
const ISLES=['Bến Phà','Phố Đèn Vàng','Khách sạn Tern','Chợ Sương','Đồn Gác','Mũi Hải Đăng'];
const BOSS=[['Sương Câm','#7f9aa8','#c9dbe2','Nó nuốt tiếng nói của người mới đến.'],['Quạ Nuốt Lời','#3d3560','#8a7cc9','Bạn càng im lặng, nó càng lớn.'],['Gương Nói Dối','#2c7f7a','#9ff0e2','Nó lặp lại lỗi sai của bạn.'],['Bạch Tuộc Chợ Đêm','#a83a5b','#ff9fb6','Tám cánh tay bịt tám cái miệng.'],['Bóng Xám','#4a4f57','#aab3bf','Không ai nhớ nổi mặt nó.'],['Rồng Bão','#8a2be2','#ffd34d','Kẻ giữ mọi lời chưa kịp nói ở Port Lumen.']];
const QUESTS=[['Hoàn thành 1 chặng','m',1],['Trả lời 20 câu','s',20],['Đạt chuỗi 6 câu đúng','c',6],['Nghe đúng 3 cặp âm','er',3],['Ôn lại 5 câu cũ','r',5]];
/* ---------- micro-skills: từng kỹ năng nghe nhỏ. [câu đọc lên, câu có chỗ trống, đáp án đúng đứng đầu, câu viết đủ] ---------- */
const MICRO=[
{g:'từ lướt nhẹ',tip:'Các từ nhỏ như can, of, was, were thường đọc rất nhẹ và ngắn. Riêng “can’t” đọc mạnh, rõ nguyên âm.',s:[
['I can help you tonight.','I ___ help you tonight.',['can',"can't",'could']],
["I can't come to the party.",'I ___ come to the party.',["can't",'can','could']],
["She's one of the best.","She's one ___ best.",['of the','in the','at the']],
['There was a problem with the order.','There ___ problem with the order.',['was a','is a','was no']],
['He gave it to her yesterday.','He gave it to ___ yesterday.',['her','him','them']],
['We were at home all day.','We ___ at home all day.',['were','are',"weren't"]]]},
{g:'nối âm',tip:'Phụ âm cuối dính vào nguyên âm đầu của từ sau: “pick it up” nghe như “pi-ki-tup”.',s:[
['Can you pick it up?','Can you ___?',['pick it up','pick up','pick them up']],
['Turn it off, please.','___, please.',['Turn it off','Turn it on','Turn them off']],
['Check it out tomorrow.','___ tomorrow.',['Check it out','Check out','Check them out']],
["I'd like a cup of tea.","I'd like ___ tea.",['a cup of','a pot of','some cups of']],
['Look at it again.','___ again.',['Look at it','Look at that','Look at them']],
['I need an egg for this.','I need ___ for this.',['an egg','a leg','eggs']]]},
{g:'âm cuối',tip:'Nghe kỹ /t/, /d/, /s/, /z/ ở cuối từ. Chúng cho biết quá khứ, số nhiều hay ngôi thứ ba.',s:[
['I worked late on Friday.','I ___ late on Friday.',['worked','work','walked']],
['We watched the match together.','We ___ the match together.',['watched','watch','matched']],
['They closed the shop at nine.','They ___ the shop at nine.',['closed','close','opened']],
['My friends live nearby.','___ nearby.',['My friends live','My friend lives','My friend lived']],
['He finished the report.','He ___ the report.',['finished','finishes','published']],
['She needed two tickets.','She ___ two tickets.',['needed','needs','reads']]]},
{g:'nói rút gọn',tip:'Khi nói nhanh: going to thành gonna, want to thành wanna, have got to thành gotta, let me thành lemme.',s:[
["I'm gonna be late.","I'm ___ be late.",['going to','not going to','about to'],"I'm going to be late."],
['Do you wanna eat something?','Do you ___ eat something?',['want to','have to','need to'],'Do you want to eat something?'],
['I gotta go now.','I ___ go now.',['have got to','want to','can'],'I have got to go now.'],
["I should've called you.",'I ___ called you.',['should have','could have','would have'],'I should have called you.'],
["What're you doing later?",'___ doing later?',['What are you','What is he','Where are you'],'What are you doing later?'],
['Lemme check the schedule.','___ check the schedule.',['Let me','Let them','Let us'],'Let me check the schedule.']]},
{g:'số và giờ',tip:'Đuôi -teen kéo dài và nhấn ở cuối, đuôi -ty ngắn và nhấn ở đầu: fifTEEN, FIFty.',s:[
['The meeting is in room fifteen.','The meeting is in room ___.',['15','50','16']],
['It costs thirty dollars.','It costs ___ dollars.',['30','13','33']],
['My flight leaves at six forty.','My flight leaves at ___.',['6:40','6:14','7:40']],
['There are eighteen people.','There are ___ people.',['18','80','19']],
['She lives at number seventy.','She lives at number ___.',['70','17','77']],
['The train is at nine thirteen.','The train is at ___.',['9:13','9:30','5:13']]]}];
/* ---------- bài theo ngày: mỗi ngày một chủ đề, xoay vòng 28 ngày; có AI thì AI soạn bài mới thay thế ---------- */
const DAILY=[
['Dậy trễ',[['I overslept this morning.','Sáng nay tôi ngủ quên.'],['I barely made it on time.','Tôi suýt nữa thì trễ.'],['My alarm didn\'t go off.','Báo thức của tôi không kêu.'],['I skipped breakfast again.','Tôi lại bỏ bữa sáng.'],['I need to go to bed earlier.','Tôi cần đi ngủ sớm hơn.']]],
['Kẹt xe',[['I\'m stuck in traffic.','Tôi đang bị kẹt xe.'],['I\'ll be there in ten minutes.','Mười phút nữa tôi tới.'],['Start without me.','Cứ bắt đầu trước, đừng chờ tôi.'],['There was an accident on the bridge.','Có tai nạn trên cầu.'],['Next time I\'ll take the bus.','Lần sau tôi sẽ đi xe buýt.']]],
['Gọi điện thoại',[['Who am I speaking to?','Tôi đang nói chuyện với ai ạ?'],['You\'re breaking up.','Tiếng bạn bị ngắt quãng.'],['Can I call you back?','Tôi gọi lại cho bạn được không?'],['Hold on a second.','Chờ một chút nhé.'],['I\'ll text you the address.','Tôi sẽ nhắn địa chỉ cho bạn.']]],
['Rủ đi chơi',[['Are you free this weekend?','Cuối tuần này bạn rảnh không?'],['I\'m up for anything.','Làm gì tôi cũng chịu.'],['Let\'s meet at seven.','Mình gặp nhau lúc bảy giờ nhé.'],['Can I bring a friend?','Tôi dẫn theo một người bạn được không?'],['I\'ll pick you up.','Tôi sẽ đến đón bạn.']]],
['Từ chối khéo',[['I\'d love to, but I can\'t.','Tôi rất muốn, nhưng không được.'],['Maybe some other time.','Để dịp khác nhé.'],['I already have plans.','Tôi có hẹn rồi.'],['Thanks for asking me.','Cảm ơn bạn đã rủ.'],['I\'m not feeling well today.','Hôm nay tôi thấy không khỏe.']]],
['Món ngon',[['This tastes amazing.','Món này ngon tuyệt.'],['It\'s a little too spicy for me.','Hơi cay quá với tôi.'],['What\'s in this soup?','Món canh này có gì vậy?'],['I\'m full, thank you.','Tôi no rồi, cảm ơn.'],['You should try it.','Bạn nên thử món này.']]],
['Mất đồ',[['I can\'t find my wallet.','Tôi không tìm thấy ví.'],['I had it a minute ago.','Mới một phút trước còn đây.'],['Did you check your pockets?','Bạn tìm trong túi chưa?'],['I must have left it at home.','Chắc tôi để quên ở nhà.'],['Never mind, I found it.','Thôi khỏi, tôi tìm thấy rồi.']]],
['Máy tính hỏng',[['My laptop won\'t turn on.','Laptop của tôi không lên nguồn.'],['Have you tried restarting it?','Bạn thử khởi động lại chưa?'],['The screen keeps freezing.','Màn hình cứ bị treo.'],['I forgot my password.','Tôi quên mật khẩu.'],['It\'s working again now.','Giờ nó chạy lại rồi.']]],
['Thời tiết xấu',[['It\'s pouring outside.','Ngoài trời đang mưa như trút.'],['I got soaked on the way.','Tôi bị ướt sũng dọc đường.'],['It\'s supposed to clear up later.','Nghe nói lát nữa trời sẽ tạnh.'],['Let\'s wait until it stops.','Mình đợi tạnh mưa đã.'],['You can borrow my umbrella.','Bạn mượn ô của tôi cũng được.']]],
['Khen nhau',[['You did a great job.','Bạn làm tốt lắm.'],['That color looks good on you.','Màu đó hợp với bạn.'],['I really like your idea.','Tôi rất thích ý của bạn.'],['You\'re getting better every day.','Bạn tiến bộ mỗi ngày.'],['I couldn\'t have done it without you.','Không có bạn thì tôi không làm được.']]],
['Xin lỗi',[['I\'m sorry I\'m late.','Xin lỗi, tôi đến trễ.'],['It was my fault.','Đó là lỗi của tôi.'],['It won\'t happen again.','Chuyện đó sẽ không lặp lại.'],['I should have told you earlier.','Đáng lẽ tôi nên nói với bạn sớm hơn.'],['Don\'t worry about it.','Đừng bận tâm chuyện đó.']]],
['Tiền bạc',[['I\'m trying to save money.','Tôi đang cố tiết kiệm.'],['It\'s not worth the price.','Nó không đáng giá đó.'],['Can we split the bill?','Mình chia tiền nhé?'],['I\'ll pay you back tomorrow.','Mai tôi trả lại bạn.'],['I got a good deal on it.','Tôi mua được với giá hời.']]],
['Tập thể dục',[['I go running twice a week.','Tôi chạy bộ hai lần một tuần.'],['My legs are sore today.','Hôm nay chân tôi đau ê ẩm.'],['I\'m out of shape.','Tôi đang xuống sức.'],['Let\'s take a short break.','Nghỉ một chút đã.'],['Don\'t push yourself too hard.','Đừng ép mình quá sức.']]],
['Phim ảnh',[['Have you seen it yet?','Bạn xem phim đó chưa?'],['No spoilers, please.','Làm ơn đừng kể trước nội dung.'],['The ending surprised me.','Cái kết làm tôi bất ngờ.'],['It was better than I expected.','Nó hay hơn tôi tưởng.'],['I fell asleep halfway through.','Tôi ngủ quên giữa chừng.']]],
['Nhà cửa',[['I\'m looking for a new place.','Tôi đang tìm chỗ ở mới.'],['The rent is too high.','Tiền thuê cao quá.'],['It\'s close to my office.','Nó gần chỗ tôi làm.'],['The neighbors are really friendly.','Hàng xóm rất thân thiện.'],['When can I move in?','Khi nào tôi dọn vào được?']]],
['Việc nhà',[['It\'s your turn to do the dishes.','Đến lượt bạn rửa chén.'],['I just cleaned the kitchen.','Tôi vừa dọn bếp xong.'],['Can you take out the trash?','Bạn đổ rác giúp được không?'],['We\'re out of milk.','Nhà mình hết sữa rồi.'],['I\'ll do it after dinner.','Tôi sẽ làm sau bữa tối.']]],
['Ở nhà thuốc',[['I have a sore throat.','Tôi bị đau họng.'],['I\'ve had a fever since last night.','Tôi bị sốt từ tối qua.'],['Do I need a prescription?','Có cần đơn thuốc không?'],['How often should I take this?','Thuốc này uống bao lâu một lần?'],['I hope you feel better soon.','Mong bạn mau khỏe.']]],
['Ngày đầu đi làm',[['Nice to finally meet you.','Rất vui cuối cùng cũng gặp bạn.'],['Could you show me around?','Bạn dẫn tôi đi một vòng được không?'],['I\'m still learning the ropes.','Tôi vẫn đang làm quen việc.'],['Who should I ask about this?','Việc này tôi nên hỏi ai?'],['Everyone has been very helpful.','Mọi người giúp đỡ tôi rất nhiều.']]],
['Hạn chót',[['The deadline is this Friday.','Hạn chót là thứ Sáu này.'],['We\'re running out of time.','Chúng ta sắp hết thời gian.'],['Can we push it back a day?','Lùi lại một ngày được không?'],['I\'m almost done with it.','Tôi sắp làm xong rồi.'],['Let\'s focus on the important part.','Tập trung vào phần quan trọng đi.']]],
['Mạng xã hội',[['Did you see my message?','Bạn thấy tin nhắn của tôi chưa?'],['I spend too much time online.','Tôi lên mạng nhiều quá.'],['Can I add you on Facebook?','Tôi kết bạn Facebook với bạn nhé?'],['That video went viral.','Video đó lan truyền khắp nơi.'],['I turned off my notifications.','Tôi tắt thông báo rồi.']]],
['Kỷ niệm',[['I grew up in a small village.','Tôi lớn lên ở một ngôi làng nhỏ.'],['We used to play there every day.','Hồi đó ngày nào tụi tôi cũng chơi ở đó.'],['That takes me back.','Nghe mà nhớ ngày xưa.'],['I still remember that day.','Tôi vẫn nhớ ngày hôm đó.'],['Things were different back then.','Hồi đó mọi thứ khác lắm.']]],
['Ước mơ',[['I\'ve always wanted to travel.','Tôi luôn muốn đi du lịch.'],['I want to run my own business.','Tôi muốn tự kinh doanh.'],['It\'s never too late to start.','Bắt đầu lúc nào cũng không muộn.'],['One step at a time.','Từng bước một thôi.'],['I\'m working on it.','Tôi đang cố gắng đây.']]],
['Khi không hiểu',[['What do you mean by that?','Ý bạn là sao?'],['How do you spell it?','Từ đó đánh vần thế nào?'],['Could you speak more slowly?','Bạn nói chậm hơn được không?'],['Let me make sure I understand.','Để tôi chắc là tôi hiểu đúng.'],['Oh, now I get it.','À, giờ tôi hiểu rồi.']]],
['Thú cưng',[['Is your dog friendly?','Chó của bạn có hiền không?'],['She\'s scared of loud noises.','Nó sợ tiếng ồn lớn.'],['I have to feed the cat.','Tôi phải cho mèo ăn.'],['He follows me everywhere.','Đi đâu nó cũng theo tôi.'],['We adopted him last year.','Chúng tôi nhận nuôi nó năm ngoái.']]],
['Sinh nhật',[['Happy birthday! How old are you?','Chúc mừng sinh nhật! Bạn bao nhiêu tuổi?'],['You shouldn\'t have!','Bạn bày vẽ quá!'],['I got you a little something.','Tôi có món quà nhỏ cho bạn.'],['Make a wish.','Ước đi nào.'],['Who else is coming?','Còn ai đến nữa không?']]],
['Tranh luận nhẹ',[['I see your point.','Tôi hiểu ý bạn.'],['I\'m not so sure about that.','Tôi không chắc chuyện đó lắm.'],['Let\'s agree to disagree.','Thôi mỗi người một ý vậy.'],['You may be right.','Có thể bạn đúng.'],['That\'s not what I meant.','Ý tôi không phải vậy.']]],
['Mệt mỏi',[['I\'m exhausted.','Tôi kiệt sức rồi.'],['I need a day off.','Tôi cần nghỉ một ngày.'],['Take it easy.','Cứ từ từ, thư giãn đi.'],['It\'s been a tough week.','Tuần này vất vả thật.'],['A nap would be perfect.','Giờ mà được chợp mắt thì tuyệt.']]],
['Tin vui',[['Guess what happened today!','Đoán xem hôm nay có chuyện gì!'],['I got the job!','Tôi được nhận việc rồi!'],['I\'m so happy for you.','Tôi mừng cho bạn quá.'],['We should celebrate.','Mình phải ăn mừng mới được.'],['I can\'t believe it.','Tôi không tin nổi luôn.']]]];
/* ngân hàng kiểm tra: mỗi lần lấy 2 câu mỗi mức, ưu tiên câu chưa gặp. Đáp án đúng đứng đầu */
const TB={A1:[['She ___ from Vietnam.',['is','are','be']],['I ___ two brothers.',['have','has','am']],['___ is your name?',['What','Who','Where']],['They ___ like coffee.',["don't","doesn't","isn't"]],['There ___ three books on the table.',['are','is','be']],['“How are you?” “___”',["I'm fine, thanks.","I'm twenty.",'Yes, I am.']],['He can ___ very well.',['swim','swims','swimming']],['My birthday is ___ May.',['in','on','at']],['This is ___ umbrella.',['an','a','two']],['“Where do you live?” “___”',['In Da Nang.','At seven.','By bus.']]],
A2:[['We ___ to the beach last weekend.',['went','go','have gone']],['This bag is ___ than that one.',['cheaper','more cheap','cheapest']],['I was cooking when you ___.',['called','call','were calling']],["You ___ smoke here. It's not allowed.",["mustn't","don't have to",'may']],['There isn\'t ___ milk left.',['any','some','many']],['“Would you like some tea?” “___”',['Yes, please.','Yes, I like.','I would.']],["I'm going ___ my friend tomorrow.",['to visit','visit','visiting']],['He drives very ___.',['carefully','careful','care']],['She is good ___ maths.',['at','in','on']],['“I passed my exam!” “___”',['Congratulations!','Good luck!','Never mind.']]],
B1:[["I've lived here ___ 2019.",['since','for','from']],['If it rains, we ___ at home.',['will stay','stayed','would have stayed']],['The bridge ___ in 1990.',['was built','built','has built']],["He's the man ___ helped me.",['who','which','whose']],["I'm not used to ___ up early.",['getting','get','got']],['She told me she ___ tired.',['was','is','be']],['I look forward to ___ from you.',['hearing','hear','heard']],["You ___ see a doctor. That looks bad.",['should','would','might to']],['We ran ___ of milk this morning.',['out','off','away']],['“Do you mind if I sit here?” “___”',['Not at all.','Yes, please sit.','I mind.']]],
B2:[['I wish I ___ harder when I was at school.',['had studied','studied','have studied']],['She asked me where I ___.',['lived','do I live','did live']],['By next June, I ___ here for ten years.',['will have worked','will work','am working']],["If I'd known, I ___ you.",['would have called','would call','had called']],['He denied ___ the window.',['breaking','to break','break']],['Hardly ___ when the phone rang.',['had I sat down','I had sat down','did I sat down']],['The report needs ___ before Friday.',['to be finished','finish','to finishing']],["She can't ___ the noise any longer.",['put up with','put off','put on']],['Not only ___ late, but he also forgot the files.',['was he','he was','he did']],['The plan fell ___ at the last minute.',['through','over','down']]]};
/* nhịp chơi mỗi đảo một khác */
const PLAN=[['les','rl','story','flip','duel','boss'],['les','rain','story','rl','bridge','boss'],['les','rl','story','echo','rain','boss'],['les','bridge','story','rl','flip','boss'],['les','rl','story','duel','echo','boss'],['les','rain','story','rl','bridge','boss']];
const ECHO=[['ship','sheep','chip','cheap','sheet','seat'],['bat','bad','bag','back','bet','bed'],['light','right','night','like','ride','lie'],['three','tree','free','think','sink','thing'],['wash','watch','what','walk','work','word'],['fifteen','fifty','thirteen','thirty','sixteen','sixty']];
const MORESKIN=[
{id:'forest',n:'Rừng đom đóm',lv:6,sky:['#0d2f2a','#4f8a4a'],w:['#1d5a4a','#06201c'],sun:'#eaffb0',hill:'#1f5a3c',fx:'fly',top:'#06201c',v:{'--sea':'light-dark(#2f6b34,#a5e07a)','--sf':'light-dark(#e6f3df,#143a2c)','--bg':'light-dark(#fff,#08211b)','--line':'light-dark(#bcd9b0,#2b5a45)','--cta':'#b5471b'}},
{id:'volcano',n:'Đảo núi lửa',lv:10,sky:['#2a0a12','#ff5a2c'],w:['#7a1f1a','#1a0508'],sun:'#ffd36b',hill:'#5a1718',fx:'emb',top:'#1f070b',v:{'--sea':'light-dark(#a3261a,#ff9d6b)','--sf':'light-dark(#fde9e1,#43131a)','--bg':'light-dark(#fff,#22080d)','--line':'light-dark(#f0c3b3,#6b2628)','--cta':'#c22d12'}}];
SKINS.push(...MORESKIN);SKINS.sort((a,b)=>a.lv-b.lv);
// hiệu ứng hạt đi kèm từng món
const IFX={h4:'magic',h5:'gold',h6:'bolt',w3:'bub',w4:'magic',w5:'gold',w6:'magic',a1:'bub',a2:'fly',a3:'star',a4:'fire',a5:'aur',a6:'star',p4:'star',p5:'fire',p6:'aur'};
const LOOT={hat:'Mũ',hand:'Vũ khí',aura:'Hào quang',pet:'Bạn đồng hành'};
