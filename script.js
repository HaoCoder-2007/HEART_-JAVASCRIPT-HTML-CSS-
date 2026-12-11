const F_DAY = 18, F_MONTH = 1, F_YEAR = 2025; //First day of the relationship
const B_DAY = 29, B_MONTH = 5, B_YEAR = 2007; //Babe's birthday

let supabaseClient = null;
const appConfig = {};

//-------------------------------------------------------NOTES------------------------------------------------------------------------------------------
const notes = [
    "\"Có em rồi, ngày bình thường cũng thành đặc biệt\"",
    "\"Em là lý do anh mỉm cười nhiều hơn mỗi ngày\"",
    "\"Cảm ơn em đã xuất hiện trong cuộc đời anh\"",
    "\"Hôm nay em trông rất tuyệt vời\"",
    "\"Dù có chuyện gì, anh vẫn luôn ở đây bên em\"",
    "\"Cười nhiều lên nhé, vì nụ cười của em là đẹp nhất!\"",
    "\"Nếu là mèo, anh sẽ dành 9 mạng ở bên em\"",
    "\"Nhìn Đông nhìn Tây không bằng nhìn em một giây\"",
    "\"Tay anh ấm lắm, em muốn nắm không?\"",
    "\"Anh hạ cái tôi của mình để được chạm cái môi của tình\"",
    "\"Nhớ anh chưa?\"",
    "\"Anh yêu em\"",
    "\"Anh nhớ em\"",
    "\"I love you\"",
    "\"I miss you\"",
    "\"<3\"",
    // "\"...\"",
];
//======================================================================================================================================================

//-------------------------------------------------------IMAGES-----------------------------------------------------------------------------------------
const memories = [
    { src: "picture/memory/dalat2025.jpg", text: "Đà Lạt (19/01/2025)" },
    { src: "picture/memory/firstdate.jpg", text: "CGV lần 1 (25/02/2026)" },
    { src: "picture/memory/seconddate.jpg", text: "CGV lần 2 (22/07/2026)" },
    // { src: "picture/memory/.jpg", text: "" },
];

const albumPhotos = [
    { src: "picture/album/1.jpg", text: "Đà Lạt", year: 2025 },
    { src: "picture/album/2.jpg", text: "Ngầu", year: 2025 },
    { src: "picture/album/3.jpg", text: "Xinh", year: 2025 },
    { src: "picture/album/4.jpg", text: "Màu đỏ chứng tỏ yêu anh", year: 2025 },
    { src: "picture/album/5.jpg", text: "Cô điều dưỡng", year: 2025 },
    { src: "picture/album/6.jpg", text: "Gái đẹp", year: 2025 },
    { src: "picture/album/7.jpg", text: "Dễ thương", year: 2025 },
    { src: "picture/album/8.jpg", text: "Tỷ tỷ Douyin", year: 2026 },
    { src: "picture/album/9.jpg", text: "Học quốc phòng", year: 2026 },
    { src: "picture/album/10.jpg", text: "Học bài mà ngủ gục", year: 2026 },
    {
        type: 'folder',
        name: 'Vũng Tàu - Hè 2026',
        year: 2026,
        photos: [
            { src: "picture/album/11.jpg", text: "Biển và em"},
            { src: "picture/album/12.jpg", text: "Hot girl"},
            { src: "picture/album/13.jpg", text: "Vợ tổng tài" },
            { src: "picture/album/14.jpg", text: "Mỹ nhân"},
            { src: "picture/album/15.jpg", text: "Màu trắng có làm anh say nắng?"},
        ]
    },
    { src: "picture/album/16.jpg", text: "Vintage girl", year: 2026},
    // { src: "picture/album/.jpg", text: "", year: 0},

    // {
    //     type: 'folder',
    //     name: '',
    //     year: ,
    //     photos: [
    //         { src: "picture/album/.jpg", text: "" },
    //     ]
    // },
];

const tourMapData = [
    { src: "picture/map/bunnuocleocosau.jpg", name: "Bún nước lèo Cô Sáu", location: "Hẻm 49 Lý Thường Kiệt, Long Đức, Vĩnh Long" },
    { src: "picture/map/taphoathayminh.jpg", name: "Tạp hóa Thầy Minh", location: "Chợ Huyền Hội, Tân An, Vĩnh Long" },
    // { src: "picture/map/.jpg", name: "", location: "" },
];
//======================================================================================================================================================

//-------------------------------------------------------TRACKS-----------------------------------------------------------------------------------------
const vTracks = [
    { name: "A b c d x y z n m a s a d - W/n", src: "music/VIE/Abcdxyznmasad.mp3", dateAdded: "2026-09-20" },
    { name: "Ai đưa em về - TIA, Lê Thiện Hiếu", src: "music/VIE/Aiduaemve.mp3", dateAdded: "2026-09-03" },
    { name: "Ai ngoài anh - VSTRA, Tyronee", src: "music/VIE/Aingoaianh.mp3", dateAdded: "2026-05-07" },
    { name: "Ấm - Sweet Liquor", src: "music/VIE/Am.mp3", dateAdded: "2026-05-13" },
    { name: "Ánh sao và bầu trời - T.R.I, Cá", src: "music/VIE/Anhsaovabautroi.mp3", dateAdded: "2026-06-19" },
    { name: "An thần - Thắng, LowG", src: "music/VIE/Anthan.mp3", dateAdded: "2026-10-21" },
    { name: "Bạn đời - Karik, GDucky", src: "music/VIE/Bandoi.mp3", dateAdded: "2026-08-24" },
    { name: "Bé ơi từ từ - Wren Evans", src: "music/VIE/Beoitutu.mp3", dateAdded: "2026-10-14" },
    { name: "Berlin - Khoi Vu", src: "music/VIE/Berlin.mp3", dateAdded: "2026-09-13" },
    { name: "Buồn hay vui - Vsoul, MCK, Obito, Ronboogz, Boyzed", src: "music/VIE/Buonhayvui.mp3", dateAdded: "2026-07-16" },
    { name: "Cầu Vĩnh Tuy - Wren Evans", src: "music/VIE/Cauvinhtuy.mp3", dateAdded: "2026-10-14" },
    { name: "Chấm hết - Dangrangto, ZEXZEX", src: "music/VIE/Chamhet.mp3", dateAdded: "2026-10-04" },
    { name: "Chẳng giống giáng sinh - Lu, Willistic, Datfitzx", src: "music/VIE/Changgionggiangsinh.mp3", dateAdded: "2026-05-20" },
    { name: "Chạy khỏi thế giới này - Da LAB, Phương Ly", src: "music/VIE/Chaykhoithegioinay.mp3", dateAdded: "2026-05-10" },
    { name: "Chạy theo em - Nhã, Mihuman", src: "music/VIE/Chaytheoem.mp3", dateAdded: "2026-05-07" },
    { name: "Chết trong em - Thịnh Suy", src: "music/VIE/Chettrongem.mp3", dateAdded: "2026-07-14" },
    { name: "Chuyện đôi ta - Da LAB, Muộii", src: "music/VIE/Chuyendoita.mp3", dateAdded: "2026-05-10" },
    { name: "Có em - Madihu, LowG", src: "music/VIE/Coem.mp3", dateAdded: "2026-09-10" },
    { name: "Có hay từ bao giờ - Niee, Hast, KEI", src: "music/VIE/Cohaytubaogio.mp3", dateAdded: "2026-06-19" },
    { name: "Cứ chill thôi - Chillies, SUNI, Rhymastic", src: "music/VIE/Cuchillthoi.mp3", dateAdded: "2026-05-10" },
    { name: "Đã lỡ yêu em nhiều - JustaTee", src: "music/VIE/Daloyeuemnhieu.mp3", dateAdded: "2026-08-16" },
    { name: "Để dành cho em - Dangrangto", src: "music/VIE/Dedanhchoem.mp3", dateAdded: "2026-10-09" },
    { name: "Để dành khi thức giấc - SIVAN", src: "music/VIE/Dedanhkhithucgiac.mp3", dateAdded: "2026-11-12" },
    { name: "Đóa hoa - TeuYungBoy, BIG WIND, DONAL", src: "music/VIE/Doahoa.mp3", dateAdded: "2026-05-07" },
    { name: "Đợi - 52Hz, RIO", src: "music/VIE/Doi.mp3", dateAdded: "2026-08-31" },
    { name: "Đôi mắt kẻ tình si - GREY D", src: "music/VIE/Doimatketinhsi.mp3", dateAdded: "2026-05-07" },
    { name: "Đôi mình - Chuột Sấm Sét", src: "music/VIE/Doiminh.mp3", dateAdded: "2026-11-30" },
    { name: "Đưa em về nhà - GREY D, Chillies", src: "music/VIE/Duaemvenha.mp3", dateAdded: "2026-05-07" },
    { name: "Dự báo thời tiết hôm nay mưa - GREY D", src: "music/VIE/Dubaothoitiethomnaymua.mp3", dateAdded: "2026-06-02" },
    { name: "Em là - Mono", src: "music/VIE/Emla.mp3", dateAdded: "2026-09-20" },
    { name: "Em làm gì mùa dịch - QNT, Kris D", src: "music/VIE/Emlamgimuadich.mp3", dateAdded: "2026-08-17" },
    { name: "Ghét em đi làm ơn - VSTRA, Tyronee", src: "music/VIE/Ghetemdilamon.mp3", dateAdded: "2026-05-07" },
    { name: "Giấc mơ - MiQ", src: "music/VIE/Giacmo.mp3", dateAdded: "2026-09-22" },
    { name: "Giấc mơ của loài người - Dấu Vân Tay", src: "music/VIE/Giacmocualoainguoi.mp3", dateAdded: "2026-08-31" },
    { name: "Giấc mơ từng rất thơ (ý thơ người ví em là ánh trăng lẻ loi...) - Mer, Quang Huy", src: "music/VIE/Giacmotungrattho(ythonguoiviemlaanhtrangleloi...).mp3", dateAdded: "2026-10-02" },
    { name: "Giayphut - Kidsai, Niz", src: "music/VIE/Giayphut.mp3", dateAdded: "2026-09-15" },
    { name: "Gió vẫn hát - Long Phạm", src: "music/VIE/Giovanhat.mp3", dateAdded: "2026-07-29" },
    { name: "Giữa đại lộ Đông Tây - Uyên Linh", src: "music/VIE/Giuadailodongtay.mp3", dateAdded: "2026-09-20" },
    { name: "Giữ lấy làm gì - Monstar", src: "music/VIE/Giulaylamgi.mp3", dateAdded: "2026-09-04" },
    { name: "GPS - Pixel Neko, Mỹ Anh, Lostowl, Nam Ngô", src: "music/VIE/Gps.mp3", dateAdded: "2026-12-03" },
    { name: "Hạnh phúc ngọt ngào - Dấu Vân Tay", src: "music/VIE/Hanhphucngotngao.mp3", dateAdded: "2026-08-31" },
    { name: "Hà Nội - Obito, VSTRA", src: "music/VIE/Hanoi.mp3", dateAdded: "2026-09-26" },
    { name: "Haydeanhduoccungemdau - SIVAN, Kai Đinh", src: "music/VIE/Haydeanhduoccungemdau.mp3", dateAdded: "2026-05-10" },
    { name: "HongKong1 -  Nguyễn Trọng Tài, Don Raemo, Double X", src: "music/VIE/Hongkong1.mp3", dateAdded: "2026-12-03" },
    { name: "Hông về tình yêu - Khoi Vu", src: "music/VIE/Hongvetinhyeu.mp3", dateAdded: "2026-05-07" },
    { name: "Hôn vào đây đi - VSTRA, Tyronee, Hairan, Antransax", src: "music/VIE/Honvaodaydi.mp3", dateAdded: "2026-05-07" },
    { name: "Hướng dương - Changg", src: "music/VIE/Huongduong.mp3", dateAdded: "2026-08-19" },
    { name: "Không buông - Hngle, Ari", src: "music/VIE/Khongbuong.mp3", dateAdded: "2026-05-13" },
    { name: "La bàn - Hoàng Dũng", src: "music/VIE/Laban.mp3", dateAdded: "2026-08-07" },
    { name: "Lần hẹn hò đầu tiên - Huyền Tâm Môn", src: "music/VIE/Lanhenhodautien.mp3", dateAdded: "2026-10-02" },
    { name: "Lỡ một mai tôi quên tên người - Khiem", src: "music/VIE/Lomotmaitoiquentennguoi.mp3", dateAdded: "2026-06-19" },
    { name: "Love my friend - Shayda", src: "music/VIE/Lovemyfriend.mp3", dateAdded: "2026-05-07" },
    { name: "Một bài hát không vui mấy - T.R.I, Dangrangto, Donal", src: "music/VIE/Motbaihatkhongvuimay.mp3", dateAdded: "2026-08-16" },
    { name: "Nằm bên anh - Minh Đinh, Hà An Huy", src: "music/VIE/Nambenanh.mp3", dateAdded: "2026-05-13" },
    { name: "Nếu lúc đó - Tlinh, 2pillz", src: "music/VIE/Neulucdo.mp3", dateAdded: "2026-06-02" },
    { name: "Ngã tư không đèn - Trang, Khoa Vũ", src: "music/VIE/Ngatukhongden.mp3", dateAdded: "2026-05-07" },
    { name: "Ngây ther - Kidsai, VSTRA, WHENITSASUNNIDAY", src: "music/VIE/Ngayther.mp3", dateAdded: "2026-07-16" },
    { name: "Nghe như tình yêu - HIEUTHUHAI", src: "music/VIE/Nghenhutinhyeu.mp3", dateAdded: "2026-09-20" },
    { name: "Nhẹ buông - Hằng Sii", src: "music/VIE/Nhebuong.mp3", dateAdded: "2026-11-19" },
    { name: "Như hoa mùa xuân - Phùng Khánh Linh, Wren Evans", src: "music/VIE/Nhuhoamuaxuan.mp3", dateAdded: "2026-05-22" },
    { name: "Nơi pháo hoa rực rỡ - Orange, Hoàng Dũng, Cẩm Vân, Hứa Kim Tuyền", src: "music/VIE/Noiphaohoarucro.mp3", dateAdded: "2026-11-12" },
    { name: "Nước mắt em lau bằng tình yêu mới - Da LAB, Tóc Tiên", src: "music/VIE/Nuocmatemlaubangtinhyeumoi.mp3", dateAdded: "2026-05-08" },
    { name: "Phong - VSTRA", src: "music/VIE/Phong.mp3", dateAdded: "2026-06-02" },
    { name: "Quên đặt tên - Phạm Nguyên Ngọc", src: "music/VIE/Quendatten.mp3", dateAdded: "2026-08-23" },
    { name: "Say đắm trong lần đầu - Winno", src: "music/VIE/Saydamtronglandau.mp3", dateAdded: "2026-10-03" },
    { name: "Shhhhhhh.. - Wean, Tlinh", src: "music/VIE/Shhhhhhh...mp3", dateAdded: "2026-12-11" },
    { name: "Simp gái 808 - LowG", src: "music/VIE/Simpgai808.mp3", dateAdded: "2026-07-24" },
    { name: "Sinh ra đã là thứ đối lập nhau - Da LAB, Badbies", src: "music/VIE/Sinhradalathudoilapnhau.mp3", dateAdded: "2026-05-10" },
    { name: "Sống cho hết đời thanh xuân 3 - BCTM, TNS", src: "music/VIE/Songchohetdoithanhxuan3.mp3", dateAdded: "2026-07-05" },
    { name: "Tâm trí lang thang - Ánh Sáng AZA, Negav", src: "music/VIE/Tamtrilangthang.mp3", dateAdded: "2026-07-05" },
    { name: "Tập đi - Truant Fu", src: "music/VIE/Tapdi.mp3", dateAdded: "2026-08-07" },
    { name: "Tên trộm - Lope Dope", src: "music/VIE/Tentrom.mp3", dateAdded: "2026-06-07" },
    { name: "Thắc mắc (MĐX) - Thịnh Suy", src: "music/VIE/Thacmac(MDX).mp3", dateAdded: "2026-05-07" },
    { name: "Thằng điên - JustaTee, Phương Ly", src: "music/VIE/Thangdien.mp3", dateAdded: "2026-05-12" },
    { name: "Thanh xuân - Da LAB", src: "music/VIE/Thanhxuan.mp3", dateAdded: "2026-05-10" },
    { name: "Thế giới thần tiên - Tlinh", src: "music/VIE/Thegioithantien.mp3", dateAdded: "2026-11-03" },
    { name: "Thích em hơi nhiều - Wren Evans", src: "music/VIE/Thichemhoinhieu.mp3", dateAdded: "2026-09-15" },
    { name: "Thích quá rùi nà - Tlinh, Trung Trần", src: "music/VIE/Thichquaruina.mp3", dateAdded: "2026-05-07" },
    { name: "Thu đợi - Wren Evans", src: "music/VIE/Thudoi.mp3", dateAdded: "2026-12-06" },
    { name: "Tìm thấy nhau - SIVAN", src: "music/VIE/Timthaynhau.mp3", dateAdded: "2026-05-07" },
    { name: "Tình đắng như ly cà phê - Ngơ, Nân.", src: "music/VIE/Tinhdangnhulycaphe.mp3", dateAdded: "2026-07-16" },
    { name: "Tình yêu chậm trễ - MONSTAR", src: "music/VIE/Tinhyeuchamtre.mp3", dateAdded: "2026-06-19" },
    { name: "Tiny love - Thịnh Suy", src: "music/VIE/Tinylove.mp3", dateAdded: "2026-05-07" },
    { name: "Tò te tí - Wren Evans", src: "music/VIE/Toteti.mp3", dateAdded: "2026-10-10" },
    { name: "To the moon - Hooligan", src: "music/VIE/Tothemoon.mp3", dateAdded: "2026-05-12" },
    { name: "Trafalgar D.Law -  Don Raemo, Bewata", src: "music/VIE/Trafalgardlaw.mp3", dateAdded: "2026-05-07" },
    { name: "Từng là - Vũ Cát Tường", src: "music/VIE/Tungla.mp3", dateAdded: "2026-05-22" },
    { name: "Từng quen - Wren Evans", src: "music/VIE/Tungquen.mp3", dateAdded: "2026-11-29" },
    { name: "Uocgicoaynoiyeutoi - Lil Liem", src: "music/VIE/Uocgicoaynoiyeutoi.mp3", dateAdded: "2026-11-30" },
    { name: "Vaicaunoicokhiennguoithaydoi - GREY D, Tlinh", src: "music/VIE/Vaicaunoicokhiennguoithaydoi.mp3", dateAdded: "2026-05-07" },
    { name: "Vạn vật như muốn ta bên nhau - RIO", src: "music/VIE/Vanvatnhumuontabennhau.mp3", dateAdded: "2026-05-07" },
    { name: "Và thế giới đã mất đi một người cô đơn - Marzuz, Changg", src: "music/VIE/Vathegioidamatdimotnguoicodon.mp3", dateAdded: "2026-05-07" },
    { name: "Vì anh đâu có biết - Madihu", src: "music/VIE/Vianhdaucobiet.mp3", dateAdded: "2026-09-20" },
    { name: "Wrong times - Dangrangto, Puppy", src: "music/VIE/Wrongtimes.mp3", dateAdded: "2026-05-13" },
    { name: "Xương rồng - Dangrangto", src: "music/VIE/Xuongrong.mp3", dateAdded: "2026-10-03" },
    { name: "Yêu anh đi mẹ anh bán bánh mì - Phúc Du", src: "music/VIE/Yeuanhdimeanhbanbanhmi.mp3", dateAdded: "2026-11-29" },
    //{ name: "", src: "music/VIE/.mp3", dateAdded: "YYYY-MM-DD" },
];

const usukTracks = [
    { name: "ABC - Polyphia, Sophia Black", src: "music/US_UK/ABC.mp3", dateAdded: "2026-08-20" },
    { name: "A thousand years - Christina Perri", src: "music/US_UK/Athousandyears.mp3", dateAdded: "2026-05-19" },
    { name: "At my worst - Pink Sweet$", src: "music/US_UK/Atmyworst.mp3", dateAdded: "2026-05-27" },
    { name: "Attention - Charlie Puth", src: "music/US_UK/Attention.mp3", dateAdded: "2026-07-14" },
    { name: "Beautiful in white - Westlife", src: "music/US_UK/Beautifulinwhite.mp3", dateAdded: "2026-05-12" },
    { name: "Best part - Daniel Caesar, H.E.R.", src: "music/US_UK/Bestpart.mp3", dateAdded: "2026-07-22" },
    { name: "Blue - Yung Kai", src: "music/US_UK/Blue.mp3", dateAdded: "2026-10-29" },
    { name: "Can't take my eyes off you - Frankie Valli", src: "music/US_UK/Canttakemyeyesoffyou.mp3", dateAdded: "2026-05-24" },
    { name: "Careless whisper - George Michael", src: "music/US_UK/Carelesswhisper.mp3", dateAdded: "2026-05-18" },
    { name: "Fall in love alone - Stacey Ryan", src: "music/US_UK/Fallinlovealone.mp3", dateAdded: "2026-05-18" },
    { name: "From the start - Laufey", src: "music/US_UK/Fromthestart.mp3", dateAdded: "2026-05-18" },
    { name: "Girls like you - Maroon 5", src: "music/US_UK/Girlslikeyou.mp3", dateAdded: "2026-05-18" },
    { name: "Golden hour - JVKE", src: "music/US_UK/Goldenhour.mp3", dateAdded: "2026-05-18" },
    { name: "I do - 911", src: "music/US_UK/Ido.mp3", dateAdded: "2026-07-14" },
    { name: "I love you 3000 - Stephanie Poetri", src: "music/US_UK/Iloveyou3000.mp3", dateAdded: "2026-05-10" },
    { name: "I love you so - The Walters", src: "music/US_UK/Iloveyouso.mp3", dateAdded: "2026-06-19" },
    { name: "Just the two of us - Grover Washington Jr, Bill Withers", src: "music/US_UK/Justthetwoofus.mp3", dateAdded: "2026-05-18" },
    { name: "Kill bill - SZA", src: "music/US_UK/Killbill.mp3", dateAdded: "2026-07-14" },
    { name: "Kiss me more - Doja Cat", src: "music/US_UK/Kissmemore.mp3", dateAdded: "2026-05-18" },
    { name: "Limbo - Keshi", src: "music/US_UK/Limbo.mp3", dateAdded: "2026-11-12" },
    { name: "Love is gone - Slander, Dylan Matthew", src: "music/US_UK/Loveisgone.mp3", dateAdded: "2026-05-18" },
    { name: "Memories - Maroon 5", src: "music/US_UK/Memories.mp3", dateAdded: "2026-05-18" },
    { name: "Moonlight - Kali Uchis", src: "music/US_UK/Moonlight.mp3", dateAdded: "2026-10-29" },
    { name: "My love mine all mine - Mitski", src: "music/US_UK/Mylovemineallmine.mp3", dateAdded: "2026-09-10" },
    { name: "Nothing's gonna change my love for you - Geogre Benson", src: "music/US_UK/Nothing'sgonnachangemyloveforyou.mp3", dateAdded: "2026-06-19" },
    { name: "Ojos Tristes - Selena Gomez, Benny Blanco", src: "music/US_UK/Ojostristes.mp3", dateAdded: "2026-07-21" },
    { name: "Perfect - Ed Sheeran", src: "music/US_UK/Perfect.mp3", dateAdded: "2026-05-12" },
    { name: "Say so - Doja Cat", src: "music/US_UK/Sayso.mp3", dateAdded: "2026-08-20" },
    { name: "Shut up my moms calling - Hotel Ugly", src: "music/US_UK/Shutupmymomscalling.mp3", dateAdded: "2026-11-01" },
    { name: "Snowman - Sia", src: "music/US_UK/Snowman.mp3", dateAdded: "2026-05-20" },
    { name: "Sugar - Maroon 5", src: "music/US_UK/Sugar.mp3", dateAdded: "2026-07-14" },
    { name: "Take you dancing - Jason Derulo", src: "music/US_UK/Takeyoudancing.mp3", dateAdded: "2026-08-02" },
    { name: "Telepatía - Kali Uchis", src: "music/US_UK/Telepatia.mp3", dateAdded: "2026-08-23" },
    { name: "The perfect pair - Beabadoobee", src: "music/US_UK/Theperfectpair.mp3", dateAdded: "2026-10-28" },
    { name: "Tip toe - HYBS", src: "music/US_UK/Tiptoe.mp3", dateAdded: "2026-05-18" },
    { name: "Until I found you - Stephen Sanchez", src: "music/US_UK/Untilifoundyou.mp3", dateAdded: "2026-05-18" },
    { name: "Until you - Shayne Ward", src: "music/US_UK/Untilyou.mp3", dateAdded: "2026-05-18" },
    { name: "We don't talk anymore - Charlie Puth", src: "music/US_UK/Wedon'ttalkanymore.mp3", dateAdded: "2026-05-18" },
    { name: "Without me - Halsey", src: "music/US_UK/Withoutme.mp3", dateAdded: "2026-07-14" },
    { name: "Wyw my sweetie - Nissi, 25Hzz", src: "music/US_UK/Wywmysweetie.mp3", dateAdded: "2026-10-28" },
    //{ name: "", src: "music/US_UK/.mp3", dateAdded: "YYYY-MM-DD" },
];

