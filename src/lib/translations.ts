export type Language = "ja" | "en" | "tl";

export type BirthdayCopy = {
  languageName: string;
  hero: {
    greeting: string;
    headline: string;
    subline: string;
    lines: string[];
    button: string;
  };
  sections: {
    countdownLabel: string;
    countdownTitle: string;
    countdownUnits: string[];
    gardenTitle: string;
    gardenSubtitle: string;
    gardenForeverTitle: string;
    gardenForeverHint: string;
    gardenItems: string[];
    gardenDetails: string[];
    cakePrompt: string;
    cakeHint: string;
    cakeBody: string;
    calendarTitle: string;
    calendarSubtitle: string;
    calendarHint: string;
    calendarNoteA: string;
    calendarNoteB: string;
    calendarPlaceholder: string;
    selectedLabel: string;
    letterTitle: string;
    letterLines: string[];
    letterSignature: string;
    giftTitle: string;
    giftHint: string;
    giftButtonClosed: string;
    giftButtonOpen: string;
    giftItems: string[];
    endingLineA: string;
    endingLineB: string;
    endingLineC: string;
  };
};

export const languageOptions = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
  { code: "tl", label: "Tagalog" },
] as const satisfies ReadonlyArray<{ code: Language; label: string }>;

export const birthdayDate = new Date("2026-06-18T00:00:00+08:00");

