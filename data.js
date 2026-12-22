const categories = [
  {
    "name": "Hard tools",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583626/ejqmb43wgvkrevrd3h4r.jpg"
  },
  {
    "name": "Liquid tools",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583612/de68mziu8ednqudv7ukl.jpg"
  },
  {
    "name": "machine",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583580/bxa2vpbagopgrsdhgnyq.jpg"
  },
  {
    "name": "Microscope",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583605/aq1xabt2veotp2b4r2em.jpg"
  }
];

const products = [
  {
    "category": "Hard tools",
    "name": "جلدة تسخين",
    "price": 200,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797942223/j1qslbpyzb37ur6bacsh.webp"
  },
  {
    "category": "Hard tools",
    "name": "RL-091",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797941430/qyboyyzkthr1ol2qazb2.webp"
  },
  {
    "category": "Hard tools",
    "name": "طقم ادوات فتح",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797413701/qrf9ewpzr01d1yxis0xv.jpg"
  },
  {
    "category": "Hard tools",
    "name": "طقم مفكات 2D",
    "price": 35,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797413656/id1lhkeg8vjveopuxh4o.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ملزمة G-fix",
    "price": 45,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797413600/srrwpckymjuh5iyshxci.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "T7000 50ml",
    "price": 8,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797413521/wcxrnnqkwiunx5lkyhtl.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "B7000 50ml",
    "price": 8,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797413452/mo7f6sghnqbhximncidc.jpg"
  },
  {
    "category": "Microscope",
    "name": "مجهر M8t ultra pro6in1",
    "price": 1800,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589527/n0nvzxkfwf2dkjgxcynz.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "لاصق CO-0002",
    "price": 8,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589463/uwvj0pmknvjggn731buf.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "لاصق cO-0001",
    "price": 8,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589463/kiird2tna8x3dotc4zip.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "لاصق RL-035B شفاف",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589462/sjiafg1cu2okzwxqm4vb.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "لاصق RL-035B اسود",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589462/ye9vqlh1dwyd0jgaa4qa.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "قصدير سائل 183Cc",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589461/wmhdnqgec6oi2khe4xgn.jpg"
  },
  {
    "category": "Microscope",
    "name": "مجهر RELIFE",
    "price": 700,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589377/fpndyqvidpowqsq5epro.jpg"
  },
  {
    "category": "Microscope",
    "name": "ستاند مجهر M8T",
    "price": 550,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589376/wvapx1sp0d1zvn1lrcfd.jpg"
  },
  {
    "category": "Microscope",
    "name": "ستاند مجهر MS2 pro",
    "price": 230,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589376/crzhzinoq3ntg6clfien.jpg"
  },
  {
    "category": "machine",
    "name": "مصباح بورد",
    "price": null,
    "discountedPrice": 15,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589265/bieniqikgitzzqa35urf.jpg"
  },
  {
    "category": "machine",
    "name": "كاوي H3 3in 1",
    "price": null,
    "discountedPrice": 600,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589265/lyghuoszlauoxomoqam7.jpg"
  },
  {
    "category": "machine",
    "name": "Air hot M9",
    "price": null,
    "discountedPrice": 1500,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589264/dznbpyawbgjs2qzpbvd3.jpg"
  },
  {
    "category": "machine",
    "name": "M4 pro Power Supply",
    "price": null,
    "discountedPrice": 550,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589264/woytcetqdsxmvvc7tec0.jpg"
  },
  {
    "category": "machine",
    "name": "P2 pro power Supply",
    "price": null,
    "discountedPrice": 500,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589263/jkfsiwnsypz4uolqck17.jpg"
  },
  {
    "category": "machine",
    "name": "شاشاة مجهر 10.1\"",
    "price": 230,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589262/iknuvepykoikvarffrdg.jpg"
  },
  {
    "category": "machine",
    "name": "حفار متعدد الاستخدامات RL068",
    "price": 70,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589262/jpldq6unfjepn4pf1wvf.jpg"
  },
  {
    "category": "machine",
    "name": "شفاق دخان Rl-6600",
    "price": 45,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589261/spa3uhxwzywfirfd8w1p.jpg"
  },
  {
    "category": "machine",
    "name": "كاوي كويك TS1",
    "price": 220,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589260/diubrsllixe4freuqfqz.jpg"
  },
  {
    "category": "machine",
    "name": "مزيل الجلوا SG2",
    "price": 60,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589260/roomyxapshzmcurhidkt.jpg"
  },
  {
    "category": "machine",
    "name": "كاميرة MC4 4K",
    "price": 350,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589259/ehadxvakqn5fal9jis6y.jpg"
  },
  {
    "category": "machine",
    "name": "مفك كهربائي E1",
    "price": 80,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589259/glkvuj3nufm4wufqgujd.jpg"
  },
  {
    "category": "machine",
    "name": "AIR hot AI",
    "price": null,
    "discountedPrice": 1200,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589258/zc5ayg5k952csecaku9h.jpg"
  },
  {
    "category": "machine",
    "name": "ساعة فحص متعددة DT-101N",
    "price": 110,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589258/xw6a9pslzzn2czi4ulul.jpg"
  },
  {
    "category": "machine",
    "name": "ساعق بطارية متعدد",
    "price": 60,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589257/azigm7lscsv6hk5w2tkb.jpg"
  },
  {
    "category": "machine",
    "name": "افحص اعطال XA5",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589257/u4ghxghp4fmtka2esdh5.jpg"
  },
  {
    "category": "machine",
    "name": "سلك power supply 905SE",
    "price": 40,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589256/agiyshthoj4rgbgmeo8t.jpg"
  },
  {
    "category": "machine",
    "name": "لحام شرار RL-936W",
    "price": 160,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589255/uyvbwaeyqoewhwyttyce.jpg"
  },
  {
    "category": "Hard tools",
    "name": "فتاحة RL-050",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589098/bsxuvbvocmdgb1hthwcz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "فتاحة TK1",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589097/ffltrga4elknbvnjeuiw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "قاعدة لحام قواعد",
    "price": null,
    "discountedPrice": 10,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589097/zvkftftnaq7i8xe7tv1d.jpg"
  },
  {
    "category": "Hard tools",
    "name": "فتاحة TDI",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589096/q9uk2dbihsqw5cd6xn7v.jpg"
  },
  {
    "category": "Hard tools",
    "name": "قنينة كحول TB2",
    "price": 6,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589095/zjb9swfs4aejcze9885s.jpg"
  },
  {
    "category": "Hard tools",
    "name": "رأس كاوي كويك S1",
    "price": 45,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589094/db4fedxjc8obf4k3qc69.jpg"
  },
  {
    "category": "Hard tools",
    "name": "رأس كاوي كويك S2",
    "price": 45,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589093/nlasaud4vlp6t09dgsdp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "رأس كاوي كويك S3",
    "price": 45,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589093/sugg0buwuw1uvcrrqkxm.jpg"
  },
  {
    "category": "Hard tools",
    "name": "رأس كاوي كويك S4",
    "price": 45,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589092/actmfum6sunwuannt4ye.jpg"
  },
  {
    "category": "Hard tools",
    "name": "رأس كاوي كويك S5",
    "price": 45,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589091/utfley35omjk0fcoovuz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": 70,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589091/xqlmjq7znzcfdqkybyu4.jpg"
  },
  {
    "category": "Hard tools",
    "name": "دبل فيس 3mm 5 قطع",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589090/pqmihdoswdblabrg9oiw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "علبة SS-001A",
    "price": 8,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589090/xkhskzdbccirnjja1vwh.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مكبس RL-601",
    "price": null,
    "discountedPrice": 60,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589088/norw2vz1ulpjkrwxbn9z.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شبلونة بوردين X-17",
    "price": 230,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589087/lwjdmnrnzvrfwtweojsj.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ستاند تثبيت شاشاة",
    "price": 25,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589087/xoqmt4hdgemieqnwvimr.jpg"
  },
  {
    "category": "Hard tools",
    "name": "عصارة لاصق شاشات",
    "price": 8,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589086/c0iytkuvydixvcxw6tvv.jpg"
  },
  {
    "category": "Hard tools",
    "name": "بكيت شفرة S1",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589086/q9rcxzv7slfxatvrdv2p.jpg"
  },
  {
    "category": "Hard tools",
    "name": "بكيت شفرة S2",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589085/lrkqh47hocls1yz3mpns.jpg"
  },
  {
    "category": "Hard tools",
    "name": "بكيت شفرة S3",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589085/dweewu52vvpr3vlnuvf9.jpg"
  },
  {
    "category": "Hard tools",
    "name": "بكيت شفرة S4",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589084/dxfmsnyfj0caruvj884w.jpg"
  },
  {
    "category": "Hard tools",
    "name": "بكيت شفرة S5",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589084/exjilifvx4hpbytenpy2.jpg"
  },
  {
    "category": "Hard tools",
    "name": "راس حفر للبراغي",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589083/vtre7tl92blpiikuggwp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": 10,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589083/cxb5rto4etxeepwsrvue.jpg"
  },
  {
    "category": "Hard tools",
    "name": "سلكون ريلايف 5 حبات",
    "price": 4,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589082/ygox3qjnyltlueqtxwy1.jpg"
  },
  {
    "category": "machine",
    "name": "مفك كهربائي SD-18E",
    "price": 140,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1797410767/cwcapqofit7gsle3ukdd.jpg"
  },
  {
    "category": "Hard tools",
    "name": "علبة كحول RL-055",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589081/i1hjmg4zpjlnmwf3zsym.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ملصقات حماية كاميرة",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589079/kz8dctdd6knrtpmynybn.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ستاند فك شاشات 3in1",
    "price": 110,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589078/gcg3pprtu31ig272j8u1.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مكبس فلكس",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589077/wmfpeqspzvkv3tyoltok.jpg"
  },
  {
    "category": "Hard tools",
    "name": "كرسي صيانة",
    "price": 250,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589077/jbl8samssnnlrawwkzau.jpg"
  },
  {
    "category": "machine",
    "name": "جهاز اختبار آمبير",
    "price": 25,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589076/npcjnneq40hpufuirifk.jpg"
  },
  {
    "category": "machine",
    "name": "مثقاب متعدد الاستعمالات",
    "price": 60,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589076/uns9un5cnsmtspnrwz1d.jpg"
  },
  {
    "category": "Hard tools",
    "name": "تنظيف كاوي 599C",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589075/jzjnudvraixbxzifnuci.jpg"
  },
  {
    "category": "Hard tools",
    "name": "كفوف يدين حراري",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589075/dxv2ixkl9x6b279uptxk.jpg"
  },
  {
    "category": "Microscope",
    "name": "مجهر M9T",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583980/bxmh9ls8howgta9kmri9.jpg"
  },
  {
    "category": "machine",
    "name": "كاوي H3",
    "price": null,
    "discountedPrice": 400,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583963/lrfydfryvshrfeoc5719.jpg"
  },
  {
    "category": "machine",
    "name": "كاوي S3",
    "price": null,
    "discountedPrice": 250,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583962/shl3f77akmvnuftqd85d.webp"
  },
  {
    "category": "Liquid tools",
    "name": "بخاخ 530",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583916/kbfh5zx5ukccxzpty8bm.png"
  },
  {
    "category": "Liquid tools",
    "name": "مادة تنظف كاوي 461A",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583915/mroipwisvrwlwahvy0lu.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "فلكس RL-223",
    "price": 30,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583914/rkrou6pknkkxfrpd1eqz.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "فلكس RL-421",
    "price": 12,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583914/l40ilsc8w6ihpdsyfwes.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "فلكس RL-428",
    "price": 35,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583913/lrzl6vlagd0w5trdvkoc.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "سوبر جلوا 20 غرام",
    "price": null,
    "discountedPrice": 5,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583913/sweqjosbgfmlj4tgpju8.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "فلكس RLWH11",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583912/kdcjiqivpnrnfnnoufm4.jpg"
  },
  {
    "category": "Hard tools",
    "name": "اختبار مغناطيسي",
    "price": 18,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583819/liuzww31hvwxncn7x3ug.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ستاند 24 قسم SS-001B",
    "price": 25,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583818/vgizw0d04xwhtc6nkfmo.jpg"
  },
  {
    "category": "Hard tools",
    "name": "انارة مجهر RL-033M",
    "price": 40,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583818/kzn5bgbandgu6jgibyor.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مكبس تكسير زجاج",
    "price": 18,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583817/kgweizulwwsyyay9lds9.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مفكات ip 17",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583817/tjoc6i1cn1bhhb5pxfxc.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": 15,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583815/ikqtwgjnkp0913uilo0g.jpg"
  },
  {
    "category": "Hard tools",
    "name": "فراشي SS-046 3in1",
    "price": 5,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583814/xcs2a74arhpxjzusnlmp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شفرات 5 قطع",
    "price": 3,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583813/pucia4uicwl7ntsnqib9.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مخرج 861 ,6mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583813/bufxwqbh2keslyoaoio6.jpg"
  },
  {
    "category": "Hard tools",
    "name": "جلدة مجهر RL-004M",
    "price": 35,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583812/ws8keyr5qakwis3c0etj.jpg"
  },
  {
    "category": "Hard tools",
    "name": "راس كاوي SS-210-I",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583812/fpic2cvfkzf0clyl66i1.jpg"
  },
  {
    "category": "Hard tools",
    "name": "TX3",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583811/bnhbvq6tn5ime3g1y6gi.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شيلد 2mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583810/fkts47pvscky1egashnk.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583809/gmlsk17aexjlvqrwdqun.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مفكات ip 17",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583808/dbauxauwxhpdjk9oubk4.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شيلد 3.5mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583807/qthtjhij139z3skohfzc.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583807/xrukwdjtufyocggwuifc.jpg"
  },
  {
    "category": "Hard tools",
    "name": "فراشي SS-022B",
    "price": 7,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583806/jd9p2kfo4z1frrqokylc.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مخرج 861 ,5mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583804/ao0do50dm75mmkhqjgu1.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583804/mpuco6cwjo3yomjgzedk.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شبلونات بوردين فردية",
    "price": 40,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583802/tivl4qcz4chnbtgoyljf.jpg"
  },
  {
    "category": "Hard tools",
    "name": "110ml B-7000",
    "price": 12,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583801/kek9xsim77po3zjtp25z.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583801/mz7cqsgir63rvfg40bij.jpg"
  },
  {
    "category": "Hard tools",
    "name": "جلدة صيانة",
    "price": 30,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583800/n7v0pbqo7mpfm2g1p2qz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شيلد 1.5mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583799/pasbn0b3bnwio4gjs4de.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مخرج 861 ,10mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583799/cex5l6rp6k3levkihoxo.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مكبس RL-062",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583798/jazp9pkzukqr48ezrl29.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583798/jkkvtqxtmcluimuvkfnp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "جهاز فحص XA3 pro",
    "price": 60,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583797/cenypzpdc3avxr1dafiz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "عزل حراري",
    "price": null,
    "discountedPrice": 8,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583796/kshrbuuxbuturgrd6s8s.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ملزمة RL-601Q",
    "price": 60,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583795/wleothp90cyy9ndksz3c.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شيلد 3mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583795/djg2v5yes3kikujp3frl.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مفكات RL-728A",
    "price": 60,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583794/tgo0t8v0jdjwn6c8bfnk.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ستاند مفكات RL001H",
    "price": null,
    "discountedPrice": 40,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583793/mgxpn6l8cy1ksbuxk2pd.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مكبس تكسير زجاج",
    "price": 18,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583793/kz8c6bodlk5ahp4iaxiw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "زجاج لحام ic",
    "price": 10,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583791/y5co6mqvqp32wmzowcfv.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ملقط ST-20",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583791/idvx9bf4blqql75yt60c.jpg"
  },
  {
    "category": "Hard tools",
    "name": "سلك توصيل رقيق SS-007D",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583789/lqpmfsidemdz5amephct.jpg"
  },
  {
    "category": "Hard tools",
    "name": "مخرج 861 ,8mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583788/lwygqmyfqayu5rk3ydfa.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583788/ljmfplsg9pt77uygmikq.jpg"
  },
  {
    "category": "Hard tools",
    "name": "جلدة صيانة 82 سم",
    "price": 65,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583787/ujl4an2bgki26qwbbivw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "كاميرك 4K mC1",
    "price": 270,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583784/ig0h827p76ummup2ius2.jpg"
  },
  {
    "category": "Hard tools",
    "name": "شيلد 2.5mm",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583784/njdaosgd8xh3zqe9hhjl.jpg"
  },
  {
    "category": "Hard tools",
    "name": "ملزمة RL-601S",
    "price": 80,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583783/babo5cjgsmd7lfjayiri.jpg"
  }
];

window.categories = categories;
window.products = products;