const kTracks = [
    { name: "Cupid - FIFTY FIFTY", src: "music/KOR/Cupid.mp3", dateAdded: "2026-09-03" },
    { name: "H.S.K.T - Lee Hi", src: "music/KOR/H.S.K.T.mp3", dateAdded: "2026-07-14" },
    { name: "Hurt - NewJeans", src: "music/KOR/Hurt.mp3", dateAdded: "2026-07-16" },
    { name: "If you - BigBang", src: "music/KOR/Ifyou.mp3", dateAdded: "2026-05-18" },
    { name: "NewJeans - NewJeans", src: "music/KOR/NewJeans.mp3", dateAdded: "2026-11-01" },
    { name: "Only - Lee Hi", src: "music/KOR/Only.mp3", dateAdded: "2026-07-14" },
    { name: "Only you - Yebit", src: "music/KOR/Onlyyou.mp3", dateAdded: "2026-07-16" },
    { name: "Say yes - Loco, Punch", src: "music/KOR/Sayyes.mp3", dateAdded: "2026-07-16" },
    { name: "Seven - Jung Kook", src: "music/KOR/Seven.mp3", dateAdded: "2026-07-14" },
    { name: "Some - Junggigo, Soyou, Lil Boi", src: "music/KOR/Some.mp3", dateAdded: "2026-07-16" },
    { name: "Still with you - Jung Kook", src: "music/KOR/Stillwithyou.mp3", dateAdded: "2026-05-18" },
    //{ name: "", src: "music/KOR/.mp3", dateAdded: "YYYY-MM-DD" },
];

const cTracks = [
    { name: "Âm thanh của nỗi nhớ anh - Ngạo Thất Gia", src: "music/CHN/Amthanhcuanoinhoanh.mp3", dateAdded: "2026-07-23" },
    { name: "Biển, đảo và em - Mã Dã", src: "music/CHN/Bien,daovaem.mp3", dateAdded: "2026-07-24" },
    { name: "Có thể hay không - Trương Tử Hào", src: "music/CHN/Cothehaykhong.mp3", dateAdded: "2026-07-23" },
    { name: "Dạo bước HongKong 1999 - Bố Lữ Tích", src: "music/CHN/Daobuochongkong1999.mp3", dateAdded: "2026-07-23" },
    { name: "Dòng thác thời gian - Trình Hưởng", src: "music/CHN/Dongthacthoigian.mp3", dateAdded: "2026-07-23" },
    { name: "Dự báo thời tiết - Cindy Đại Bàn Đào Tử", src: "music/CHN/Dubaothoitiet.mp3", dateAdded: "2026-07-23" },
    { name: "For ya - Tưởng Tiểu Ni", src: "music/CHN/Forya.mp3", dateAdded: "2026-07-23" },
    { name: "Giày cao gót màu đỏ - Thái Kiện Nhã", src: "music/CHN/Giaycaogotmaudo.mp3", dateAdded: "2026-07-23" },
    { name: "Gói gọn hồi ức trao cho anh - Vương Nhị Lãng", src: "music/CHN/Goigonhoiuctraochoanh.mp3", dateAdded: "2026-07-23" },
    { name: "Nơi đâu cũng thấy em - Young Captain", src: "music/CHN/Noidaucungthayem.mp3", dateAdded: "2026-07-23" },
    { name: "No reason - Ryan.B", src: "music/CHN/Noreason.mp3", dateAdded: "2026-07-23" },
    { name: "Sau khi anh đi - En", src: "music/CHN/Saukhianhdi.mp3", dateAdded: "2026-07-23" },
    { name: "Sa vào nguy hiểm - Cát Đông Kỳ", src: "music/CHN/Savaonguyhiem.mp3", dateAdded: "2026-07-23" },
    { name: "Người yêu bỏ lỡ - Accusefive", src: "music/CHN/Somewhereintime.mp3", dateAdded: "2026-07-23" },
    { name: "Tháp rơi tự do - LBI Lợi Bỉ", src: "music/CHN/Thaproitudo.mp3", dateAdded: "2026-07-23" },
    { name: "Vây giữ - Vương Tĩnh Văn Không Mập", src: "music/CHN/Vaygiu.mp3", dateAdded: "2026-07-23" },
    //{ name: "", src: "music/CHN/.mp3", dateAdded: "YYYY-MM-DD" },
];

const jTracks = [
    { name: "Stay with me - Miki Matsubara", src: "music/JPN/Staywithme.mp3", dateAdded: "2026-09-10" },
    //{ name: "", src: "music/JPN/.mp3", dateAdded: "YYYY-MM-DD" },
];

const atshTracks = [
    { name: "Đa nghi - Negav, Hải Nam, Cody Nam Võ, Dillan Hoàng Phan", src: "music/VIE/ATSH/Danghi.mp3", dateAdded: "2026-07-19" },
    { name: "Đã từng - Karik, GDucky, Ngô Kiến Huy, Bùi Duy Ngọc", src: "music/VIE/ATSH/Datung.mp3", dateAdded: "2026-07-19" },
    { name: "Đêm giáng sinh mùa hạ - Buitruonglinh, BigDaddy, Vương Bình, Phúc Du, Đỗ Nam Sơn", src: "music/VIE/ATSH/Demgiangsinhmuaha.mp3", dateAdded: "2026-07-19" },
    { name: "Đoạn kịch câm - CONGB, B Ray, Cody Nam Võ, Negav, Thái Ngân, Mỹ Mỹ", src: "music/VIE/ATSH/Doankichcam.mp3", dateAdded: "2026-07-19" },
    { name: "Hermosa - Sơn.K, Buitruonglinh, CONGB, Mason Nguyễn, Tez", src: "music/VIE/ATSH/Hermosa.mp3", dateAdded: "2026-07-19" },
    { name: "Hơn là bạn - Ngô Kiến Huy, Vũ Cát Tường, Karik, GDucky, Sơn.K, Vương Bình, MIN", src: "music/VIE/ATSH/Honlaban.mp3", dateAdded: "2026-07-19" },
    { name: "Người như anh xứng đáng cô đơn - Vũ Cát Tường, Ngô Kiến Huy, Negav, Jey B, Karik, GDucky", src: "music/VIE/ATSH/Nguoinhuanhxungdangcodon.mp3", dateAdded: "2026-07-19" },
    { name: "Thiêu thân - Khoi Vu, B Ray, Thái Ngân, Bùi Duy Ngọc, Ryn Lee", src: "music/VIE/ATSH/Thieuthan.mp3", dateAdded: "2026-07-19" },
    { name: "To your ex - BigDaddy, Tez, Gill, Jey B, Hải Nam, Orange", src: "music/VIE/ATSH/Toyourex.mp3", dateAdded: "2026-07-19" },
    { name: "Vô số lần tình cờ - CONGB, Ngô Kiến Huy, OgeNus, RIO, Dillan Hoàng Phan", src: "music/VIE/ATSH/Vosolantinhco.mp3", dateAdded: "2026-07-19" },
    // { name: "", src: "music/VIE/ATSH/.mp3" , dateAdded: "YYYY-MM-DD" },
];

const ngotTracks = [
    { name: "Bạn thỏ tivi nhỏ - Ngọt", src: "music/VIE/Ngot/Banthotivinho.mp3", dateAdded: "2026-09-13" },
    { name: "Chuyển kênh - Ngọt", src: "music/VIE/Ngot/Chuyenkenh.mp3", dateAdded: "2026-09-13" },
    { name: "Đá tan - Ngọt", src: "music/VIE/Ngot/Datan.mp3", dateAdded: "2026-09-13" },
    { name: "Em dạo này - Ngọt", src: "music/VIE/Ngot/Emdaonay.mp3", dateAdded: "2026-09-13" },
    { name: "Em trang trí - Ngọt", src: "music/VIE/Ngot/Emtrangtri.mp3", dateAdded: "2026-09-13" },
    { name: "Hết thời - Ngọt", src: "music/VIE/Ngot/Hetthoi.mp3", dateAdded: "2026-09-13" },
    { name: "Lần cuối - Ngọt", src: "music/VIE/Ngot/Lancuoi.mp3", dateAdded: "2026-09-13" },
    { name: "Mất tích - Ngọt", src: "music/VIE/Ngot/Mattich.mp3", dateAdded: "2026-09-13" },
    { name: "Nứt - Ngọt", src: "music/VIE/Ngot/Nut.mp3", dateAdded: "2026-09-13" },
    { name: "Thấy chưa - Ngọt", src: "music/VIE/Ngot/Thaychua.mp3", dateAdded: "2026-09-13" },
    { name: "Xanh - Ngọt", src: "music/VIE/Ngot/Xanh.mp3", dateAdded: "2026-09-13" },
    // { name: " - Ngọt", src: "music/VIE/Ngot/.mp3", dateAdded: "YYYY-MM-DD" },
]

const xmasTracks = [
    { name: "All I want for Christmas is you - Mariah Carey", src: "music/SPECIAL/XMAS/Alliwantforchristmasisyou.mp3", dateAdded: "2026-07-16" },
    { name: "Chẳng giống giáng sinh - Lu, Willistic, datfitzx", src: "music/SPECIAL/XMAS/Changgionggiangsinh.mp3", dateAdded: "2026-05-20" },
    { name: "Em trang trí - Ngọt", src: "music/SPECIAL/XMAS/Emtrangtri.mp3", dateAdded: "2026-10-21" },
    { name: "Last Christmas - Wham!", src: "music/SPECIAL/XMAS/Lastchristmas.mp3", dateAdded: "2026-05-20" },
    { name: "Snowman - Sia", src: "music/SPECIAL/XMAS/Snowman.mp3", dateAdded: "2026-05-20" },
    //{ name: "", src: "music/SPECIAL/XMAS/.mp3", dateAdded: "YYYY-MM-DD" },
];

const tetTracks = [
    { name: "Chuyện cũ bỏ qua - Bích Phương", src: "music/SPECIAL/TET/Chuyencuboqua.mp3", dateAdded: "2026-05-23" },
    { name: "Một năm mới bình an - Sơn Tùng MTP", src: "music/SPECIAL/TET/Motnammoibinhan.mp3", dateAdded: "2026-05-22" },
    { name: "Năm qua đã làm gì - Bùi Công Nam", src: "music/SPECIAL/TET/Namquadalamgi.mp3", dateAdded: "2026-05-22" },
    { name: "Như hoa mùa xuân - Phùng Khánh Linh, Wren Evans", src: "music/SPECIAL/TET/Nhuhoamuaxuan.mp3", dateAdded: "2026-05-22" },
    { name: "Tết đong đầy - KHOA, Kay Tran, Duck V", src: "music/SPECIAL/TET/Tetdongday.mp3", dateAdded: "2026-05-22" },
    //{ name: "", src: "music/SPECIAL/TET/.mp3", dateAdded: "YYYY-MM-DD" },
];

const HguitarTracks = [
    { name: "Cho em - H_guitar", src: "music/SPECIAL/H_guitar/Choem.mp3", dateAdded: "2026-06-07" },
    { name: "Tulip-Two lips - H_guitar", src: "music/SPECIAL/H_guitar/Tuliptwolips.mp3", dateAdded: "2026-06-07" },
    // { name: "", src: "music/SPECIAL/H.mp3", dateAdded: "YYYY-MM-DD" }
];

const playlistsData = [
    { name: "Tất cả", tracks: [...vTracks, ...usukTracks, ...kTracks, ...cTracks, ...jTracks] },
    { name: "Nhạc Việt", tracks: vTracks },
    { name: "Nhạc US-UK", tracks: usukTracks },
    { name: "Nhạc Hàn", tracks:  kTracks },
    { name: "Nhạc Trung", tracks:  cTracks },
    { name: "Nhạc Nhật", tracks:  jTracks },

    { name: "Ngọt", tracks: ngotTracks, specialImage: "picture/special_playlist/ngot.jpg", isOptional: true },
    { name: "ATSH", tracks: atshTracks, specialImage: "picture/special_playlist/atsh.jpg", isOptional: true },
    { name: "H_guitar🔒︎", tracks: HguitarTracks, isLocked: true, isUnlocked: false, specialImage: "picture/special_playlist/h_guitar.jpg", isOptional: true },
    // { name: "", tracks: , isLocked: , isUnlocked: , specialImage: "picture/special_playlist/.jpg", isOptional:  },
];
//======================================================================================================================================================

const todayForSeason = new Date();
const currentSeasonMonth = todayForSeason.getMonth() + 1;
const currentSeasonDay = todayForSeason.getDate();

if (currentSeasonMonth === 12) {
    playlistsData.unshift({
        name: "─────🎄─────\n❄️Merry Christmas❄️\n─────🎄─────",
        tracks: xmasTracks,
        activeBg: "#ffffff",
        activeColor: "#000000e0",
        theme: "xmas",
        specialImage: "picture/special_playlist/xmas.jpg"
    });
}

if (currentSeasonMonth === 1 || (currentSeasonMonth === 2 && currentSeasonDay <= 15)) {
    playlistsData.unshift({
        name: "─────🏵️─────\n🧧\tHappy New Year\t🧧\n─────🏵️─────",
        tracks: tetTracks,
        activeBg: "#d41515c2",
        activeColor: "#ffbb00",
        theme: "tet",
        specialImage: "picture/special_playlist/tet.jpg"
    });
}

let currentPlaylistDataIndex = 0;
let playlist = playlistsData[currentPlaylistDataIndex].tracks;

function getLunarDate(date) {
    try {
        const formatter = new Intl.DateTimeFormat('en-US', {
            calendar: 'chinese',
            day: 'numeric',
            month: 'numeric'
        });
        const parts = formatter.formatToParts(date);
        const day = parseInt(parts.find(p => p.type === 'day').value, 10);
        const month = parseInt(parts.find(p => p.type === 'month').value, 10);
        return { day, month };
    } catch (e) {
        return { day: -1, month: -1 };
    }
}

function getVisitorLocation(timeoutMs = 7000) {
    return new Promise((resolve) => {
        if (!navigator.geolocation) {
            resolve(null);
            return;
        }

        let isResolved = false;
        const timer = setTimeout(() => {
            if (!isResolved) {
                isResolved = true;
                resolve(null);
            }
        }, timeoutMs);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                if (!isResolved) {
                    isResolved = true;
                    clearTimeout(timer);
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                }
            },
            () => {
                if (!isResolved) {
                    isResolved = true;
                    clearTimeout(timer);
                    resolve(null);
                }
            },
            { timeout: timeoutMs, enableHighAccuracy: true }
        );
    });
}

function capitalizeFirstLetter(str) {
    if (!str) return "";
    const trimmed = str.trim();
    if (!trimmed) return "";
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function initLantern() {
    const now = new Date();
    
    if (getLunarDate(now).day === 15 && getLunarDate(now).month === 8) {
        
        const style = document.createElement('style');
        style.innerHTML = `
            #lantern {
                position: fixed;
                top: -100px;
                left: 50%;
                transform: translateX(-50%);
                width: 60px;
                height: 80px;
                background: linear-gradient(135deg, #ff416c, #ff4b2b);
                border-radius: 30px 30px 15px 15px;
                box-shadow: 0 0 25px rgba(255, 65, 108, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.5);
                cursor: pointer;
                z-index: 10001;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 28px;
                animation: lanternDrop 3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards, lanternFloat 4s ease-in-out 3s infinite alternate;
                user-select: none;
            }
            #lantern::after {
                content: '';
                position: absolute;
                bottom: -8px;
                left: 50%;
                transform: translateX(-50%);
                width: 20px;
                height: 8px;
                background: #ffd700;
                border-radius: 0 0 4px 4px;
            }
            @keyframes lanternDrop {
                0% { top: -100px; opacity: 0; transform: translateX(-50%) scale(0.5); }
                100% { top: 40px; opacity: 1; transform: translateX(-50%) scale(1); }
            }
            @keyframes lanternFloat {
                0% { transform: translateX(-50%) translateY(0px) rotate(-2deg); }
                100% { transform: translateX(-50%) translateY(12px) rotate(2deg); }
            }
        `;
        document.head.appendChild(style);

        const lantern = document.createElement('div');
        lantern.id = 'lantern';
        document.body.appendChild(lantern);

        lantern.addEventListener('click', () => {
            showCustomModal("Nhập điều ước hoặc lời nhắn gửi:", true, async (message) => {
                if (message === null || message.trim() === "") return;

                const capitalizeFirstLetter = (str) => {
                    const trimmed = str.trim();
                    if (!trimmed) return "";
                    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
                };

                try {
                    const botConfig = appConfig.telegram_bot;
                    if (!botConfig || !botConfig.token || !botConfig.chat_id) {
                        throw new Error("Không tìm thấy cấu hình Telegram.");
                    }

                    const botToken = botConfig.token;
                    const chatId = botConfig.chat_id;
                    const timestamp = new Date().toLocaleString('vi-VN');

                    const coords = await getVisitorLocation(7000);
                    
                    let locationString = "- Vị trí: Không chia sẻ hoặc bị từ chối";
                    if (coords) {
                        locationString = `- Vị trí: <a href="https://www.google.com/maps?q=${coords.lat},${coords.lon}">Xem trên bản đồ</a>`;
                    }
                    
                    const textToSend = `🏮 <b>LỜI NHẮN TỪ LỒNG ĐÈN TRUNG THU</b> 🏮\n\n<b><i>"${capitalizeFirstLetter(message.trim())}"</i></b>\n\n${locationString}\n\n[${timestamp}]`;

                    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
                    const res = await fetch(url, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ chat_id: chatId, text: textToSend, parse_mode: 'HTML' })
                    });

                    const result = await res.json();
                    if (result.ok) {
                        showCustomModal("Gửi điều ước thành công!", false);
                        lantern.style.transition = "all 1s ease-in";
                        lantern.style.top = "-150px";
                        lantern.style.opacity = "0";
                        setTimeout(() => lantern.remove(), 1000);
                    } else {
                        throw new Error("Gửi tin nhắn không thành công.");
                    }
                } catch (err) {
                    console.error("Lỗi gửi Telegram:", err);
                    showCustomModal("Gửi đi thất bại, em thử lại nhé!", false);
                }
            });
        });
    }
}

function updateCounter() {
    const now = new Date();
    const startDate = new Date(F_YEAR, F_MONTH - 1, F_DAY);
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    
    const diffTime = Math.abs(now - startDate);
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    let y = now.getFullYear() - F_YEAR;
    let m = (now.getMonth() + 1) - F_MONTH;
    let d = now.getDate() - F_DAY;

    if (d < 0) {
        m--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        d += prevMonth;
    }
    if (m < 0) {
        y--;
        m += 12;
    }

    document.getElementById('today-date').innerText = 
        `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    
    document.getElementById('in-love-time').innerText = 
        `Bên nhau: ${y} năm ${m} tháng ${d} ngày`;
    
    document.getElementById('total-days').innerText = 
        `{${totalDays} ngày}`;
    document.getElementById('live-clock').innerText = 
        `${hh} : ${mm} : ${ss}`;
    
    let wishes = [];
    if (now.getDate() === B_DAY && (now.getMonth() + 1) === B_MONTH) {
        wishes.push(`🎂 Chúc mừng sinh nhật em yêu (${now.getFullYear() - B_YEAR} tuổi) 🎂`);
    }
    if (now.getDate() === 14 && (now.getMonth() + 1) === 2) {
        wishes.push("❤️ Chúc mừng ngày Valentine ❤️");
    }
    if (now.getDate() === 8 && (now.getMonth() + 1) === 3) {
        wishes.push("🌹 Chúc mừng ngày Quốc Tế Phụ Nữ 8/3 🌹");
    }
    if (now.getDate() === 1 && (now.getMonth() + 1) === 6) {
        wishes.push("🫧 Chúc mừng ngày Quốc Tế Thiếu Nhi 1/6 🫧");
    }
    if (now.getDate() === 20 && (now.getMonth() + 1) === 10) {
        wishes.push("💐 Chúc mừng ngày Phụ Nữ Việt Nam 20/10 💐");
    }
    if (getLunarDate(now).day === 15 && getLunarDate(now).month === 8) {
        wishes.push("🏮 Chúc mừng ngày Tết Trung Thu 15/8 ÂL🏮");
    }
    if ((now.getMonth() + 1) === 12) {
        wishes.push("🎄 Merry Christmas 🎄");
    }
    if ((now.getMonth() + 1) === 1 || ((now.getMonth() + 1) === 2 && now.getDate() <= 15)) {
        wishes.push("🧧 Happy New Year 🧧");
    }
    if (d === 0 && m === 0 && y > 0) {
        wishes.push(`❤️ Chúc mừng kỷ niệm ${y} năm bên nhau ❤️`);
    }
    document.getElementById('special-wish').innerText = wishes.join('\n');
}

function changeNote() {
    const noteElement = document.getElementById('random-note');
    const randomIndex = Math.floor(Math.random() * notes.length);
    
    noteElement.style.opacity = 0;
    setTimeout(() => {
        noteElement.innerText = notes[randomIndex];
        noteElement.style.opacity = 1;
        noteElement.style.transition = "opacity 0.5s";
    }, 500);
}

let currentTrackIndex = 0;
let isShuffle = false;
let unplayedTracks = [];
let trackHistory = [];
const audio = document.getElementById("myAudio");
audio.crossOrigin = "anonymous";
audio.preload = "auto";
const playPauseBtn = document.getElementById("playPauseBtn");
const trackName = document.getElementById("track-name");
const seekBar = document.getElementById("seek-bar");
const currentTimeEl = document.getElementById("current-time");
const durationTimeEl = document.getElementById("duration-time");
const volumeBar = document.getElementById("volume-bar");

let audioCtx;
let analyser;
let source;
let dataArray;
let canvasCtx;
let visualizerCanvas;

function initVisualizer() {
    if (audioCtx) return;

    visualizerCanvas = document.getElementById('audio-visualizer');
    if (!visualizerCanvas) return;

    if (window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
        visualizerCanvas.style.display = 'none';
        return;
    }
    
    visualizerCanvas.style.opacity = '0';
    visualizerCanvas.style.transition = 'opacity 0.5s ease';
    void visualizerCanvas.offsetWidth;

    canvasCtx = visualizerCanvas.getContext('2d');
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioCtx.createAnalyser();
    
    source = audioCtx.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(audioCtx.destination);
    
    analyser.fftSize = 256;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    
    function resize() {
        visualizerCanvas.width = window.innerWidth;
        visualizerCanvas.height = 150;
    }
    window.addEventListener('resize', resize);
    resize();
    
    drawVisualizer();
}

function drawVisualizer() {
    requestAnimationFrame(drawVisualizer);
    
    canvasCtx.clearRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);
    
    if (!audioCtx || audio.paused) return;
    
    analyser.getByteFrequencyData(dataArray);
    
    const bufferLength = analyser.frequencyBinCount;
    const barWidth = (visualizerCanvas.width / bufferLength) * 1.5;
    let barHeight;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * visualizerCanvas.height;
        
        const r = 255;
        const g = 133 + (dataArray[i] / 2);
        const b = 162 + (dataArray[i] / 3);
        
        canvasCtx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.8)`;
        canvasCtx.fillRect(x, visualizerCanvas.height - barHeight, barWidth - 1, barHeight);
        
        x += barWidth;
    }
}

