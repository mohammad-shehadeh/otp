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
    "category": "Microscope",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589527/n0nvzxkfwf2dkjgxcynz.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589463/uwvj0pmknvjggn731buf.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589463/kiird2tna8x3dotc4zip.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589462/sjiafg1cu2okzwxqm4vb.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589462/ye9vqlh1dwyd0jgaa4qa.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589461/wmhdnqgec6oi2khe4xgn.jpg"
  },
  {
    "category": "Microscope",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589377/fpndyqvidpowqsq5epro.jpg"
  },
  {
    "category": "Microscope",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589376/wvapx1sp0d1zvn1lrcfd.jpg"
  },
  {
    "category": "Microscope",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589376/crzhzinoq3ntg6clfien.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589265/bieniqikgitzzqa35urf.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589265/lyghuoszlauoxomoqam7.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589264/dznbpyawbgjs2qzpbvd3.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589264/woytcetqdsxmvvc7tec0.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589263/jkfsiwnsypz4uolqck17.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589262/iknuvepykoikvarffrdg.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589262/jpldq6unfjepn4pf1wvf.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589261/spa3uhxwzywfirfd8w1p.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589260/diubrsllixe4freuqfqz.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589260/roomyxapshzmcurhidkt.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589259/ehadxvakqn5fal9jis6y.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589259/glkvuj3nufm4wufqgujd.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589258/zc5ayg5k952csecaku9h.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589258/xw6a9pslzzn2czi4ulul.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589257/azigm7lscsv6hk5w2tkb.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589257/u4ghxghp4fmtka2esdh5.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589256/agiyshthoj4rgbgmeo8t.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589255/uyvbwaeyqoewhwyttyce.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589098/iwqiu1yoaj7tb3l35hl6.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589098/bsxuvbvocmdgb1hthwcz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589097/ffltrga4elknbvnjeuiw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589097/zvkftftnaq7i8xe7tv1d.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589096/q9uk2dbihsqw5cd6xn7v.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589095/zjb9swfs4aejcze9885s.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589094/db4fedxjc8obf4k3qc69.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589093/nlasaud4vlp6t09dgsdp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589093/sugg0buwuw1uvcrrqkxm.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589092/actmfum6sunwuannt4ye.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589091/utfley35omjk0fcoovuz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589091/xqlmjq7znzcfdqkybyu4.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589090/pqmihdoswdblabrg9oiw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589090/xkhskzdbccirnjja1vwh.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589088/norw2vz1ulpjkrwxbn9z.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589087/lwjdmnrnzvrfwtweojsj.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589087/xoqmt4hdgemieqnwvimr.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589086/c0iytkuvydixvcxw6tvv.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589086/q9rcxzv7slfxatvrdv2p.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589085/lrkqh47hocls1yz3mpns.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589085/dweewu52vvpr3vlnuvf9.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589084/dxfmsnyfj0caruvj884w.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589084/exjilifvx4hpbytenpy2.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589083/vtre7tl92blpiikuggwp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589083/cxb5rto4etxeepwsrvue.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589082/ygox3qjnyltlueqtxwy1.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589082/vtpmd1pe7u2vovgtbefa.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589081/i1hjmg4zpjlnmwf3zsym.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589080/zch2btcfwcbrsfbstrql.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589080/zzh6g8sbejlnswqjknbp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589079/kz8dctdd6knrtpmynybn.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589078/gcg3pprtu31ig272j8u1.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589078/xlqdg5lpodyrhvbshb0h.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589077/wmfpeqspzvkv3tyoltok.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589077/jbl8samssnnlrawwkzau.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589076/npcjnneq40hpufuirifk.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589076/uns9un5cnsmtspnrwz1d.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589075/jzjnudvraixbxzifnuci.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796589075/dxv2ixkl9x6b279uptxk.jpg"
  },
  {
    "category": "Microscope",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583980/bxmh9ls8howgta9kmri9.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583963/lrfydfryvshrfeoc5719.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583963/gvdmrx6nfvwbz0qrtss7.jpg"
  },
  {
    "category": "machine",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583962/shl3f77akmvnuftqd85d.webp"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583916/kbfh5zx5ukccxzpty8bm.png"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583915/mroipwisvrwlwahvy0lu.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583914/rkrou6pknkkxfrpd1eqz.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583914/l40ilsc8w6ihpdsyfwes.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583913/lrzl6vlagd0w5trdvkoc.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583913/sweqjosbgfmlj4tgpju8.jpg"
  },
  {
    "category": "Liquid tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583912/kdcjiqivpnrnfnnoufm4.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583819/liuzww31hvwxncn7x3ug.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583818/vgizw0d04xwhtc6nkfmo.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583818/kzn5bgbandgu6jgibyor.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583817/kgweizulwwsyyay9lds9.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583817/tjoc6i1cn1bhhb5pxfxc.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583816/kcyuoyagvazmfjg71vc2.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583816/zkah5mfkog0x4uqi2wer.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583815/ikqtwgjnkp0913uilo0g.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583814/jtcyi8vevs8o9cfyfcdb.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583814/xcs2a74arhpxjzusnlmp.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583813/pucia4uicwl7ntsnqib9.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583813/bufxwqbh2keslyoaoio6.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583812/ws8keyr5qakwis3c0etj.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583812/fpic2cvfkzf0clyl66i1.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583811/bnhbvq6tn5ime3g1y6gi.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583811/hzawrp5c3vl7mgphz04s.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583810/fkts47pvscky1egashnk.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583810/rbohvf5r7cklus4qi6yl.jpg"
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
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583808/dbauxauwxhpdjk9oubk4.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583808/i9w5yvgwcuhc9kfv8wwy.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583808/qcxyrt3jcruq1xd41rgg.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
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
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583806/pyd3jvntfdfnrylmehqr.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583806/jd9p2kfo4z1frrqokylc.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583805/jeecl0yvecxoj6dr0t3j.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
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
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583803/jivkcahkmkfbonooyse9.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583802/tivl4qcz4chnbtgoyljf.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583802/xinjheifiolnhzn1l7z7.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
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
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583800/n7v0pbqo7mpfm2g1p2qz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583799/pasbn0b3bnwio4gjs4de.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583799/cex5l6rp6k3levkihoxo.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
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
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583797/cenypzpdc3avxr1dafiz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583796/kshrbuuxbuturgrd6s8s.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583796/rdfm8xf6tpdw35ocbhfg.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583795/wleothp90cyy9ndksz3c.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583795/djg2v5yes3kikujp3frl.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583794/tgo0t8v0jdjwn6c8bfnk.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583793/mgxpn6l8cy1ksbuxk2pd.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583793/kz8c6bodlk5ahp4iaxiw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583792/sg88z3rl16bv7qxau7qm.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583792/vbh1igftcejcp3t3tuqr.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583791/y5co6mqvqp32wmzowcfv.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583791/idvx9bf4blqql75yt60c.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583790/sv0zywyebi4dwnj4wy5s.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583789/lqpmfsidemdz5amephct.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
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
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583787/g0403eh9bx4ziivp8oki.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583787/ujl4an2bgki26qwbbivw.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583786/wvyhe66pgh42ubylkcpz.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583785/pqugv8jjtzy2anqxe255.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583784/ig0h827p76ummup2ius2.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583784/njdaosgd8xh3zqe9hhjl.jpg"
  },
  {
    "category": "Hard tools",
    "name": "",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796583783/babo5cjgsmd7lfjayiri.jpg"
  }
];

window.categories = categories;
window.products = products;