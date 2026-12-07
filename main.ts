import * as fs from "fs";

const text = `Papeda Kuah Kuning Ikan Tongkol (Maluku)
2 porsi, 35 menit.

Kuah kuning: lumuri 400 g tongkol (4 potong) dengan 1 sdt garam dan 1 sdm jeruk nipis, diamkan 10 menit. Haluskan 6 bawang merah, 3 bawang putih, 2 cm kunyit bakar, 4 cabai rawit, dan 1 sdt garam. Tumis bumbu dalam 2 sdm minyak, api sedang, 3 menit sampai harum dan minyaknya kekuningan. Tuang 800 ml air; tambah 2 serai geprek, 3 daun jeruk, dan 5 belimbing wuluh dibelah. Didihkan, masukkan ikan, masak api kecil 8 menit tanpa diaduk, sampai daging putih, lepas dari tulang, tapi belum hancur. Matikan api, masukkan 10 daun kemangi. Rasa akhir: asam segar dulu, pedas hangat menyusul.

Papeda: aduk 100 g tepung sagu dengan 200 ml air dingin. Tuang 700 ml air mendidih perlahan sambil mengaduk cepat searah 1 menit, sampai bening, kental, dan molor seperti lem. Jika masih putih susu, siram 50 ml air mendidih lagi.

Gulung papeda panas dengan dua garpu, siram kuah dan ikan. Kenyal licin bertemu asam kunyit dan wangi serai.`;

fs.writeFileSync("/output/entry.txt", text);
fs.chmodSync("/output/entry.txt", 0o644);