let currentLyrics = [];
let currentLyricIndex = -1;
const lyricsContainer = document.getElementById('lyrics-container');
const lyricsLinesEl = document.getElementById('lyrics-lines');

function parseLRC(lrcContent) {
    if (!lrcContent) return [];
    const lines = lrcContent.split('\n');
    const lyrics = [];
    const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/;

    for (const line of lines) {
        const match = line.match(timeRegex);
        if (match) {
            const minutes = parseInt(match[1], 10);
            const seconds = parseInt(match[2], 10);
            const milliseconds = parseInt(match[3].padEnd(3, '0'), 10);
            const time = minutes * 60 + seconds + milliseconds / 1000;
            const text = line.replace(timeRegex, '').trim();
            if (text) {
                lyrics.push({ time, text });
            }
        }
    }
    return lyrics.sort((a, b) => a.time - b.time);
}

function loadTrack(index) {
    const track = playlist[index];
    
    if (track.src.startsWith("http")) {
        audio.src = track.src;
    } else {
        audio.src = encodeURI(track.src);
    }
    trackName.innerText = track.name;
    seekBar.value = 0;
    currentTimeEl.innerText = "00:00";
    if (typeof renderPlaylist === 'function') renderPlaylist();

    currentLyrics = [];
    currentLyricIndex = -1;
    lyricsLinesEl.innerHTML = '<div class="lyric-line">Đang tải lời bài hát...</div>';
    lyricsLinesEl.style.transform = 'translateY(0px)';

    const lyricSrc = track.src.replace('music/', 'lyric/').replace(/\.mp3$/, '.lrc');
    fetch(encodeURI(lyricSrc), { cache: "no-store" }).then(response => { if (!response.ok) throw new Error('Không tìm thấy tệp lyric'); return response.text(); }).then(lrcText => { currentLyrics = parseLRC(lrcText); if (currentLyrics.length === 0) { lyricsLinesEl.innerHTML = '<div class="lyric-line">Chưa có lời bài hát.</div>'; } else { renderLyrics(); } }).catch(error => { console.log("Không thể tải lời bài hát:", error.message); lyricsLinesEl.innerHTML = '<div class="lyric-line">Chưa có lời bài hát.</div>'; });

    if ('mediaSession' in navigator) {
        let [title, artist] = track.name.split(' - ');
        if (!artist) {
            title = track.name;
            artist = "Nghệ sĩ không xác định";
        }

        const playlistData = playlistsData[currentPlaylistDataIndex];
        const albumName = playlistData.name.replace(/─────.─────\n|[\n\t❄️🎄🏵️🧧🔒︎]/g, ' ').replace(/\s\s+/g, ' ').trim();

        navigator.mediaSession.metadata = new MediaMetadata({
            title: title.trim(),
            artist: artist.trim(),
            album: albumName,
            artwork: [
                { src: 'picture/favicon/heart.png', sizes: '192x192', type: 'image/png' },
                { src: 'picture/favicon/heart.png', sizes: '512x512', type: 'image/png' },
            ]
        });
    }
}

function isNewTrack(dateString) {
    if (!dateString) return false;
    const addedDate = new Date(dateString);
    const currentDate = new Date();
    
    const diffTime = currentDate - addedDate;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    
    return diffDays >= 0 && diffDays < 8;
}

let fadeInterval;
let alarmFadeInterval = null;
let playbackRequested = false;
let playbackPending = false;
let playbackAttemptId = 0;

function playMusic() {
    if (visualizerCanvas) visualizerCanvas.style.opacity = '1';
    clearInterval(fadeInterval);
    const targetVolume = volumeBar.value / 100;
    const attemptId = ++playbackAttemptId;
    playbackRequested = true;

    const handlePlaySuccess = () => {
        if (attemptId !== playbackAttemptId) return;
        playbackPending = false;
        if ('mediaSession' in navigator) {
            navigator.mediaSession.playbackState = "playing";
        }
    };

    const handlePlayFailure = (error) => {
        if (attemptId !== playbackAttemptId) return;
        playbackPending = false;
        clearInterval(fadeInterval);
        audio.volume = targetVolume;
        playPauseBtn.innerText = "▶︎";
        if ('mediaSession' in navigator) {
            navigator.mediaSession.playbackState = "paused";
        }
        console.error("Không thể phát nhạc:", error);
        if (error.name === 'NotAllowedError' && document.visibilityState === 'visible') {
            showCustomModal("Trình duyệt đã chặn phát nhạc tự động. Nhấn phát để tiếp tục.", false);
        }
    };

    const requestPlayback = () => {
        playbackPending = true;
        try {
            const playPromise = audio.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise.then(handlePlaySuccess).catch(handlePlayFailure);
            } else {
                handlePlaySuccess();
            }
        } catch (error) {
            handlePlayFailure(error);
            return false;
        }
        return true;
    };
    
    if (targetVolume === 0) {
        audio.volume = 0;
        requestPlayback();
        return;
    }

    let currentVol = audio.volume;
    if (audio.paused) {
        currentVol = 0;
        audio.volume = 0;
    }
    
    if (!requestPlayback()) return;
    const fadeStep = targetVolume / 20;
    
    fadeInterval = setInterval(() => {
        currentVol += fadeStep;
        if (currentVol >= targetVolume) {
            audio.volume = targetVolume;
            clearInterval(fadeInterval);
        } else {
            audio.volume = currentVol;
        }
    }, 25);
}

function pauseMusic() {
    playbackRequested = false;
    playbackPending = false;
    playbackAttemptId++;
    if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = "paused";
    }
    if (visualizerCanvas) visualizerCanvas.style.opacity = '0';
    clearInterval(fadeInterval);
    const targetVolume = volumeBar.value / 100;
    let currentVol = audio.volume;
    
    if (currentVol <= 0) {
        audio.pause();
        return;
    }

    const fadeStep = currentVol / 20;
    
    fadeInterval = setInterval(() => {
        currentVol -= fadeStep;
        if (currentVol <= 0) {
            audio.volume = 0;
            audio.pause();
            audio.volume = targetVolume;
            clearInterval(fadeInterval);
        } else {
            audio.volume = currentVol;
        }
    }, 25); 
}

playPauseBtn.addEventListener("click", () => {
    initVisualizer();
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    if (audio.paused) {
        playMusic();
        playPauseBtn.innerText = "❚❚";
    } else {
        pauseMusic();
        playPauseBtn.innerText = "▶︎";
    }
});

window.addEventListener("keydown", (e) => {
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")) {
        return;
    }

    const cameraModal = document.getElementById('camera-modal');
    if (cameraModal && cameraModal.classList.contains('active')) {
        if (e.code === 'Space') {
            e.preventDefault();
            document.getElementById('camera-capture-btn').click();
        }
        return;
    }

    if (e.code === "Space") {
        e.preventDefault();
        playPauseBtn.click();
    } else if (e.code === "ArrowRight") {
        e.preventDefault();
        if (!isNaN(audio.duration)) {
            audio.currentTime = Math.min(audio.currentTime + 5, audio.duration);
        }
    } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        audio.currentTime = Math.max(audio.currentTime - 5, 0);
    } else if (e.code === "ArrowUp") {
        e.preventDefault();
        volumeBar.value = Math.min(parseInt(volumeBar.value, 10) + 10, 100);
        volumeBar.dispatchEvent(new Event("input"));
    } else if (e.code === "ArrowDown") {
        e.preventDefault();
        volumeBar.value = Math.max(parseInt(volumeBar.value, 10) - 10, 0);
        volumeBar.dispatchEvent(new Event("input"));
    }
});

function playNextTrack() {
    if (playlist.length === 0) return;
    if (!isShuffle) {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    } else {
        if (unplayedTracks.length === 0) {
            unplayedTracks = Array.from({ length: playlist.length }, (_, i) => i);
            if (playlist.length > 1) {
                unplayedTracks = unplayedTracks.filter(i => i !== currentTrackIndex);
            }
        }
        if (unplayedTracks.length === 0 && playlist.length > 0) {
            unplayedTracks = Array.from({ length: playlist.length }, (_, i) => i);
        }
        const randomIndex = Math.floor(Math.random() * unplayedTracks.length);
        currentTrackIndex = unplayedTracks[randomIndex];
        unplayedTracks.splice(randomIndex, 1);
        trackHistory.push(currentTrackIndex);
    }
    loadTrack(currentTrackIndex);

    const playAction = () => {
        playMusic();
        playPauseBtn.innerText = "❚❚";
    };

    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().then(playAction).catch(e => console.error("Audio context resume failed", e));
    } else {
        playAction();
    }
}

function playPreviousTrack() {
    if (playlist.length === 0) return;
    if (!isShuffle) {
        currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    } else {
        if (trackHistory.length > 1) {
            const removedTrack = trackHistory.pop();
            if (!unplayedTracks.includes(removedTrack)) {
                unplayedTracks.push(removedTrack);
            }
            currentTrackIndex = trackHistory[trackHistory.length - 1];
        } else {
            audio.currentTime = 0;
            playMusic();
            return;
        }
    }
    loadTrack(currentTrackIndex);

    const playAction = () => {
        playMusic();
        playPauseBtn.innerText = "❚❚";
    };

    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().then(playAction).catch(e => console.error("Audio context resume failed", e));
    } else {
        playAction();
    }
}

document.getElementById("nextBtn").addEventListener("click", () => {
    initVisualizer();
    playNextTrack();
});

document.getElementById("prevBtn").addEventListener("click", () => {
    initVisualizer();
    playPreviousTrack();
});

audio.onended = () => {
    if (playlist.length > 0) playNextTrack();
};

document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState !== 'visible' || !playbackRequested || playbackPending) {
        return;
    }

    try {
        if (audioCtx && audioCtx.state === 'suspended') {
            await audioCtx.resume();
        }
        if (audio.paused && !audio.ended) {
            playMusic();
        }
    } catch (error) {
        console.error("Không thể tiếp tục phát nhạc sau khi quay lại trang:", error);
    }
});

function formatTime(seconds) {
    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

function renderLyrics() {
    if (currentLyrics.length === 0) {
        lyricsLinesEl.style.transform = 'translateY(0px)';
        return;
    }

    if (lyricsLinesEl.children.length !== currentLyrics.length) {
        lyricsLinesEl.innerHTML = currentLyrics.map(line => 
            `<div class="lyric-line">${line.text}</div>`
        ).join('');
    }

    const lines = lyricsLinesEl.children;
    let hasCurrent = false;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].classList.toggle('current', i === currentLyricIndex)) {
            hasCurrent = true;
        }
    }

    if (hasCurrent) {
        const currentLineEl = lines[currentLyricIndex];
        const containerHeight = lyricsContainer.clientHeight;
        const lineOffsetTop = currentLineEl.offsetTop;
        const lineHeight = currentLineEl.clientHeight;
        const scrollOffset = lineOffsetTop - (containerHeight / 2) + (lineHeight / 2);
        lyricsLinesEl.style.transform = `translateY(-${scrollOffset}px)`;
    } else {
        lyricsLinesEl.style.transform = 'translateY(0px)';
    }
}

audio.addEventListener("timeupdate", () => {
    if (!isNaN(audio.duration)) {
        seekBar.max = audio.duration;
        seekBar.value = audio.currentTime;
        currentTimeEl.innerText = formatTime(audio.currentTime);
        durationTimeEl.innerText = formatTime(audio.duration);
    }

    if (currentLyrics.length > 0) {
        let newLyricIndex = -1;
        for (let i = 0; i < currentLyrics.length; i++) {
            if (audio.currentTime + 0.5 >= currentLyrics[i].time) {
                newLyricIndex = i;
            } else {
                break;
            }
        }

        if (newLyricIndex !== currentLyricIndex) {
            currentLyricIndex = newLyricIndex;
            renderLyrics();
        }
    }
});

seekBar.addEventListener("input", () => {
    audio.currentTime = seekBar.value;
});

volumeBar.addEventListener("input", () => {
    clearInterval(fadeInterval);
    audio.volume = volumeBar.value / 100;
});

window.addEventListener('load', () => {
    const player = document.querySelector('.spotify-player');
    player.style.animationDelay = "1.5s"; 
});

const player = document.querySelector('.spotify-player');
let hideTimeout;

function showPlayer() {
    player.style.animation = "none"; 
    player.classList.add('active');
    
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
        player.classList.remove('active');
    }, 5000);
}

player.addEventListener('click', showPlayer);
player.addEventListener('mouseenter', showPlayer);

const inputs = player.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('input', () => clearTimeout(hideTimeout));
});

player.addEventListener('mouseleave', () => {
    hideTimeout = setTimeout(() => {
        player.classList.remove('active');
    }, 2000);
});

function createLeaf() {
    const container = document.getElementById('leaf-container');
    const leaf = document.createElement('div');
    leaf.classList.add('leaf');
    
    const currentTheme = playlistsData[currentPlaylistDataIndex].theme;

    if (currentTheme === 'xmas') {
        leaf.innerHTML = '❄';
        leaf.style.color = '#ffffff';
        leaf.style.background = 'none';
        leaf.style.fontSize = Math.random() * 10 + 15 + 'px';
        leaf.style.display = 'flex';
        leaf.style.alignItems = 'center';
        leaf.style.justifyContent = 'center';
        leaf.style.textShadow = '0 0 5px rgba(255, 255, 255, 0.8)';
    } else if (currentTheme === 'tet') {
        leaf.innerHTML = '❀';
        const size = Math.random() * 10 + 10 + 'px';
        leaf.style.color = '#fbff00';
        leaf.style.background = 'none';
        leaf.style.fontSize = Math.random() * 10 + 15 + 'px';
        leaf.style.display = 'flex';
        leaf.style.alignItems = 'center';
        leaf.style.justifyContent = 'center';
        leaf.style.textShadow = '0 0 5px rgba(255, 255, 255, 0.8)';
    } else {
        const size = Math.random() * 10 + 5 + 'px';
        leaf.style.width = size;
        leaf.style.height = size;
    }

    leaf.style.left = Math.random() * 100 + 'vw';
    leaf.style.animationDuration = Math.random() * 5 + 5 + 's';
    leaf.style.opacity = Math.random();

    container.appendChild(leaf);

    setTimeout(() => { leaf.remove(); }, 10000);
}

let polaroidInterval;
let currentMemoryIndex = -1;

function showNextPolaroid() {
    if (typeof memories === 'undefined' || memories.length === 0) return;

    document.querySelectorAll('.polaroid-card').forEach(p => {
        p.style.opacity = '0';
        p.style.transform = 'scale(0.8) rotate(5deg)';
        p.style.pointerEvents = 'none'; 
        setTimeout(() => p.remove(), 500);
    });

    currentMemoryIndex = (currentMemoryIndex + 1) % memories.length;
    const memory = memories[currentMemoryIndex];

    const polaroid = document.createElement('div');
    polaroid.className = 'polaroid-card';
    
    polaroid.style.opacity = '0';
    polaroid.style.transform = `scale(0.8) rotate(-10deg)`;

    const inner = document.createElement('div');
    inner.className = 'polaroid-inner';
    
    const front = document.createElement('div');
    front.className = 'polaroid-front';
    
    const img = document.createElement('img');
    img.src = memory.src.startsWith("http") ? memory.src : `${memory.src}?v=${new Date().getTime()}`;
    img.draggable = false;
    img.onerror = () => { img.src = 'picture/error_picture.png'; };
    
    const pin = document.createElement('div');
    pin.className = 'polaroid-pin';
    pin.innerHTML = '📌';
    
    const textFront = document.createElement('div');
    textFront.className = 'polaroid-text-front';
    textFront.innerText = memory.text;
    
    front.appendChild(pin);
    front.appendChild(img);
    front.appendChild(textFront);

    inner.appendChild(front);
    polaroid.appendChild(inner);
    document.body.appendChild(polaroid);

    setTimeout(() => {
        polaroid.style.opacity = '1';
        polaroid.style.transform = `scale(1) rotate(-3deg)`;
    }, 50);

    polaroid.addEventListener('click', (e) => {
        showNextPolaroid();
    });

    clearInterval(polaroidInterval);
    polaroidInterval = setInterval(showNextPolaroid, 30000);
}

window.addEventListener('click', function(e) {
    const ripple = document.createElement('div');
    ripple.classList.add('ripple');
    
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 800);
});

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const shuffleBtn = document.createElement("button");
const playlistBtn = document.createElement("button");
const lyricsBtn = document.createElement("button");

shuffleBtn.className = "nav-btn";
shuffleBtn.id = "shuffle-btn";
shuffleBtn.innerHTML = "⇆";
shuffleBtn.style.color = "white";

playlistBtn.className = "nav-btn";
playlistBtn.id = "playlist-btn";
playlistBtn.innerHTML = "☰";

lyricsBtn.className = "nav-btn";
lyricsBtn.id = "lyrics-btn";
lyricsBtn.innerHTML = "🎤︎︎";
lyricsBtn.style.color = "white";

const controlsContainer = nextBtn.parentNode;
controlsContainer.appendChild(lyricsBtn);
controlsContainer.appendChild(shuffleBtn);
controlsContainer.appendChild(playlistBtn);

shuffleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (playlist.length === 0) return;
    isShuffle = !isShuffle;
    shuffleBtn.style.color = isShuffle ? "#d45b79" : "white";
    if (isShuffle) {
        unplayedTracks = Array.from({length: playlist.length}, (_, i) => i).filter(i => i !== currentTrackIndex);
        trackHistory = [currentTrackIndex];
    }
});

const playlistUI = document.createElement('div');
playlistUI.className = 'playlist-ui';
document.body.appendChild(playlistUI);

lyricsBtn.addEventListener('click', () => {
    lyricsContainer.classList.toggle('active');
    if (lyricsContainer.classList.contains('active')) {
        lyricsBtn.style.color = '#d45b79';
        renderLyrics();
    } else {
        lyricsBtn.style.color = 'white';
    }
});

const lyricsStyle = document.createElement('style');
lyricsStyle.innerHTML = `
    .lyrics-container {
        position: fixed;
        bottom: -100px;
        left: 50%;
        width: 650px;
        max-width: 1000px;
        height: 200px;
        background: rgb(17, 15, 15);
        border-radius: 15px;
        z-index: 10;
        display: block;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        text-align: center;
        box-sizing: border-box;
        border: 1px solid rgba(255, 51, 102, 0.2);
        pointer-events: none;
        opacity: 0;
        transform: translateX(-50%) translateY(100%);
        transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .lyrics-container.active { opacity: 1; transform: translateX(-50%) translateY(0); }
    #lyrics-lines { 
        position: relative;
        width: 100%;
        padding: 20px 0;
        box-sizing: border-box;
        transition: transform 0.4s ease-out; 
        will-change: transform; 
    }
    .lyric-line {
        color: rgba(255, 255, 255, 0.17);
        font-size: 16px;
        line-height: 1.6;
        transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        padding: 4px 20px;
        white-space: pre-wrap;
        opacity: 0.7;
    }
    .lyric-line.current {
        color: #eea8b9;
        font-size: 16px;
        font-weight: bold;
        opacity: 1;
    }
`;
document.head.appendChild(lyricsStyle);

let playlistHideTimeout;

const playlistStyle = document.createElement('style');
playlistStyle.innerHTML = `
    .playlist-tabs {
        display: block;
        overflow-x: auto;
        overflow-y: visible;
        white-space: nowrap;
        padding: 10px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        scrollbar-width: none;
        -ms-overflow-style: none;
        width: 100%;
        box-sizing: border-box;
        flex-shrink: 0;
    }
    .playlist-tabs::-webkit-scrollbar {
        display: none;
    }
    .playlist-tab-text {
        transition: opacity 0.3s;
        white-space: pre-wrap;
    }
    .playlist-tab {
        display: inline-block;
        background: rgba(0, 0, 0, 0.3);
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 20px;
        padding: 8px 18px;
        margin-right: 10px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.3s;
        box-sizing: border-box;
        vertical-align: middle;
        position: relative;
    }
    .playlist-tab.active, .playlist-tab:hover {
        background: #d45b79;
        color: #fff;
        border-color: #d45b79;
        opacity: 1;
    }
    .playlist-tab.special-playlist-tab:hover:not(.active) {
        background: rgba(0, 0, 0, 0.3);
        border-color: rgba(255, 255, 255, 0.3);
    }
    .playlist-tab-hover-image {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        transform: none;
        transform-origin: center;
        object-fit: cover;
        border-radius: 20px;
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
        pointer-events: none;
        box-shadow: none;
        border: none;
    }
    .playlist-tab.locked {
        background: rgba(0, 0, 0, 0.5);
        opacity: 0.7;
    }
    .playlist-tab.locked:hover:not(.active) {
        opacity: 0.9;
        background: rgba(0, 0, 0, 0.6);
    }
    .playlist-tab.special-playlist-tab:hover:not(.active) .playlist-tab-text {
        opacity: 0;
    }
    .playlist-tab.special-playlist-tab:hover:not(.active) .playlist-tab-hover-image {
        opacity: 1;
    }
    .playlist-tracks {
        max-height: calc(100% - 60px);
        overflow-y: auto;
        overflow-x: hidden;
        width: 100%;
        box-sizing: border-box;
    }
    .optional-container {
        position: relative;
        display: inline-block;
        vertical-align: middle;
        margin-right: 10px;
    }
    .optional-container::after {
        content: '';
        position: absolute;
        left: 100%;
        top: 0;
        width: 10px;
        height: 100%;
    }
    .optional-plus-btn {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.3);
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        cursor: pointer;
        transition: all 0.3s;
    }
    .optional-plus-btn:hover {
        background: #d45b79;
        border-color: #d45b79;
    }
    .optional-menu {
        position: absolute;
        left: 100%;
        top: 50%;
        transform: translateY(-50%) translateX(-10px);
        margin-left: 10px;
        display: inline-block;
        z-index: 10;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s, transform 0.3s;
        transform-origin: left center;
        white-space: nowrap;
    }
    .optional-container:hover .optional-menu {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(-50%) translateX(0);
    }
`;
document.head.appendChild(playlistStyle);

function showCustomModal(message, type, callback) {
    if (type === true) type = 'prompt';
    if (type === false) type = 'alert';

    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0'; overlay.style.left = '0';
    overlay.style.width = '100vw'; overlay.style.height = '100vh';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.6)';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = '1000002';
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 0.3s ease';

    const box = document.createElement('div');
    box.style.background = 'white';
    box.style.padding = '20px';
    box.style.borderRadius = '12px';
    box.style.textAlign = 'center';
    box.style.minWidth = '260px';
    box.style.maxWidth = '80%';
    box.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
    box.style.transform = 'scale(0.8)';
    box.style.transition = 'transform 0.3s ease';
    box.style.fontFamily = 'inherit';

    const title = document.createElement('p');
    title.innerText = message;
    title.style.color = '#333';
    title.style.margin = '0 0 15px 0';
    title.style.fontWeight = 'bold';
    title.style.fontSize = '16px';

    let input;
    if (type === 'prompt') {
        input = document.createElement('input');
        input.type = 'text';
        input.style.width = '100%';
        input.style.padding = '10px';
        input.style.border = '1px solid #ccc';
        input.style.borderRadius = '6px';
        input.style.marginBottom = '15px';
        input.style.boxSizing = 'border-box';
        input.style.outline = 'none';
        input.style.fontSize = '16px';
        box.appendChild(title);
        box.appendChild(input);
    } else {
        box.appendChild(title);
    }

    const btnRow = document.createElement('div');
    btnRow.style.display = 'flex';
    btnRow.style.gap = '10px';

    if (type === 'prompt' || type === 'confirm') {
        const btnCancel = document.createElement('button');
        btnCancel.innerText = 'Hủy';
        btnCancel.style.flex = '1';
        btnCancel.style.padding = '10px';
        btnCancel.style.border = 'none';
        btnCancel.style.borderRadius = '6px';
        btnCancel.style.background = '#ccc';
        btnCancel.style.cursor = 'pointer';
        btnCancel.style.fontWeight = 'bold';
        btnCancel.onclick = () => close(null);
        btnRow.appendChild(btnCancel);
    }

    const btnOk = document.createElement('button');
    btnOk.innerText = 'OK';
    btnOk.style.flex = '1';
    btnOk.style.padding = '10px';
    btnOk.style.border = 'none';
    btnOk.style.borderRadius = '6px';
    btnOk.style.background = '#d45b79';
    btnOk.style.color = '#fff';
    btnOk.style.cursor = 'pointer';
    btnOk.style.fontWeight = 'bold';
    btnOk.onclick = () => close(type === 'prompt' ? input.value : true);
    
    btnRow.appendChild(btnOk);
    box.appendChild(btnRow);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    setTimeout(() => {
        overlay.style.opacity = '1';
        box.style.transform = 'scale(1)';
        if (type === 'prompt') input.focus();
    }, 10);

    function close(val) {
        overlay.style.opacity = '0';
        box.style.transform = 'scale(0.8)';
        setTimeout(() => {
            document.body.removeChild(overlay);
            if (callback) callback(val);
        }, 300);
    }

    if (type === 'prompt') {
        input.onkeydown = (e) => {
            if (e.key === 'Enter') close(input.value);
        };
    }
}