export const translations: Record<Language, BirthdayCopy> = {
  ja: {
    languageName: "日本語",
    hero: {
      greeting: "Cherry Maryへ",
      headline: "お誕生日おめでとう。",
      subline: "桜の光と、小さな約束をあなたへ。",
      lines: [
        "忙しい日でも、あなたがちゃんと笑えますように。",
        "今日はこの小さな庭で、Cherry Maryだけの魔法を用意しました。",
      ],
      button: "誕生日の庭を開く",
    },
    sections: {
      countdownLabel: "Birthday Eve",
      countdownTitle: "明日、あなたのために灯る日。",
      countdownUnits: ["日", "時間", "分", "秒"],
      gardenTitle: "Cherry Maryのための4つの花",
      gardenSubtitle: "ひとつずつ咲くたびに、あなたへの気持ちが届きますように。",
      gardenForeverTitle: "枯れない花束",
      gardenForeverHint: "ネットの中でも、ずっとあなたへ贈り続けられる花束。",
      gardenItems: ["優しさ", "思い出", "笑顔", "これから"],
      gardenDetails: [
        "あなたの優しさは、静かな桜の雨みたいに心を満たしてくれる。",
        "一緒に過ごした何気ない時間が、私の中でずっと宝物になっている。",
        "あなたの笑顔は、普通の日さえ特別な日に変えてしまう。",
        "これからも、あなたの未来が穏やかに、明るく咲き続けますように。",
      ],
      cakePrompt: "願い事をしてね",
      cakeHint: "ケーキをタップすると、キャンドルが灯ります。",
      cakeBody: "目を閉じて、ひとつだけ願い事をして。叶うように、私もそっと願っています。",
      calendarTitle: "あなたの日を選んでください",
      calendarSubtitle: "今週は忙しいこと、ちゃんと知っているよ。",
      calendarHint: "だからお祝いは、Cherry Maryがゆっくりできる日にしよう。",
      calendarNoteA: "Cherry Maryの誕生日: 2026年6月18日",
      calendarNoteB: "私たちのお祝いの日:",
      calendarPlaceholder: "まだ日付が選ばれていません。",
      selectedLabel: "選んだ日",
      letterTitle: "Cherryへの手紙",
      letterLines: [
        "大好きなCherry Maryへ。",
        "あなたの誕生日が、予定に追われる日ではなく、心から息をつける日でありますように。",
        "もし明日忙しくても大丈夫。私は急がず、あなたのペースを大切にしたい。",
        "あなたが選ぶ日に、ケーキも笑顔も、ちゃんと一緒に分け合おう。",
        "いつも私の毎日に、やわらかい光をくれてありがとう。",
      ],
      letterSignature: "Chesterより",
      giftTitle: "秘密のプレゼント",
      giftHint: "箱を開けると、ふたりだけの小さな約束が出てきます。",
      giftButtonClosed: "ギフトを開く",
      giftButtonOpen: "閉じる",
      giftItems: ["コーヒーデート1回", "映画デート1回", "デザートのおねだり券", "無限のハグ"],
      endingLineA: "2026年6月18日",
      endingLineB: "Cherry Maryが生まれた日。",
      endingLineC: "あなたに出会えてよかった。愛しています。お誕生日おめでとう、Cherry。",
    },
  },
  en: {
    languageName: "English",
    hero: {
      greeting: "For Cherry Mary",
      headline: "Happy Birthday.",
      subline: "A little sakura garden, made only for you.",
      lines: [
        "Even if tomorrow is busy, you still deserve a day that feels soft and full of love.",
        "So I made this tiny world for Cherry Mary, with lights, petals, wishes, and promises.",
      ],
      button: "Open Your Birthday Garden",
    },
    sections: {
      countdownLabel: "Birthday Eve",
      countdownTitle: "Tomorrow is the day the world got you.",
      countdownUnits: ["Days", "Hours", "Min", "Sec"],
      gardenTitle: "Four flowers for Cherry Mary",
      gardenSubtitle: "Each bloom carries one thing I treasure about you.",
      gardenForeverTitle: "A bouquet that never wilts",
      gardenForeverHint: "A forever bouquet on the internet, so I can keep giving it to you for a lifetime.",
      gardenItems: ["Kindness", "Memories", "Your Smile", "The Future"],
      gardenDetails: [
        "Your kindness has this quiet way of making everything feel warmer.",
        "The ordinary moments with you are the ones I keep replaying in my heart.",
        "Your smile turns a regular day into something I want to remember.",
        "I hope your future keeps opening gently, brightly, and beautifully.",
      ],
      cakePrompt: "Make a wish",
      cakeHint: "Tap the cake to light the candle.",
      cakeBody: "Close your eyes for one small wish. I will be quietly wishing for it too.",
      calendarTitle: "Choose Your Celebration Day",
      calendarSubtitle: "I know you are busy this week.",
      calendarHint: "So we can celebrate on the day you can actually relax and enjoy it.",
      calendarNoteA: "Cherry Mary's birthday: June 18, 2026",
      calendarNoteB: "Our celebration day:",
      calendarPlaceholder: "No date selected yet.",
      selectedLabel: "Selected day",
      letterTitle: "A Letter For Cherry",
      letterLines: [
        "My dear Cherry Mary,",
        "I hope your birthday feels like a place where you can finally breathe, smile, and be cared for.",
        "If tomorrow is busy, that is okay. I am not rushing your joy.",
        "On the day you choose, we will share the cake, the laughs, and the quiet little magic.",
        "Thank you for bringing such a gentle light into my life.",
      ],
      letterSignature: "From Chester",
      giftTitle: "Secret Gift",
      giftHint: "Open the box to find a few promises from me.",
      giftButtonClosed: "Open the Gift",
      giftButtonOpen: "Close",
      giftItems: ["One coffee date", "One movie date", "One dessert treat", "Unlimited hugs"],
      endingLineA: "June 18, 2026",
      endingLineB: "The day Cherry Mary was born.",
      endingLineC: "I am so glad I found you. I love you and Happy birthday, Cherry.",
    },
  },
  tl: {
    languageName: "Tagalog",
    hero: {
      greeting: "Para kay Cherry Mary",
      headline: "Maligayang Kaarawan.",
      subline: "Isang munting hardin ng sakura, para lang sa iyo.",
      lines: [
        "Kahit abala ang bukas, karapat-dapat ka pa rin sa araw na puno ng lambing.",
        "Ginawa ko ang maliit na mundong ito para kay Cherry Mary, may ilaw, bulaklak, hiling, at pangako.",
      ],
      button: "Buksan ang Birthday Garden",
    },
    sections: {
      countdownLabel: "Birthday Eve",
      countdownTitle: "Bukas ang araw na dumating ka sa mundo.",
      countdownUnits: ["Araw", "Oras", "Min", "Seg"],
      gardenTitle: "Apat na bulaklak para kay Cherry Mary",
      gardenSubtitle: "Bawat bulaklak ay may dalang bagay na hinahangaan ko sa iyo.",
      gardenForeverTitle: "Bouquet na hindi nalalanta",
      gardenForeverHint: "Isang forever bouquet sa internet, para maibigay ko sa iyo habang-buhay.",
      gardenItems: ["Kabaitan", "Alaala", "Ngiti Mo", "Kinabukasan"],
      gardenDetails: [
        "Ang kabaitan mo ay nagbibigay init at kapanatagan sa paligid.",
        "Ang simpleng sandali kasama ka ay nagiging alaala na ayaw kong kalimutan.",
        "Ang ngiti mo ay kayang gawing espesyal ang ordinaryong araw.",
        "Sana ang kinabukasan mo ay patuloy na mamulaklak nang payapa at maliwanag.",
      ],
      cakePrompt: "Humiling ka",
      cakeHint: "I-tap ang cake para sindihan ang kandila.",
      cakeBody: "Ipikit mo ang mata mo at humiling. Tahimik ko ring hihilingin na matupad iyon.",
      calendarTitle: "Piliin ang Araw ng Pagdiriwang",
      calendarSubtitle: "Alam kong abala ka ngayong linggo.",
      calendarHint: "Kaya pwede tayong magdiwang sa araw na makakapagpahinga ka talaga.",
      calendarNoteA: "Kaarawan ni Cherry Mary: Hunyo 18, 2026",
      calendarNoteB: "Araw ng ating pagdiriwang:",
      calendarPlaceholder: "Wala pang napiling petsa.",
      selectedLabel: "Napiling araw",
      letterTitle: "Liham Para kay Cherry",
      letterLines: [
        "Mahal kong Cherry Mary,",
        "Sana ang kaarawan mo ay maging araw kung kailan makakahinga ka, makakangiti, at mararamdaman mong inaalagaan ka.",
        "Kung abala ang bukas, ayos lang. Hindi ko minamadali ang saya mo.",
        "Sa araw na pipiliin mo, paghahatian natin ang cake, tawanan, at munting mahika.",
        "Salamat sa liwanag at lambing na dinadala mo sa buhay ko.",
      ],
      letterSignature: "Mula kay Chester",
      giftTitle: "Lihim na Regalo",
      giftHint: "Buksan ang kahon para makita ang ilang pangako ko sa iyo.",
      giftButtonClosed: "Buksan ang Regalo",
      giftButtonOpen: "Isara",
      giftItems: ["Isang coffee date", "Isang movie date", "Isang dessert treat", "Walang katapusang yakap"],
      endingLineA: "Hunyo 18, 2026",
      endingLineB: "Ang araw na ipinanganak si Cherry Mary.",
      endingLineC: "Masaya akong nakilala kita. Mahal kita at Maligayang kaarawan, Cherry.",
    },
  },
};
