// Học từ gốc: bảng chữ cái pinyin, bảng ghép vần, chữ gốc cho sơ đồ tư duy. Nội dung tự soạn.
// THANH MẪU: [nhóm, cách đặt miệng, các âm]. Mỗi âm: [chữ cái, chữ Hán để máy đọc tên âm, pinyin tên âm, mẹo nhớ, từ ví dụ, pinyin, nghĩa]
window.THANHMAU=[
['Âm môi','Chạm hai môi, hoặc răng trên chạm môi dưới',[
['b','波','bō','Như “p” trong “pin”, không có hơi','爸爸','bà-ba','bố'],
['p','坡','pō','Như b nhưng thổi mạnh hơi ra','朋友','péng-you','bạn bè'],
['m','摸','mō','Giống “m” tiếng Việt','妈妈','mā-ma','mẹ'],
['f','佛','fó','Giống “ph” tiếng Việt','饭','fàn','cơm']]],
['Âm đầu lưỡi','Đầu lưỡi chạm chân răng trên',[
['d','德','dé','Giống “t” tiếng Việt, không có hơi','大','dà','to'],
['t','特','tè','Giống “th” nhưng thổi hơi mạnh','天','tiān','trời, ngày'],
['n','讷','nè','Giống “n” tiếng Việt','你','nǐ','bạn'],
['l','乐','lè','Giống “l” tiếng Việt','来','lái','đến']]],
['Âm gốc lưỡi','Cuống lưỡi nâng lên, âm ở trong họng',[
['g','哥','gē','Giống “c” trong “cô”, không có hơi','哥哥','gē-ge','anh trai'],
['k','科','kē','Như g nhưng bật hơi mạnh','看','kàn','nhìn'],
['h','喝','hē','Giữa “h” và “kh” tiếng Việt','好','hǎo','tốt']]],
['Âm mặt lưỡi','Miệng cười, đầu lưỡi hạ xuống răng dưới',[
['j','鸡','jī','Giống “ch” trong “chị”, không có hơi','家','jiā','nhà'],
['q','七','qī','Như j nhưng bật hơi mạnh','钱','qián','tiền'],
['x','西','xī','Giống “x” trong “xin”','谢谢','xiè-xie','cảm ơn']]],
['Âm uốn lưỡi','Cong đầu lưỡi lên vòm miệng',[
['zh','知','zhī','Giống “tr” đọc nặng, không có hơi','中国','zhōng-guó','Trung Quốc'],
['ch','吃','chī','Như zh nhưng bật hơi mạnh','车','chē','xe'],
['sh','师','shī','Giống “s” đọc nặng, uốn lưỡi','水','shuǐ','nước'],
['r','日','rì','Giống “r” uốn lưỡi, không rung','人','rén','người']]],
['Âm thẳng lưỡi','Lưỡi thẳng, đầu lưỡi chạm răng',[
['z','资','zī','Đọc “ch” với lưỡi thẳng, không có hơi','早','zǎo','sớm'],
['c','词','cí','Như z nhưng bật hơi mạnh','菜','cài','rau, món ăn'],
['s','思','sī','Giống “x” tiếng Việt, lưỡi thẳng','三','sān','ba']]]];
// VẬN MẪU: [nhóm, ghi chú, các vần]. Mỗi vần: [vần, chữ để đọc, pinyin của chữ đó, mẹo nhớ]
window.VANMAU=[
['Vần đơn','Một nguyên âm, giữ nguyên miệng khi đọc',[
['a','阿','ā','Như “a”, há to miệng'],['o','哦','ó','Như “ua” đọc nhanh, tròn môi'],['e','鹅','é','Giữa “ơ” và “ưa”'],['i','一','yī','Như “i”. Sau z c s zh ch sh r thì đọc “ư”'],['u','屋','wū','Như “u”, tròn môi'],['ü','鱼','yú','Nói “i” rồi chu môi như huýt sáo']]],
['Vần kép','Trượt từ âm đầu sang âm sau',[
['ai','爱','ài','Như “ai”'],['ei','黑','hēi','Như “ây”'],['ao','奥','ào','Như “ao”'],['ou','欧','ōu','Như “âu”']]],
['Vần mũi','Đuôi n: lưỡi chạm răng. Đuôi ng: âm vang trong họng',[
['an','安','ān','Như “an”'],['en','恩','ēn','Như “ân”'],['ang','昂','áng','Như “ang”'],['eng','冷','lěng','Như “âng”'],['ong','东','dōng','Như “ung”'],['er','二','èr','Đọc “ơ” rồi cong lưỡi']]],
['Vần bắt đầu bằng i','Đứng một mình thì i viết thành y: ia → ya',[
['ia','鸭','yā','Như “ia” đọc nhanh, gần “da”'],['iao','腰','yāo','Như “eo”'],['ie','夜','yè','Như “ia” trong “bia”'],['iu','有','yǒu','Như “iêu”'],['ian','烟','yān','Như “iên”'],['in','音','yīn','Như “in”'],['iang','羊','yáng','Như “iang”, gần “dang”'],['ing','英','yīng','Như “inh”'],['iong','用','yòng','Như “iung”, gần “dung”']]],
['Vần bắt đầu bằng u','Đứng một mình thì u viết thành w: ua → wa',[
['ua','挖','wā','Như “oa”'],['uo','我','wǒ','Như “ua”'],['uai','外','wài','Như “oai”'],['ui','位','wèi','Như “uây”'],['uan','玩','wán','Như “oan”'],['un','问','wèn','Như “uân”'],['uang','王','wáng','Như “oang”']]],
['Vần bắt đầu bằng ü','Sau j q x và y thì bỏ hai chấm: jü → ju',[
['üe','月','yuè','Như “uê”'],['üan','远','yuǎn','Như “oen”'],['ün','云','yún','Như “uyn”']]]];
// GHÉP VẦN: âm tiết -> chữ Hán cho 4 thanh, "-" là không có chữ thường dùng (v = ü)
window.AMTIET={"a":"阿---","ai":"埃-矮爱","an":"安-俺按","ao":"-熬-奥","ba":"八拔把爸","bai":"-白百拜","ban":"班-版办","bang":"帮-绑棒","bao":"包-宝抱","bei":"杯-北被","ben":"奔-本笨","bi":"--比必","bian":"边-扁便","biao":"标-表-","bie":"-别--","bin":"宾---","bing":"冰-饼并","bo":"波博--","bu":"--补不","ca":"擦---","cai":"猜才采菜","can":"参残惨-","cang":"仓藏--","cao":"操曹草-","ce":"---册","ceng":"-曾--","cha":"插茶-差","chai":"拆---","chan":"-缠产-","chang":"-长场唱","chao":"超潮炒-","che":"车-扯撤","chen":"-陈-趁","cheng":"称成--","chi":"吃持-赤","chong":"冲虫--","chou":"抽筹丑臭","chu":"出除楚处","chuan":"穿传-串","chuang":"窗床闯创","chui":"吹---","chun":"春纯蠢-","chuo":"戳---","ci":"-词此次","cong":"葱从--","cou":"---凑","cu":"粗--促","cui":"崔---","cun":"村存--","cuo":"---错","da":"搭达打大","dai":"呆--带","dan":"单-胆蛋","dang":"当-党档","dao":"刀-岛到","de":"-德--","deng":"灯-等邓","di":"低敌底地","dian":"--点电","diao":"---掉","die":"爹---","ding":"丁-顶定","diu":"丢---","dong":"东-懂动","dou":"都--斗","du":"-读赌度","duan":"端-短段","dui":"堆--对","dun":"吨--顿","duo":"多夺躲-","e":"-俄-饿","en":"恩---","er":"-而尔二","fa":"发罚法-","fan":"翻凡反饭","fang":"方房访放","fei":"非肥-费","fen":"分-粉份","feng":"风冯-奉","fu":"夫福府付","gai":"该-改盖","gan":"甘-赶干","gang":"刚-港-","gao":"高-搞告","ge":"哥格-个","gei":"--给-","gen":"跟---","geng":"---更","gong":"公--共","gou":"钩-狗够","gu":"--股故","gua":"刮--挂","guai":"---怪","guan":"关-管-","guang":"光-广逛","gui":"归--贵","gun":"--滚-","guo":"郭国果过","ha":"哈---","hai":"嗨还海害","han":"-韩喊汉","hao":"-豪好号","he":"喝和-贺","hei":"黑---","hen":"--很恨","heng":"哼横--","hong":"轰红哄-","hou":"---后","hu":"呼湖虎户","hua":"花华-话","huai":"-怀-坏","huan":"-环-换","huang":"-黄--","hui":"灰回毁会","hun":"婚--混","huo":"-活火货","ji":"机及几记","jia":"家-假架","jian":"间-简见","jiang":"姜-讲酱","jiao":"交-脚叫","jie":"皆节解借","jin":"金-仅进","jing":"经-警竟","jiu":"--九就","ju":"居局举据","juan":"捐-卷-","jue":"-绝--","jun":"军--郡","ka":"--卡-","kai":"开-凯-","kan":"--砍看","kang":"康--抗","kao":"--考靠","ke":"科壳可客","ken":"--肯-","keng":"坑---","kong":"空-孔控","kou":"--口扣","ku":"哭-苦酷","kua":"夸--跨","kuai":"---快","kuan":"宽-款-","kuang":"-狂-矿","kui":"亏---","kun":"---困","kuo":"---扩","la":"拉--辣","lai":"-来-赖","lan":"-蓝懒烂","lang":"-狼朗浪","lao":"捞劳老-","le":"---乐","lei":"勒雷蕾累","leng":"--冷-","li":"哩离里力","lia":"--俩-","lian":"-连脸链","liang":"-梁两亮","liao":"-聊-料","lie":"---列","lin":"-林--","ling":"-零领另","liu":"溜留柳六","long":"-龙--","lou":"-楼-漏","lu":"撸卢鲁路","luan":"---乱","lun":"-轮-论","luo":"-罗-落","lv":"-驴旅绿","lve":"---略","ma":"妈麻马骂","mai":"-埋买卖","man":"-蛮满慢","mang":"-忙--","mao":"猫毛-冒","mei":"-没每妹","men":"-门--","meng":"-蒙猛梦","mi":"-迷米密","mian":"--免面","miao":"喵-秒庙","mie":"---灭","min":"-民闽-","ming":"-名-命","mo":"摸魔抹莫","mou":"-谋某-","mu":"--母目","na":"-拿哪那","nai":"--奶奈","nan":"-难--","nao":"--脑闹","nei":"---内","nen":"---嫩","neng":"-能--","ni":"妮尼你逆","nian":"-年-念","niang":"-娘--","niao":"--鸟-","nie":"捏---","nin":"-您--","ning":"-宁--","niu":"-牛纽-","nong":"-农-弄","nu":"---怒","nuan":"--暖-","nuo":"---诺","nv":"--女-","ou":"欧---","pa":"啪爬-怕","pai":"拍排-派","pan":"-盘-判","pang":"-旁-胖","pao":"抛-跑泡","pei":"-陪-配","pen":"喷---","peng":"-彭捧碰","pi":"批皮匹-","pian":"篇--骗","piao":"---票","pin":"拼-品-","ping":"-平--","po":"坡-颇破","pu":"扑-谱铺","qi":"七其起气","qian":"千前浅欠","qiang":"枪强抢-","qiao":"敲桥-翘","qie":"--且切","qin":"亲琴--","qing":"清情请庆","qiong":"-穷--","qiu":"秋求--","qu":"区-取去","quan":"圈全犬劝","que":"缺--却","qun":"-群--","ran":"-然染-","rang":"---让","rao":"-饶-绕","re":"--惹热","ren":"-人忍任","reng":"扔仍--","ri":"---日","rong":"-容--","rou":"-揉-肉","ru":"-如-入","ruan":"--阮-","rui":"---瑞","run":"---润","ruo":"---若","sa":"撒--萨","sai":"塞--赛","san":"三-伞散","sang":"桑---","sao":"骚-扫-","se":"---色","sen":"森---","sha":"杀啥傻-","shai":"---晒","shan":"山-闪善","shang":"伤-赏上","shao":"烧-少-","she":"-蛇舍设","shen":"身神审甚","sheng":"生绳省圣","shi":"师时使是","shou":"收-手受","shu":"书熟属数","shua":"刷-耍-","shuai":"摔-甩帅","shuang":"双-爽-","shui":"-谁水睡","shun":"---顺","shuo":"说---","si":"斯-死四","song":"松--送","sou":"搜---","su":"苏--素","suan":"酸--算","sui":"虽随-岁","sun":"孙-损-","suo":"缩-所-","ta":"他-塔-","tai":"-台-太","tan":"贪谈坦碳","tang":"汤糖躺烫","tao":"-逃讨套","te":"---特","teng":"-疼--","ti":"踢提体替","tian":"天甜舔-","tiao":"挑条-跳","tie":"贴-铁-","ting":"听停挺-","tong":"通同统痛","tou":"偷头-透","tu":"突图土兔","tuan":"-团--","tui":"推-腿退","tun":"吞臀--","tuo":"托---","wa":"挖娃瓦-","wai":"---外","wan":"湾玩晚万","wang":"-王网忘","wei":"微维伪位","wen":"温文吻问","wo":"窝-我握","wu":"屋无五物","xi":"西习洗系","xia":"虾辖-下","xian":"先咸显县","xiang":"香-想向","xiao":"消-小笑","xie":"些鞋写谢","xin":"新--信","xing":"星行醒姓","xiong":"胸熊--","xiu":"修--秀","xu":"需徐许续","xuan":"宣-选-","xue":"-学雪血","xun":"-寻-讯","ya":"压牙雅亚","yan":"烟盐演艳","yang":"-杨养样","yao":"邀摇咬药","ye":"-耶也页","yi":"一移以意","yin":"音银引印","ying":"应赢影硬","yong":"--永用","you":"优油有又","yu":"-鱼与欲","yuan":"-元远愿","yue":"约--月","yun":"晕云-运","za":"-砸咋-","zai":"---在","zan":"-咱-赞","zang":"脏---","zao":"遭-早造","ze":"-则--","zen":"--怎-","zeng":"增---","zha":"扎--炸","zhai":"摘宅-债","zhan":"--展站","zhang":"张-涨帐","zhao":"招-找照","zhe":"-折者这","zhen":"真--镇","zheng":"争-整正","zhi":"之值只至","zhong":"中-种重","zhou":"州轴--","zhu":"猪竹煮住","zhua":"抓---","zhuan":"专-转赚","zhuang":"装--撞","zhui":"追---","zhun":"--准-","zhuo":"捉---","zi":"资-紫字","zong":"宗-总-","zou":"--走奏","zu":"租族组-","zuan":"钻---","zui":"--嘴最","zun":"尊---","zuo":"--左做"};
// CHỮ GỐC: chữ|pinyin|âm Hán Việt|nghĩa, theo thứ tự nên học
// nghĩa ngắn của các chữ đơn hay gặp trong bảng ghép vần
window.NGHIA=`妈 mẹ,麻 cây gai; tê,马 con ngựa,骂 mắng,八 số tám,拔 nhổ,把 cầm; cái (ô; dao),爸 bố,包 túi; bánh bao,抱 ôm,杯 cốc,笨 ngốc,笔 bút,冰 băng; đá lạnh,饼 bánh,病 bệnh,猜 đoán,菜 món ăn,草 cỏ,茶 trà,长 dài,唱 hát,车 xe,吃 ăn,虫 sâu bọ,船 thuyền,床 giường,春 mùa xuân,葱 hành,错 sai,打 đánh,大 to,刀 dao,到 đến,灯 đèn,低 thấp,点 giờ; gọi món,东 phía đông,冬 mùa đông,懂 hiểu,动 động,读 đọc,短 ngắn,对 đúng,多 nhiều,饿 đói,耳 tai,二 số hai,饭 cơm,飞 bay,肥 béo,风 gió,高 cao,哥 anh trai,给 cho,狗 con chó,贵 đắt,国 nước (quốc gia),过 qua,海 biển,喊 hét,好 tốt,喝 uống,河 sông,黑 đen,很 rất,红 đỏ,后 sau,湖 hồ,虎 hổ,花 hoa,画 vẽ; tranh,话 lời nói,坏 hỏng; xấu,换 đổi,黄 vàng,回 về,火 lửa,活 sống,鸡 con gà,家 nhà,姐 chị gái,借 mượn,金 vàng (kim loại),紧 chặt,进 vào,近 gần,九 số chín,酒 rượu,开 mở,看 nhìn,哭 khóc,苦 đắng; khổ,快 nhanh,困 buồn ngủ,拉 kéo,辣 cay,来 đến,蓝 xanh dương,懒 lười,老 già,累 mệt,冷 lạnh,脸 mặt,六 số sáu,龙 rồng,路 đường,绿 xanh lá,买 mua,卖 bán,满 đầy,慢 chậm,忙 bận,猫 con mèo,毛 lông,米 gạo,面 mì,名 tên,拿 cầm; lấy,难 khó,你 bạn,年 năm,鸟 chim,牛 con bò,女 nữ,怕 sợ,拍 chụp; vỗ,胖 béo,跑 chạy,陪 đi cùng,皮 da,票 vé,七 số bảy,骑 cưỡi; đi (xe đạp),气 hơi; giận,千 nghìn,前 trước,钱 tiền,桥 cầu,亲 thân; hôn,轻 nhẹ,请 mời,秋 mùa thu,去 đi,热 nóng,人 người,日 ngày; mặt trời,肉 thịt,三 số ba,伞 cái ô,山 núi,少 ít,蛇 con rắn,深 sâu,生 sinh,十 số mười,是 là,手 tay,瘦 gầy,书 sách,树 cây,水 nước,睡 ngủ,说 nói,死 chết,四 số bốn,送 tặng; đưa,酸 chua,岁 tuổi,他 anh ấy,糖 đường; kẹo,疼 đau,天 trời; ngày,甜 ngọt,听 nghe,头 đầu,土 đất,兔 con thỏ,外 ngoài,晚 muộn; tối,忘 quên,问 hỏi,我 tôi,五 số năm,西 phía tây,洗 rửa,下 dưới,想 nghĩ; muốn,小 nhỏ,笑 cười,鞋 giày,写 viết,新 mới,心 tim; lòng,学 học,雪 tuyết,牙 răng,盐 muối,羊 con dê; cừu,药 thuốc,要 muốn; cần,一 số một,衣 áo,有 có,鱼 con cá,远 xa,月 trăng; tháng,云 mây,脏 bẩn,早 sớm,站 đứng; trạm,找 tìm,这 này,真 thật,纸 giấy,中 giữa,重 nặng,猪 con lợn,煮 nấu; luộc,住 ở,走 đi bộ,嘴 miệng,左 bên trái,做 làm,坐 ngồi,爱 yêu,安 yên ổn,矮 thấp,白 trắng,百 trăm,搬 dọn; chuyển,半 một nửa,帮 giúp,薄 mỏng,被 bị; được,本 quyển,比 so với,不 không,才 mới,差 kém,厨 bếp,出 ra,穿 mặc,窗 cửa sổ,等 đợi,地 đất,掉 rơi,丢 mất,都 đều,豆 đậu,肚 bụng,方 vuông,房 nhà; phòng,放 đặt; để,粉 bột,福 phúc,干 khô,敢 dám,跟 cùng,关 đóng,光 ánh sáng,汗 mồ hôi,和 và,几 mấy,假 giả,见 gặp,脚 bàn chân,叫 gọi; tên là,旧 cũ,就 thì; ngay,渴 khát,口 miệng,宽 rộng,里 trong,零 số không,楼 tầng; tòa nhà,门 cửa,梦 giấc mơ,秒 giây,哪 nào,那 kia,男 nam,您 ngài,暖 ấm,盘 đĩa,平 bằng phẳng,浅 nông; nhạt,墙 tường,让 nhường; để cho,上 trên,谁 ai,顺 thuận,试 thử,太 quá,汤 canh,躺 nằm,跳 nhảy,铁 sắt,腿 chân,玩 chơi,万 vạn; mười nghìn,屋 nhà; phòng,先 trước,香 thơm,向 hướng về,信 tin; thư,星 ngôi sao,熊 con gấu,选 chọn,用 dùng,雨 mưa,又 lại,在 ở; đang,怎 thế nào,张 tờ; tấm,字 chữ,最 nhất,阿 tiếng gọi thân mật,哦 à; ồ,鹅 con ngỗng,黑 đen,奥 sâu xa,欧 châu Âu,恩 ơn,昂 ngẩng cao,鸭 con vịt,腰 eo; lưng,夜 đêm,烟 khói,音 âm thanh,英 trong từ nước Anh,挖 đào,位 vị (khách),王 vua`;
window.CHUGOC=`人|rén|nhân|người
大|dà|đại|to, lớn
小|xiǎo|tiểu|nhỏ
天|tiān|thiên|trời, ngày
好|hǎo|hảo|tốt
不|bù|bất|không
女|nǚ|nữ|nữ, con gái
有|yǒu|hữu|có
是|shì|thị|là
家|jiā|gia|nhà
水|shuǐ|thủy|nước
火|huǒ|hỏa|lửa
口|kǒu|khẩu|miệng, cửa
手|shǒu|thủ|tay
心|xīn|tâm|tim, lòng
门|mén|môn|cửa
车|chē|xa|xe
学|xué|học|học
书|shū|thư|sách
生|shēng|sinh|sinh ra, sống
电|diàn|điện|điện
话|huà|thoại|lời nói
饭|fàn|phạn|cơm
菜|cài|thái|rau, món ăn
肉|ròu|nhục|thịt
果|guǒ|quả|quả
奶|nǎi|nãi|sữa; bà
蛋|dàn|đản|trứng
面|miàn|diện, miến|mặt; mì
包|bāo|bao|túi, gói
见|jiàn|kiến|gặp, thấy
看|kàn|khán|nhìn, xem
开|kāi|khai|mở
走|zǒu|tẩu|đi
来|lái|lai|đến
到|dào|đáo|đến nơi
起|qǐ|khởi|dậy, lên
出|chū|xuất|ra
上|shàng|thượng|trên, lên
下|xià|hạ|dưới, xuống
国|guó|quốc|nước
中|zhōng|trung|giữa
里|lǐ|lý|trong
前|qián|tiền|trước
后|hòu|hậu|sau
早|zǎo|tảo|sớm
晚|wǎn|vãn|muộn, tối
午|wǔ|ngọ|trưa
年|nián|niên|năm
月|yuè|nguyệt|tháng, trăng
星|xīng|tinh|ngôi sao
时|shí|thời|giờ, lúc
点|diǎn|điểm|giờ; một chút
明|míng|minh|sáng
一|yī|nhất|một
十|shí|thập|mười
个|gè|cá|cái
多|duō|đa|nhiều
钱|qián|tiền|tiền
工|gōng|công|việc, thợ
班|bān|ban|ca làm
机|jī|cơ|máy
打|dǎ|đả|đánh, làm
洗|xǐ|tẩy|rửa, giặt
衣|yī|y|áo
房|fáng|phòng|nhà, phòng
间|jiān|gian|gian, khoảng
店|diàn|điếm|cửa hàng
市|shì|thị|chợ, thành phố
公|gōng|công|chung
地|dì|địa|đất
海|hǎi|hải|biển
气|qì|khí|hơi, khí
红|hóng|hồng|đỏ
白|bái|bạch|trắng
色|sè|sắc|màu
可|kě|khả|có thể
会|huì|hội|biết; họp
对|duì|đối|đúng
真|zhēn|chân|thật
爱|ài|ái|yêu
老|lǎo|lão|già
客|kè|khách|khách
问|wèn|vấn|hỏi
名|míng|danh|tên
记|jì|ký|nhớ, ghi
习|xí|tập|luyện tập
音|yīn|âm|âm thanh
意|yì|ý|ý
事|shì|sự|việc
帮|bāng|bang|giúp
安|ān|an|yên
身|shēn|thân|thân mình
重|zhòng|trọng|nặng
发|fā|phát|phát ra, gửi
运|yùn|vận|chuyển; may
同|tóng|đồng|cùng
信|xìn|tín|tin; thư
网|wǎng|võng|mạng
照|zhào|chiếu|chụp, soi
样|yàng|dạng|kiểu, dáng
品|pǐn|phẩm|món hàng
费|fèi|phí|phí
金|jīn|kim|vàng, tiền
节|jié|tiết|ngày lễ
单|dān|đơn|tờ, một mình
子|zi|tử|con; đuôi từ`;
// từ và câu thêm cho sơ đồ, cùng dạng với chude.js
window.TUTHEM=`男人|nán-rén|đàn ông
女人|nǚ-rén|phụ nữ
别人|bié-rén|người khác
老人|lǎo-rén|người già
大人|dà-rén|người lớn
大家|dà-jiā|mọi người
小孩|xiǎo-hái|trẻ con
家人|jiā-rén|người nhà
家里|jiā-li|trong nhà
女孩|nǚ-hái|cô bé, cô gái
喝水|hē-shuǐ|uống nước
热水|rè-shuǐ|nước nóng
打火机|dǎ-huǒ-jī|bật lửa
开门|kāi-mén|mở cửa
关门|guān-mén|đóng cửa
放心|fàng-xīn|yên tâm
中心|zhōng-xīn|trung tâm
烤肉|kǎo-ròu|thịt nướng
羊肉|yáng-ròu|thịt cừu
酸奶|suān-nǎi|sữa chua
炒蛋|chǎo-dàn|trứng xào
好看|hǎo-kàn|đẹp, hay
看见|kàn-jiàn|nhìn thấy
看病|kàn-bìng|khám bệnh
走开|zǒu-kāi|tránh ra
过来|guò-lái|lại đây
进来|jìn-lái|vào đây
前天|qián-tiān|hôm kia
晚饭|wǎn-fàn|bữa tối
今晚|jīn-wǎn|tối nay
午饭|wǔ-fàn|bữa trưa
星星|xīng-xing|ngôi sao
星期一|xīng-qī-yī|thứ hai
雨衣|yǔ-yī|áo mưa
大衣|dà-yī|áo khoác dài
书店|shū-diàn|hiệu sách
书包|shū-bāo|cặp sách
读书|dú-shū|đọc sách, đi học
饭店|fàn-diàn|nhà hàng, khách sạn
夜市|yè-shì|chợ đêm
海鲜|hǎi-xiān|hải sản
空气|kōng-qì|không khí
口红|kǒu-hóng|son môi
明白|míng-bai|hiểu rõ
白天|bái-tiān|ban ngày
问路|wèn-lù|hỏi đường
名人|míng-rén|người nổi tiếng
日记|rì-jì|nhật ký
习惯|xí-guàn|thói quen, quen
声音|shēng-yīn|âm thanh, tiếng
晚安|wǎn-ān|chúc ngủ ngon
身高|shēn-gāo|chiều cao
体重|tǐ-zhòng|cân nặng
网上|wǎng-shang|trên mạng
这样|zhè-yàng|như thế này
食品|shí-pǐn|thực phẩm
免费|miǎn-fèi|miễn phí
节目|jié-mù|chương trình
国家|guó-jiā|đất nước
外国|wài-guó|nước ngoài
出国|chū-guó|ra nước ngoài`;
window.CAUTHEM=`那个男人是谁？|nà-ge nán-rén shì shéi|Người đàn ông kia là ai?
那个女人很漂亮。|nà-ge nǚ-rén hěn piào-liang|Người phụ nữ kia rất đẹp.
别告诉别人。|bié gào-su bié-rén|Đừng nói cho người khác.
请帮助老人。|qǐng bāng-zhù lǎo-rén|Hãy giúp đỡ người già.
大人和小孩都喜欢。|dà-rén hé xiǎo-hái dōu xǐ-huan|Người lớn và trẻ con đều thích.
大家好！|dà-jiā hǎo|Chào mọi người!
我想家人了。|wǒ xiǎng jiā-rén le|Tôi nhớ người nhà rồi.
今天家里有客人。|jīn-tiān jiā-li yǒu kè-ren|Hôm nay nhà có khách.
这个女孩是我妹妹。|zhè-ge nǚ-hái shì wǒ mèi-mei|Cô bé này là em gái tôi.
多喝水，多休息。|duō hē-shuǐ duō xiū-xi|Uống nhiều nước, nghỉ ngơi nhiều vào.
你有打火机吗？|nǐ yǒu dǎ-huǒ-jī ma|Bạn có bật lửa không?
请开门。|qǐng kāi-mén|Làm ơn mở cửa.
你放心吧。|nǐ fàng-xīn ba|Bạn yên tâm đi.
我住在市中心。|wǒ zhù zài shì zhōng-xīn|Tôi sống ở trung tâm thành phố.
我们去吃烤肉吧。|wǒ-men qù chī kǎo-ròu ba|Mình đi ăn thịt nướng đi.
你吃羊肉吗？|nǐ chī yáng-ròu ma|Bạn có ăn thịt cừu không?
我早上喝酸奶。|wǒ zǎo-shang hē suān-nǎi|Buổi sáng tôi ăn sữa chua.
炒蛋很好吃。|chǎo-dàn hěn hǎo-chī|Trứng xào rất ngon.
你看见我的手机了吗？|nǐ kàn-jiàn wǒ de shǒu-jī le ma|Bạn có thấy điện thoại của tôi không?
我要去看病。|wǒ yào qù kàn-bìng|Tôi phải đi khám bệnh.
你走开！|nǐ zǒu-kāi|Bạn tránh ra!
你过来一下。|nǐ guò-lái yí-xià|Bạn lại đây một chút.
请进来坐。|qǐng jìn-lái zuò|Mời vào ngồi.
我前天到的。|wǒ qián-tiān dào de|Tôi đến hôm kia.
今晚我做晚饭。|jīn-wǎn wǒ zuò wǎn-fàn|Tối nay tôi nấu bữa tối.
你吃午饭了吗？|nǐ chī wǔ-fàn le ma|Bạn ăn trưa chưa?
今晚的星星真多。|jīn-wǎn de xīng-xing zhēn duō|Tối nay nhiều sao thật.
我星期一上班。|wǒ xīng-qī-yī shàng-bān|Thứ hai tôi đi làm.
下雨了，快穿雨衣。|xià-yǔ le kuài chuān yǔ-yī|Mưa rồi, mau mặc áo mưa.
这件大衣很贵。|zhè jiàn dà-yī hěn guì|Chiếc áo khoác này rất đắt.
我去书店买书。|wǒ qù shū-diàn mǎi shū|Tôi đi hiệu sách mua sách.
书包里有什么？|shū-bāo lǐ yǒu shén-me|Trong cặp có gì?
他在中国读书。|tā zài zhōng-guó dú-shū|Anh ấy học ở Trung Quốc.
这家饭店很有名。|zhè jiā fàn-diàn hěn yǒu-míng|Nhà hàng này rất nổi tiếng.
晚上我们去夜市吧。|wǎn-shang wǒ-men qù yè-shì ba|Buổi tối mình đi chợ đêm đi.
这里的海鲜很新鲜。|zhè-li de hǎi-xiān hěn xīn-xiān|Hải sản ở đây rất tươi.
这里空气很好。|zhè-li kōng-qì hěn hǎo|Không khí ở đây rất tốt.
她想买口红。|tā xiǎng mǎi kǒu-hóng|Cô ấy muốn mua son môi.
我明白了。|wǒ míng-bai le|Tôi hiểu rồi.
我白天很忙。|wǒ bái-tiān hěn máng|Ban ngày tôi rất bận.
我想问路。|wǒ xiǎng wèn-lù|Tôi muốn hỏi đường.
他是名人。|tā shì míng-rén|Anh ấy là người nổi tiếng.
我每天写日记。|wǒ měi-tiān xiě rì-jì|Ngày nào tôi cũng viết nhật ký.
我习惯早起床。|wǒ xí-guàn zǎo qǐ-chuáng|Tôi quen dậy sớm.
你的声音很好听。|nǐ de shēng-yīn hěn hǎo-tīng|Giọng của bạn rất hay.
晚安，明天见。|wǎn-ān míng-tiān jiàn|Ngủ ngon, mai gặp.
你身高多少？|nǐ shēn-gāo duō-shao|Bạn cao bao nhiêu?
我的体重没有变化。|wǒ de tǐ-zhòng méi-yǒu biàn-huà|Cân nặng của tôi không thay đổi.
我在网上买衣服。|wǒ zài wǎng-shang mǎi yī-fu|Tôi mua quần áo trên mạng.
这样可以吗？|zhè-yàng kě-yǐ ma|Như thế này được không?
这是健康食品。|zhè shì jiàn-kāng shí-pǐn|Đây là thực phẩm tốt cho sức khỏe.
这个是免费的。|zhè-ge shì miǎn-fèi de|Cái này miễn phí.
这个节目很搞笑。|zhè-ge jié-mù hěn gǎo-xiào|Chương trình này rất buồn cười.
越南是我的国家。|yuè-nán shì wǒ de guó-jiā|Việt Nam là đất nước của tôi.
你有外国朋友吗？|nǐ yǒu wài-guó péng-you ma|Bạn có bạn người nước ngoài không?
我明年想出国。|wǒ míng-nián xiǎng chū-guó|Sang năm tôi muốn ra nước ngoài.
这些工人很辛苦。|zhè-xiē gōng-rén hěn xīn-kǔ|Những công nhân này rất vất vả.
我要一个单人间。|wǒ yào yí-ge dān-rén-jiān|Tôi lấy một phòng đơn.
双人间多少钱？|shuāng-rén-jiān duō-shao qián|Phòng đôi bao nhiêu tiền?
我不吃大蒜。|wǒ bù chī dà-suàn|Tôi không ăn tỏi.
大使馆在哪里？|dà-shǐ-guǎn zài nǎ-li|Đại sứ quán ở đâu?
我姐姐上大学了。|wǒ jiě-jie shàng dà-xué le|Chị tôi vào đại học rồi.
小心小偷！|xiǎo-xīn xiǎo-tōu|Cẩn thận kẻ trộm!
这里不可以拍照。|zhè-li bù kě-yǐ pāi-zhào|Ở đây không được chụp ảnh.
我下个月搬家。|wǒ xià-ge-yuè bān-jiā|Tháng sau tôi chuyển nhà.
多吃蔬菜和水果。|duō chī shū-cài hé shuǐ-guǒ|Ăn nhiều rau và hoa quả.
这个月水电费很贵。|zhè-ge yuè shuǐ-diàn-fèi hěn guì|Tiền điện nước tháng này rất đắt.
你的薪水高吗？|nǐ de xīn-shui gāo ma|Lương của bạn có cao không?
着火了，快走！|zháo-huǒ le kuài zǒu|Cháy rồi, chạy mau!
请戴口罩和手套。|qǐng dài kǒu-zhào hé shǒu-tào|Hãy đeo khẩu trang và găng tay.
入口在这里，出口在那里。|rù-kǒu zài zhè-li chū-kǒu zài nà-li|Lối vào ở đây, lối ra ở kia.
你在哪个部门工作？|nǐ zài nǎ-ge bù-mén gōng-zuò|Bạn làm ở bộ phận nào?
我坐公交车上班。|wǒ zuò gōng-jiāo-chē shàng-bān|Tôi đi xe buýt đi làm.
车间里有很多机器。|chē-jiān lǐ yǒu hěn duō jī-qi|Trong xưởng có rất nhiều máy.
我是学生。|wǒ shì xué-sheng|Tôi là học sinh.
他生病了，没来。|tā shēng-bìng le méi lái|Anh ấy ốm rồi, không đến.
我喜欢这里的生活。|wǒ xǐ-huan zhè-li de shēng-huó|Tôi thích cuộc sống ở đây.
卫生间在左边。|wèi-shēng-jiān zài zuǒ-bian|Nhà vệ sinh ở bên trái.
我的电脑坏了。|wǒ de diàn-nǎo huài le|Máy tính của tôi hỏng rồi.
他不接电话。|tā bù jiē diàn-huà|Anh ấy không nghe máy.
电梯在前面。|diàn-tī zài qián-miàn|Thang máy ở phía trước.
别说废话！|bié shuō fèi-huà|Đừng nói vớ vẩn!
我要一碗米饭。|wǒ yào yì wǎn mǐ-fàn|Cho tôi một bát cơm.
这个饭馆很便宜。|zhè-ge fàn-guǎn hěn pián-yi|Quán ăn này rất rẻ.
我们点热菜还是凉菜？|wǒ-men diǎn rè-cài hái-shi liáng-cài|Mình gọi món nóng hay món nguội?
我去菜市场买白菜。|wǒ qù cài-shì-chǎng mǎi bái-cài|Tôi đi chợ mua cải thảo.
你喜欢鸡肉还是牛肉？|nǐ xǐ-huan jī-ròu hái-shi niú-ròu|Bạn thích thịt gà hay thịt bò?
猪肉多少钱一斤？|zhū-ròu duō-shao qián yì jīn|Thịt lợn bao nhiêu tiền một cân?
结果怎么样？|jié-guǒ zěn-me-yàng|Kết quả thế nào?
奶奶在做饭。|nǎi-nai zài zuò-fàn|Bà nội đang nấu cơm.
你真是个笨蛋！|nǐ zhēn shì ge bèn-dàn|Bạn đúng là đồ ngốc!
我想吃面条。|wǒ xiǎng chī miàn-tiáo|Tôi muốn ăn mì.
明天我有面试。|míng-tiān wǒ yǒu miàn-shì|Ngày mai tôi có phỏng vấn.
我买了两个包子。|wǒ mǎi le liǎng ge bāo-zi|Tôi mua hai cái bánh bao.
这个包装很好看。|zhè-ge bāo-zhuāng hěn hǎo-kàn|Bao bì này rất đẹp.
过年有红包。|guò-nián yǒu hóng-bāo|Tết có lì xì.
下午我们要开会。|xià-wǔ wǒ-men yào kāi-huì|Buổi chiều chúng ta phải họp.
我走路上班。|wǒ zǒu-lù shàng-bān|Tôi đi bộ đi làm.
飞机几点到达？|fēi-jī jǐ diǎn dào-dá|Máy bay mấy giờ đến?
我上午没有时间。|wǒ shàng-wǔ méi-yǒu shí-jiān|Buổi sáng tôi không có thời gian.
这里可以上网吗？|zhè-li kě-yǐ shàng-wǎng ma|Ở đây lên mạng được không?
请下载这个软件。|qǐng xià-zài zhè-ge ruǎn-jiàn|Hãy tải phần mềm này về.
中秋节我们吃月饼。|zhōng-qiū-jié wǒ-men chī yuè-bing|Tết Trung thu chúng tôi ăn bánh trung thu.
请到前台拿房卡。|qǐng dào qián-tái ná fáng-kǎ|Mời đến lễ tân lấy thẻ phòng.
后天我有空。|hòu-tiān wǒ yǒu kòng|Ngày kia tôi rảnh.
最后他后悔了。|zuì-hòu tā hòu-huǐ le|Cuối cùng anh ấy hối hận.
明天早点来。|míng-tiān zǎo-diǎn lái|Mai đến sớm một chút.
我晚点给你打电话。|wǒ wǎn-diǎn gěi nǐ dǎ diàn-huà|Lát nữa tôi gọi cho bạn.
我上个月去了北京。|wǒ shàng-ge-yuè qù le běi-jīng|Tháng trước tôi đã đi Bắc Kinh.
她是大明星。|tā shì dà míng-xīng|Cô ấy là ngôi sao lớn.
请准时到。|qǐng zhǔn-shí dào|Xin đến đúng giờ.
你的孩子很聪明。|nǐ de hái-zi hěn cōng-ming|Con bạn rất thông minh.
我去银行取钱。|wǒ qù yín-háng qǔ-qián|Tôi ra ngân hàng rút tiền.
我想存钱买车。|wǒ xiǎng cún-qián mǎi chē|Tôi muốn để dành tiền mua xe.
哪里可以换钱？|nǎ-li kě-yǐ huàn-qián|Đổi tiền ở đâu được?
你有零钱吗？|nǐ yǒu líng-qián ma|Bạn có tiền lẻ không?
你什么时候还钱？|nǐ shén-me shí-hou huán-qián|Khi nào bạn trả tiền?
请把工具给我。|qǐng bǎ gōng-jù gěi wǒ|Đưa dụng cụ cho tôi với.
我这周上白班。|wǒ zhè zhōu shàng bái-bān|Tuần này tôi làm ca ngày.
我的航班晚点了。|wǒ de háng-bān wǎn-diǎn le|Chuyến bay của tôi trễ rồi.
洗衣机坏了。|xǐ-yī-jī huài le|Máy giặt hỏng rồi.
今天超市打折。|jīn-tiān chāo-shì dǎ-zhé|Hôm nay siêu thị giảm giá.
周末我打扫房间。|zhōu-mò wǒ dǎ-sǎo fáng-jiān|Cuối tuần tôi dọn phòng.
你会打篮球吗？|nǐ huì dǎ lán-qiú ma|Bạn biết chơi bóng rổ không?
我想先洗澡。|wǒ xiǎng xiān xǐ-zǎo|Tôi muốn tắm trước.
妈妈在洗衣服。|mā-ma zài xǐ yī-fu|Mẹ đang giặt quần áo.
房东人很好。|fáng-dōng rén hěn hǎo|Chủ nhà rất tốt.
厨房很干净。|chú-fáng hěn gān-jìng|Nhà bếp rất sạch.
商店几点开门？|shāng-diàn jǐ diǎn kāi-mén|Cửa hàng mấy giờ mở cửa?
酒店附近有药店吗？|jiǔ-diàn fù-jìn yǒu yào-diàn ma|Gần khách sạn có hiệu thuốc không?
我老公在公司。|wǒ lǎo-gōng zài gōng-sī|Chồng tôi đang ở công ty.
我和老婆去公园。|wǒ hé lǎo-pó qù gōng-yuán|Tôi và vợ đi công viên.
坐地铁很方便。|zuò dì-tiě hěn fāng-biàn|Đi tàu điện ngầm rất tiện.
请写你的地址。|qǐng xiě nǐ de dì-zhǐ|Xin viết địa chỉ của bạn.
海关要看护照。|hǎi-guān yào kàn hù-zhào|Hải quan cần xem hộ chiếu.
你喜欢红色还是白色？|nǐ xǐ-huan hóng-sè hái-shi bái-sè|Bạn thích màu đỏ hay màu trắng?
我要黑色的裤子。|wǒ yào hēi-sè de kù-zi|Tôi lấy quần màu đen.
等我一会儿。|děng wǒ yí-huìr|Đợi tôi một lát.
今晚我有约会。|jīn-wǎn wǒ yǒu yuē-huì|Tối nay tôi có hẹn hò.
周末有个聚会。|zhōu-mò yǒu ge jù-huì|Cuối tuần có một buổi tụ họp.
你说得不对。|nǐ shuō de bú-duì|Bạn nói không đúng.
我反对！|wǒ fǎn-duì|Tôi phản đối!
真巧，你也在这里！|zhēn-qiǎo nǐ yě zài zhè-li|Trùng hợp thật, bạn cũng ở đây!
他们在谈恋爱。|tā-men zài tán liàn-ài|Họ đang yêu nhau.
亲爱的，我回来了。|qīn-ài-de wǒ huí-lái le|Em yêu, anh về rồi.
他是我们的客户。|tā shì wǒ-men de kè-hù|Anh ấy là khách hàng của chúng tôi.
记住，别忘记！|jì-zhù bié wàng-jì|Nhớ kỹ, đừng quên!
我每天复习拼音。|wǒ měi-tiān fù-xí pīn-yīn|Ngày nào tôi cũng ôn pinyin.
我喜欢听音乐。|wǒ xǐ-huan tīng yīn-yuè|Tôi thích nghe nhạc.
最近生意好吗？|zuì-jìn shēng-yi hǎo ma|Dạo này buôn bán tốt không?
我的同事很好。|wǒ de tóng-shì hěn hǎo|Đồng nghiệp của tôi rất tốt.
给我讲个故事吧。|gěi wǒ jiǎng ge gù-shi ba|Kể cho tôi một câu chuyện đi.
前面有事故。|qián-miàn yǒu shì-gù|Phía trước có tai nạn.
你能帮忙吗？|nǐ néng bāng-máng ma|Bạn giúp một tay được không?
我还是单身。|wǒ hái-shi dān-shēn|Tôi vẫn độc thân.
这件事很重要。|zhè jiàn shì hěn zhòng-yào|Việc này rất quan trọng.
这个箱子的重量是多少？|zhè-ge xiāng-zi de zhòng-liàng shì duō-shao|Thùng này nặng bao nhiêu?
请给我发票。|qǐng gěi wǒ fā-piào|Cho tôi hóa đơn.
我要托运行李。|wǒ yào tuō-yùn xíng-li|Tôi muốn ký gửi hành lý.
祝你好运！|zhù nǐ hǎo-yùn|Chúc bạn may mắn!
请看一下合同。|qǐng kàn yí-xià hé-tong|Xin xem qua hợp đồng.
我给你发短信。|wǒ gěi nǐ fā duǎn-xìn|Tôi gửi tin nhắn cho bạn.
这个网站很好。|zhè-ge wǎng-zhàn hěn hǎo|Trang web này rất tốt.
这是我们的新产品。|zhè shì wǒ-men de xīn chǎn-pǐn|Đây là sản phẩm mới của chúng tôi.
今天没有不良品。|jīn-tiān méi-yǒu bù-liáng-pǐn|Hôm nay không có hàng lỗi.
要先付定金吗？|yào xiān fù dìng-jīn ma|Có phải trả tiền đặt trước không?
年底有奖金吗？|nián-dǐ yǒu jiǎng-jīn ma|Cuối năm có thưởng không?
节日快乐！|jié-rì kuài-lè|Chúc ngày lễ vui vẻ!
我会包饺子。|wǒ huì bāo jiǎo-zi|Tôi biết gói sủi cảo.
这双鞋子太大了。|zhè shuāng xié-zi tài dà le|Đôi giày này to quá.
我女儿今年五岁。|Wǒ nǚ-ér jīn-nián wǔ suì|Con gái tôi năm nay năm tuổi.`;