function changePlaylist(index) {
    if (currentPlaylistDataIndex === index) return;
    currentPlaylistDataIndex = index;
    playlist = playlistsData[currentPlaylistDataIndex].tracks;
    currentTrackIndex = 0;

    if (playlist.length === 0) {
        audio.pause();
        audio.src = "";
        trackName.innerText = "...";
        currentTimeEl.innerText = "00:00";
        if (durationTimeEl) durationTimeEl.innerText = "00:00";
        playPauseBtn.innerText = "▶︎";
        unplayedTracks = [];
        trackHistory = [];
        renderPlaylist();
        return;
    }

    if (isShuffle) {
        unplayedTracks = Array.from({length: playlist.length}, (_, i) => i);
        const randomIndex = Math.floor(Math.random() * unplayedTracks.length);
        currentTrackIndex = unplayedTracks[randomIndex];
        unplayedTracks.splice(randomIndex, 1);
        trackHistory = [currentTrackIndex];
    } else {
        trackHistory = [];
    }

    loadTrack(currentTrackIndex);
    initVisualizer();
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    playMusic();
    playPauseBtn.innerText = "❚❚";
    renderPlaylist();
}

function createPlaylistTab(pl, idx) {
    const tab = document.createElement('button');
    
    let classNames = ['playlist-tab'];
    if (idx === currentPlaylistDataIndex) classNames.push('active');
    if (pl.isLocked && !pl.isUnlocked) classNames.push('locked');
    if (pl.specialImage) {
        classNames.push('special-playlist-tab');
    }
    tab.className = classNames.join(' ');

    const tabText = document.createElement('span');
    tabText.className = 'playlist-tab-text';
    tabText.innerText = (pl.isLocked && pl.isUnlocked) ? pl.name.replace('H_guitar🔒︎', 'H_guitar') : pl.name;
    tab.appendChild(tabText);

    if (pl.specialImage) {
        const hoverImage = document.createElement('img');
        hoverImage.src = pl.specialImage;
        hoverImage.className = 'playlist-tab-hover-image';
        hoverImage.draggable = false;
        tab.appendChild(hoverImage);
    }

    if (idx === currentPlaylistDataIndex) {
        if (pl.activeBg) {
            tab.style.backgroundColor = pl.activeBg;
            tab.style.borderColor = pl.activeBg;
        }
        if (pl.activeColor) tab.style.color = pl.activeColor;
    }

    tab.onclick = (e) => {
        e.stopPropagation();
        if (pl.isLocked && !pl.isUnlocked) {
            showCustomModal("Anh thích gì nhất?", true, async (pass) => {
                if (pass === null || pass === "") return;
                try {
                    const passwordConfig = appConfig.password;
                    if (!passwordConfig) throw new Error("Không tìm thấy mật khẩu trong cấu hình.");

                    const validPasswords = passwordConfig.split(' ').map(p => p.trim().toLowerCase()).filter(p => p.length > 0);
                    const userPass = pass.trim().toLowerCase();
                    
                    if (validPasswords.includes(userPass)) {
                        showCustomModal("Mở khóa thành công!", false, () => {
                            pl.isUnlocked = true;
                            changePlaylist(idx);
                            showPlaylistUI();
                        });
                    } else {
                        showCustomModal("Chưa chính xác!", false);
                    }
                } catch (error) {
                    console.error(error);
                    showCustomModal("Lỗi kiểm tra mật khẩu.", false);
                }
            });
        } else {
            changePlaylist(idx);
            showPlaylistUI();
        }
    };
    return tab;
}


function renderPlaylist() {
    playlistUI.innerHTML = '';
    
    const header = document.createElement('div');
    header.className = 'playlist-tabs';
    
    header.addEventListener('wheel', (e) => {
        if (e.deltaY !== 0) {
            e.preventDefault();
            header.scrollLeft += e.deltaY * 0.5;
        }
    }, { passive: false });
    
    playlistsData.forEach((pl, idx) => {
        if (pl.isOptional) return;
        const tab = createPlaylistTab(pl, idx);
        header.appendChild(tab);
    });

    const optionalPlaylists = playlistsData.filter(pl => pl.isOptional);
    if (optionalPlaylists.length > 0) {
        const optionalContainer = document.createElement('div');
        optionalContainer.className = 'optional-container';

        const plusBtn = document.createElement('div');
        plusBtn.className = 'optional-plus-btn';
        plusBtn.innerHTML = '+';

        const optionalMenu = document.createElement('div');
        optionalMenu.className = 'optional-menu';

        optionalPlaylists.forEach(pl => {
            const idx = playlistsData.indexOf(pl);
            const tab = createPlaylistTab(pl, idx);
            optionalMenu.appendChild(tab);
        });

        optionalContainer.appendChild(plusBtn);
        optionalContainer.appendChild(optionalMenu);
        header.appendChild(optionalContainer);
    }

    playlistUI.appendChild(header);

    const trackList = document.createElement('div');
    trackList.className = 'playlist-tracks';

    if (playlist.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.padding = '20px';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.color = '#ccc';
        emptyMsg.innerText = 'Chưa có bài hát nào.';
        trackList.appendChild(emptyMsg);
    } else {
        playlist.forEach((track, index) => {
            const item = document.createElement('div');
            item.className = `playlist-item ${index === currentTrackIndex ? 'playing' : ''}`;
            
            let newBadgeHtml = '';
            if (isNewTrack(track.dateAdded)) {
                newBadgeHtml = `<span style="background: #da5d7a; color: #fff; font-size: 10px; font-weight: bold; padding: 2px 6px; border-radius: 4px; margin-left: 8px; vertical-align: middle;">NEW</span>`;
            }

            item.innerHTML = `${index + 1}. ${track.name}${newBadgeHtml}`;
            
            item.onclick = (e) => {
                e.stopPropagation();
                currentTrackIndex = index;
                loadTrack(currentTrackIndex);
                initVisualizer();
                if (audioCtx && audioCtx.state === 'suspended') {
                    audioCtx.resume();
                }
                playMusic();
                playPauseBtn.innerText = "❚❚";
                showPlaylistUI();
            };
            trackList.appendChild(item);
        });
    }
    
    playlistUI.appendChild(trackList);

    const activeItem = trackList.querySelector('.playing');
    if (activeItem) {
        activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function showPlaylistUI() {
    closeAllModals('.playlist-ui');
    playlistUI.classList.add('active');
    clearTimeout(playlistHideTimeout);
    playlistHideTimeout = setTimeout(() => {
        playlistUI.classList.remove('active');
    }, 5000);
}

playlistBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (playlistUI.classList.contains('active')) {
        playlistUI.classList.remove('active');
    } else {
        renderPlaylist();
        showPlaylistUI();
    }
});

playlistUI.addEventListener('mouseenter', showPlaylistUI);
playlistUI.addEventListener('mouseleave', () => {
    playlistHideTimeout = setTimeout(() => {
        playlistUI.classList.remove('active');
    }, 2000);
});

playlistUI.addEventListener('wheel', showPlaylistUI, { passive: true });
playlistUI.addEventListener('touchstart', showPlaylistUI, { passive: true });
playlistUI.addEventListener('touchmove', showPlaylistUI, { passive: true });

if (playlist.length > 0) {
    loadTrack(currentTrackIndex);
}

function initBirthdayRecorder() {
    const now = new Date();
    if (now.getDate() === B_DAY && (now.getMonth() + 1) === B_MONTH) {
        
        const style = document.createElement('style');
        style.innerHTML = `
            #bday-recorder {
                position: fixed;
                top: 30px;
                left: 50%;
                margin-left: -40px;
                width: 80px;
                height: 120px;
                background: rgba(255, 51, 102, 0.05);
                border: 1px solid rgba(255, 51, 102, 0.3);
                border-radius: 12px;
                box-shadow: inset 0 0 10px rgba(255, 51, 102, 0.1);
                cursor: grab;
                z-index: 10000;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: space-between;
                padding: 15px 0;
                box-sizing: border-box;
                user-select: none;
                touch-action: none;
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s;
                animation: dropIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
            }
            @keyframes dropIn {
                0% { transform: translateY(-200px) rotate(-15deg); opacity: 0; }
                100% { transform: translateY(0) rotate(0deg); opacity: 1; }
            }
            #bday-recorder:active {
                cursor: grabbing;
            }
            #bday-recorder.dragging {
                transform: scale(1.15) rotate(8deg);
                box-shadow: 0 20px 30px rgba(255, 51, 102, 0.3);
                transition: transform 0.1s, box-shadow 0.1s;
            }
            .recorder-tape {
                width: 60px;
                height: 25px;
                background: rgba(255, 51, 102, 0.05);
                border-radius: 5px;
                border: 1px solid rgba(255, 51, 102, 0.3);
                display: flex;
                align-items: center;
                justify-content: space-around;
                padding: 0 5px;
                box-sizing: border-box;
            }
            .tape-wheel {
                width: 15px;
                height: 15px;
                background: #ffffff;
                border-radius: 50%;
                position: relative;
            }
            .tape-wheel::after {
                content: '';
                position: absolute;
                top: 50%; left: 50%;
                transform: translate(-50%, -50%);
                width: 5px;
                height: 5px;
                background: #000000;
                border-radius: 50%;
            }
            .recorder-label {
                font-size: 10px;
                color: #ffffff;
                font-weight: bold;
                text-align: center;
                margin-top: -5px;
                text-shadow: 0 1px 2px rgba(0,0,0,0.3);
            }
            .recorder-btn {
                width: 35px;
                height: 35px;
                border-radius: 50%;
                background: rgba(255, 51, 102, 0.05);
                display: flex;
                align-items: center;
                justify-content: center;
                color: #ffffff;
                font-size: 16px;
                box-shadow: 0 3px 6px rgba(0,0,0,0.2);
                transition: all 0.2s;
            }
            .recorder-btn.playing {
                animation: pulse-gold 1.5s infinite;
                color: #ffffff;
                border-color: #ff3b3b;
            }
            .playing .tape-wheel {
                animation: spin 2s linear infinite;
            }
            @keyframes pulse-gold {
                0% { box-shadow: 0 0 0 0 rgb(255, 255, 255); }
                70% { box-shadow: 0 0 0 15px rgba(218, 165, 32, 0); }
                100% { box-shadow: 0 0 0 0 rgba(218, 165, 32, 0); }
            }
            @keyframes spin {
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);

        const recorder = document.createElement('div');
        recorder.id = 'bday-recorder';
        recorder.title = 'Nhấn để nghe lời chúc nhé!';

        const tape = document.createElement('div');
        tape.className = 'recorder-tape';
        tape.innerHTML = '<div class="tape-wheel"></div><div class="tape-wheel"></div>';

        const label = document.createElement('div');
        label.className = 'recorder-label';
        label.innerText = '00:00';

        const btn = document.createElement('div');
        btn.className = 'recorder-btn';
        btn.innerHTML = '▶';

        recorder.appendChild(tape);
        recorder.appendChild(label);
        recorder.appendChild(btn);
        document.body.appendChild(recorder);

        const voiceAudioSrc = 'music/SPECIAL/birthday_voice_message.mp3';
        const voiceAudio = new Audio(voiceAudioSrc);

        voiceAudio.addEventListener('loadedmetadata', () => {
            if (!isNaN(voiceAudio.duration)) {
                label.innerText = formatTime(voiceAudio.duration);
            }
        });

        voiceAudio.addEventListener('timeupdate', () => {
            if (!isNaN(voiceAudio.duration)) {
                const remaining = Math.max(0, voiceAudio.duration - voiceAudio.currentTime);
                label.innerText = formatTime(remaining);
            }
        });

        let isDragging = false;
        let startX, startY, initialLeft, initialTop;
        let originalVolume = null;
        const DUCK_VOLUME = 0.30;
        
        function onPointerDown(e) {
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;

            startX = clientX;
            startY = clientY;

            const rect = recorder.getBoundingClientRect();
            initialLeft = rect.left;
            initialTop = rect.top;

            recorder.style.left = initialLeft + 'px';
            recorder.style.top = initialTop + 'px';
            recorder.style.right = 'auto';
            
            isDragging = false;

            document.addEventListener('mousemove', onPointerMove);
            document.addEventListener('mouseup', onPointerUp);
            document.addEventListener('touchmove', onPointerMove, { passive: false });
            document.addEventListener('touchend', onPointerUp);
        }

        function onPointerMove(e) {
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;

            const dx = clientX - startX;
            const dy = clientY - startY;

            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
                if (!isDragging) {
                    isDragging = true;
                    recorder.classList.add('dragging');
                }
                e.preventDefault();
                
                let newLeft = initialLeft + dx;
                let newTop = initialTop + dy;
                
                const maxX = window.innerWidth - recorder.offsetWidth;
                const maxY = window.innerHeight - recorder.offsetHeight;
                
                newLeft = Math.max(0, Math.min(newLeft, maxX));
                newTop = Math.max(0, Math.min(newTop, maxY));

                recorder.style.left = newLeft + 'px';
                recorder.style.top = newTop + 'px';
            }
        }

        function onPointerUp(e) {
            document.removeEventListener('mousemove', onPointerMove);
            document.removeEventListener('mouseup', onPointerUp);
            document.removeEventListener('touchmove', onPointerMove);
            document.removeEventListener('touchend', onPointerUp);

            if (isDragging) {
                recorder.classList.remove('dragging');
            } else {
                togglePlay();
            }
            isDragging = false;
        }

        function togglePlay() {
            if (voiceAudio.paused) {
                voiceAudio.currentTime = 0;
                
                if (audio && !audio.paused) {
                    originalVolume = audio.volume;
                    if (originalVolume > DUCK_VOLUME) {
                        audio.volume = DUCK_VOLUME;
                    }
                } else {
                    originalVolume = null;
                }
                voiceAudio.play().catch(err => console.log("Lỗi phát audio:", err));
                btn.innerHTML = '❚❚';
                recorder.classList.add('playing');
                btn.classList.add('playing');
            } else {
                voiceAudio.pause();
                voiceAudio.currentTime = 0; 
                if (!isNaN(voiceAudio.duration)) {
                    label.innerText = formatTime(voiceAudio.duration);
                }
                btn.innerHTML = '▶';
                recorder.classList.remove('playing');
                btn.classList.remove('playing');
                if (originalVolume !== null && audio && !audio.paused) {
                    audio.volume = originalVolume;
                    originalVolume = null;
                }
            }
        }

        voiceAudio.addEventListener('ended', () => {
            if (!isNaN(voiceAudio.duration)) {
                label.innerText = formatTime(voiceAudio.duration);
            }
            btn.innerHTML = '▶';
            recorder.classList.remove('playing');
            btn.classList.remove('playing');
            if (originalVolume !== null && audio && !audio.paused) {
                audio.volume = originalVolume;
                originalVolume = null;
            }
        });

        recorder.addEventListener('mousedown', onPointerDown);
        recorder.addEventListener('touchstart', onPointerDown, { passive: false });
    }
}

function closeAllModals(exceptSelector = null) {
    const globalOverlay = document.getElementById('global-modal-overlay');
    if (globalOverlay) {
        globalOverlay.classList.remove('active');
    }

    const modalSelectors = [
        '#album-modal', 
            '#album-folder-modal',
        '#resume-modal', 
        '#map-modal', 
            '#tour-map-modal',
        '#camera-modal', 
        '#weather-modal', 
        '#timer-modal',
        '#copyright-modal',
    ];

    modalSelectors.forEach(selector => {
        if (selector === exceptSelector) return;

        const modal = document.querySelector(selector);
        if (modal && modal.classList.contains('active')) {
            if (selector === '#camera-modal') {
                const closeBtn = document.getElementById('camera-close-btn');
                if (closeBtn) {
                    closeBtn.click();
                } else {
                    modal.classList.remove('active');
                }
            } else {
                modal.classList.remove('active');
            }
        }
    });
}

function initAlbum() {
    const style = document.createElement('style');
    style.innerHTML = `
        #album-btn {
            position: fixed;
            top: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1000;
            font-size: 26px;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        #album-btn:hover {
            background: #d45b79;
            border-color: #d45b79;
            transform: scale(1.1);
        }
        #album-hover-text {
            position: fixed;
            top: 41px;
            right: 90px;
            color: #d45b79;
            padding: 6px 14px;
            border-radius: 15px;
            font-size: 15px;
            font-weight: bold;
            letter-spacing: 1px;
            white-space: nowrap;
            opacity: 0;
            transform: translateX(30px);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            pointer-events: none;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
            z-index: 999;
        }
        #album-btn:hover + #album-hover-text {
            opacity: 1;
            transform: translateX(0);
        }
        #album-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            width: 85vw;
            height: 85vh;
            max-width: 1200px;
            background: rgba(20, 20, 20, 0.95);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 20px;
            z-index: 999999;
            display: flex;
            flex-direction: column;
            opacity: 0;
            pointer-events: none;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 15px 40px rgba(0,0,0,0.6);
            backdrop-filter: blur(15px);
        }
        #album-modal.active {
            opacity: 1;
            pointer-events: auto;
            transform: translate(-50%, -50%) scale(1);
        }
        #album-close {
            position: absolute;
            top: 20px;
            right: 25px;
            font-size: 24px;
            color: #fff;
            cursor: pointer;
            transition: 0.3s;
            z-index: 10;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
        }
        #album-close:hover {
            background: #d45b79;
            transform: scale(1.3);
        }
        .album-header {
            text-align: center;
            padding: 25px;
            font-size: 26px;
            color: #fff;
            font-weight: bold;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            letter-spacing: 1px;
        }
        .album-content {
            flex: 1;
            overflow-y: auto;
            padding: 30px;
            scrollbar-width: thin;
            scrollbar-color: #d45b79 rgba(0,0,0,0.2);
        }
        .album-content::-webkit-scrollbar {
            width: 8px;
        }
        .album-content::-webkit-scrollbar-track {
            background: rgba(0,0,0,0.2);
            border-radius: 10px;
        }
        .album-content::-webkit-scrollbar-thumb {
            background: #d45b79;
            border-radius: 10px;
        }
        .timeline-year-section {
            margin-bottom: 40px;
        }
        .timeline-year-header {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 20px;
            position: relative;
        }
        .timeline-year-line {
            flex: 1;
            height: 2px;
            background: linear-gradient(90deg, #d45b79, transparent);
        }
        .timeline-year-text {
            font-size: 28px;
            font-weight: bold;
            color: #d45b79;
            text-shadow: 0 0 10px rgba(212, 91, 121, 0.5);
            white-space: nowrap;
        }
        .timeline-photos {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 20px;
            padding: 0 10px;
        }
        .timeline-photo-item {
            position: relative;
            aspect-ratio: 1;
            border-radius: 8px;
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.3s, box-shadow 0.3s;
            background: #fff;
            box-shadow: 0 6px 15px rgba(0,0,0,0.3);
        }
        .timeline-photo-item:hover {
            transform: translateY(-8px) scale(1.03) rotate(1deg);
            box-shadow: 0 12px 25px rgba(0,0,0,0.4);
            z-index: 2;
        }
        .timeline-photo-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s;
        }
        .timeline-photo-item:hover img {
            transform: scale(1.1);
        }
        .timeline-photo-caption {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 10px;
            background: linear-gradient(transparent, rgba(0,0,0,0.8));
            color: #fff;
            font-size: 14px;
            text-align: center;
            opacity: 0;
            transition: opacity 0.3s;
        }
        .timeline-photo-item:hover .timeline-photo-caption {
            opacity: 1;
        }
        #album-lightbox {
            position: absolute;
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(10, 10, 10, 0.85);
            backdrop-filter: blur(12px);
            border-radius: 18px;
            z-index: 100;
            z-index: 1000001;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.4s ease;
        }
        #album-lightbox.active {
            opacity: 1;
            pointer-events: auto;
        }
        #album-lightbox-img {
            max-width: 85%;
            max-height: 70%;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            transform: scale(0.8);
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            object-fit: contain;
        }
        #album-lightbox.active #album-lightbox-img {
            transform: scale(1);
        }
        #album-lightbox-caption {
            color: #fff;
            font-size: 20px;
            margin-top: 25px;
            font-weight: 600;
            letter-spacing: 0.5px;
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.4s ease 0.2s, transform 0.4s ease 0.2s;
            text-align: center;
            padding: 0 20px;
            text-shadow: 0 2px 5px rgba(0,0,0,0.8);
        }
        #album-lightbox.active #album-lightbox-caption {
            opacity: 1;
            transform: translateY(0);
        }
        /* --- Folder Styles --- */
        .timeline-folder-item {
            position: relative;
            aspect-ratio: 1;
            border-radius: 8px;
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.3s, box-shadow 0.3s;
            background: #fff;
            box-shadow: 0 6px 15px rgba(0,0,0,0.3);
        }
        .timeline-folder-item:hover {
            transform: translateY(-8px) scale(1.03) rotate(1deg);
            box-shadow: 0 12px 25px rgba(0,0,0,0.4);
            z-index: 2;
        }
        .timeline-folder-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s;
        }
        .timeline-folder-item:hover img {
            transform: scale(1.1);
        }
        .timeline-folder-caption {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 10px;
            background: linear-gradient(transparent, rgba(0,0,0,0.8));
            color: #fff;
            font-size: 14px;
            text-align: center;
            opacity: 0;
            transition: opacity 0.3s;
            font-weight: bold;
        }
        .timeline-folder-item:hover .timeline-folder-caption {
            opacity: 1;
        }
        .folder-icon {
            position: absolute;
            top: 10px;
            right: 10px;
            font-size: 24px;
            color: white;
            text-shadow: 0 0 5px rgba(0,0,0,0.7);
            opacity: 0.9;
        }
        #album-folder-modal {
            position: fixed; top: 50%; left: 50%;
            transform: translate(-50%, -50%) scale(0.9);
            width: 70vw; height: 70vh; max-width: 900px;
            background: rgba(30, 30, 30, 0.97);
            border: 2px solid rgba(255, 255, 255, 0.2); border-radius: 15px;
            z-index: 1000000;
            display: flex; flex-direction: column;
            opacity: 0; pointer-events: none;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 10px 30px rgba(0,0,0,0.5); backdrop-filter: blur(8px);
        }
        #album-folder-modal.active { opacity: 1; pointer-events: auto; transform: translate(-50%, -50%) scale(1); }
        #album-folder-close {
            position: absolute; top: 15px; right: 20px; font-size: 22px; color: #fff; cursor: pointer;
            transition: 0.3s; z-index: 10; width: 28px; height: 28px; display: flex;
            align-items: center; justify-content: center; background: rgba(255, 255, 255, 0.1); border-radius: 50%;
        }
        #album-folder-close:hover { background: #d45b79; transform: scale(1.2); }
        .album-folder-header { text-align: center; padding: 20px; font-size: 22px; color: #fff; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.1); letter-spacing: 1px; flex-shrink: 0; }
        .album-folder-content {
            flex: 1; overflow-y: auto; padding: 25px; display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 20px;
            scrollbar-width: thin; scrollbar-color: #d45b79 rgba(0,0,0,0.2);
        }
        .album-folder-content::-webkit-scrollbar { width: 8px; }
        .album-folder-content::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 10px; }
        .album-folder-content::-webkit-scrollbar-thumb { background: #d45b79; border-radius: 10px; }
        @media (max-width: 768px) {
            .timeline-photos {
                grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
                gap: 15px;
            }
            .timeline-year-text {
                font-size: 22px;
            }
        }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('div');
    btn.id = 'album-btn';
    btn.innerHTML = '📓';
    document.body.appendChild(btn);

    const hoverText = document.createElement('div');
    hoverText.id = 'album-hover-text';
    hoverText.innerText = 'ALBUM ẢNH';
    document.body.appendChild(hoverText);

    const modal = document.createElement('div');
    modal.id = 'album-modal';

    const closeBtn = document.createElement('div');
    closeBtn.id = 'album-close';
    closeBtn.innerHTML = '✖';
    
    const header = document.createElement('div');
    header.className = 'album-header';
    header.innerText = 'ALBUM ẢNH';

    const content = document.createElement('div');
    content.className = 'album-content';

    const lightbox = document.createElement('div');
    lightbox.id = 'album-lightbox';

    const lbClose = document.createElement('div');
    lbClose.id = 'album-lightbox-close';
    lbClose.innerHTML = '✖';

    const lbImg = document.createElement('img');
    lbImg.id = 'album-lightbox-img';
    lbImg.draggable = false;

    const lbCaption = document.createElement('div');
    lbCaption.id = 'album-lightbox-caption';

    lightbox.appendChild(lbClose);
    lightbox.appendChild(lbImg);
    lightbox.appendChild(lbCaption);

    const folderModal = document.createElement('div');
    folderModal.id = 'album-folder-modal';
    folderModal.innerHTML = `
        <div id="album-folder-close">✖</div>
        <div class="album-folder-header"></div>
        <div class="album-folder-content"></div>
    `;
    document.body.appendChild(folderModal);

    function openFolderModal(folderData) {
        const folderHeader = folderModal.querySelector('.album-folder-header');
        const folderContent = folderModal.querySelector('.album-folder-content');
        
        folderHeader.innerText = folderData.name;
        folderContent.innerHTML = '';

        folderData.photos.forEach(photo => {
            const photoItem = document.createElement('div');
            photoItem.className = 'timeline-photo-item';

            const imageUrl = photo.src.startsWith("http") ? photo.src : `${photo.src}?v=${new Date().getTime()}`;
            const img = document.createElement('img');
            img.src = imageUrl;
            img.draggable = false;
            img.loading = "lazy";
            img.onerror = () => { img.src = 'picture/error_picture.png'; };

            const caption = document.createElement('div');
            caption.className = 'timeline-photo-caption';
            caption.innerText = photo.text;

            photoItem.append(img, caption);

            photoItem.addEventListener('click', () => {
                lbImg.src = imageUrl;
                lbCaption.innerText = photo.text;
                lightbox.classList.add('active');
            });
            folderContent.appendChild(photoItem);
        });
        folderModal.classList.add('active');
    }

    function groupPhotosByYear(photos) {
        const grouped = {};
        photos.forEach(photo => {
            const year = photo.year || 'Khác';
            if (!grouped[year]) {
                grouped[year] = [];
            }
            grouped[year].push(photo);
        });

        const sortedYears = Object.keys(grouped).sort((a, b) => {
            if (a === 'Khác') return 1;
            if (b === 'Khác') return -1;
            return b.localeCompare(a);
        });

        return sortedYears.map(year => ({
            year: year,
            photos: grouped[year]
        }));
    }

    const timelineData = groupPhotosByYear(albumPhotos);

    timelineData.forEach(section => {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'timeline-year-section';

        const headerDiv = document.createElement('div');
        headerDiv.className = 'timeline-year-header';
        headerDiv.innerHTML = `
            <div class="timeline-year-line" style="transform: rotate(180deg);"></div>
            <div class="timeline-year-text">${section.year}</div>
            <div class="timeline-year-line"></div>
        `;
        sectionDiv.appendChild(headerDiv);

        const photosGrid = document.createElement('div');
        photosGrid.className = 'timeline-photos';

        section.photos.forEach(item => {
            if (item.type === 'folder') {
                const folderItem = document.createElement('div');
                folderItem.className = 'timeline-folder-item';

                const representativePhoto = item.photos[0];
                if (!representativePhoto) return;

                const imageUrl = representativePhoto.src.startsWith("http") ? representativePhoto.src : `${representativePhoto.src}?v=${new Date().getTime()}`;
                const img = document.createElement('img');
                img.src = imageUrl;
                img.draggable = false;
                img.loading = "lazy";
                img.onerror = () => { img.src = 'picture/error_picture.png'; };

                const caption = document.createElement('div');
                caption.className = 'timeline-folder-caption';
                caption.innerText = item.name;

                const icon = document.createElement('div');
                icon.className = 'folder-icon';
                icon.innerHTML = '📁';

                folderItem.append(img, caption, icon);
                folderItem.addEventListener('click', () => openFolderModal(item));
                photosGrid.appendChild(folderItem);
            } else {
                const photoItem = document.createElement('div');
                photoItem.className = 'timeline-photo-item';

                const imageUrl = item.src.startsWith("http") ? item.src : `${item.src}?v=${new Date().getTime()}`;
                const img = document.createElement('img');
                img.src = imageUrl;
                img.draggable = false;
                img.loading = "lazy";
                img.onerror = () => { img.src = 'picture/error_picture.png'; };

                const caption = document.createElement('div');
                caption.className = 'timeline-photo-caption';
                caption.innerText = item.text;

                photoItem.append(img, caption);
                photoItem.addEventListener('click', () => {
                    lbImg.src = imageUrl;
                    lbCaption.innerText = item.text;
                    lightbox.classList.add('active');
                });
                photosGrid.appendChild(photoItem);
            }
        });

        sectionDiv.appendChild(photosGrid);
        content.appendChild(sectionDiv);
    });

    modal.appendChild(closeBtn);
    modal.appendChild(header);
    modal.appendChild(content);
    modal.appendChild(lightbox);
    document.body.appendChild(modal);
    document.body.appendChild(lightbox);

    const folderCloseBtn = folderModal.querySelector('#album-folder-close');
    folderCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        folderModal.classList.remove('active');
    });
    folderModal.addEventListener('click', (e) => {
        if (e.target === folderModal) {
            folderModal.classList.remove('active');
        }
    });

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllModals('#album-modal');
        modal.classList.add('active');
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        modal.classList.remove('active');
        folderModal.classList.remove('active');
    });
    
    lbClose.addEventListener('click', (e) => {
        e.stopPropagation();
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            folderModal.classList.remove('active');
        }
    });
}

