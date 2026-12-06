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