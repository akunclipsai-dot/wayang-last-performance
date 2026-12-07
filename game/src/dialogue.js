// Dialogue: every line the game can say, in Bahasa Indonesia — this is a
// Javanese wayang stage, and the words are part of its voice. Lines are
// chosen by the world from the state, never at random, so the same clicks
// always give the same words. The log keeps every line in order, so a scene
// is worth re-reading. No line ever tells the player the solution outright:
// hints live in what people say and what things look like.
export const LINES = {
  intro: {
    speaker: 'Sastro',
    text: 'Fajar tiga jam lagi. Lampu padam, Arjuna robek, gong hilang — dan penonton sudah duduk. Lakon terakhir harus naik panggung.',
  },
  // The blencong lamp, in its three states.
  blencongDark: {
    speaker: 'Sastro',
    text: 'Blencong ini nyawa panggung. Sumbunya kering, minyaknya habis — gelap seperti kubur.',
  },
  blencongWicked: {
    speaker: 'Sastro',
    text: 'Sumbunya sudah berminyak dan terpasang. Sekarang, satu korek api saja.',
  },
  blencongLit: {
    speaker: 'Sastro',
    text: 'Cahaya! Kelir bersinar, wayang hidup. Inilah panggung yang kukenal.',
  },
  // The kelir screen.
  kelirBefore: {
    speaker: 'Sastro',
    text: 'Layar kelir kosong. Arjuna masih robek di bilik — tanpa dia, lakon ini tidak punya pahlawan.',
  },
  kelirAfter: {
    speaker: 'Sastro',
    text: 'Arjuna berdiri di layar, gagah seperti dulu. Penonton menahan napas.',
  },
  // The gamelan.
  gamelanNoGong: {
    speaker: 'Sastro',
    text: 'Gamelan tanpa gong seperti cerita tanpa akhir. Gongnya entah di mana.',
  },
  gamelanHung: {
    speaker: 'Sastro',
    text: 'Gong tergantung kembali di tempatnya. Sekarang tinggal Wulan yang harus dibujuk.',
  },
  gamelanPlaying: {
    speaker: 'Sastro',
    text: 'Gamelan berdenting, pelan lalu berani. Inilah bunyi malam yang benar.',
  },
  // Wulan remembers: cold, then warmed by tea, then playing, then celebrating.
  wulanCold: {
    speaker: 'Wulan',
    text: 'Gongku hilang, Pak. Tanpa gong, gamelanku bisu. Malam ini aku tidak main.',
  },
  wulanColdAgain: {
    speaker: 'Wulan',
    text: 'Sudah kubilang: tanpa gong, aku diam. Cari dulu gong itu — atau bujuk aku dengan yang hangat.',
  },
  wulanAfterTea: {
    speaker: 'Wulan',
    text: 'Tehnya hangat... Baiklah. Gong itu ada di peti gamelan, di bilik belakang. Jangan bilang siapa-siapa aku yang memberitahu.',
  },
  wulanGongBack: {
    speaker: 'Wulan',
    text: 'Gongnya sudah kembali... tapi hatiku masih dingin, Pak. Teh hangat, mungkin?',
  },
  wulanPlaying: {
    speaker: 'Wulan',
    text: 'Dengar... gamelan berbunyi lagi. Tanganku ingat sendiri nadanya.',
  },
  wulanWon: {
    speaker: 'Wulan',
    text: 'Lakon terakhir, dan yang paling indah. Terima kasih, Pak Dalang.',
  },
  // Kirno, the small spectator, watches everything and hints at the tea.
  kirnoDark: {
    speaker: 'Kirno',
    text: 'Gelap, Pak Dalang... aku tidak bisa melihat wayang. Ibu Wulan suka teh hangat, Pak. Kemarin beliau bilang begitu.',
  },
  kirnoLit: {
    speaker: 'Kirno',
    text: 'Wah! Layarnya menyala! Wayangnya bergerak, Pak! Aku bisa melihat Arjuna!',
  },
  kirnoWon: {
    speaker: 'Kirno',
    text: 'Hore! Wayangnya hidup! Besok aku mau jadi dalang seperti Bapak!',
  },
  // The back room.
  petiClosed: {
    speaker: 'Sastro',
    text: 'Peti gamelan, berat dan berdebu. Tutupnya tidak dikunci — tinggal dibuka.',
  },
  petiOpen: {
    speaker: 'Sastro',
    text: 'Peti terbuka. Di dalam, terbungkus kain batik: gong kecil Wulan, masih mengilap.',
  },
  petiEmpty: {
    speaker: 'Sastro',
    text: 'Peti itu kosong sekarang. Hanya kain batik dan bau kayu tua.',
  },
  kotakJahitLook: {
    speaker: 'Sastro',
    text: 'Kotak jahit istriku. Jarum dan benang masih di tempatnya — untuk wayang yang robek.',
  },
  kotakEmpty: {
    speaker: 'Sastro',
    text: 'Kotak jahit itu kosong. Jarum dan benangnya sudah di tanganku.',
  },
  arjunaTorn: {
    speaker: 'Sastro',
    text: 'Arjuna... robek di bagian lengan. Jarum dan benang bisa memperbaikinya.',
  },
  arjunaFixed: {
    speaker: 'Sastro',
    text: 'Arjuna utuh kembali. Jahitannya rapi — istriku pasti bangga.',
  },
  minyakLook: {
    speaker: 'Sastro',
    text: 'Botol minyak kelapa, masih penuh. Lampu blencong minum minyak seperti ini.',
  },
  sumbuLook: {
    speaker: 'Sastro',
    text: 'Kain sumbu, kering dan bersih. Kalau dicelup minyak, ia mau menyala.',
  },
  doorToBilik: {
    speaker: 'Sastro',
    text: 'Bilik belakang — gudang wayang, gamelan, dan segala yang hilang.',
  },
  doorToStage: {
    speaker: 'Sastro',
    text: 'Kembali ke panggung. Penonton menunggu.',
  },
  // Taking things.
  takeSumbu: {
    speaker: 'Sastro',
    text: 'Kain sumbu kuambil. Kering — tapi minyak akan mengubahnya.',
  },
  takeMinyak: {
    speaker: 'Sastro',
    text: 'Botol minyak kelapa, penuh sampai leher. Cukup untuk satu malam terakhir.',
  },
  takeJarum: {
    speaker: 'Sastro',
    text: 'Jarum dan benang. Tangan tua ini masih ingat cara menjahit wayang.',
  },
  takeGong: {
    speaker: 'Sastro',
    text: 'Gong kecil Wulan! Akhirnya ketemu. Beratnya pas, bunyinya pasti nyaring.',
  },
  // Using things — the puzzle answers.
  teaToWulan: {
    speaker: 'Wulan',
    text: 'Teh hangat... Terima kasih, Pak. Hatiku lumer sedikit. Gong itu ada di peti gamelan, di bilik belakang.',
  },
  mendArjuna: {
    speaker: 'Sastro',
    text: 'Jahit demi jahit, lengan Arjuna menyatu lagi. Wayang ini siap naik layar.',
  },
  wickOnLamp: {
    speaker: 'Sastro',
    text: 'Sumbu berminyak kupasang di blencong. Sekarang ia mau menyala.',
  },
  lightLamp: {
    speaker: 'Sastro',
    text: 'Korek menyala — sumbu menyambut api. Blencong bangun dengan cahaya hangat.',
  },
  hangGong: {
    speaker: 'Sastro',
    text: 'Gong kugantung di tempatnya. Gamelan lengkap lagi — tinggal Wulan.',
  },
  combineWick: {
    speaker: 'Sastro',
    text: 'Kain sumbu kucelup ke minyak sampai basah merata. Sekarang ia siap menyala.',
  },
  // The show begins.
  pentasBegins: {
    speaker: 'Sastro',
    text: 'Lampu menyala. Arjuna berdiri. Gamelan berbunyi. Penonton, inilah lakon terakhirku — selamat menonton.',
  },
  // Wrong pairings, each with a story reason.
  matchDryLamp: {
    speaker: 'Sastro',
    text: 'Korek menyala lalu padam. Sumbu kering tidak mau api — minyak dulu, baru korek.',
  },
  matchOnArjuna: {
    speaker: 'Sastro',
    text: 'Api dekat wayang kulit? Tidak — kulit kering mudah terbakar. Jarum yang ia butuhkan.',
  },
  matchOnPeti: {
    speaker: 'Sastro',
    text: 'Membakar peti akan membakar gong di dalamnya. Tidak. Peti dibuka, bukan dibakar.',
  },
  oilOnWulan: {
    speaker: 'Wulan',
    text: 'Minyak? Untuk kebayaku? Tidak, Pak — aku butuh teh hangat, bukan minyak.',
  },
  oilOnLamp: {
    speaker: 'Sastro',
    text: 'Minyak dituang begitu saja hanya menetes ke lantai. Sumbu dulu yang dicelup.',
  },
  clothOnWulan: {
    speaker: 'Wulan',
    text: 'Kain sumbu untukku? Pak Dalang, aku pengrawit, bukan lampu.',
  },
  teaOnLamp: {
    speaker: 'Sastro',
    text: 'Teh untuk lampu? Lampu minum minyak, bukan teh.',
  },
  teaOnArjuna: {
    speaker: 'Sastro',
    text: 'Arjuna tidak haus, Pak — ia robek. Jarum dan benang yang ia minta.',
  },
  gongToWulan: {
    speaker: 'Wulan',
    text: 'Gongnya sudah di tangan Bapak — gantung di gamelan, bukan diberikan padaku.',
  },
  needleOnWulan: {
    speaker: 'Wulan',
    text: 'Jarum? Aku tidak robek, Pak. Wayang Arjuna yang robek.',
  },
  needleOnLamp: {
    speaker: 'Sastro',
    text: 'Jarum tidak menyalakan lampu. Lampu butuh sumbu berminyak dan korek.',
  },
  matchOnWulan: {
    speaker: 'Wulan',
    text: 'Jangan main api di dekatku, Pak! Korek itu untuk blencong.',
  },
  useNothing: {
    speaker: 'Sastro',
    text: 'Aku harus mengambil sesuatu dulu dari sabukku — atau sekadar melihat dan mendengar.',
  },
  combineNothing: {
    speaker: 'Sastro',
    text: 'Dua benda ini tidak cocok digabung. Masing-masing punya tempatnya sendiri.',
  },
};

// The dialogue log: every line said, newest last, so the scene is worth re-reading.
export function createDialogue() {
  return { entries: [], current: LINES.intro };
}

export function say(dialogue, line) {
  dialogue.current = line;
  dialogue.entries.push(line);
  if (dialogue.entries.length > 40) dialogue.entries.shift();
}