function getZodiacSign(day, month) {
    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Bạch Dương ♈︎";
    if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Kim Ngưu ♉︎";
    if ((month == 5 && day >= 21) || (month == 6 && day <= 21)) return "Song Tử ♊︎";
    if ((month == 6 && day >= 22) || (month == 7 && day <= 22)) return "Cự Giải ♋︎";
    if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Sư Tử ♌︎";
    if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Xử Nữ ♍︎";
    if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Thiên Bình ♎︎";
    if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Bọ Cạp ♏︎";
    if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Nhân Mã ♐︎";
    if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "Ma Kết ♑︎";
    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Bảo Bình ♒︎";
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Song Ngư ♓︎";
    return "Không xác định";
}

function initResume() {
    const profiles = {
        huyen: {
            title: "Lê Đặng Thanh Huyền",
            avatar: "picture/album/avatar_huyen.jpg", 
            details: [
                { label: "Biệt danh", value: "Bum" },
                { label: "Ngày sinh", value: "29/05/2007" },
                { label: "Cung hoàng đạo", value: getZodiacSign(29, 5) },
                { label: "Nhóm máu", value: "O+" },
            ]
        },
        me: {
            title: "Trần Gia Hạo",
            avatar: "picture/album/avatar_hao.jpg", 
            details: [
                { label: "Biệt danh", value: "Gia Heo" },
                { label: "Ngày sinh", value: "07/05/2007" },
                { label: "Cung hoàng đạo", value: getZodiacSign(7, 5) },
                { label: "Nhóm máu", value: "A+" },
            ]
        },
    };

    const style = document.createElement('style');
    style.innerHTML = `
        #resume-btn {
            position: fixed;
            top: 100px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1000;
            font-size: 26px;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        #resume-btn:hover {
            background: #d45b79;
            border-color: #d45b79;
            transform: scale(1.1);
        }
        #resume-hover-text {
            position: fixed;
            top: 111px;
            right: 90px;
            color: #d45b79;
            padding: 6px 14px;
            border-radius: 15px;
            font-size: 15px;
            font-weight: bold;
            letter-spacing: 1px;
            white-space: nowrap;
            opacity: 0;
            transform: translateX(30px);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            pointer-events: none;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
            z-index: 999;
        }
        #resume-btn:hover + #resume-hover-text {
            opacity: 1;
            transform: translateX(0);
        }
        #resume-modal {
            position: fixed;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            width: 85vw; height: 85vh;
            max-width: 1000px;
            background: rgba(20, 20, 20, 0.95);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 20px;
            z-index: 999999;
            display: flex; flex-direction: column;
            opacity: 0; pointer-events: none;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 15px 40px rgba(0,0,0,0.6);
            backdrop-filter: blur(15px);
        }
        #resume-modal.active {
            opacity: 1; pointer-events: auto;
            transform: translate(-50%, -50%) scale(1);
        }
        #resume-close {
            position: absolute; top: 20px; right: 25px;
            font-size: 24px; color: #fff; cursor: pointer;
            transition: 0.3s; z-index: 10;
            width: 30px; height: 30px;
            display: flex; align-items: center; justify-content: center;
            background: rgba(255, 255, 255, 0.1); border-radius: 50%;
        }
        #resume-close:hover {
            background: #d45b79; transform: scale(1.3);
        }
        .resume-header {
            text-align: center; padding: 25px; font-size: 26px;
            color: #fff; font-weight: bold;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            letter-spacing: 1px; flex-shrink: 0;
        }
        .resume-content {
            display: flex; flex-direction: row; gap: 20px;
            padding: 25px; height: calc(100% - 85px);
            box-sizing: border-box; overflow: hidden;
        }
        .profile-card {
            flex: 1;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px; padding: 25px;
            display: flex; flex-direction: column; align-items: center;
            overflow-y: auto; scrollbar-width: thin;
            scrollbar-color: #d45b79 rgba(0,0,0,0.2);
        }
        .profile-card::-webkit-scrollbar { width: 6px; }
        .profile-card::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 10px; }
        .profile-card::-webkit-scrollbar-thumb { background: #d45b79; border-radius: 10px; }
        
        .profile-avatar {
            width: 140px; height: 140px; border-radius: 50%;
            object-fit: cover; border: 4px solid #d45b79;
            margin-bottom: 15px; box-shadow: 0 4px 15px rgba(212, 91, 121, 0.4);
            flex-shrink: 0;
        }
        .profile-title {
            font-size: 22px; font-weight: bold; color: #d45b79;
            margin-bottom: 25px; text-transform: uppercase; letter-spacing: 1px;
        }
        .profile-details {
            width: 100%; display: flex; flex-direction: column; gap: 12px;
        }
        .profile-item {
            background: rgba(0, 0, 0, 0.4); border-radius: 10px;
            padding: 12px 15px; border-left: 4px solid #d45b79;
            transition: transform 0.2s;
        }
        .profile-item:hover { transform: translateX(5px); }
        .profile-label {
            font-size: 12px; color: #ffb6c1; margin-bottom: 4px;
            text-transform: uppercase; letter-spacing: 0.5px;
        }
        .profile-value {
            font-size: 16px; color: #fff; font-weight: 500; line-height: 1.4;
        }
        @media (max-width: 768px) {
            .resume-content { flex-direction: column; overflow-y: auto; gap: 20px;}
            .profile-card { overflow-y: visible; }
            #resume-modal { height: 90vh; width: 95vw; }
        }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('div');
    btn.id = 'resume-btn';
    btn.innerHTML = '📝';
    document.body.appendChild(btn);

    const hoverText = document.createElement('div');
    hoverText.id = 'resume-hover-text';
    hoverText.innerText = 'SƠ YẾU LÍ LỊCH';
    document.body.appendChild(hoverText);

    const modal = document.createElement('div');
    modal.id = 'resume-modal';

    const closeBtn = document.createElement('div');
    closeBtn.id = 'resume-close';
    closeBtn.innerHTML = '✖';
    
    const header = document.createElement('div');
    header.className = 'resume-header';
    header.innerText = 'SƠ YẾU LÍ LỊCH';

    const content = document.createElement('div');
    content.className = 'resume-content';

    function createProfileCard(data) {
        const card = document.createElement('div');
        card.className = 'profile-card';

        card.innerHTML = `
            <img class="profile-avatar" src="${data.avatar.startsWith('http') ? data.avatar : `${data.avatar}?v=${new Date().getTime()}`}" 
                 draggable="false" onerror="this.src='picture/error_profile_picture.jpg'">
            <div class="profile-title">${data.title}</div>
            <div class="profile-details">
                ${data.details.map(item => `
                    <div class="profile-item">
                        <div class="profile-label">${item.label}</div>
                        <div class="profile-value">${item.value}</div>
                    </div>
                `).join('')}
            </div>
        `;
        return card;
    }

    content.appendChild(createProfileCard(profiles.huyen));
    content.appendChild(createProfileCard(profiles.me));

    modal.append(closeBtn, header, content);
    document.body.appendChild(modal);

    btn.addEventListener('click', (e) => { 
        e.stopPropagation(); 
        closeAllModals('#resume-modal');
        modal.classList.add('active'); 
    });
    closeBtn.addEventListener('click', (e) => { e.stopPropagation(); modal.classList.remove('active'); });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
}

function midnightUpdate() {
    const currentPlaylistName = playlistsData[currentPlaylistDataIndex].name;

    const nonSeasonalPlaylists = playlistsData.filter(p => p.theme !== 'xmas' && p.theme !== 'tet');
    playlistsData.length = 0;
    playlistsData.push(...nonSeasonalPlaylists);

    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    if (month === 12) {
        playlistsData.unshift({
            name: "─────🎄─────\n❄️Merry Christmas❄️\n─────🎄─────",
            tracks: xmasTracks,
            activeBg: "#ffffff",
            activeColor: "#000000e0",
            theme: "xmas"
        });
    }

    if (month === 1 || (month === 2 && day <= 15)) {
        playlistsData.unshift({
            name: "─────🏵️─────\n🧧\tHappy New Year\t🧧\n─────🏵️─────",
            tracks: tetTracks,
            activeBg: "#d41515c2",
            activeColor: "#ffbb00",
            theme: "tet"
        });
    }

    let newIndex = playlistsData.findIndex(p => p.name === currentPlaylistName);
    if (newIndex === -1) {
        const allPlaylistIndex = playlistsData.findIndex(p => p.name === "Tất cả");
        currentPlaylistDataIndex = (allPlaylistIndex !== -1) ? allPlaylistIndex : 0;
    } else {
        currentPlaylistDataIndex = newIndex;
    }
    playlist = playlistsData[currentPlaylistDataIndex].tracks;
    
    if (playlistUI.classList.contains('active')) {
        renderPlaylist();
    }

    const recorder = document.getElementById('bday-recorder');
    const isBirthday = (today.getDate() === B_DAY && (today.getMonth() + 1) === B_MONTH);

    if (isBirthday && !recorder) {
        initBirthdayRecorder();
    } else if (!isBirthday && recorder) {
        recorder.remove();
    }

    updateCounter();
}

function scheduleMidnightUpdate() {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1, 0);
    const msUntilMidnight = tomorrow - now;
    
    setTimeout(() => {
        midnightUpdate();
        scheduleMidnightUpdate();
    }, msUntilMidnight);
}

let wakeLock = null;
let wakeLockRequest = null;

async function requestPlaybackWakeLock() {
    if (!('wakeLock' in navigator) || document.visibilityState !== 'visible' ||
        audio.paused || audio.ended || wakeLock || wakeLockRequest) {
        return;
    }

    let request;
    try {
        request = navigator.wakeLock.request('screen');
        wakeLockRequest = request;
        const sentinel = await request;
        if (wakeLockRequest === request) {
            wakeLockRequest = null;
        }

        if (audio.paused || audio.ended || document.visibilityState !== 'visible') {
            await sentinel.release();
            return;
        }

        wakeLock = sentinel;
        sentinel.addEventListener('release', () => {
            if (wakeLock === sentinel) {
                wakeLock = null;
            }
        });
    } catch (error) {
        if (request && wakeLockRequest === request) {
            wakeLockRequest = null;
        }
        console.error(`Không thể giữ màn hình sáng: ${error.name}, ${error.message}`);
    }
}

async function releasePlaybackWakeLock() {
    const sentinel = wakeLock;
    wakeLock = null;

    if (sentinel && !sentinel.released) {
        try {
            await sentinel.release();
        } catch (error) {
            console.error(`Không thể nhả khóa màn hình: ${error.name}, ${error.message}`);
        }
    }
}

audio.addEventListener('play', requestPlaybackWakeLock);
audio.addEventListener('pause', releasePlaybackWakeLock);
audio.addEventListener('ended', releasePlaybackWakeLock);

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !audio.paused && !audio.ended) {
        requestPlaybackWakeLock();
    }
});

function initDistanceMap() {
    const style = document.createElement('style');
    style.innerHTML = `
        #distance-btn {
            position: fixed;
            top: 170px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1000;
            font-size: 26px;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        #distance-btn:hover {
            background: #d45b79;
            border-color: #d45b79;
            transform: scale(1.1);
        }
        #distance-hover-text {
            position: fixed;
            top: 181px;
            right: 90px;
            color: #d45b79;
            padding: 6px 14px;
            border-radius: 15px;
            font-size: 15px;
            font-weight: bold;
            letter-spacing: 1px;
            white-space: nowrap;
            opacity: 0;
            transform: translateX(30px);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            pointer-events: none;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
            z-index: 999;
        }
        #distance-btn:hover + #distance-hover-text {
            opacity: 1;
            transform: translateX(0);
        }
        #map-modal {
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(0.8);
            width: 85vw; height: 85vh; max-width: 1000px; background: rgba(20, 20, 20, 0.95);
            border: 2px solid rgba(255, 255, 255, 0.15); border-radius: 20px; z-index: 999999;
            display: flex; flex-direction: column; opacity: 0; pointer-events: none;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 15px 40px rgba(0,0,0,0.6); backdrop-filter: blur(15px); overflow: hidden;
        }
        #map-modal.active { opacity: 1; pointer-events: auto; transform: translate(-50%, -50%) scale(1); }
        #map-close {
            position: absolute; top: 20px; right: 25px; font-size: 24px; color: #fff; cursor: pointer;
            transition: 0.3s; z-index: 10; width: 30px; height: 30px; display: flex;
            align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.5); border-radius: 50%;
        }
        #map-close:hover { background: #d45b79; transform: scale(1.3); }
        .map-header {
            text-align: center; padding: 20px; font-size: 22px; color: #fff; font-weight: bold;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1); letter-spacing: 1px; flex-shrink: 0;
            background: rgba(0, 0, 0, 0.3); position: relative; display: flex; align-items: center; justify-content: center;
        }
        .map-content { 
            flex: 1; width: 100%; position: relative; background: #222; 
            display: flex; align-items: center; justify-content: center; color: #fff; font-size: 16px;
        }
        .map-iframe { 
            width: 100%; height: 100%; border: none; position: absolute; 
            top: 0; left: 0; opacity: 0; transition: opacity 0.5s;
        }
        .map-controls {
            display: flex; flex-direction: column; gap: 10px; padding: 15px;
            background: rgba(0, 0, 0, 0.4); border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .map-controls-row {
            display: flex; gap: 10px;
        }
        .map-input, .map-select, .map-btn {
            padding: 10px; border: none; border-radius: 8px; font-size: 14px; outline: none;
            box-sizing: border-box;
        }
        .map-input {
            flex: 1; background: rgba(255, 255, 255, 0.9); color: #333; font-weight: bold;
        }
        .map-select {
            background: rgba(255, 255, 255, 0.9); color: #333; cursor: pointer; font-weight: bold;
        }
        .map-btn {
            background: #d45b79; color: #fff; font-weight: bold; cursor: pointer; transition: 0.2s;
            text-align: center; width: 100%;
        }
        .map-btn:hover { background: #c54c6a; transform: scale(1.02); }
        @media (max-width: 480px) {
            .map-controls-row { flex-direction: column; }
        }
        #map-header-tour-btn {
            position: absolute;
            left: 20px;
            top: 50%;
            transform: translateY(-50%);
            padding: 6px 16px;
            background: rgba(255,255,255,0.15);
            border: 1px solid rgba(255,255,255,0.3);
            color: white;
            border-radius: 15px;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
            transition: all 0.3s;
        }
        #map-header-tour-btn:hover {
            background: #d45b79;
            border-color: #d45b79;
        }
        #tour-map-modal {
            position: fixed; top: 50%; left: 50%;
            transform: translate(-50%, -50%) scale(0.9);
            width: 70vw; height: 70vh; max-width: 900px;
            background: rgba(30, 30, 30, 0.97);
            border: 2px solid rgba(255, 255, 255, 0.2); border-radius: 15px;
            z-index: 1000000;
            display: flex; flex-direction: column;
            opacity: 0; pointer-events: none;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 10px 30px rgba(0,0,0,0.5); backdrop-filter: blur(8px);
        }
        #tour-map-modal.active { opacity: 1; pointer-events: auto; transform: translate(-50%, -50%) scale(1); }
        #tour-map-close {
            position: absolute; top: 15px; right: 20px; font-size: 22px; color: #fff; cursor: pointer;
            transition: 0.3s; z-index: 10; width: 28px; height: 28px; display: flex;
            align-items: center; justify-content: center; background: rgba(255, 255, 255, 0.1); border-radius: 50%;
        }
        #tour-map-close:hover { background: #d45b79; transform: scale(1.2); }
        .tour-map-header { text-align: center; padding: 20px; font-size: 22px; color: #fff; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.1); letter-spacing: 1px; flex-shrink: 0; }
        .tour-map-content {
            flex: 1; overflow-y: auto; padding: 25px; display: grid;
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px;
            scrollbar-width: thin; scrollbar-color: #d45b79 rgba(0,0,0,0.2);
        }
        .tour-map-content::-webkit-scrollbar { width: 8px; }
        .tour-map-content::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 10px; }
        .tour-map-content::-webkit-scrollbar-thumb { background: #d45b79; border-radius: 10px; }
        .tour-map-item {
            position: relative; aspect-ratio: 4/3; border-radius: 8px; overflow: hidden;
            cursor: pointer; transition: transform 0.3s, box-shadow 0.3s;
            background: #333; box-shadow: 0 6px 15px rgba(0,0,0,0.3);
        }
        .tour-map-item:hover { transform: translateY(-8px) scale(1.03); box-shadow: 0 12px 25px rgba(0,0,0,0.4); z-index: 2; }
        .tour-map-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
        .tour-map-item:hover img { transform: scale(1.1); }
        .tour-map-caption {
            position: absolute; bottom: 0; left: 0; right: 0; padding: 15px 10px 10px;
            background: linear-gradient(transparent, rgba(0,0,0,0.8)); color: #fff; font-size: 14px;
            text-align: center; opacity: 0; transition: opacity 0.3s; font-weight: bold;
        }
        .tour-map-item:hover .tour-map-caption { opacity: 1; }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('div');
    btn.id = 'distance-btn';
    btn.innerHTML = '🗺️';
    document.body.appendChild(btn);

    const hoverText = document.createElement('div');
    hoverText.id = 'distance-hover-text';
    hoverText.innerText = 'BẢN ĐỒ';
    document.body.appendChild(hoverText);

    const modal = document.createElement('div');
    modal.id = 'map-modal';

    const closeBtn = document.createElement('div');
    closeBtn.id = 'map-close';
    closeBtn.innerHTML = '✖';

    const header = document.createElement('div');
    header.className = 'map-header';
    header.innerHTML = `
        <button id="map-header-tour-btn">ĐIỂM ĐẾN ĐÃ LƯU</button>
        <span>BẢN ĐỒ</span>
    `;

    const controls = document.createElement('div');
    controls.className = 'map-controls';
    controls.innerHTML = `
        <div class="map-controls-row">
            <input type="text" id="map-origin-input" class="map-input" placeholder="Nhập điểm xuất phát...">
        </div>
        <div class="map-controls-row">
            <input type="text" id="map-dest-input" class="map-input" placeholder="Nhập điểm đến...">
        </div>
        <div class="map-controls-row">
            <select id="map-mode-select" class="map-select">
                <option value="bicycling">Xe máy</option>
                <option value="driving">Xe ô tô</option>
                <option value="walking">Đi bộ</option>
                <option value="transit">Xe công cộng</option>
            </select>
            <button id="map-update-preview" class="map-btn">XEM TRƯỚC</button>
        </div>
        <button id="map-start-nav" class="map-btn">DẪN ĐƯỜNG</button>
    `;

    const content = document.createElement('div');
    content.className = 'map-content';
    content.innerHTML = '<span id="map-status">Đang thu thập định vị GPS...</span>';

    const iframe = document.createElement('iframe');
    iframe.className = 'map-iframe';
    iframe.allowFullscreen = true;
    content.appendChild(iframe);
    iframe.onload = () => { iframe.style.opacity = 1; };

    modal.appendChild(closeBtn);
    modal.appendChild(header);
    modal.appendChild(controls);
    modal.appendChild(content);
    document.body.appendChild(modal);

    const tourMapModal = document.createElement('div');
    tourMapModal.id = 'tour-map-modal';
    tourMapModal.innerHTML = `
        <div id="tour-map-close">✖</div>
        <div class="tour-map-header">DANH MỤC ĐIỂM ĐẾN</div>
        <div class="tour-map-content"></div>
    `;
    document.body.appendChild(tourMapModal);

    const tourMapContent = tourMapModal.querySelector('.tour-map-content');
    const destInput = document.getElementById('map-dest-input');

    tourMapData.forEach(place => {
        const item = document.createElement('div');
        item.className = 'tour-map-item';

        const img = document.createElement('img');
        img.src = place.src;
        img.draggable = false;
        img.loading = "lazy";
        img.onerror = () => { item.style.background = '#555'; };

        const caption = document.createElement('div');
        caption.className = 'tour-map-caption';
        caption.innerText = place.name;

        item.append(img, caption);
        item.addEventListener('click', () => {
            destInput.value = place.location;
            tourMapModal.classList.remove('active');
            document.getElementById('map-update-preview').click();
        });
        tourMapContent.appendChild(item);
    });

    document.getElementById('map-header-tour-btn').addEventListener('click', (e) => { e.stopPropagation(); tourMapModal.classList.add('active'); });
    document.getElementById('tour-map-close').addEventListener('click', (e) => { e.stopPropagation(); tourMapModal.classList.remove('active'); });
    tourMapModal.addEventListener('click', (e) => { if (e.target === tourMapModal) tourMapModal.classList.remove('active'); });
    
    let currentUserLat = null;
    let currentUserLon = null;

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllModals('#map-modal');
        modal.classList.add('active');
        
        const destInput = document.getElementById('map-dest-input');
        const modeSelect = document.getElementById('map-mode-select');
        const navBtn = document.getElementById('map-start-nav');
        const statusSpan = document.getElementById('map-status');
        const originInput = document.getElementById('map-origin-input');
        const previewBtn = document.getElementById('map-update-preview');

        const getOrigin = () => {
            const originValue = originInput.value.trim();
            if (originValue) return originValue;
            if (currentUserLat && currentUserLon) return `${currentUserLat},${currentUserLon}`;
            return null;
        };

        const getDestination = () => {
            const destValue = destInput.value.trim();
            if (destValue) return destValue;
            return null;
        };

        const updatePreview = () => {
            const origin = getOrigin();
            const dest = getDestination();

            if (!origin && !dest) {
                showCustomModal("Nhập điểm xuất phát hoặc điểm đến để xem trước", false);
                return;
            }
            
            if(statusSpan) statusSpan.style.display = 'none';
            iframe.style.opacity = 0;

            let mapUrl = '';

            if (origin && dest) {
                let dirflg = 'd';
                if (modeSelect.value === 'walking') dirflg = 'w';
                if (modeSelect.value === 'transit') dirflg = 'r';
                if (modeSelect.value === 'bicycling') dirflg = 'b';
                mapUrl = `https://maps.google.com/maps?f=d&saddr=${encodeURIComponent(origin)}&daddr=${encodeURIComponent(dest)}&dirflg=${dirflg}&hl=vi&ie=UTF8&t=m&z=14&output=embed`;
            } else {
                const query = origin || dest;
                mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&hl=vi&ie=UTF8&t=m&z=14&output=embed`;
            }
            iframe.src = mapUrl;
        };

        if (statusSpan) statusSpan.style.display = 'block';
        iframe.style.opacity = 0;

        iframe.src = `https://maps.google.com/maps?q=Vietnam&hl=vi&ie=UTF8&t=m&z=6&output=embed`;

        if ("geolocation" in navigator) {
            statusSpan.innerText = "Đang lấy vị trí của bạn...";
            navigator.geolocation.getCurrentPosition((position) => {
                currentUserLat = position.coords.latitude;
                currentUserLon = position.coords.longitude;
                statusSpan.innerText = "Đã lấy được vị trí của bạn!";
                originInput.placeholder = "Vị trí hiện tại của bạn";
                iframe.src = `https://maps.google.com/maps?q=${currentUserLat},${currentUserLon}&hl=vi&ie=UTF8&t=m&z=14&output=embed`;
            }, () => {
                statusSpan.innerText = "Không lấy được vị trí. Hãy nhập thủ công.";
                originInput.placeholder = "Nhập điểm xuất phát...";
            }, { enableHighAccuracy: true });
        } else {
            statusSpan.innerText = "Trình duyệt không hỗ trợ GPS.";
        }

        const newPreviewBtn = previewBtn.cloneNode(true);
        previewBtn.parentNode.replaceChild(newPreviewBtn, previewBtn);
        newPreviewBtn.addEventListener('click', updatePreview);

        const newNavBtn = navBtn.cloneNode(true);
        navBtn.parentNode.replaceChild(newNavBtn, navBtn);
        newNavBtn.addEventListener('click', () => {
            const origin = getOrigin();
            const dest = getDestination();

            if (!origin && !dest) {
                showCustomModal("Vui lòng nhập đầy đủ thông tin!", false);
                return;
            }
            if (!origin) {
                showCustomModal("Vui lòng nhập điểm xuất phát!", false);
                return;
            }
            if (!dest) {
                showCustomModal("Vui lòng nhập điểm đến!", false);
                return;
            }

            let mode = modeSelect.value;
            const googleMapsAppUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=${mode}`;
            window.open(googleMapsAppUrl, '_blank');
        });
    });

    closeBtn.addEventListener('click', (e) => { 
        e.stopPropagation(); 
        modal.classList.remove('active'); 
        tourMapModal.classList.remove('active');
    });
    modal.addEventListener('click', (e) => { 
        if (e.target === modal) {
            modal.classList.remove('active');
            tourMapModal.classList.remove('active');
        }
    });
}

function initDragSelectionPrevention() {
    const style = document.createElement('style');
    style.innerHTML = `
        body.drawing {
            -webkit-user-select: none; /* Safari */
            -moz-user-select: none; /* Firefox */
            -ms-user-select: none; /* IE/Edge */
            user-select: none; /* Standard */
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('mousedown', (e) => {
        document.body.classList.add('drawing');
    });

    window.addEventListener('mouseup', () => {
        document.body.classList.remove('drawing');
    });
}

let countdownInterval = null;
let countdownTotalSeconds = 0;
let countdownRemaining = 0;
let isTimerRunning = false;
let isTimerAlerting = false;
let originalMusicVolume = null;
const DUCK_VOLUME = 0.20;
let timerAlarmAudio = null;

function initCountdownTimer() {
    const elTimerDisplayBtn = document.createElement('div');
    elTimerDisplayBtn.id = 'timer-btn';
    elTimerDisplayBtn.innerHTML = '00:00:00';
    elTimerDisplayBtn.style.position = 'fixed';
    elTimerDisplayBtn.style.top = '380px';
    elTimerDisplayBtn.style.bottom = 'auto';
    elTimerDisplayBtn.style.right = '30px';
    elTimerDisplayBtn.style.zIndex = '10005';
    document.body.appendChild(elTimerDisplayBtn);
    
    const timerHoverText = document.createElement('div');
    timerHoverText.id = 'timer-hover-text';
    timerHoverText.innerText = 'BỘ ĐẾM NGƯỢC';
    timerHoverText.style.position = 'fixed';
    timerHoverText.style.top = '391px';
    timerHoverText.style.bottom = 'auto';
    timerHoverText.style.right = '175px';
    timerHoverText.style.zIndex = '10005';
    timerHoverText.style.color = '#d45b79';
    timerHoverText.style.padding = '6px 14px';
    timerHoverText.style.borderRadius = '15px';
    timerHoverText.style.fontSize = '15px';
    timerHoverText.style.fontWeight = 'bold';
    timerHoverText.style.letterSpacing = '1px';
    timerHoverText.style.whiteSpace = 'nowrap';
    timerHoverText.style.opacity = '0';
    timerHoverText.style.transform = 'translateX(20px)';
    timerHoverText.style.transition = 'all 0.2s ease';
    timerHoverText.style.pointerEvents = 'none';
    document.body.appendChild(timerHoverText);

    const timerStopHint = document.createElement('div');
    timerStopHint.id = 'timer-stop-hint';
    timerStopHint.innerText = 'Nhấn để dừng';
    timerStopHint.style.position = 'fixed';
    timerStopHint.style.top = '450px';
    timerStopHint.style.bottom = 'auto';
    timerStopHint.style.right = '55px';
    timerStopHint.style.zIndex = '10005';
    document.body.appendChild(timerStopHint);

    const timerModal = document.createElement('div');
    timerModal.id = 'timer-modal';

    const style = document.createElement('style');
    style.innerHTML = `
        #timer-stop-hint {
            color: #ff3366;
            font-size: 13px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 1px;
            text-shadow: 0 0 8px rgba(255, 51, 102, 0.6);
            pointer-events: none;
            text-align: center;
            width: 90px;
            display: none;
        }
        #timer-stop-hint.active {
            display: block !important;
            animation: bounceAlert 0.6s infinite alternate ease-in-out;
        }
        @keyframes bounceAlert {
            from { transform: translateY(0); opacity: 0.7; }
            to { transform: translateY(6px); opacity: 1; text-shadow: 0 0 15px #ff3366; }
        }
    `;
    document.head.appendChild(style);

    timerModal.innerHTML = `
        <div id="timer-close">✖</div>
        <h3>HẸN GIỜ</h3>
        <div class="timer-inputs">
            <div class="timer-input-group">
                <label>Giờ</label>
                <input type="number" id="timer-hours" min="0" max="99" value="0">
            </div>
            <span class="timer-separator">:</span>
            <div class="timer-input-group">
                <label>Phút</label>
                <input type="number" id="timer-minutes" min="0" max="59" value="0">
            </div>
            <span class="timer-separator">:</span>
            <div class="timer-input-group">
                <label>Giây</label>
                <input type="number" id="timer-seconds" min="0" max="59" value="0">
            </div>
        </div>
        <div class="timer-buttons">
            <button class="timer-btn secondary" id="timer-cancel">Hủy</button>
            <button class="timer-btn primary" id="timer-start">Bắt đầu</button>
        </div>
    `;

    document.body.appendChild(timerModal);

    elTimerDisplayBtn.addEventListener('mouseenter', () => {
        timerHoverText.style.opacity = '1';
        timerHoverText.style.transform = 'translateX(0)';
    });

    elTimerDisplayBtn.addEventListener('mouseleave', () => {
        timerHoverText.style.opacity = '0';
        timerHoverText.style.transform = 'translateX(20px)';
    });

    function toggleTimer() {
        if (isTimerAlerting) {
            stopAlarm();
        } else if (isTimerRunning) {
            cancelTimer();
        } else {
            showTimerModal();
        }
    }

    function showTimerModal() {
        closeAllModals('#timer-modal');
        timerModal.classList.add('active');
        document.getElementById('timer-hours').value = '0';
        document.getElementById('timer-minutes').value = '0';
        document.getElementById('timer-seconds').value = '0';
    }

    function hideTimerModal() {
        timerModal.classList.remove('active');
    }

    function startTimer() {
        const hours = parseInt(document.getElementById('timer-hours').value) || 0;
        const minutes = parseInt(document.getElementById('timer-minutes').value) || 0;
        const seconds = parseInt(document.getElementById('timer-seconds').value) || 0;

        countdownTotalSeconds = hours * 3600 + minutes * 60 + seconds;

        if (countdownTotalSeconds <= 0) {
            showCustomModal('Vui lòng nhập thời gian hợp lệ!', false);
            return;
        }

        countdownRemaining = countdownTotalSeconds;
        isTimerRunning = true;
        hideTimerModal();
        updateTimerDisplay();
        startCountdown();
    }

    function startCountdown() {
        if (countdownInterval) clearInterval(countdownInterval);

        countdownInterval = setInterval(() => {
            countdownRemaining--;

            if (countdownRemaining <= 0) {
                countdownRemaining = 0;
                updateTimerDisplay();
                stopCountdown();
                triggerAlarm();
            } else {
                updateTimerDisplay();
            }
        }, 1000);
    }

    function stopCountdown() {
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }
        isTimerRunning = false;
    }

    function cancelTimer() {
        stopCountdown();
        stopAlarm();
        countdownRemaining = 0;
        updateTimerDisplay();
    }

    function updateTimerDisplay() {
        const hours = Math.floor(countdownRemaining / 3600);
        const minutes = Math.floor((countdownRemaining % 3600) / 60);
        const seconds = countdownRemaining % 60;

        const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        elTimerDisplayBtn.innerHTML = `${timeStr}`;
    }

    function triggerAlarm() {
        isTimerAlerting = true;
        elTimerDisplayBtn.classList.add('alert');
        timerHoverText.style.opacity = '0';

        if (audio && !audio.paused) {
            if (audio.volume > DUCK_VOLUME) {
                originalMusicVolume = audio.volume;
                clearInterval(alarmFadeInterval);
                const fadeStep = originalMusicVolume / 20;
                let currentVol = originalMusicVolume;
                alarmFadeInterval = setInterval(() => {
                    currentVol -= fadeStep;
                    if (currentVol <= DUCK_VOLUME) {
                        audio.volume = DUCK_VOLUME;
                        clearInterval(alarmFadeInterval);
                    } else {
                        audio.volume = currentVol;
                    }
                }, 25);
            } else {
                originalMusicVolume = null;
            }
        }

        if (!timerAlarmAudio) {
            timerAlarmAudio = new Audio();
            timerAlarmAudio.loop = true;
        }
        
        if (timerStopHint) timerStopHint.classList.add('active');
        const alarmSrc = 'music/SPECIAL/Alarm.mp3';
        timerAlarmAudio.src = alarmSrc;
        timerAlarmAudio.volume = 1.0;
        timerAlarmAudio.play().catch(err => console.log("Lỗi phát báo thức:", err));
    }

    function stopAlarm() {
        isTimerAlerting = false;
        elTimerDisplayBtn.classList.remove('alert');

        if (timerAlarmAudio && !timerAlarmAudio.paused) {
            timerAlarmAudio.pause();
            timerAlarmAudio.currentTime = 0;
        }

        if (originalMusicVolume !== null && audio && !audio.paused) {
            clearInterval(alarmFadeInterval);
            clearInterval(fadeInterval);

            if (volumeBar) {
                volumeBar.value = originalMusicVolume * 100;
            }
            const fadeStep = (originalMusicVolume - DUCK_VOLUME) / 20;
            let currentVol = DUCK_VOLUME;
            alarmFadeInterval = setInterval(() => {
                currentVol += fadeStep;
                if (currentVol >= originalMusicVolume) {
                    audio.volume = originalMusicVolume;
                    clearInterval(alarmFadeInterval);
                    originalMusicVolume = null; 
                } else {
                    audio.volume = currentVol;
                }
            }, 25);
        } else {
            originalMusicVolume = null;
        }

        if (timerStopHint) timerStopHint.classList.remove('active');
    }

    elTimerDisplayBtn.addEventListener('click', toggleTimer);

    document.getElementById('timer-start').addEventListener('click', startTimer);
    document.getElementById('timer-cancel').addEventListener('click', hideTimerModal);
    document.getElementById('timer-close').addEventListener('click', hideTimerModal);

    timerModal.addEventListener('click', (e) => {
        if (e.target === timerModal) hideTimerModal();
    });
}

async function initCamera() {
    if (!supabaseClient) {
        console.error("Supabase chưa được khởi tạo. Chức năng Camera sẽ không hoạt động.");
        const cameraBtn = document.getElementById('camera-btn');
        if (cameraBtn) cameraBtn.style.display = 'none';
        return;
    }

    try {
        const { error: healthCheckError } = await supabaseClient.storage.from('gallery').list('', { limit: 1 });
        if (healthCheckError) {
            throw new Error(`Kết nối thư viện thất bại: ${healthCheckError.message}`);
        }
    } catch (error) {
        console.error("Lỗi khởi tạo Camera:", error.message);
        const cameraBtn = document.getElementById('camera-btn');
        if (cameraBtn) cameraBtn.style.display = 'none';
        return;
    }

    async function addPhotoToDb(blob, caption) {
        try {
            const fileName = `capture_${Date.now()}.jpg`;
            
            const { error: uploadError } = await supabaseClient.storage
                .from('gallery')
                .upload(fileName, blob, {
                    cacheControl: '3600',
                    upsert: false
                });
            if (uploadError) throw uploadError;

            const { data: urlData } = supabaseClient.storage
                .from('gallery')
                .getPublicUrl(fileName);

            const { error: insertError } = await supabaseClient
                .from('captures')
                .insert({ image_url: urlData.publicUrl, caption: caption });
            if (insertError) throw insertError;

        } catch (error) {
            console.error("Lỗi Supabase khi thêm ảnh:", error);
            throw error;
        }
    }

    async function getPhotosFromDb() {
        const { data, error } = await supabaseClient
            .from('captures')
            .select('*')
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    }

    async function deletePhotoFromDb(id, imageUrl) {
        const { error: dbError } = await supabaseClient.from('captures').delete().eq('id', id);
        if (dbError) throw dbError;

        const fileName = imageUrl.split('/').pop();
        const { error: storageError } = await supabaseClient.storage.from('gallery').remove([fileName]);
        if (storageError) console.error("Lỗi xóa ảnh khỏi Storage:", storageError);
    }

    async function updateGalleryButtonThumbnail() {
        const galleryBtn = document.getElementById('camera-gallery-btn');
        if (!galleryBtn) return;

        try {
            const photos = await getPhotosFromDb();

            if (photos.length > 0) {
                const latestPhoto = photos[0];
                galleryBtn.style.backgroundImage = `url(${latestPhoto.image_url})`;
                galleryBtn.innerHTML = '';
            } else {
                galleryBtn.style.backgroundImage = 'none';
                galleryBtn.innerHTML = '🖼️';
            }
        } catch (error) {
            console.error("Lỗi cập nhật thumbnail cho nút gallery:", error);
            galleryBtn.style.backgroundImage = 'none';
            galleryBtn.innerHTML = '🖼️';
        }
    }
    const style = document.createElement('style');
    style.innerHTML = `
        #camera-btn {
            position: fixed;
            top: 240px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1000;
            font-size: 26px;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        #camera-btn:hover {
            background: #d45b79;
            border-color: #d45b79;
            transform: scale(1.1);
        }
        #camera-hover-text {
            position: fixed;
            top: 251px;
            right: 90px;
            color: #d45b79;
            padding: 6px 14px;
            border-radius: 15px;
            font-size: 15px;
            font-weight: bold;
            letter-spacing: 1px;
            white-space: nowrap;
            opacity: 0;
            transform: translateX(30px);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            pointer-events: none;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
            z-index: 999;
        }
        #camera-btn:hover + #camera-hover-text {
            opacity: 1;
            transform: translateX(0);
        }
        #camera-modal {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 999999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s;
            backdrop-filter: blur(10px);
        }
        #camera-modal.active {
            opacity: 1;
            pointer-events: auto;
        }
        #camera-screen-flash-overlay {
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: #fff;
            z-index: 1; /* Behind viewfinder and controls */
            display: none;
        }
        #camera-screen-flash-overlay.active {
            display: block;
        }
        #camera-viewfinder {
            position: relative;
            width: 90vw;
            max-width: 800px;
            aspect-ratio: 4 / 3;
            background: #000;
            border-radius: 15px;
            overflow: hidden;
            border: 3px solid #d45b79;
            box-shadow: 0 0 20px rgba(212, 91, 121, 0.7), 0 10px 30px rgba(0,0,0,0.5);
            z-index: 2;
            transform: scale(0.9);
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        #camera-flip-btn {
            position: absolute;
            top: 20px;
            left: 20px;
            width: 40px;
            height: 40px;
            background: rgba(0,0,0,0.5);
            color: #fff;
            border-radius: 50%;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
            transition: all 0.3s;
            z-index: 10;
        }
        #camera-flip-btn:hover {
            transform: scale(1.3) rotate(360deg);
            background: #d45b79;
        }
        #camera-modal.active #camera-viewfinder {
            transform: scale(1);
        }
        #camera-video {
            width: 100%;
            height: 100%;
            transform: scaleX(-1);
            object-fit: cover;
        }
        #camera-flash {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: #fff;
            opacity: 0;
            pointer-events: none; 
            z-index: 20; /* Above video */
        }
        .camera-controls {
            margin-top: 25px;
            display: flex;
            align-items: center;
            gap: 20px;
            width: 90vw;
            max-width: 800px;
            position: relative;
            z-index: 2;
        }
        #camera-caption-input {
            flex-grow: 1;
            height: 50px;
            padding: 0 20px;
            border-radius: 25px;
            border: 2px solid rgba(255, 255, 255, 0.5);
            background: rgba(0, 0, 0, 0.4);
            color: #fff;
            font-size: 16px;
            outline: none;
            transition: border-color 0.3s;
        }
        #camera-caption-input::placeholder { color: rgba(255, 255, 255, 0.6); }
        #camera-caption-input:focus { border-color: #d45b79; }
        #camera-capture-btn {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background: #fff;
            border: 5px solid #d45b79;
            cursor: pointer;
            transition: transform 0.2s;
            box-shadow: 0 0 20px rgba(212, 91, 121, 0.5);
        }
        #camera-capture-btn:active {
            transform: scale(0.9);
        }
        #camera-close-btn {
            position: absolute;
            top: 20px;
            right: 20px;
            width: 40px;
            height: 40px;
            background: rgba(0,0,0,0.5);
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
            transition: all 0.3s;
            z-index: 10;
        }
        #camera-close-btn:hover {
            transform: scale(1.3);
            background: #d45b79;
        }
        #camera-flash-btn {
            position: absolute;
            top: 70px;
            left: 20px;
            width: 40px;
            height: 40px;
            background: rgba(0,0,0,0.5);
            color: #fff;
            border-radius: 50%;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
            transition: all 0.3s;
            z-index: 10;
        }
        #camera-flash-btn.active { background: #d45b79; }
        #camera-flash-btn:hover { 
            background: #d45b79; 
            transform: scale(1.3); 
        }
        /* --- Camera Gallery Styles --- */
        #camera-gallery-btn {
            width: 65px;
            height: 65px;
            border-radius: 12px;
            background-color: #222;
            background-size: cover;
            background-position: center;
            border: 3px solid #d45b79;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgba(255, 255, 255, 0.7);
            flex-shrink: 0;
            overflow: hidden;
        }
        #camera-gallery-btn:hover {
            transform: scale(1.05);
            border-color: #ff85a1;
        }
        #camera-gallery-modal {
            position: fixed;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            width: 85vw; height: 85vh;
            max-width: 1200px;
            background: rgba(20, 20, 20, 0.95);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 20px;
            z-index: 1000000; /* Above camera modal */
            display: flex; flex-direction: column;
            opacity: 0; pointer-events: none;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 15px 40px rgba(0,0,0,0.6);
            backdrop-filter: blur(15px);
        }
        #camera-gallery-modal.active { opacity: 1; pointer-events: auto; transform: translate(-50%, -50%) scale(1); }
        #camera-gallery-close {
            position: absolute; top: 20px; right: 25px; font-size: 24px; color: #fff; cursor: pointer;
            transition: 0.3s; z-index: 10; width: 30px; height: 30px; display: flex; align-items: center;
            justify-content: center; background: rgba(255, 255, 255, 0.1); border-radius: 50%;
        }
        #camera-gallery-close:hover { background: #d45b79; transform: scale(1.3); }
        .camera-gallery-header { text-align: center; padding: 25px; font-size: 26px; color: #fff; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.1); letter-spacing: 1px; }
        .camera-gallery-content {
            flex: 1; overflow-y: auto; padding: 30px; display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px;
            scrollbar-width: thin; scrollbar-color: #d45b79 rgba(0,0,0,0.2);
        }
        .camera-gallery-content::-webkit-scrollbar { width: 8px; }
        .camera-gallery-content::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 10px; }
        .camera-gallery-content::-webkit-scrollbar-thumb { background: #d45b79; border-radius: 10px; }
        .camera-gallery-item {
            position: relative; aspect-ratio: 1; border-radius: 8px; overflow: hidden;
            background: #eca4b6; box-shadow: 0 6px 15px rgba(0,0,0,0.3); transition: transform 0.3s;
        }
        .camera-gallery-item:hover { transform: translateY(-5px); z-index: 2; }
        .camera-gallery-item img { width: 100%; height: 100%; object-fit: cover; cursor: pointer; }
        .camera-gallery-caption {
            position: absolute; bottom: 0; left: 0; right: 0; padding: 20px 10px 10px;
            background: linear-gradient(transparent, rgba(0,0,0,0.8)); color: #fff; font-size: 14px;
            text-align: center; pointer-events: none;
        }
        .camera-gallery-actions {
            position: absolute;
            top: 8px;
            right: 8px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            opacity: 0;
            transition: opacity 0.3s;
            z-index: 5;
        }
        .camera-gallery-item:hover .camera-gallery-actions {
            opacity: 1;
        }
        .camera-gallery-delete-btn, .camera-gallery-download-btn {
            width: 40px;
            height: 40px;
            background: rgba(0,0,0,0.6);
            color: #fff;
            border: none;
            border-radius: 50%;
            font-size: 19px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            text-decoration: none;
        }
        .camera-gallery-delete-btn:hover { background: #c70f3d; transform: scale(1.2); }
        .camera-gallery-download-btn:hover { background: #df758f; transform: scale(1.2); }
        .camera-gallery-empty {
            grid-column: 1 / -1; text-align: center; color: #888;
            font-size: 18px; margin-top: 50px;
        }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('div');
    btn.id = 'camera-btn';
    btn.innerHTML = '📷';
    document.body.appendChild(btn);

    const hoverText = document.createElement('div');
    hoverText.id = 'camera-hover-text';
    hoverText.innerText = 'CAMERA';
    document.body.appendChild(hoverText);

    const modal = document.createElement('div');
    modal.id = 'camera-modal';
    modal.innerHTML = `
        <div id="camera-screen-flash-overlay"></div>
        <div id="camera-viewfinder">
            <video id="camera-video" autoplay playsinline></video>
            <div id="camera-flash"></div>
            <div id="camera-flip-btn">⟳</div>
            <div id="camera-flash-btn">☀︎</div>
            <div id="camera-close-btn">✖</div>
        </div>
        <div class="camera-controls">
            <button id="camera-gallery-btn">🖼️</button>
            <input type="text" id="camera-caption-input" placeholder="Thêm chú thích...">
            <button id="camera-capture-btn"></button>
        </div>
    `;
    document.body.appendChild(modal);

    const galleryModal = document.createElement('div');
    galleryModal.id = 'camera-gallery-modal';
    galleryModal.innerHTML = `
        <div id="camera-gallery-close">✖</div>
        <div class="camera-gallery-header">THƯ VIỆN ẢNH CHỤP</div>
        <div class="camera-gallery-content"></div>
    `;
    document.body.appendChild(galleryModal);

    const video = document.getElementById('camera-video');
    const captureBtn = document.getElementById('camera-capture-btn');
    const closeBtn = document.getElementById('camera-close-btn');
    const flipBtn = document.getElementById('camera-flip-btn');
    const flashBtn = document.getElementById('camera-flash-btn');
    const flash = document.getElementById('camera-flash');

    const galleryBtn = document.getElementById('camera-gallery-btn');
    const galleryCloseBtn = document.getElementById('camera-gallery-close');
    const galleryContent = galleryModal.querySelector('.camera-gallery-content');

    const lightbox = document.getElementById('album-lightbox');
    const lbImg = document.getElementById('album-lightbox-img');
    const lbCaption = document.getElementById('album-lightbox-caption');

    let stream = null;
    let currentFacingMode = 'environment';
    let isFlashOn = false;

    updateGalleryButtonThumbnail();

    async function applyFlashSettings(forceOff = false) {
        const screenFlashOverlay = document.getElementById('camera-screen-flash-overlay');

        if (forceOff) {
            isFlashOn = false;
        }

        if (!stream) {
            flashBtn.style.display = 'none';
            return;
        }

        const track = stream.getVideoTracks()[0];
        if (!track) {
            flashBtn.style.display = 'none';
            return;
        }

        const capabilities = track.getCapabilities();

        if (currentFacingMode === 'environment') {
            if (capabilities.torch) {
                flashBtn.style.display = 'flex';
                try {
                    await track.applyConstraints({ advanced: [{ torch: isFlashOn }] });
                } catch (err) {
                    console.error('Không thể áp dụng chế độ flash:', err);
                    isFlashOn = false;
                }
            } else {
                flashBtn.style.display = 'none';
                isFlashOn = false;
            }
            if (screenFlashOverlay) screenFlashOverlay.classList.remove('active');
        } else {
            flashBtn.style.display = 'flex';
            if (screenFlashOverlay) {
                isFlashOn ? screenFlashOverlay.classList.add('active') : screenFlashOverlay.classList.remove('active');
            }
        }

        isFlashOn ? flashBtn.classList.add('active') : flashBtn.classList.remove('active');
    }

    async function startCameraStream(facingMode) {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }

        const constraints = { video: { facingMode: facingMode } };
        try {
            stream = await navigator.mediaDevices.getUserMedia(constraints);
            video.srcObject = stream;

            if (facingMode === 'user') {
                video.style.transform = 'scaleX(-1)';
            } else {
                video.style.transform = 'scaleX(1)';
            }

            currentFacingMode = facingMode;

            const devices = await navigator.mediaDevices.enumerateDevices();
            const videoInputs = devices.filter(device => device.kind === 'videoinput');
            flipBtn.style.display = videoInputs.length > 1 ? 'flex' : 'none';

            await applyFlashSettings();
        } catch (err) {
            console.error(`Lỗi khi mở camera ${facingMode}:`, err);
            if (facingMode === 'environment') {
                console.log("Không tìm thấy camera sau, thử camera trước.");
                await startCameraStream('user');
            } else {
                showCustomModal("Không thể mở camera. Có thể thiết bị không hỗ trợ hoặc camera đang được sử dụng.", false);
                closeCamera();
            }
        }
    }

    async function openCamera() {
        closeAllModals('#camera-modal');
        modal.classList.add('active');
        document.getElementById('camera-caption-input').value = '';
        document.getElementById('camera-caption-input').focus();
        await startCameraStream('environment');
    }

    function closeCamera() {
        applyFlashSettings(true);
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
        video.srcObject = null;
        modal.classList.remove('active');
        if (flipBtn) flipBtn.style.display = 'none';
    }

    async function flipCamera() {
        const newFacingMode = (currentFacingMode === 'environment') ? 'user' : 'environment';
        await startCameraStream(newFacingMode);
    }

    async function renderCameraGallery() {
        const photos = await getPhotosFromDb();
        galleryContent.innerHTML = '';

        if (photos.length === 0) {
            galleryContent.innerHTML = '<div class="camera-gallery-empty">Chưa có ảnh nào được chụp.</div>';
            return;
        }

        photos.forEach(photo => {
            const item = document.createElement('div');
            item.className = 'camera-gallery-item';
            
            let timestamp = '';
            if (photo.created_at) {
                try {
                    const d = new Date(photo.created_at);
                    const day = String(d.getDate()).padStart(2, '0');
                    const month = String(d.getMonth() + 1).padStart(2, '0');
                    const year = d.getFullYear();
                    const hours = String(d.getHours()).padStart(2, '0');
                    const minutes = String(d.getMinutes()).padStart(2, '0');
                    timestamp = `${day}/${month}/${year} ${hours}:${minutes}`;
                } catch (e) {
                    console.error("Invalid date format for photo:", photo);
                }
            }

            item.innerHTML = `
                ${timestamp ? `<div class="camera-gallery-timestamp" style="text-align: center;">${timestamp}</div>` : ''}
                <img src="${photo.image_url}" alt="${photo.caption || 'Ảnh đã chụp'}">
                <div class="camera-gallery-caption">${photo.caption || ''}</div>
                <div class="camera-gallery-actions">
                    <button class="camera-gallery-delete-btn" >✖</button>
                    <a href="#" class="camera-gallery-download-btn" >⤵︎</a>
                </div>
            `;

            item.querySelector('img').addEventListener('click', () => {
                lbImg.src = photo.image_url;
                lbCaption.innerText = photo.caption || '';
                lightbox.classList.add('active');
            });

            const deleteBtn = item.querySelector('.camera-gallery-delete-btn');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showCustomModal("Xóa ảnh vĩnh viễn?", 'confirm', async (confirmed) => {
                    if (confirmed) {
                        try {
                            await deletePhotoFromDb(photo.id, photo.image_url);
                            await updateGalleryButtonThumbnail();
                            await renderCameraGallery();
                        } catch (error) {
                            showCustomModal("Xóa ảnh thất bại.", false);
                        }
                    }
                });
            });

            const downloadBtn = item.querySelector('.camera-gallery-download-btn');
            downloadBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                downloadImage(photo.image_url, `heart_capture_${photo.id}.jpg`);
            });

            galleryContent.appendChild(item);
        });
    }

    async function captureAndProcess() {
    if (captureBtn.disabled) return;
    captureBtn.disabled = true;

    flash.style.transition = 'opacity 0.1s';
    flash.style.opacity = 1;
    setTimeout(() => {
        flash.style.transition = 'opacity 0.4s';
        flash.style.opacity = 0;
    }, 100);

    const captureAndProcessBlob = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');

        if (currentFacingMode === 'user') {
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(async (blob) => {
            const captionInput = document.getElementById('camera-caption-input');
            const userCaption = capitalizeFirstLetter(captionInput.value.trim());

            try {
                await addPhotoToDb(blob, userCaption);
                showCustomModal("Đã lưu và chia sẻ ảnh!", false);
                updateGalleryButtonThumbnail();
            } catch (dbError) {
                console.error("Lỗi lưu ảnh vào DB:", dbError);
                showCustomModal("Lưu ảnh chia sẻ thất bại.", false);
            }

            try {
                const botConfig = appConfig.telegram_bot;
                if (!botConfig || !botConfig.token || !botConfig.chat_id) throw new Error("Cấu hình bot Telegram không hợp lệ.");
                const botToken = botConfig.token;
                const chatId = botConfig.chat_id;

                const timestamp = new Date().toLocaleString('vi-VN');
                const coords = await getVisitorLocation(7000);
                    
                let locationString = "- Vị trí: Không chia sẻ hoặc bị từ chối";
                if (coords) {
                    locationString = `- Vị trí: <a href="https://www.google.com/maps?q=${coords.lat},${coords.lon}">Xem trên bản đồ</a>`;
                }

                const finalCaption = userCaption ? `${userCaption}\n\n${locationString}\n\n[${timestamp}]` : `${locationString}\n\n[${timestamp}]`;

                const formData = new FormData();
                formData.append('chat_id', chatId);
                formData.append('photo', blob, `capture_${Date.now()}.jpg`);
                formData.append('caption', finalCaption);
                formData.append('parse_mode', 'HTML');

                const url = `https://api.telegram.org/bot${botToken}/sendPhoto`;
                const response = await fetch(url, { method: 'POST', body: formData });
                const result = await response.json();

                if (result.ok) {
                    console.log("Đã gửi ảnh qua Telegram thành công!");
                    captionInput.value = '';
                } else {
                    throw new Error(result.description || "Gửi ảnh thất bại.");
                }
            } catch (error) {
                console.error("Lỗi gửi ảnh qua Telegram:", error);
                showCustomModal(`Gửi ảnh thất bại: ${error.message}`, false);
            } finally {
                captureBtn.disabled = false;
            }
        }, 'image/jpeg', 0.9);
    };

    captureAndProcessBlob();
    }

    btn.addEventListener('click', openCamera);
    closeBtn.addEventListener('click', closeCamera);
    flipBtn.addEventListener('click', flipCamera);
    captureBtn.addEventListener('click', captureAndProcess);

    flashBtn.addEventListener('click', async () => {
        isFlashOn = !isFlashOn;
        await applyFlashSettings();
    });

    galleryBtn.addEventListener('click', async () => {
        await renderCameraGallery();
        galleryModal.classList.add('active');
    });

    galleryCloseBtn.addEventListener('click', () => {
        galleryModal.classList.remove('active');
    });

}

