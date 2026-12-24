// Phim ngắn hằng ngày của Tí Tồ (m) và Tí Te (f). Câu tự soạn.
// Mỗi phim: [mã, cảnh nền, tên, câu]. Mỗi câu: [ai nói, nghĩa, từ cách nhau bằng dấu cách, mẫu ngữ pháp, giải thích]. "一=yì" là đổi cách đọc trong câu đó.
window.PHIM=(()=>{const D={};`
我|wǒ|tôi, mình|ngã
你|nǐ|bạn|nhĩ
他|tā|anh ấy, em ấy|tha
我们|wǒ men|chúng ta|
你们|nǐ men|các bạn|
是|shì|là, đúng|thị
的|de|của, (từ nối)|đích
了|le|rồi (trợ từ)|liễu
吗|ma|không? (từ để hỏi)|
吧|ba|đi, nhé (cuối câu)|
呢|ne|còn… thì sao?|
啊|a|(từ đệm)|
哦|o|nhé (từ đệm)|
得|de|(nối động từ với mức độ)|đắc
不|bù|không|bất
没|méi|chưa, không có|một
很|hěn|rất|ngận
太|tài|quá|thái
真|zhēn|thật là|chân
也|yě|cũng|dã
还|hái|vẫn, còn|hoàn
就|jiù|là, thì (nhấn mạnh)|tựu
刚|gāng|vừa mới|cương
更|gèng|càng, hơn nữa|cánh
多|duō|nhiều|đa
少|shǎo|ít|thiểu
和|hé|và|hòa
跟|gēn|với, cùng|
在|zài|ở, đang|tại
从|cóng|từ (lúc, nơi)|tòng
往|wǎng|về phía|vãng
给|gěi|cho|cấp
有|yǒu|có|hữu
要|yào|muốn, cần|yếu
想|xiǎng|muốn, nghĩ|tưởng
会|huì|biết, sẽ|hội
能|néng|có thể|năng
可以|kě yǐ|được, có thể|khả dĩ
去|qù|đi|khứ
来|lái|đến|lai
到|dào|đến nơi|đáo
走|zǒu|đi|tẩu
回|huí|về|hồi
吃|chī|ăn|
喝|hē|uống|hát
做|zuò|làm|tố
看|kàn|xem|khán
说|shuō|nói|thuyết
读|dú|đọc|độc
学|xué|học|học
问|wèn|hỏi|vấn
买|mǎi|mua|mãi
卖|mài|bán|mại
放|fàng|đặt, để|phóng
带|dài|mang theo|đới
穿|chuān|mặc|xuyên
拍|pāi|chụp (ảnh)|phách
帮|bāng|giúp|bang
笑|xiào|cười|tiếu
游|yóu|bơi|du
开|kāi|lái (xe)|khai
请|qǐng|mời, làm ơn|thỉnh
祝|zhù|chúc|chúc
别|bié|đừng|biệt
快|kuài|nhanh, mau|khoái
早|zǎo|sớm|tảo
晚|wǎn|muộn|vãn
好|hǎo|tốt, được|hảo
冷|lěng|lạnh|lãnh
热|rè|nóng|nhiệt
冰|bīng|đá lạnh|băng
甜|tián|ngọt|điềm
香|xiāng|thơm|hương
棒|bàng|giỏi, tuyệt|bổng
美|měi|đẹp|mỹ
困|kùn|buồn ngủ|khốn
忙|máng|bận|mang
重|zhòng|nặng|trọng
长|cháng|dài|trường
够|gòu|đủ|cú
那|nà|vậy thì|na
这|zhè|đây, này|
这个|zhè ge|cái này|
这里|zhè li|ở đây|
哪里|nǎ li|đâu, chỗ nào|
什么|shén me|cái gì|
怎么|zěn me|thế nào|
怎么办|zěn me bàn|làm sao đây|
干什么|gàn shén me|làm gì|
什么时候|shén me shí hou|khi nào|
多少|duō shao|bao nhiêu|đa thiểu
多久|duō jiǔ|bao lâu|đa cửu
多大|duō dà|bao nhiêu tuổi|đa đại
几|jǐ|mấy|kỷ
几点|jǐ diǎn|mấy giờ|kỷ điểm
一|yī|một|nhất
二|èr|hai|nhị
三|sān|ba|tam
四|sì|bốn|tứ
八|bā|tám|bát
十|shí|mười|thập
十八|shí bā|mười tám|thập bát
二十|èr shí|hai mươi|nhị thập
三十|sān shí|ba mươi|tam thập
一百|yì bǎi|một trăm|nhất bách
一个|yí gè|một (cái, người)|nhất cá
三点|sān diǎn|ba giờ|tam điểm
七点|qī diǎn|bảy giờ|thất điểm
五点半|wǔ diǎn bàn|năm rưỡi|ngũ điểm bán
个|gè|cái (lượng từ)|cá
杯|bēi|cốc, ly|bôi
斤|jīn|cân (nửa ký)|cân
块|kuài|tệ, đồng|khối
把|bǎ|cái (có tay cầm)|bả
张|zhāng|tấm (lượng từ)|trương
家|jiā|nhà|gia
口|kǒu|người (trong nhà)|khẩu
号|hào|số|hiệu
每|měi|mỗi|mỗi
天|tiān|ngày|thiên
月|yuè|tháng|nguyệt
岁|suì|tuổi|tuế
点|diǎn|một ít|điểm
一点|yì diǎn|một chút|nhất điểm
一下|yí xià|một lát, một chút|nhất hạ
一起|yì qǐ|cùng nhau|nhất khởi
一共|yí gòng|tổng cộng|nhất cộng
有点|yǒu diǎn|hơi, có chút|hữu điểm
还是|hái shi|hay là|hoàn thị
可是|kě shì|nhưng mà|khả thị
但是|dàn shì|nhưng|đãn thị
的话|de huà|nếu… thì|đích thoại
当然|dāng rán|đương nhiên|đương nhiên
马上|mǎ shàng|ngay lập tức|mã thượng
大概|dà gài|khoảng|đại khái
有时候|yǒu shí hou|có lúc|hữu thời hậu
今天|jīn tiān|hôm nay|kim thiên
明天|míng tiān|ngày mai|minh thiên
昨天|zuó tiān|hôm qua|tạc thiên
今年|jīn nián|năm nay|kim niên
早上|zǎo shang|buổi sáng|tảo thượng
下午|xià wǔ|buổi chiều|hạ ngọ
晚上|wǎn shang|buổi tối|vãn thượng
周末|zhōu mò|cuối tuần|chu mạt
下次|xià cì|lần sau|hạ thứ
时间|shí jiān|thời gian|thời gian
小时|xiǎo shí|tiếng đồng hồ|tiểu thời
分钟|fēn zhōng|phút|phân chung
你好|nǐ hǎo|xin chào|nhĩ hảo
谢谢|xiè xie|cảm ơn|tạ tạ
对不起|duì bu qǐ|xin lỗi|
没关系|méi guān xi|không sao|một quan hệ
没事|méi shì|không sao|một sự
没问题|méi wèn tí|không vấn đề gì|một vấn đề
客气|kè qi|khách sáo|khách khí
辛苦|xīn kǔ|vất vả|tân khổ
喂|wéi|a lô|
哇|wā|oa, ôi|
哎呀|āi yā|ôi trời|
起床|qǐ chuáng|thức dậy|khởi sàng
起来|qǐ lái|dậy|khởi lai
洗脸|xǐ liǎn|rửa mặt|tẩy kiểm
刷牙|shuā yá|đánh răng|loát nha
洗手|xǐ shǒu|rửa tay|tẩy thủ
早饭|zǎo fàn|bữa sáng|tảo phạn
面包|miàn bāo|bánh mì|miến bao
牛奶|niú nǎi|sữa|ngưu nãi
回来|huí lái|về, trở về|hồi lai
回家|huí jiā|về nhà|hồi gia
菜|cài|món ăn, rau|thái
鱼|yú|cá|ngư
青菜|qīng cài|rau xanh|thanh thái
好吃|hǎo chī|ngon|
做饭|zuò fàn|nấu ăn|tố phạn
电视|diàn shì|tivi|điện thị
见|jiàn|gặp|kiến
路上|lù shang|trên đường|lộ thượng
堵车|dǔ chē|tắc đường|đổ xa
车|chē|xe|xa
出门|chū mén|ra khỏi nhà|xuất môn
咖啡|kā fēi|cà phê|
生气|shēng qì|giận|sinh khí
奶茶|nǎi chá|trà sữa|nãi trà
糖|táng|đường|đường
带走|dài zǒu|mang đi|đới tẩu
苹果|píng guǒ|táo|bình quả
钱|qián|tiền|tiền
尝尝|cháng chang|nếm thử|thường thường
火车站|huǒ chē zhàn|ga tàu|hỏa xa trạm
赶|gǎn|gấp, vội cho kịp|cản
坐好|zuò hǎo|ngồi vững|tọa hảo
护照|hù zhào|hộ chiếu|hộ chiếu
包|bāo|túi|bao
里|li|trong|lý
登机口|dēng jī kǒu|cửa lên máy bay|đăng cơ khẩu
前|qián|phía trước|tiền
飞机|fēi jī|máy bay|phi cơ
起飞|qǐ fēi|cất cánh|khởi phi
着急|zháo jí|sốt ruột|
快递|kuài dì|hàng chuyển phát|khoái đệ
门口|mén kǒu|cửa ra vào|môn khẩu
签名|qiān míng|ký tên|thiêm danh
等|děng|đợi|đẳng
东西|dōng xi|đồ đạc|đông tây
小心|xiǎo xīn|cẩn thận|tiểu tâm
打算|dǎ suàn|dự định|đả toán
爬山|pá shān|leo núi|ba sơn
想好|xiǎng hǎo|nghĩ xong|tưởng hảo
出发|chū fā|xuất phát|xuất phát
迟到|chí dào|đến muộn|trì đáo
生日|shēng rì|sinh nhật|sinh nhật
快乐|kuài lè|vui vẻ|khoái lạc
记得|jì de|nhớ|ký đắc
礼物|lǐ wù|quà|lễ vật
打开|dǎ kāi|mở ra|đả khai
希望|xī wàng|hy vọng|hy vọng
喜欢|xǐ huan|thích|hỷ hoan
蛋糕|dàn gāo|bánh kem|đản cao
下雨|xià yǔ|mưa|hạ vũ
伞|sǎn|ô, dù|tản
天气预报|tiān qì yù bào|dự báo thời tiết|thiên khí dự báo
衣服|yī fu|quần áo|y phục
感冒|gǎn mào|bị cảm|cảm mạo
大海|dà hǎi|biển|đại hải
风|fēng|gió|phong
舒服|shū fu|dễ chịu|thư phục
游泳|yóu yǒng|bơi|du vịnh
照片|zhào piàn|bức ảnh|chiếu phiến
人|rén|người|nhân
兄弟姐妹|xiōng dì jiě mèi|anh chị em|huynh đệ tỷ muội
弟弟|dì di|em trai|đệ đệ
上学|shàng xué|đi học|thượng học
中文|zhōng wén|tiếng Trung|Trung văn
练习|liàn xí|luyện tập|luyện tập
字|zì|chữ|tự
知道|zhī dào|biết|tri đạo
老师|lǎo shī|thầy cô|lão sư
工作|gōng zuò|công việc|công tác
公司|gōng sī|công ty|công ty
上班|shàng bān|đi làm|thượng ban
下班|xià bān|tan làm|hạ ban
经理|jīng lǐ|giám đốc, quản lý|kinh lý
请假|qǐng jià|xin nghỉ|thỉnh giá
假|jià|kỳ nghỉ|giá
发烧|fā shāo|sốt|phát thiêu
好好|hǎo hǎo|cho tốt, đàng hoàng|hảo hảo
休息|xiū xi|nghỉ ngơi|hưu tức
老板|lǎo bǎn|ông bà chủ|lão bản
货|huò|hàng|hóa
便宜|pián yi|rẻ|tiện nghi
发货|fā huò|gửi hàng|phát hóa
头疼|tóu téng|đau đầu|đầu đông
咳嗽|ké sou|ho|khái thấu
开始|kāi shǐ|bắt đầu|khai thủy
严重|yán zhòng|nghiêm trọng|nghiêm trọng
药|yào|thuốc|dược
医生|yī shēng|bác sĩ|y sinh
新年|xīn nián|năm mới|tân niên
恭喜|gōng xǐ|chúc mừng|cung hỷ
发财|fā cái|phát tài|phát tài
身体|shēn tǐ|sức khỏe, cơ thể|thân thể
健康|jiàn kāng|khỏe mạnh|kiện khang
过年|guò nián|ăn Tết|quá niên
老家|lǎo jiā|quê|lão gia
粽子|zòng zi|bánh chưng, bánh ú|tống tử
她|tā|cô ấy, bà ấy|tha
谁|shéi|ai|
书|shū|sách|thư
爸|bà|bố|
妈|mā|mẹ|
妈妈|mā ma|mẹ|
中国|zhōng guó|Trung Quốc|Trung Quốc
两|liǎng|hai|lưỡng
五|wǔ|năm|ngũ
年|nián|năm|niên
懂|dǒng|hiểu|đổng
请问|qǐng wèn|cho hỏi|thỉnh vấn
您|nín|anh, chị (lịch sự)|
您好|nín hǎo|xin chào (lịch sự)|
贵姓|guì xìng|họ gì (lịch sự)|quý tính
姓|xìng|họ|tính
阮|ruǎn|Nguyễn|Nguyễn
陈|chén|Trần|Trần
认识|rèn shi|quen biết|nhận thức
高兴|gāo xìng|vui|cao hứng
再见|zài jiàn|tạm biệt|tái kiến
慢走|màn zǒu|đi cẩn thận nhé|mạn tẩu
现在|xiàn zài|bây giờ|hiện tại
八点半|bā diǎn bàn|tám rưỡi|bát điểm bán
星期几|xīng qī jǐ|thứ mấy|tinh kỳ kỷ
星期天|xīng qī tiān|chủ nhật|tinh kỳ thiên
再|zài|lại, thêm|tái
睡|shuì|ngủ|thụy
找|zhǎo|tìm|
找不到|zhǎo bu dào|tìm không thấy|
手机|shǒu jī|điện thoại|thủ cơ
坐|zuò|ngồi|tọa
那里|nà li|ở đó, đằng kia|
听|tīng|nghe|thính
那个|nà ge|cái kia|
哪个|nǎ ge|cái nào|
比|bǐ|so với, hơn|tỷ
短|duǎn|ngắn|đoản
新|xīn|mới|tân
贵|guì|đắt|quý
一样|yí yàng|giống nhau, như nhau|nhất dạng
最近|zuì jìn|dạo này|tối cận
怎么样|zěn me yàng|thế nào|
难过|nán guò|buồn|nan quá
为什么|wèi shén me|tại sao|
因为|yīn wèi|vì|nhân vị
考试|kǎo shì|bài thi, thi|khảo thí
难|nán|khó|nan
担心|dān xīn|lo lắng|đảm tâm
加油|jiā yóu|cố lên|gia du
可爱|kě ài|đáng yêu|khả ái
位|wèi|vị (đếm người, lịch sự)|vị
菜单|cài dān|thực đơn|thái đơn
火锅|huǒ guō|lẩu|hỏa oa
辣|là|cay|lạt
不要|bú yào|đừng, không cần|bất yếu
啤酒|pí jiǔ|bia|ty tửu
果汁|guǒ zhī|nước hoa quả|quả trấp
爱好|ài hào|sở thích|ái hiếu
唱歌|chàng gē|hát|xướng ca
跑步|pǎo bù|chạy bộ|bão bộ
看书|kàn shū|đọc sách|khán thư
跳舞|tiào wǔ|nhảy, múa|khiêu vũ
运动|yùn dòng|tập thể thao|vận động
常常|cháng cháng|thường xuyên|thường thường
最|zuì|nhất|tối
累|lèi|mệt|lụy
先|xiān|trước tiên|tiên
吃饭|chī fàn|ăn cơm|
然后|rán hòu|sau đó|nhiên hậu
玩|wán|chơi|ngoạn
如果|rú guǒ|nếu|như quả
虽然|suī rán|tuy|tuy nhiên
一定|yí dìng|nhất định|nhất định
已经|yǐ jīng|đã rồi|dĩ kinh
电影|diàn yǐng|phim|điện ảnh
饿|è|đói|ngạ
收到|shōu dào|nhận được|thu đáo
没有|méi yǒu|không có, chưa|một hữu
信号|xìn hào|sóng, tín hiệu|tín hiệu
无线网|wú xiàn wǎng|wifi|vô tuyến võng
忘|wàng|quên|vong
密码|mì mǎ|mật khẩu|mật mã
发|fā|gửi|phát
充电|chōng diàn|sạc pin|sung điện
小时候|xiǎo shí hou|hồi nhỏ|tiểu thời hậu
以前|yǐ qián|trước đây|dĩ tiền
后来|hòu lái|về sau|hậu lai
农村|nóng cūn|nông thôn|nông thôn
城市|chéng shì|thành phố|thành thị
去年|qù nián|năm ngoái|khứ niên
住|zhù|ở, sống|trú
过|guò|trôi qua|quá
朋友|péng you|bạn bè|bằng hữu
计划|jì huà|kế hoạch|kế hoạch
觉得|jué de|cảm thấy|giác đắc
同意|tóng yì|đồng ý|đồng ý
办法|bàn fǎ|cách|biện pháp
其实|qí shí|thật ra|kỳ thực
怕|pà|sợ|phạ
相信|xiāng xìn|tin|tương tín
钱包|qián bāo|ví tiền|tiền bao
真的|zhēn de|thật|chân đích
可能|kě néng|có thể|khả năng
开玩笑|kāi wán xiào|đùa|khai ngoạn tiếu
真是的|zhēn shì de|thật là|chân thị đích
算了|suàn le|thôi bỏ đi|
差不多|chà bu duō|gần được, tàm tạm|sai bất đa
租|zū|thuê|tô
房子|fáng zi|nhà|phòng tử
进|jìn|vào|tiến
客厅|kè tīng|phòng khách|khách sảnh
房租|fáng zū|tiền thuê nhà|phòng tô
两千|liǎng qiān|hai nghìn|lưỡng thiên
空调|kōng tiáo|điều hòa|không điều
冰箱|bīng xiāng|tủ lạnh|băng tương
都|dōu|đều|đô
安静|ān jìng|yên tĩnh|an tĩnh
帮帮|bāng bang|giúp với|bang bang
丢|diū|mất, rơi|
慢慢|màn màn|từ từ|mạn mạn
里面|lǐ miàn|bên trong|lý diện
报警|bào jǐng|báo cảnh sát|báo cảnh
麻烦|má fan|làm phiền|ma phiền
警察|jǐng chá|cảnh sát|cảnh sát
组长|zǔ zhǎng|tổ trưởng|tổ trưởng
机器|jī qi|máy móc|cơ khí
坏|huài|hỏng|hoại
停机|tíng jī|dừng máy|đình cơ
停|tíng|dừng|đình
注意|zhù yì|chú ý|chú ý
安全|ān quán|an toàn|an toàn
检查|jiǎn chá|kiểm tra|kiểm tra
任务|rèn wu|nhiệm vụ|nhiệm vụ
完成|wán chéng|hoàn thành|hoàn thành
加班|jiā bān|tăng ca|gia ban
介绍|jiè shào|giới thiệu|giới thiệu
自己|zì jǐ|bản thân|tự kỷ
越南|yuè nán|Việt Nam|Việt Nam
经验|jīng yàn|kinh nghiệm|kinh nghiệm
优点|yōu diǎn|ưu điểm|ưu điểm
认真|rèn zhēn|nghiêm túc|nhận chân
努力|nǔ lì|nỗ lực|nỗ lực
换|huàn|đổi|hoán
人民币|rén mín bì|nhân dân tệ|nhân dân tệ
一万|yí wàn|mười nghìn|nhất vạn
手续费|shǒu xù fèi|phí thủ tục|thủ tục phí
身份证|shēn fèn zhèng|căn cước|thân phận chứng
夏天|xià tiān|mùa hè|hạ thiên
旅游|lǚ yóu|du lịch|lữ du
海边|hǎi biān|bờ biển|hải biên
去过|qù guo|đã từng đi|khứ quá
风景|fēng jǐng|phong cảnh|phong cảnh
天气|tiān qì|thời tiết|thiên khí
晴天|qíng tiān|trời nắng|tình thiên
太阳|tài yáng|mặt trời|thái dương
大|dà|to, lớn|đại
拿|ná|lấy, cầm|nã
地图|dì tú|bản đồ|địa đồ
行李|xíng li|hành lý|hành lý
西红柿|xī hóng shì|cà chua|tây hồng thị
炒|chǎo|xào|sao
鸡蛋|jī dàn|trứng gà|kê đản
简单|jiǎn dān|đơn giản|giản đơn
盐|yán|muối|diêm
味道|wèi dào|mùi vị|vị đạo
批发|pī fā|bán buôn, bán sỉ|phê phát
价格|jià gé|giá|giá cách
数量|shù liàng|số lượng|số lượng
箱|xiāng|thùng|sương
样品|yàng pǐn|hàng mẫu|dạng phẩm
现货|xiàn huò|hàng có sẵn|hiện hóa
运费|yùn fèi|phí vận chuyển|vận phí
付|fù|trả (tiền)|phó
付款|fù kuǎn|thanh toán|phó khoản
以后|yǐ hòu|sau khi|dĩ hậu
预订|yù dìng|đặt trước|dự đính
包括|bāo kuò|bao gồm|bao quát
早餐|zǎo cān|bữa sáng|tảo xan
房卡|fáng kǎ|thẻ phòng|
退房|tuì fáng|trả phòng|thoái phòng
中午|zhōng wǔ|buổi trưa|trung ngọ
十二点|shí èr diǎn|mười hai giờ|thập nhị điểm
`.trim().split('\n').forEach(x=>{const[h,p,v,hv='']=x.split('|');D[h]={h,p,v,hv}});
return [
['b-nhapmon','nha','Nhà có món cá',[
['f','Chào bạn! Bạn đang xem gì thế?','你好 ！ 你 在 看 什么 ？','在 + động từ','Đang làm gì. 在看 là “đang xem”.'],
['m','Mình đang đọc sách.','我 在 看 书 。','看书','看 là nhìn, xem. Đi với 书 thì là “đọc sách”.'],
['f','Anh ấy là ai? Là bố bạn à?','他 是 谁 ？ 是 你 爸 吗 ？','… 吗？','Thêm 吗 vào cuối câu là thành câu hỏi.'],
['m','Không phải, anh ấy là người Trung Quốc.','不=bú 是 ， 他 是 中国 人 。','不是','不 đứng trước 是 thì đọc là bú, như bài nhập môn đã học.'],
['f','Mẹ bạn có ở nhà không?','你 妈 在 家 吗 ？','在 + nơi','Ở đâu. 在家 là “ở nhà”.'],
['m','Có, mẹ đang nấu cá.','在 ， 妈妈 在 做 鱼 。'],
['m','Ba người mình đi ăn nhé!','我们 三 个 人 去 吃 吧 ！'],
['f','Được, cảm ơn bạn!','好 ， 谢谢 你 ！']]],
['b-coban','lop','Đây là cái gì',[
['f','Đây là cái gì?','这 是 什么 ？','这是什么？','Chỉ vào đồ vật rồi hỏi câu này, dùng được ở mọi nơi.'],
['m','Đây là sách của mình.','这 是 我 的 书 。','我的 + đồ vật','Của tôi: 我的书 là “sách của tôi”.'],
['f','Mình xem được không?','我 可以 看 吗 ？'],
['m','Được, bạn hiểu tiếng Trung không?','可以 ， 你 懂 中文 吗 ？'],
['f','Không hiểu, mình không biết nói.','不 懂 ， 我 不=bú 会 说 。','不会 + động từ','Không biết làm gì vì chưa học.'],
['m','Không sao, mình cùng học.','没事 ， 我们 一起 学 。']]],
['b-chao','congvien','Bạn họ gì',[
['m','Xin chào, cho hỏi bạn họ gì?','你好 ， 请问 您 贵姓 ？','您贵姓？','Cách hỏi họ lịch sự với người mới gặp.'],
['f','Mình họ Nguyễn, còn bạn?','我 姓 阮 ， 你 呢 ？','我姓 …','Họ Việt đọc kiểu Trung: 阮 là Nguyễn, 陈 là Trần, 黎 là Lê, 范 là Phạm.'],
['m','Mình họ Trần, rất vui được quen bạn.','我 姓 陈 ， 认识 你 很 高兴 。'],
['f','Mình cũng rất vui.','我 也 很 高兴 。','也','Cũng. Luôn đứng trước động từ hoặc tính từ.'],
['m','Mình phải về nhà rồi, tạm biệt!','我 要 回家 了 ， 再见 ！','要 … 了','Sắp làm gì.'],
['f','Đi cẩn thận nhé, mai gặp!','慢走 ， 明天 见 ！']]],
['b-gio','nha','Mấy giờ rồi',[
['f','Bây giờ mấy giờ rồi?','现在 几点 了 ？'],
['m','Bây giờ tám rưỡi.','现在 八点半 。','số + 点 + 半','半 là một nửa: 八点半 là “tám giờ rưỡi”.'],
['f','Không còn sớm nữa, mau đi thôi!','时间 不 早 了 ， 快 走 吧 ！'],
['m','Hôm nay thứ mấy?','今天 星期几 ？','星期 + số','星期一 là thứ hai, 星期二 là thứ ba, cứ thế cộng lên.'],
['f','Hôm nay chủ nhật mà!','今天 星期天 啊 ！'],
['m','Chủ nhật không đi làm, mình ngủ thêm năm phút!','星期天 不=bú 上班 ， 我 再 睡 五 分钟 ！','再 + động từ','Làm thêm nữa: 再睡五分钟 là “ngủ thêm năm phút”.']]],
['b-dongtu','nha','Tìm điện thoại',[
['m','Bạn đang tìm gì vậy?','你 在 找 什么 ？'],
['f','Mình tìm điện thoại, không thấy đâu.','我 在 找 手机 ， 找不到 。','động từ + 不到','Làm mà không được kết quả: 找不到 là “tìm không thấy”.'],
['m','Bạn ngồi đi, mình tìm giúp cho.','你 坐 一下 ， 我 帮 你 找 。','帮 + người + động từ','Giúp ai làm gì.'],
['f','Bạn nhìn kìa, đằng kia có gì thế?','你 看 ， 那里 有 什么 ？'],
['m','Là điện thoại của bạn, đưa bạn này!','是 你 的 手机 ， 给 你 ！','给你','Nói khi đưa đồ cho người khác.'],
['f','Bạn tốt quá, cảm ơn bạn!','你 真 好 ， 谢谢 你 ！']]],
['b-tinhtu','shop','Cái nào tốt hơn',[
['f','Hai cái này, cái nào tốt hơn?','这 两 个 ， 哪个 更 好 ？','哪个更 …？','Cái nào … hơn?'],
['m','Cái này dài, cái kia ngắn.','这个 长 ， 那个 短 。'],
['f','Cái dài đắt quá.','长 的 太 贵 了 。','tính từ + 的','Cái có tính chất đó: 长的 là “cái dài”.'],
['m','Cái ngắn rẻ hơn cái dài.','短 的 比 长 的 便宜 。','A 比 B + tính từ','A hơn B.'],
['f','Hai cái mới như nhau à?','两 个 一样 新 吗 ？'],
['m','Không, cái ngắn mới hơn.','不 一样 ， 短 的 更 新 。'],
['f','Được, mình lấy cái ngắn.','好 ， 我 要 短 的 。']]],
['b-cam','congvien','Đừng buồn nữa',[
['m','Dạo này bạn thế nào?','你 最近 怎么样 ？'],
['f','Mình hơi buồn.','我 有点 难过 。'],
['m','Tại sao? Bạn giận à?','为什么 ？ 你 生气 了 吗 ？'],
['f','Vì bài thi khó quá.','因为 考试 太 难 了 。','为什么 và 因为','为什么 hỏi “tại sao”, 因为 trả lời “bởi vì”.'],
['m','Đừng lo, mình cùng học, cố lên!','别 担心 ， 我们 一起 学 ， 加油 ！'],
['f','Cảm ơn, bạn đáng yêu thật!','谢谢 ， 你 真 可爱 ！']]],
['b-quan','quan','Đi ăn lẩu',[
['m','Các bạn mấy người?','你们 几 位 ？','几位','Cách nhân viên quán hỏi số người, lịch sự hơn 几个人.'],
['f','Chúng mình hai người, có thực đơn không?','我们 两 个 人 ， 有 菜单 吗 ？'],
['m','Có, các bạn muốn ăn gì?','有 ， 你们 想 吃 什么 ？'],
['f','Cho một nồi lẩu, đừng cay quá.','来 一个 火锅 ， 不要 太 辣 。','来 + món','Khi gọi món, 来 nghĩa là “cho tôi”.'],
['m','Uống bia hay nước hoa quả?','要 喝 啤酒 还是 果汁 ？'],
['f','Hai cốc nước hoa quả, cảm ơn.','两 杯 果汁 ， 谢谢 。']]],
['b-thich','congvien','Bạn thích làm gì',[
['f','Bạn có sở thích gì?','你 有 什么 爱好 ？'],
['m','Mình thích hát và chạy bộ.','我 喜欢 唱歌 和 跑步 。'],
['f','Mình thích đọc sách nhất.','我 最 喜欢 看书 。','最 + động từ','Nhất: 最喜欢 là “thích nhất”.'],
['m','Bạn có hay tập thể thao không?','你 常常 运动 吗 ？'],
['f','Ít lắm, tập thể thao mệt quá.','很 少 ， 运动 太 累 了 。'],
['m','Vậy mình cùng đi nhảy đi!','那 我们 一起 去 跳舞 吧 ！']]],
['b-noi','pho','Nếu trời mưa',[
['m','Mình ăn cơm trước, rồi đi chơi.','我们 先 吃饭 ， 然后 去 玩 。','先 … 然后 …','Trước tiên…, sau đó….'],
['f','Nếu mưa thì có đi nữa không?','如果 下雨 ， 还 去 吗 ？'],
['m','Mưa thì không đi, ở nhà xem phim.','下雨 就 不=bú 去 ， 在 家 看 电影 。','如果 … 就 …','Nếu… thì…. Khi nói có thể bỏ 如果.'],
['f','Tuy mưa nhưng mình vẫn muốn đi.','虽然 下雨 ， 但是 我 还 想 去 。','虽然 … 但是 …','Tuy… nhưng…. Tiếng Trung nói đủ cả hai vế.'],
['m','Vậy mang ô, nhất định đi!','那 我们 带 伞 ， 一定 去 ！'],
['f','Được, mình đói rồi, đi thôi!','好 ， 我 已经 饿 了 ， 走 吧 ！']]],
['b-mang','nha','Gửi ảnh cho nhau',[
['m','A lô, bạn nhận được ảnh chưa?','喂 ， 你 收到 照片 了 吗 ？'],
['f','Chưa, chỗ mình sóng yếu.','没有 ， 我 这里 信号 不 好 。','没有','Trả lời câu hỏi …了吗？ thì 没有 nghĩa là “chưa”.'],
['m','Bạn có wifi không?','你 有 无线网 吗 ？'],
['f','Có, nhưng mình quên mật khẩu rồi.','有 ， 可是 我 忘 了 密码 。'],
['m','Vậy tối mình gửi lại cho bạn.','那 我 晚上 再 发 给 你 。','发给 + người','Gửi cho ai.'],
['f','Được, điện thoại mình cũng phải sạc rồi.','好 ， 我 的 手机 也 要 充电 了 。']]],
['b-ke','dem','Chuyện hồi nhỏ',[
['f','Hồi nhỏ bạn sống ở đâu?','你 小时候 住 在 哪里 ？'],
['m','Trước đây mình sống ở quê.','我 以前 住 在 农村 。','住在 + nơi','Sống ở đâu.'],
['f','Về sau thì sao?','后来 呢 ？'],
['m','Năm ngoái mình bắt đầu làm việc ở thành phố.','去年 我 开始 在 城市 工作 。','开始 + động từ','Bắt đầu làm gì.'],
['f','Bạn còn nhớ bạn bè hồi nhỏ không?','你 还 记得 小时候 的 朋友 吗 ？'],
['m','Nhớ chứ, thời gian trôi nhanh thật.','记得 ， 时间 过 得 真 快 。']]],
['b-ykien','vanphong','Bàn kế hoạch',[
['m','Mình có một kế hoạch, bạn nghe thử nhé.','我 有 一个 计划 ， 你 听 一下 。'],
['f','Bạn nói đi, mình đang nghe.','你 说 吧 ， 我 在 听 。'],
['m','Mình định học tiếng Trung một năm, bạn thấy sao?','我 打算 学 一=yì 年 中文 ， 你 觉得 怎么样 ？','你觉得怎么样？','Hỏi ý kiến người khác.'],
['f','Mình đồng ý, cách này rất hay.','我 同意 ， 这个 办法 很 好 。'],
['m','Thật ra mình sợ khó quá.','其实 我 怕 太 难 。','其实','Thật ra. Đứng đầu câu khi nói điều trong lòng.'],
['f','Đừng sợ, mình tin bạn!','别 怕 ， 我 相信 你 ！']]],
['b-khau','pho','Đừng đùa nữa',[
['m','Ôi trời, ví của mình mất rồi!','哎呀 ， 我 的 钱包 没有 了 ！'],
['f','Thật à? Sao có thể thế được!','真的 吗 ？ 怎么 可能 ！','怎么可能','“Sao có thể thế được”, tỏ ý không tin.'],
['m','Mình đùa thôi.','我 开玩笑 的 。'],
['f','Thật là, đừng đùa nữa!','真是的 ， 别 开玩笑 了 ！','别 … 了','Đừng làm việc đang làm nữa.'],
['m','Thôi mà, đừng giận, mình mời bạn ăn cơm.','算了 ， 别 生气 ， 我 请 你 吃饭 。'],
['f','Thế còn được!','这 还 差不多 ！','这还差不多','Nói vui khi tạm hài lòng: “thế còn được”.']]],
['b-thue','nha','Đi xem phòng',[
['f','Xin chào, tôi muốn thuê nhà.','你好 ， 我 想 租 房子 。'],
['m','Được, mời vào, đây là phòng khách.','好 ， 请 进 ， 这 是 客厅 。','请进','Mời vào.'],
['f','Tiền thuê một tháng bao nhiêu?','房租 一个 月 多少 钱 ？'],
['m','Một tháng hai nghìn tệ.','一个 月 两千 块 。'],
['f','Điều hòa và tủ lạnh đều có chứ?','空调 和 冰箱 都 有 吗 ？','都','Đều. Đứng sau các thứ được kể, trước động từ.'],
['m','Đều có, ở đây cũng rất yên tĩnh.','都 有 ， 这里 也 很 安静 。']]],
['b-su','pho','Mất ví rồi',[
['f','Giúp tôi với, tôi mất ví rồi!','请 帮帮 我 ， 我 的 钱包 丢 了 ！'],
['m','Đừng vội, nói từ từ thôi.','别 着急 ， 慢慢 说 。','慢慢 + động từ','Làm từ từ.'],
['f','Tiền và hộ chiếu đều ở trong đó.','钱 和 护照 都 在 里面 。'],
['m','Để tôi báo cảnh sát giúp bạn.','我 帮 你 报警 吧 。'],
['f','Phiền bạn quá!','麻烦 你 了 ！','麻烦你了','Cảm ơn lịch sự khi nhờ ai làm giúp.'],
['m','Không sao, cảnh sát đến ngay.','没事 ， 警察 马上 来 。']]],
['b-xuong','kho','Máy hỏng rồi',[
['m','Tổ trưởng ơi, máy hỏng rồi.','组长 ， 机器 坏 了 。','坏了','Hỏng rồi. Dùng cho máy móc, đồ đạc, cả đồ ăn.'],
['f','Dừng máy trước, chú ý an toàn.','先 停机 ， 注意 安全 。'],
['m','Vâng, dừng rồi ạ.','好 的 ， 已经 停 了 。','已经 … 了','Đã… rồi.'],
['f','Để tôi kiểm tra một chút.','我 来 检查 一下 。','我来 + động từ','Để tôi làm.'],
['m','Việc hôm nay có xong được không?','今天 的 任务 能 完成 吗 ？'],
['f','Được, tối tăng ca một tiếng.','能 ， 晚上 加班 一个 小时 。']]],
['b-phongvan','vanphong','Buổi phỏng vấn',[
['m','Mời bạn giới thiệu về mình.','请 介绍 一下 你 自己 。'],
['f','Chào anh, tôi họ Nguyễn, là người Việt Nam.','您好 ， 我 姓 阮 ， 是 越南 人 。'],
['m','Bạn có kinh nghiệm làm việc không?','你 有 工作 经验 吗 ？'],
['f','Có, tôi có hai năm kinh nghiệm.','有 ， 我 有 两 年 经验 。','两年','Đếm năm thì dùng 两, không cần 个.'],
['m','Ưu điểm của bạn là gì?','你 的 优点 是 什么 ？'],
['f','Tôi rất nghiêm túc và rất nỗ lực.','我 很 认真 ， 也 很 努力 。']]],
['b-ngan','vanphong','Đổi tiền',[
['f','Xin chào, tôi muốn đổi nhân dân tệ.','你好 ， 我 想 换 人民币 。'],
['m','Vâng, bạn muốn đổi bao nhiêu?','好 的 ， 你 要 换 多少 ？'],
['f','Đổi mười nghìn tệ, có mất phí không?','换 一万 块 ， 要 手续费 吗 ？','万','Tiếng Trung đếm theo vạn: 一万 là mười nghìn, 十万 là một trăm nghìn.'],
['m','Không mất phí, bạn có căn cước không?','不要 手续费 ， 有 身份证 吗 ？'],
['f','Tôi có hộ chiếu, được không?','我 有 护照 ， 可以 吗 ？'],
['m','Được, mời bạn ký tên ở đây.','可以 ， 请 在 这里 签名 。']]],
['b-troi','bien','Đi du lịch',[
['f','Mùa hè bạn muốn đi du lịch ở đâu?','夏天 你 想 去 哪里 旅游 ？'],
['m','Mình muốn đi biển, bạn đi bao giờ chưa?','我 想 去 海边 ， 你 去过 吗 ？','động từ + 过','Đã từng làm: 去过 là “đã từng đi”.'],
['f','Đi rồi, phong cảnh ở đó rất đẹp.','去过 ， 那里 风景 很 美 。'],
['m','Ngày mai thời tiết thế nào?','明天 天气 怎么样 ？'],
['f','Mai trời nắng, nắng to lắm.','明天 是 晴天 ， 太阳 很 大 。','太阳很大','Tiếng Trung nói “mặt trời to” để chỉ nắng to.'],
['m','Tuyệt quá, mình đi lấy bản đồ và hành lý!','太 好 了 ， 我 去 拿 地图 和 行李 ！']]],
['b-nau','nha','Cà chua xào trứng',[
['f','Hôm nay để mình nấu.','今天 我 来 做饭 。','我来 + động từ','Để tôi làm.'],
['m','Bạn định nấu món gì?','你 要 做 什么 菜 ？'],
['f','Trứng xào cà chua, đơn giản lắm.','西红柿 炒 鸡蛋 ， 很 简单 。'],
['m','Có cho muối và đường không?','要 放 盐 和 糖 吗 ？'],
['f','Cho ít muối thôi, đừng cho đường.','少 放 一点 盐 ， 不要 放 糖 。','少 + động từ + 一点','Làm ít đi một chút.'],
['m','Thơm quá, chắc chắn ngon lắm!','好 香 ， 味道 一定 很 好 ！']]],
['b-buon','kho','Bàn giá nhập hàng',[
['f','Chủ shop ơi, giá sỉ là bao nhiêu?','老板 ， 批发 价格 是 多少 ？'],
['m','Còn tùy số lượng, bạn lấy mấy thùng?','要 看 数量 ， 你 要 几 箱 ？','要看 …','Còn tùy vào điều gì.'],
['f','Xem hàng mẫu trước được không?','先 看 样品 ， 可以 吗 ？'],
['m','Được, hàng có sẵn nhiều lắm.','可以 ， 现货 很 多 。'],
['f','Phí vận chuyển ai trả?','运费 谁 付 ？'],
['m','Sau khi bạn thanh toán, chúng tôi trả phí vận chuyển.','你 付款 以后 ， 我们 付 运费 。','… 以后','Sau khi. Đứng sau việc đã làm.']]],
['b-sanbay','vanphong','Nhận phòng khách sạn',[
['f','Xin chào, tôi có đặt phòng trước.','你好 ， 我 有 预订 。'],
['m','Cho tôi xem hộ chiếu một chút.','请 给 我 看 一下 护照 。','给我看一下','Cho tôi xem một chút.'],
['f','Vâng, có gồm bữa sáng không?','好 的 ， 包括 早餐 吗 ？'],
['m','Có, đây là thẻ phòng của chị.','包括 ， 这 是 您 的 房卡 。'],
['f','Mấy giờ trả phòng?','几点 退房 ？'],
['m','Trước mười hai giờ trưa.','中午 十二点 以前|yǐ_qián|trước|dĩ_tiền 。','giờ + 以前','Trước mấy giờ.']]],
['cuoituan','congvien','Cuối tuần làm gì',[
['f','Cuối tuần bạn định làm gì?','周末 你 打算 做 什么 ？','打算 + động từ','Dự định làm gì.'],
['m','Mình muốn đi leo núi, còn bạn?','我 想 去 爬山 ， 你 呢 ？','你呢？','“Còn bạn thì sao?”, hỏi lại cùng câu hỏi.'],
['f','Mình vẫn chưa nghĩ ra.','我 还 没 想好 。','还没 + động từ','Vẫn chưa làm gì.'],
['m','Vậy đi cùng mình nhé!','那 跟 我 一起 去 吧 ！'],
['f','Được đó, mấy giờ xuất phát?','好 啊 ， 几点 出发 ？'],
['m','Bảy giờ sáng, đừng đến muộn nhé.','早上 七点 ， 别 迟到 哦 。','别 + động từ','Đừng làm gì.']]],
['giadinh','congvien','Hỏi về gia đình',[
['m','Nhà bạn có mấy người?','你 家 有 几 口 人 ？','几口人','口 là lượng từ đếm người trong nhà.'],
['f','Nhà mình có bốn người.','我 家 有 四 口 人 。'],
['m','Bạn có anh chị em không?','你 有 兄弟姐妹 吗 ？'],
['f','Mình có một em trai.','我 有 一个 弟弟 。'],
['m','Em ấy năm nay bao nhiêu tuổi?','他 今年 多大 了 ？','多大了？','Hỏi tuổi người trẻ hoặc bằng tuổi.'],
['f','Em ấy mười tám tuổi, vẫn đang đi học.','他 十八 岁 ， 还 在 上学 。','还在 + động từ','Vẫn đang làm gì.']]],
['tre','pho','Đến muộn',[
['m','Xin lỗi, mình đến muộn.','对不起 ， 我 来 晚 了 。','来晚了','Đến muộn rồi. Câu xin lỗi rất hay dùng.'],
['f','Không sao, mình cũng vừa đến.','没关系 ， 我 也 刚 到 。','刚 + động từ','Vừa mới làm gì.'],
['m','Trên đường bị tắc, nhiều xe quá.','路上 堵车 ， 车 太 多 了 。'],
['f','Lần sau ra khỏi nhà sớm một chút nhé.','下次 早 一点 出门 吧 。','tính từ + 一点','Hơn một chút: 早一点 là “sớm một chút”.'],
['m','Được, mình mời bạn uống cà phê.','好 ， 我 请 你 喝 咖啡 。','请 + người + động từ','Mời, đãi ai làm gì.'],
['f','Vậy mình hết giận rồi!','那 我 不 生气 了 ！','不 … 了','Không còn như trước nữa.']]],
['sinhnhat','nha','Sinh nhật vui vẻ',[
['m','Chúc bạn sinh nhật vui vẻ!','祝 你 生日 快乐 ！','祝你 + lời chúc','Chúc bạn điều gì.'],
['f','Cảm ơn! Bạn vẫn nhớ à!','谢谢 ！ 你 还 记得 啊 ！'],
['m','Đương nhiên, đây là quà tặng bạn.','当然 ， 这 是 给 你 的 礼物 。','给 + người + 的','Dành cho ai: 给你的礼物 là “quà cho bạn”.'],
['f','Oa, mình mở ra được không?','哇 ， 我 可以 打开 吗 ？','可以 … 吗？','Xin phép: “… được không?”.'],
['m','Được chứ, mong là bạn thích.','可以 ， 希望 你 喜欢 。'],
['f','Mình thích lắm! Cùng ăn bánh kem nhé.','我 太 喜欢 了 ！ 一起 吃 蛋糕 吧 。']]],
['bien','bien','Đi biển',[
['f','Biển đẹp thật!','大海 真 美 啊 ！'],
['m','Đúng vậy, gió cũng dễ chịu nữa.','是 啊 ， 风 也 很 舒服 。'],
['f','Bạn biết bơi không?','你 会 游泳 吗 ？','会 + động từ','Biết làm gì nhờ đã học.'],
['m','Biết, nhưng bơi không nhanh lắm.','会 ， 但是 游 得 不=bú 太 快 。','động từ + 得 + mức độ','Làm việc đó thế nào: 游得快 là “bơi nhanh”.'],
['f','Chụp giúp mình một tấm ảnh nhé.','帮 我 拍 一=yì 张 照片 吧 。','帮我 + động từ','Làm giúp tôi việc gì.'],
['m','Được, một, hai, ba, cười lên!','好 ， 一 ， 二 ， 三 ， 笑 ！']]],
['tet','tet','Chúc Tết',[
['m','Chúc mừng năm mới! Cung hỷ phát tài!','新年 快乐 ！ 恭喜 发财 ！'],
['f','Chúc mừng năm mới! Chúc bạn mạnh khỏe.','新年 快乐 ！ 祝 你 身体 健康 。'],
['m','Tết bạn có về nhà không?','过年 你 回家 吗 ？'],
['f','Có, ngày mai mình về quê luôn.','回 ， 我 明天 就 回 老家 。','thời gian + 就','Nhấn mạnh việc xảy ra sớm: 明天就回 là “mai về luôn”.'],
['m','Tết các bạn ăn món gì?','你们 过年 吃 什么 ？'],
['f','Bọn mình ăn bánh chưng, bạn cũng đến ăn nhé!','我们 吃 粽子 ， 你 也 来 吃 吧 ！']]],
['sang','nha','Buổi sáng',[
['f','Chào buổi sáng! Bạn dậy chưa?','早上 好 ！ 你 起床 了 吗 ？','động từ + 了吗？','Đã làm chưa?'],
['m','Dậy rồi, nhưng mình vẫn buồn ngủ lắm.','起来 了 ， 可是 我 还 很 困 。'],
['f','Mau đi rửa mặt, đánh răng đi.','快 去 洗脸 刷牙 吧 。','快去 + động từ','Mau đi làm gì.'],
['m','Bữa sáng ăn gì vậy?','早饭 吃 什么 ？'],
['f','Có bánh mì và sữa.','有 面包 和 牛奶 。','A 和 B','A và B, chỉ nối danh từ.'],
['m','Tuyệt quá, mình đến ngay!','太 好 了 ， 我 马上 来 ！']]],
['toi','nha','Bữa tối',[
['m','Mình về rồi! Thơm quá!','我 回来 了 ！ 好 香 啊 ！','好 + tính từ','Ở đây 好 nghĩa là “… quá”: 好香 là “thơm quá”.'],
['f','Bạn về rồi à, mau đi rửa tay đi.','你 回来 了 ， 快 去 洗手 。'],
['m','Hôm nay bạn nấu món gì?','今天 你 做 了 什么 菜 ？'],
['f','Mình nấu cá và rau xanh.','我 做 了 鱼 和 青菜 。','động từ + 了 + đồ vật','Việc đã làm xong.'],
['m','Ngon thật! Bạn nấu ăn giỏi ghê.','真 好吃 ！ 你 做饭 真 棒 。'],
['f','Ăn nhiều một chút, đừng khách sáo.','多 吃 一点 ， 别 客气 。','多 + động từ + 一点','Làm nhiều hơn một chút.']]],
['hen','nha','Gọi điện hẹn gặp',[
['m','A lô, bạn đang làm gì đấy?','喂 ， 你 在 干什么 ？','在 + động từ','Đang làm gì.'],
['f','Mình đang ở nhà xem tivi.','我 在 家 看 电视 。','在 + nơi + động từ','Nơi chốn đứng trước việc làm.'],
['m','Ngày mai bạn có thời gian không?','明天 你 有 时间 吗 ？'],
['f','Chiều mai mình rảnh.','明天 下午 有 时间 。'],
['m','Vậy ba giờ gặp nhau, được không?','那 我们 三点 见 ， 好 吗 ？','… ，好吗？','Hỏi ý người kia: “…, được không?”.'],
['f','Được, mai gặp nhé!','好 啊 ， 明天 见 ！','thời gian + 见','Hẹn gặp: 明天见 là “mai gặp”.']]],
['giaohang','nha','Nhận hàng',[
['m','Xin chào, hàng của bạn đến rồi.','你好 ， 你 的 快递 到 了 。'],
['f','Bạn để ở cửa giúp mình nhé.','请 放 在 门口 吧 。','放在 + nơi','Đặt, để ở đâu.'],
['m','Bạn ký tên ở đây nhé.','请 在 这里 签名 。'],
['f','Vâng, bạn đợi một lát.','好 的 ， 请 等 一下 。','động từ + 一下','Làm một lát, nghe nhẹ nhàng hơn.'],
['m','Đồ hơi nặng, cẩn thận nhé.','东西 有点 重 ， 小心 。','有点 + tính từ','Hơi…, thường là điều không vừa ý.'],
['f','Vất vả rồi, cảm ơn bạn!','辛苦 了 ， 谢谢 你 ！']]],
['trasua','shop','Mua trà sữa',[
['m','Xin chào, bạn muốn uống gì?','你好 ， 你 想 喝 什么 ？'],
['f','Mình lấy một ly trà sữa.','我 要 一=yì 杯 奶茶 。'],
['m','Bạn muốn lạnh hay nóng?','要 冰 的 还是 热 的 ？','A 还是 B？','Hỏi chọn một trong hai.'],
['f','Lạnh, ít đường.','冰 的 ， 少 糖 。'],
['m','Uống ở đây hay mang đi?','在 这里 喝 还是 带走 ？'],
['f','Mang đi, cảm ơn.','带走 ， 谢谢 。']]],
['traicay','cho','Mua trái cây ở chợ',[
['f','Táo bán thế nào?','苹果 怎么 卖 ？','… 怎么卖？','Hỏi giá ở chợ, tự nhiên hơn 多少钱.'],
['m','Mười tệ một cân.','十 块 钱 一=yì 斤 。','斤','Một 斤 của Trung Quốc là nửa ký.'],
['f','Có ngọt không?','甜 不=bu 甜 ？'],
['m','Ngọt lắm, bạn nếm thử được.','很 甜 ， 你 可以 尝尝 。','động từ lặp lại','Làm thử một chút: 尝尝 là “nếm thử”.'],
['f','Vậy mình mua ba cân.','那 我 买 三 斤 。'],
['m','Được, tổng cộng ba mươi tệ.','好 ， 一共 三十 块 。']]],
['taxi','pho','Đi taxi',[
['m','Xin chào, bạn muốn đi đâu?','你好 ， 你 要 去 哪里 ？'],
['f','Mình đến ga tàu.','我 去 火车站 。'],
['f','Khoảng bao lâu thì tới?','大概 要 多 长 时间 ？','多长时间','Bao lâu.'],
['m','Không tắc đường thì hai mươi phút.','不 堵车 的话 ， 二十 分钟 。','… 的话','Nếu… thì.'],
['f','Làm ơn chạy nhanh chút, mình đang vội.','请 开 快 一点 ， 我 赶 时间 。'],
['m','Không vấn đề gì, bạn ngồi vững nhé!','没问题 ， 请 坐好 ！']]],
['sanbay','sanbay','Ở sân bay',[
['m','Bạn mang hộ chiếu chưa?','你 的 护照 带 了 吗 ？'],
['f','Mang rồi, ở trong túi.','带 了 ， 在 包 里 。','在 … 里','Ở trong cái gì.'],
['m','Mình lên máy bay ở cửa số mấy?','我们 在 几 号 登机口 ？'],
['f','Cửa số tám, đi về phía trước.','八 号 登机口 ， 往 前 走 。','往 + hướng + 走','Đi về phía nào.'],
['m','Mấy giờ máy bay cất cánh?','飞机 几点 起飞 ？'],
['f','Còn một tiếng nữa, đừng sốt ruột.','还 有 一个 小时 ， 别 着急 。','还有 + thời gian','Còn bao lâu nữa.']]],
['troimua','pho','Trời mưa rồi',[
['f','Ôi trời, mưa rồi!','哎呀 ， 下雨 了 ！','… 了','Báo có thay đổi: trước không mưa, giờ mưa rồi.'],
['m','Bạn có mang ô không?','你 带 伞 了 吗 ？'],
['f','Không mang, làm sao đây?','没 带 ， 怎么办 ？','没 + động từ','Đã không làm, chưa làm.'],
['m','Không sao, mình có một cái ô.','没事 ， 我 有 一=yì 把 伞 。'],
['f','Dự báo nói buổi tối sẽ lạnh hơn.','天气预报 说 晚上 会 更 冷 。','会 + động từ','Sẽ, nói chuyện có thể xảy ra.'],
['m','Vậy mặc thêm áo vào, đừng để bị cảm.','那 多 穿 一点 衣服 ， 别 感冒 。']]],
['benh','benhvien','Đi khám bệnh',[
['m','Bạn khó chịu ở đâu?','你 哪里 不 舒服 ？','哪里不舒服？','Câu bác sĩ luôn hỏi đầu tiên.'],
['f','Tôi đau đầu, còn bị ho nữa.','我 头疼 ， 还 咳嗽 。'],
['m','Bắt đầu từ khi nào?','什么时候 开始 的 ？'],
['f','Bắt đầu từ tối hôm qua.','从 昨天 晚上 开始 。','从 … 开始','Bắt đầu từ lúc nào.'],
['m','Không nặng, uống chút thuốc là khỏi.','不 严重 ， 吃 点 药 就 好 了 。','吃药','Tiếng Trung nói “ăn thuốc”, không nói “uống”.'],
['f','Cảm ơn bác sĩ!','谢谢 医生 ！']]],
['hoc','lop','Học tiếng Trung',[
['f','Bạn học tiếng Trung bao lâu rồi?','你 学 中文 多久 了 ？'],
['m','Mình học được ba tháng.','我 学 了 三 个 月 。','động từ + 了 + thời gian','Đã làm được bao lâu.'],
['f','Bạn nói tốt lắm!','你 说 得 很 好 ！'],
['m','Đâu có, mình còn phải luyện nhiều.','哪里 ， 我 还 要 多 练习 。','哪里','Khi được khen, 哪里 là lời khiêm tốn: “đâu có”.'],
['f','Chữ này đọc thế nào?','这个 字 怎么 读 ？','怎么 + động từ','Làm việc đó như thế nào.'],
['m','Mình cũng không biết, mình hỏi thầy cô nhé.','我 也 不 知道 ， 我们 问 老师 吧 。']]],
['viec','vanphong','Hỏi về công việc',[
['m','Bạn làm công việc gì?','你 做 什么 工作 ？'],
['f','Mình đi làm ở một công ty.','我 在 一=yì 家|jiā|(lượng_từ_cho_công_ty)|gia 公司 上班 。','一家公司','家 còn là lượng từ cho công ty, cửa hàng, quán ăn.'],
['m','Công việc có bận không?','工作 忙 不=bu 忙 ？'],
['f','Có lúc bận, có lúc không bận.','有时候 忙 ， 有时候 不 忙 。','有时候 … 有时候 …','Có lúc thế này, có lúc thế kia.'],
['m','Mấy giờ bạn tan làm?','你 几点 下班 ？'],
['f','Năm rưỡi chiều mình tan làm.','下午 五点半 下班 。','下午五点半','Buổi đứng trước, giờ đứng sau.']]],
['nghi','vanphong','Xin nghỉ ốm',[
['f','Sếp ơi, tôi muốn xin nghỉ.','经理 ， 我 想 请假 。'],
['m','Sao thế? Bạn không khỏe à?','怎么 了 ？ 你 不 舒服 吗 ？','怎么了？','“Sao thế?”, hỏi khi thấy có chuyện.'],
['f','Vâng, tôi hơi sốt.','是 的 ， 我 有点 发烧 。'],
['m','Bạn muốn xin nghỉ mấy ngày?','你 要 请|qǐng|xin_(nghỉ)|thỉnh 几 天 假 ？','请 … 假','请假 tách ra được, số ngày nằm ở giữa.'],
['f','Một ngày là đủ rồi.','一=yì 天 就 够 了 。'],
['m','Được, về nhà nghỉ ngơi cho khỏe nhé.','好 ， 回家 好好 休息 吧 。','好好 + động từ','Làm việc gì cho đàng hoàng.']]],
['nhaphang','kho','Hỏi mua sỉ',[
['f','Chủ shop ơi, cái này có hàng không?','老板 ， 这个 有 货 吗 ？'],
['m','Có, bạn cần bao nhiêu?','有 ， 你 要 多少 ？'],
['f','Tôi lấy một trăm cái, bớt chút được không?','我 要 一百 个 ， 能 便宜 一点 吗 ？','能 … 吗？','Có thể… không? Dùng để mặc cả rất hợp.'],
['m','Một trăm cái thì mỗi cái tám tệ.','一百 个 的话 ， 每 个 八 块 。','每 + lượng từ','Mỗi: 每个 là “mỗi cái”.'],
['f','Được, khi nào gửi hàng?','好 ， 什么时候 发货 ？'],
['m','Ngày mai là gửi được.','明天 就 可以 发货 。']]]
].map(([id,bg,t,ls])=>({id,t,lines:ls.map(([who,vi,s,a,b])=>({who,vi,bg,g:a?[[a,b]]:[],words:s.split(' ').map(x=>{
  if(/^[，。？！]$/.test(x))return{h:x,p:'',v:'',hv:''};if(x.includes('|')){const[h,p,v,hv='']=x.split('|');const u=t=>t.replace(/_/g,' ');return{h,p:u(p),v:u(v),hv:u(hv)}}
  const[h,p]=x.split('=');if(!D[h])throw Error('thiếu từ '+h);return p?{...D[h],p}:D[h]})}))}));
})();
// Phim của từng bài học, theo thứ tự học; bài nhập môn là 'intro', còn lại theo id trong chude.js.
window.PHIMBAI={intro:['b-nhapmon','chao'],coban:['b-coban'],chao:['b-chao'],gio:['b-gio'],dongtu:['b-dongtu'],an:['quan'],mua:['mua','trasua'],di:['pho','taxi'],nha:['giadinh'],tinhtu:['b-tinhtu'],
cam:['b-cam'],sinh:['sang','toi'],lam:['viec','nghi'],hoc:['hoc'],hen:['hen','tre'],quan:['b-quan'],thich:['b-thich','cuoituan'],noi:['b-noi'],khoe:['benh'],mang:['b-mang','giaohang'],troi:['b-troi','troimua','bien'],
ke:['b-ke'],ykien:['b-ykien'],khau:['b-khau'],yeu:['dem'],thue:['b-thue'],nau:['b-nau','traicay'],su:['b-su'],buon:['b-buon','nhaphang'],xuong:['b-xuong'],phongvan:['b-phongvan'],ngan:['b-ngan'],sanbay:['b-sanbay','sanbay'],tet:['tet','sinhnhat']};