async function downloadImage(imageUrl, fileName) {
    try {
        const response = await fetch(imageUrl);
        if (!response.ok) {
            throw new Error(`Lỗi HTTP: ${response.status}`);
        }
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
    } catch (error) {
        console.error('Lỗi tải ảnh:', error);
        window.open(imageUrl, '_blank');
    }
}

let weatherApiKey = null;

async function getApiKey() {
    if (weatherApiKey) return weatherApiKey;
    weatherApiKey = appConfig.weather_api_key;
    if (!weatherApiKey) {
        console.error("Không tìm thấy 'weather_api_key' trong cấu hình.");
        return null;
    }
    return weatherApiKey;
}

function initWeather() {
    const style = document.createElement('style');
    style.innerHTML = `
        #weather-btn {
            position: fixed;
            top: 310px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1000;
            font-size: 26px;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        #weather-btn:hover {
            transform: scale(1.1) !important;
        }
        #weather-hover-text {
            position: fixed;
            top: 321px;
            right: 90px;
            color: #d45b79;
            padding: 6px 14px;
            border-radius: 15px;
            font-size: 15px;
            font-weight: bold;
            letter-spacing: 1px;
            white-space: nowrap;
            opacity: 0;
            transform: translateX(30px);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            pointer-events: none;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
            z-index: 999;
        }
        #weather-btn:hover + #weather-hover-text {
            opacity: 1;
            transform: translateX(0);
        }
        #weather-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            background: rgba(20, 20, 20, 0.95);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 20px;
            z-index: 999999;
            padding: 30px;
            min-width: 320px;
            opacity: 0;
            pointer-events: none;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 15px 40px rgba(0,0,0,0.6);
            backdrop-filter: blur(15px);
        }
        #weather-modal.active {
            opacity: 1;
            pointer-events: auto;
            transform: translate(-50%, -50%) scale(1);
        }
        #weather-close {
            position: absolute;
            top: 15px;
            right: 20px;
            color: #fff;
            font-size: 24px;
            cursor: pointer;
            transition: 0.3s;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
        }
        #weather-close:hover {
            background: #d45b79;
            transform: scale(1.2);
        }
        .weather-header {
            text-align: center;
            padding: 20px;
            font-size: 22px;
            color: #fff;
            font-weight: bold;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            letter-spacing: 1px;
            margin-bottom: 20px;
        }
        .weather-content {
            text-align: center;
            padding: 20px;
        }
        .weather-main-icon {
            font-size: 80px;
            margin-bottom: 20px;
            line-height: 1;
        }
        .weather-temp-large {
            font-size: 48px;
            font-weight: bold;
            color: #fff;
            font-family: 'Courier New', Courier, monospace;
            margin-bottom: 10px;
            text-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
        }
        .weather-description {
            font-size: 18px;
            color: #ffffff;
            text-transform: capitalize;
            margin-bottom: 20px;
        }
        .weather-details {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
            margin-top: 20px;
        }
        .weather-detail-item {
            background: rgba(5, 5, 5, 0.4);
            padding: 12px 20px;
            border-radius: 10px;
            min-width: 120px;
        }
        .weather-detail-label {
            font-size: 12px;
            color: #ffffff;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 5px;
        }
        .weather-detail-value {
            font-size: 18px;
            color: #fff;
            font-weight: bold;
            font-family: 'Courier New', Courier, monospace;
        }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('div');
    btn.id = 'weather-btn';
    btn.innerHTML = '🌡️';
    document.body.appendChild(btn);

    const hoverText = document.createElement('div');
    hoverText.id = 'weather-hover-text';
    hoverText.innerText = 'THỜI TIẾT';
    document.body.appendChild(hoverText);

    const modal = document.createElement('div');
    modal.id = 'weather-modal';

    const closeBtn = document.createElement('div');
    closeBtn.id = 'weather-close';
    closeBtn.innerHTML = '✖';

    const header = document.createElement('div');
    header.className = 'weather-header';
    header.innerText = 'THỜI TIẾT';

    const content = document.createElement('div');
    content.className = 'weather-content';

    const mainIcon = document.createElement('div');
    mainIcon.className = 'weather-main-icon';
    mainIcon.textContent = '🌡️';

    const tempLarge = document.createElement('div');
    tempLarge.className = 'weather-temp-large';
    tempLarge.textContent = '--°C';

    const description = document.createElement('div');
    description.className = 'weather-description';
    description.textContent = 'Đang tải...';

    const details = document.createElement('div');
    details.className = 'weather-details';

    const detailItems = [
        { label: 'Cảm giác', value: '--°C', id: 'weather-feels' },
        { label: 'Chỉ số UV', value: '--', id: 'weather-uv-index' },
    ];

    detailItems.forEach(item => {
        const detailDiv = document.createElement('div');
        detailDiv.className = 'weather-detail-item';
        detailDiv.innerHTML = `
            <div class="weather-detail-label">${item.label}</div>
            <div class="weather-detail-value" id="${item.id}">${item.value}</div>
        `;
        details.appendChild(detailDiv);
    });

    content.appendChild(mainIcon);
    content.appendChild(tempLarge);
    content.appendChild(description);
    content.appendChild(details);

    modal.appendChild(closeBtn);
    modal.appendChild(header);
    modal.appendChild(content);
    document.body.appendChild(modal);

    btn.addEventListener('mouseenter', () => {
        const currentColor = btn.style.borderColor || 'rgba(255, 255, 255, 0.3)';
        btn.style.background = currentColor;
        btn.style.borderColor = currentColor;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.background = 'rgba(0, 0, 0, 0.4)';
        btn.style.borderColor = btn.dataset.tempColor || 'rgba(255, 255, 255, 0.3)';
    });

    function updateWeatherData() {
        description.textContent = 'Đang cập nhật...';
        tempLarge.textContent = '--°C';
        tempLarge.style.color = '#fff';
        document.getElementById('weather-feels').textContent = '--°C';
        document.getElementById('weather-feels').style.color = '#fff';
        document.getElementById('weather-uv-index').textContent = '--';
        document.getElementById('weather-uv-index').style.color = '#fff';

        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => fetchWeather(position.coords.latitude, position.coords.longitude),
                () => fetchWeather(),
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            );
        } else {
            fetchWeather();
        }
    }

    function getWeatherIcon(weatherMain, weatherIconCode) {
        const iconMap = {
            'Clear': '☀️',
            'Clouds': '☁️',
            'Rain': '🌧️',
            'Drizzle': '🌦️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Mist': '🌫️',
            'Fog': '🌫️',
            'Haze': '🌫️',
            'Dust': '🌫️',
            'Sand': '🌫️',
            'Ash': '🌫️',
            'Squall': '💨',
            'Tornado': '🌪️'
        };

        if (iconMap[weatherMain]) return iconMap[weatherMain];

        if (weatherIconCode) {
            const code = parseInt(weatherIconCode.substring(0, 2));
            if (code === 1) return '☀️';
            if (code === 2) return '⛅';
            if (code === 3) return '☁️';
            if (code === 4) return '☁️';
            if (code >= 9 && code <= 10) return '🌧️';
            if (code === 11) return '⛈️';
            if (code === 13) return '❄️';
            if (code === 50) return '🌫️';
        }

        return '🌡️';
    }

    function getTempColor(temp) {
        if (temp >= 35) return '#ff3333';
        if (temp >= 30) return '#ff6633';
        if (temp >= 25) return '#ff9933';
        if (temp >= 20) return '#ffcc33';
        if (temp >= 15) return '#ffff33';
        if (temp >= 10) return '#99ff33';
        if (temp >= 5) return '#33ccff';
        if (temp >= 0) return '#3399ff';
        if (temp >= -5) return '#3366ff';
        return '#3333ff';
    }

    function getUvColor(uv) {
        if (uv >= 11) return '#9933ff';
        if (uv >= 8) return '#ff3333';
        if (uv >= 6) return '#ff9933';
        if (uv >= 3) return '#ffcc33';
        if (uv >= 0) return '#99ff33';
        return '#ffffff';
    }

    function normalizeCityName(name) {
        const cityMap = {
            "an giang": "An Giang",
            "bac giang": "Bắc Giang",
            "bac kan": "Bắc Kạn",
            "bac lieu": "Bạc Liêu",
            "bac ninh": "Bắc Ninh",
            "ben tre": "Bến Tre",
            "binh dinh": "Bình Định",
            "binh duong": "Bình Dương",
            "binh phuoc": "Bình Phước",
            "binh thuan": "Bình Thuận",
            "ca mau": "Cà Mau",
            "can tho": "Cần Thơ",
            "cao bang": "Cao Bằng",
            "da nang": "Đà Nẵng",
            "dak lak": "Đắk Lắk",
            "dak nong": "Đắk Nông",
            "dien bien": "Điện Biên",
            "dong nai": "Đồng Nai",
            "dong thap": "Đồng Tháp",
            "gia lai": "Gia Lai",
            "ha giang": "Hà Giang",
            "ha nam": "Hà Nam",
            "ha noi": "Hà Nội",
            "ha tinh": "Hà Tĩnh",
            "hai duong": "Hải Dương",
            "hai phong": "Hải Phòng",
            "hau giang": "Hậu Giang",
            "ho chi minh city": "TP. Hồ Chí Minh",
            "hoa binh": "Hòa Bình",
            "hung yen": "Hưng Yên",
            "khanh hoa": "Khánh Hòa",
            "kien giang": "Kiên Giang",
            "kon tum": "Kon Tum",
            "lai chau": "Lai Châu",
            "lam dong": "Lâm Đồng",
            "lang son": "Lạng Sơn",
            "lao cai": "Lào Cai",
            "long an": "Long An",
            "nam dinh": "Nam Định",
            "nghe an": "Nghệ An",
            "ninh binh": "Ninh Bình",
            "ninh thuan": "Ninh Thuận",
            "phu tho": "Phú Thọ",
            "phu yen": "Phú Yên",
            "quang binh": "Quảng Bình",
            "quang nam": "Quảng Nam",
            "quang ngai": "Quảng Ngãi",
            "quang ninh": "Quảng Ninh",
            "quang tri": "Quảng Trị",
            "soc trang": "Sóc Trăng",
            "son la": "Sơn La",
            "tay ninh": "Tây Ninh",
            "thai binh": "Thái Bình",
            "thai nguyen": "Thái Nguyên",
            "thanh hoa": "Thanh Hóa",
            "thua thien hue": "Thừa Thiên Huế",
            "tien giang": "Tiền Giang",
            "tra vinh": "Trà Vinh",
            "tuyen quang": "Tuyên Quang",
            "vinh long": "Vĩnh Long",
            "vinh phuc": "Vĩnh Phúc",
            "vung tau": "Vũng Tàu",
            "yen bai": "Yên Bái"
        };
        const lowerCaseName = name.toLowerCase();
        return cityMap[lowerCaseName] || name;
    }

    async function fetchWeather(lat, lon) {
        const apiKey = await getApiKey();
        if (!apiKey) {
            description.textContent = 'Lỗi: Không thể lấy API key.';
            return;
        }

        const WEATHER_CITY = "Ho Chi Minh City";
        let weatherUrl;
        let uvUrl;

        if (lat && lon) {
            weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=vi`;
            uvUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,daily,alerts&appid=${apiKey}`;
        } else {
            weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(WEATHER_CITY)}&appid=${apiKey}&units=metric&lang=vi`;
        }

        try {
            const weatherResponse = await fetch(weatherUrl);
            if (!weatherResponse.ok) {
                const errorData = await weatherResponse.json();
                throw new Error(`Lỗi API: ${errorData.message}`);
            }
            const data = await weatherResponse.json();

            const rawLocationName = data.name || WEATHER_CITY;
            const locationName = normalizeCityName(rawLocationName);
            const temp = Math.round(data.main.temp);
            const feelsLike = Math.round(data.main.feels_like);
            const weatherMain = data.weather[0]?.main;
            const weatherIconCode = data.weather[0]?.icon;
            const descriptionText = data.weather[0]?.description;

            let uvIndex = '--';
            if (!uvUrl) {
                const cityLat = data.coord.lat;
                const cityLon = data.coord.lon;
                uvUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${cityLat}&lon=${cityLon}&exclude=minutely,hourly,daily,alerts&appid=${apiKey}`;
            }

            try {
                const uvResponse = await fetch(uvUrl);
                if (uvResponse.ok) {
                    const uvData = await uvResponse.json();
                    if (uvData.current && typeof uvData.current.uvi !== 'undefined') {
                        uvIndex = uvData.current.uvi.toFixed(1);
                    }
                }
            } catch (uvError) {
                console.error('Lỗi lấy chỉ số UV:', uvError);
            }

            if (!weatherMain || !weatherIconCode || !descriptionText) {
                throw new Error("Dữ liệu thời tiết trả về không hợp lệ.");
            }

            const icon = getWeatherIcon(weatherMain, weatherIconCode);
            const tempColor = getTempColor(temp);

            if (weatherIconCode.includes('n')) {
                uvIndex = '0.0';
            }

            const uvColor = getUvColor(parseFloat(uvIndex));

            header.innerText = `THỜI TIẾT \n\n <${locationName.toUpperCase()}>`;
            btn.innerHTML = icon;
            btn.style.borderColor = tempColor;
            btn.dataset.tempColor = tempColor;
            btn.style.boxShadow = `0 4px 10px rgba(0,0,0,0.3), 0 0 15px ${tempColor}33`;

            mainIcon.textContent = icon;
            tempLarge.textContent = `${temp}°C`;
            tempLarge.style.color = tempColor;
            description.textContent = descriptionText;

            document.getElementById('weather-feels').textContent = `${feelsLike}°C`;
            document.getElementById('weather-feels').style.color = tempColor;
            document.getElementById('weather-uv-index').textContent = `${uvIndex}`;
            document.getElementById('weather-uv-index').style.color = uvColor;

        } catch (error) {
            console.error('Lỗi lấy thời tiết:', error);
            description.textContent = `Không thể tải thời tiết. ${error.message}`;
        }
    }

    updateWeatherData();

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllModals('#weather-modal');
        modal.classList.add('active');
        updateWeatherData();
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
}

const DEVICE_MODEL_MAP = {
    // Samsung
    'SM-S928B': 'Samsung Galaxy S24 Ultra',
    'SM-S918B': 'Samsung Galaxy S23 Ultra',
    'SM-S908E': 'Samsung Galaxy S22 Ultra',
    'SM-G998B': 'Samsung Galaxy S21 Ultra',
    'SM-A736B': 'Samsung Galaxy A73 5G',
    'SM-A576B' : 'Samsung Galaxy A57 5G',
    'SM-A546E': 'Samsung Galaxy A54',
    'SM-A536E': 'Samsung Galaxy A53 5G',
    'SM-A525F': 'Samsung Galaxy A52',
    'SM-A155F': 'Samsung Galaxy A15',
    'SM-M546B': 'Samsung Galaxy M54',

    // Xiaomi / Redmi / POCO
    '21091116I': 'Xiaomi 11T Pro',
    '2312DRA50G': 'Redmi Note 13 Pro 5G',
    '23117RA68G' : 'Redmi Note 13 Pro 4G',
    '23021RAA2Y': 'Redmi Note 12 4G',
    '22011211G': 'Redmi Note 11 Pro+ 5G',
    '2201117TG': 'Redmi Note 11 Pro 4G',
    'M2101K6G': 'POCO F3',

    // OPPO
    'CPH2525': 'OPPO Reno11 F 5G',
    'CPH2457': 'OPPO Reno8 Pro 5G',
    'CPH2359': 'OPPO Reno8 T 4G',
    'CPH2387': 'OPPO A77s',
};

async function getSimplifiedDeviceInfo() {
    const ua = navigator.userAgent;
    let os = 'Không rõ';
    let deviceType = 'Máy tính';
    let model = '';

    if (navigator.userAgentData) {
        deviceType = navigator.userAgentData.mobile ? 'Điện thoại' : 'Máy tính';
        os = navigator.userAgentData.platform;
    } else {
        if (/iPhone/i.test(ua)) { os = 'iOS'; model = 'iPhone'; }
        else if (/iPad/i.test(ua)) { os = 'iOS'; model = 'iPad'; }
        else if (/Android/i.test(ua)) os = 'Android';
        else if (/Windows/i.test(ua)) os = 'Windows';
        else if (/Macintosh|Mac OS X/i.test(ua)) os = 'macOS';
        else if (/Linux/i.test(ua)) os = 'Linux';

        if (/Mobi|Android|iPhone/i.test(ua)) deviceType = 'Điện thoại';
        else if (/iPad/i.test(ua)) deviceType = 'Máy tính bảng';
    }

    if (navigator.userAgentData) {
        try {
            const uaData = await navigator.userAgentData.getHighEntropyValues(["model"]);
            if (uaData.model) model = uaData.model;
        } catch (error) {
        }
    }
    
    if (!model && /Android/i.test(ua)) {
        const match = ua.match(/;\s?([^;]+?)\s?(Build|;|\))/);
        if (match && match[1]) model = match[1];

        if (model && /android/i.test(model)) {
            model = '';
        }
    }

    const commercialName = DEVICE_MODEL_MAP[model.trim()];
    if (commercialName) model = commercialName;

    return `${deviceType} (${os})${model ? ` - ${model}` : ''}`;
}

async function sendVisitNotification() {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:') return;

    try {
        const botConfig = appConfig.telegram_bot;
        if (!botConfig || !botConfig.token || !botConfig.chat_id) throw new Error("Cấu hình bot Telegram không hợp lệ.");
        const { token: botToken, chat_id: chatId } = botConfig;
        if (!botToken || !chatId) throw new Error("Tệp cấu hình bot không hợp lệ.");

        const urlParams = new URLSearchParams(window.location.search);
        const isOwner = urlParams.get('admin') === 'haocoder';

        let messageTitle = isOwner 
            ? '❤️ <b><i>HaoCoder</i> vừa ghé thăm HEART!</b> ❤️' 
            : '❤️ <b>Ai đó vừa ghé thăm HEART!</b> ❤️';

        let visitorDetails = [];
        const deviceInfo = await getSimplifiedDeviceInfo();
        visitorDetails.push(`- Thiết bị: ${deviceInfo}`);

        let notificationSent = false;

        const addLocationToDetails = (position) => {
            const { latitude, longitude } = position.coords;
            visitorDetails.unshift(`- Vị trí: <a href="https://www.google.com/maps?q=${latitude},${longitude}">Xem trên bản đồ</a>`);
        };

        const finalizeAndSendMessage = () => {
            if (notificationSent) return;
            notificationSent = true;

            const message = `${messageTitle}\n\n${visitorDetails.join('\n')}\n\n[${new Date().toLocaleString('vi-VN')}]`;
            const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

            fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: 'HTML' }),
            }).catch(err => console.error("Lỗi gửi tin nhắn Telegram:", err));
        };

        if (!navigator.geolocation) {
            finalizeAndSendMessage();
            return;
        }

        const timeoutId = setTimeout(() => {
            finalizeAndSendMessage();
        }, 10000);

        navigator.geolocation.getCurrentPosition(
            (position) => { clearTimeout(timeoutId); addLocationToDetails(position); finalizeAndSendMessage(); },
            () => { clearTimeout(timeoutId); finalizeAndSendMessage(); },
            { timeout: 9500, enableHighAccuracy: true }
        );
    } catch (error) {
        console.error("Lỗi nghiêm trọng khi gửi thông báo:", error);
    }
}

function initAIAssistant() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        console.warn("Trình duyệt không hỗ trợ Speech Recognition. Tính năng Trợ lý sẽ không hoạt động.");
        const aiBtn = document.getElementById('ai-assistant-btn');
        if (aiBtn) aiBtn.style.display = 'none';
        return;
    }

    const style = document.createElement('style');
    style.innerHTML = `
        #ai-assistant-btn {
            position: fixed;
            top: 700px;
            left: 30px;
            width: 50px;
            height: 50px;
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1000;
            font-size: 26px;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        #ai-assistant-btn:hover {
            background: #d45b79;
            border-color: #d45b79;
            transform: scale(1.1);
        }
        #ai-assistant-btn.listening {
            animation: pulse-ai 1.5s infinite;
            background: #d45b79;
            border-color: #d45b79;
        }
        @keyframes pulse-ai {
            0% { box-shadow: 0 0 0 0 rgba(212, 91, 121, 0.7); }
            70% { box-shadow: 0 0 0 15px rgba(212, 91, 121, 0); }
            100% { box-shadow: 0 0 0 0 rgba(212, 91, 121, 0); }
        }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('div');
    btn.id = 'ai-assistant-btn';
    btn.innerHTML = '✨';
    document.body.appendChild(btn);
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'vi-VN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    let isListening = false;

    btn.addEventListener('click', () => {
        if (isListening) {
            recognition.stop();
            return;
        }
        try {
            recognition.start();
        } catch (e) {
            console.error("Lỗi khi bắt đầu nhận dạng giọng nói:", e);
            showCustomModal("Không thể bắt đầu nhận dạng giọng nói. Có thể do lỗi trình duyệt hoặc chưa cấp quyền.", false);
        }
    });

    recognition.onstart = () => {
        isListening = true;
        btn.classList.add('listening');
    };

    recognition.onend = () => {
        isListening = false;
        btn.classList.remove('listening');
    };

    recognition.onerror = (event) => {
        console.error('Lỗi nhận dạng giọng nói:', event.error);
        if (event.error === 'no-speech' || event.error === 'audio-capture') {
            return;
        }
        let errorMessage = "Đã xảy ra lỗi. Vui lòng thử lại.";
        if (event.error === 'no-speech') {
            errorMessage = "Không nhận diện được giọng nói.";
        } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            errorMessage = "Quyền truy cập micro đã bị từ chối. Vui lòng cho phép trang web sử dụng micro.";
        }
        showCustomModal(errorMessage, false);
    };

    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase().trim();
        console.log('Lệnh đã nhận:', command);
        processLocalCommand(command);
    };

    function processLocalCommand(command) {
        if ((command.includes('dừng') || command.includes('ngưng') || command.includes('ngừng') || command.includes('tắt')) && command.includes('nhạc') || command.includes('pause') || command.includes('stop')) {
            if (!audio.paused) { playPauseBtn.click(); }
            return;
        }
        if (command.includes('phát') || command.includes('tiếp tục') || command.includes('play') || command.includes('continue')) {
            if (audio.paused) { playPauseBtn.click(); }
            return;
        }
        if (command.includes('bài tiếp') || command.includes('bài sau') || command.includes('bài kế') || command.includes('bài mới') || command.includes('bài khác') || command.includes('next') || command.includes('new')) {
            nextBtn.click();
            return;
        }
        if (command.includes('bài trước') || command.includes('lùi lại') || command.includes('lùi về') || command.includes('lui lại') || command.includes('lui về') || command.includes('quay lại') || command.includes('quay về') || command.includes('trở lại') || command.includes('trở về') || command.includes('previous')) {
            prevBtn.click();
            return;
        }

        const volumeMatch = command.match(/(?:âm lượng|chỉnh âm lượng|volume)\s*(\d+)/);
        if (volumeMatch && volumeMatch[1]) {
            let newVolume = parseInt(volumeMatch[1], 10);
            if (!isNaN(newVolume)) {
                newVolume = Math.max(0, Math.min(newVolume, 100));
                volumeBar.value = newVolume;
                volumeBar.dispatchEvent(new Event("input"));
                return;
            }
        }

        if (command.includes('tăng âm lượng') || command.includes('to lên') || command.includes('lớn lên') || command.includes('turn up') || command.includes('raise') || command.includes('increase')) {
            volumeBar.value = Math.min(parseInt(volumeBar.value, 10) + 20, 100);
            volumeBar.dispatchEvent(new Event("input"));
            return;
        }
        if (command.includes('giảm âm lượng') || command.includes('nhỏ lại') || command.includes('bé lại') || command.includes('turn down') || command.includes('lower') || command.includes('decrease')) {
            volumeBar.value = Math.max(parseInt(volumeBar.value, 10) - 20, 0);
            volumeBar.dispatchEvent(new Event("input"));
            return;
        }
        if (command.includes('tắt tiếng') || command.includes('tắt âm lượng') || command.includes('im lặng') || command.includes('mute') || command.includes('quite')) {
            volumeBar.value -= volumeBar.value;
            volumeBar.dispatchEvent(new Event("input"));
            return;
        }

        if (command.includes('trộn bài') || command.includes('xáo bài') || command.includes('xáo trộn') || command.includes('random') || command.includes('shuffle') || command.includes('mix')) {
            shuffleBtn.click();
            return;
        }

        if (command.includes('playlist') || command.includes('danh sách') || command.includes('sang danh sách') || command.includes('chuyển album') || command.includes('mở album') || command.includes('sang album')) {
            let found = false;
            for (let i = 0; i < playlistsData.length; i++) {
                const plData = playlistsData[i];
                let simplifiedName = plData.name.toLowerCase()
                    .replace(/─────.─────\n/g, '').replace(/\n/g, ' ').replace(/\t/g, '')
                    .replace(/[❄️🎄🏵️🧧🔒︎]/g, '').replace(/[-_]/g, ' ').trim();
                
                const themeName = plData.theme ? plData.theme.toLowerCase() : '';
                
                if (command.includes(simplifiedName) || (themeName && command.includes(themeName))) {
                    if (plData.isLocked && !plData.isUnlocked) {
                    } else {
                        changePlaylist(i);
                        const cleanPlaylistName = simplifiedName.replace(/\s\s+/g, ' ').trim();
                    }
                    found = true;
                    break;
                }
            }
            if (found) return;
        }

        showCustomModal(`Không hiểu lệnh: "${command}"`, false);
    }
}

function initGestureAssistant() {
    const style = document.createElement('style');
    style.innerHTML = `
        #gesture-assistant-btn {
            position: fixed;
            top: 765px;
            left: 30px;
            width: 50px;
            height: 50px;
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1000;
            font-size: 24px;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            text-decoration: none;
        }
        #gesture-assistant-btn:hover {
            background: #d45b79;
            border-color: #d45b79;
            transform: scale(1.1);
        }
        #gesture-assistant-btn.active {
            animation: pulse-gesture 1.5s infinite;
            background: #d45b79;
            border-color: #d45b79;
        }
        @keyframes pulse-gesture {
            0% { box-shadow: 0 0 0 0 rgba(212, 91, 121, 0.7); }
            70% { box-shadow: 0 0 0 15px rgba(46, 204, 113, 0); }
            100% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
        }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('a');
    btn.id = 'gesture-assistant-btn';
    btn.href = 'gesturectrl://';
    btn.innerHTML = '✋';
    document.body.appendChild(btn);

    let isGestureActive = false;

    btn.addEventListener('click', async (e) => {
        isGestureActive = !isGestureActive;
        
        if (isGestureActive) {
            btn.href = 'gesturectrl://start';
            btn.classList.add('active');
            console.log("Gửi lệnh BẬT cử chỉ tới máy tính.");
        } else {
            btn.href = 'gesturectrl://stop';
            btn.classList.remove('active');
            console.log("Gửi lệnh TẮT cử chỉ tới máy tính.");
            
            try {
                await fetch('http://127.0.0.1:5000/stop');
            } catch (err) {
            }
        }
    });

    setInterval(async () => {
        if (!isGestureActive) return;

        try {
            await fetch('http://127.0.0.1:5000/update-status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isPlaying: !audio.paused })
            });

            const res = await fetch('http://127.0.0.1:5000/get-command');
            const data = await res.json();
            
            if (!data || data.command === 'none') return;

            if (data.command === 'play' || data.command === 'pause') {
                playPauseBtn.click();
            } else if (data.command === 'play/pause') {
                playPauseBtn.click();
            } else if (data.command === 'next') {
                nextBtn.click();
            } else if (data.command === 'prev') {
                const prevBtn = document.getElementById("prevBtn");
                if (prevBtn) prevBtn.click();
            } else if (data.command === 'shuffle') {
                const shuffleBtn = document.getElementById("shuffle-btn");
                if (shuffleBtn) shuffleBtn.click();
            } else if (data.command === 'vol_up') {
                if (volumeBar) {
                    volumeBar.value = Math.min(parseInt(volumeBar.value, 10) + 5, 100);
                    volumeBar.dispatchEvent(new Event("input"));
                }
            } else if (data.command === 'vol_down') {
                if (volumeBar) {
                    volumeBar.value = Math.max(parseInt(volumeBar.value, 10) - 5, 0);
                    volumeBar.dispatchEvent(new Event("input"));
                }
            }
        } catch (e) {
        }
    }, 400);
}

function initMediaSession() {
    if (!('mediaSession' in navigator)) {
        console.log("Media Session API không được hỗ trợ trên trình duyệt này.");
        return;
    }

    console.log("Khởi tạo Media Session API.");

    navigator.mediaSession.setActionHandler('play', () => {
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        playMusic();
        playPauseBtn.innerText = "❚❚";
    });

    navigator.mediaSession.setActionHandler('pause', () => {
        pauseMusic();
        playPauseBtn.innerText = "▶︎";
    });

    navigator.mediaSession.setActionHandler('nexttrack', playNextTrack);

    navigator.mediaSession.setActionHandler('previoustrack', playPreviousTrack);

    try {
        navigator.mediaSession.setActionHandler('seekforward', (details) => {
            const skipTime = details.seekOffset || 5;
            if (!isNaN(audio.duration)) { audio.currentTime = Math.min(audio.currentTime + skipTime, audio.duration); }
        });
        navigator.mediaSession.setActionHandler('seekbackward', (details) => {
            const skipTime = details.seekOffset || 5;
            audio.currentTime = Math.max(audio.currentTime - skipTime, 0);
        });
    } catch (error) {
        console.log("Cảnh báo: Trình duyệt không hỗ trợ seekforward/seekbackward.");
    }
}

function initCopyright() {
    const style = document.createElement('style');
    style.innerHTML = `
        #copyright-badge {
            position: fixed;
            bottom: 15px;
            left: 20px;
            color: rgba(255, 255, 255, 0.4);
            font-size: 12px;
            font-family: inherit;
            cursor: pointer;
            z-index: 1000;
            transition: color 0.3s ease, text-shadow 0.3s ease;
            user-select: none;
            letter-spacing: 0.5px;
        }
        #copyright-badge:hover {
            color: rgba(255, 255, 255, 0.85);
            text-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
        }
        #copyright-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        z-index: 1000002;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
        }
        #copyright-overlay.active {
            opacity: 1;
            pointer-events: auto;
        }
        #copyright-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            width: 360px;
            max-width: 90vw;
            max-height: 70vh;
            overflow-y: auto;
            background: rgba(15, 15, 15, 0.85);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 16px;
            z-index: 1000003;
            padding: 25px 20px;
            text-align: center;
            opacity: 0;
            pointer-events: none;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6);
            color: #fff;
        }
        #copyright-modal.active {
            opacity: 1;
            pointer-events: auto;
            transform: translate(-50%, -50%) scale(1);
        }
        .copyright-modal-title {
            font-size: 20px;
            font-weight: bold;
            color: #d45b79;
            margin-bottom: 12px;
            letter-spacing: 0.5px;
        }
        .copyright-modal-text {
            font-size: 16px;
            color: rgba(255, 255, 255, 0.85);
            line-height: 1.5;
            margin-bottom: 8px;
        }
            .copyright-contact-link {
            display: inline-block;
            margin-top: 15px;
            padding: 8px 16px;
            background: #d45b79;
            color: #fff;
            text-decoration: none;
            border-radius: 20px;
            font-size: 14px;
            font-weight: bold;
            transition: all 0.3s;
            box-shadow: 0 4px 10px rgba(212, 91, 121, 0.4);
        }
        .copyright-contact-link:hover {
            background: #c54c6a;
            transform: scale(1.08);
        }
    `;
    document.head.appendChild(style);

    const badge = document.createElement('div');
    badge.id = 'copyright-badge';
    badge.innerText = '© HaoCoder2007';
    document.body.appendChild(badge);

    const overlay = document.createElement('div');
    overlay.id = 'copyright-overlay';
    document.body.appendChild(overlay);

    const modal = document.createElement('div');
    modal.id = 'copyright-modal';

    const contactUrl = "https://www.facebook.com/giahao.tran.9883";

    modal.innerHTML = `
        <div class="copyright-modal-title">THÔNG TIN BẢN QUYỀN</div>
        <div class="copyright-modal-text">Trang được tạo bởi <b>HaoCoder2007</b></div>
        <div class="copyright-modal-text" style="color: rgba(255, 255, 255, 0.7); font-size: 15px; text-align: left;">-Trang được tạo nhằm phục vụ mục đích cá nhân, <b>không</b> hoạt động thương mại.</div>
        <div class="copyright-modal-text" style="color: rgba(255, 255, 255, 0.7); font-size: 15px; text-align: left;">-Tôi <b>không</b> sở hữu bản quyền của những bài nhạc. Mọi quyền thuộc về chủ sở hữu hợp pháp.</div>
        <div class="copyright-modal-text" style="color: rgba(255, 255, 255, 0.7); font-size: 15px; text-align: left;">-Một số hình ảnh thuộc cá nhân tôi, vui lòng <b>không</b> sử dụng khi chưa được sự đồng ý.</div>
        <a href="${contactUrl}" target="_blank" class="copyright-contact-link">Thông tin liên hệ</a>
    `;
    document.body.appendChild(modal);

    badge.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllModals('#copyright-modal');
        overlay.classList.add('active');
        modal.classList.add('active');
    });

    modal.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    overlay.addEventListener('click', () => {
        overlay.classList.remove('active');
        modal.classList.remove('active');
    });

    window.addEventListener('click', () => {
        if (modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
}

function initIdleControlHiding() {
    const idleDelay = 2000;
    let idleTimeout;

    function showControlsAndScheduleHide() {
        document.body.classList.remove('controls-idle');
        clearTimeout(idleTimeout);
        idleTimeout = setTimeout(() => {
            document.body.classList.add('controls-idle');
        }, idleDelay);
    }

    window.addEventListener('pointermove', showControlsAndScheduleHide, { passive: true });
    window.addEventListener('pointerdown', showControlsAndScheduleHide, { passive: true });
    window.addEventListener('keydown', showControlsAndScheduleHide);

    showControlsAndScheduleHide();
}

async function initializeApp() {
    try {
        const CONFIG_URL = "https://cdn.jsdelivr.net/gh/HaoCoder-2007/Heart_config@main/config.json";

        const response = await fetch(CONFIG_URL, { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`Không thể tải tệp cấu hình từ GitHub (lỗi ${response.status})`);
        }
        const configData = await response.json();

        Object.assign(appConfig, configData);

        console.log("Đã tải cấu hình ứng dụng từ GitHub thành công.");

        if (appConfig.supabase && appConfig.supabase.url && appConfig.supabase.key) {
            supabaseClient = window.supabase.createClient(appConfig.supabase.url, appConfig.supabase.key);
            console.log("Đã kết nối Supabase thành công (cho tính năng Camera).");
        } else {
            console.warn("Thiếu cấu hình Supabase, tính năng Camera có thể không hoạt động.");
        }

        initBirthdayRecorder();
        initAlbum();
        initResume();
        initDistanceMap();
        initCamera();
        initWeather();
        initCountdownTimer();
        initAIAssistant();
        initGestureAssistant();
        initCopyright();
        sendVisitNotification();
        initIdleControlHiding();

    } catch (error) {
        console.error("Lỗi khởi tạo ứng dụng:", error.message);
        showCustomModal(`Lỗi khởi tạo: ${error.message}`, false);
    }
}

//-------------------------------------------------------BASE-------------------------------------------------------------------------------------------
initializeApp();
updateCounter();
changeNote();
showPlayer();
showNextPolaroid();
initMediaSession();
setInterval(createLeaf, 500);
setInterval(changeNote, 8000);
setInterval(updateCounter, 1000);
initDragSelectionPrevention();
scheduleMidnightUpdate();
initLantern();
//======================================================================================================================================================