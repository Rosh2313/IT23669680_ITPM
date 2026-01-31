//ITPM Assignment 01 - Positive and negative functional test cases

import { test, expect } from "@playwright/test";

const testCases = [
  {
    id: "Pos_Fun_0001",
    input: "oyaata kohomadha?",
    expectedOutput: "ඔයාට කොහොමද?",
  },
  {
    id: "Pos_Fun_0002",
    input: "machan mata adha meeting ekee Zoom link eka email ekak vidhihata evanna puLuvandha? Please send it before 3pm. Mama office yanna kalin check karanna oonea. Email ekak evanna amaarunam WhatsApp msg ekak dhaapan.",
    expectedOutput: "මචන් මට අද meeting එකේ Zoom link එක email එකක් විදිහට එවන්න පුළුවන්ද? Please send it before 3pm. මම office යන්න කලින් check කරන්න ඕනේ. Email එකක් එවන්න අමාරුනම් WhatsApp ම්ස්ග් එකක් දාපන්.",
  },
  {
    id: "Pos_Fun_0003",
    input: "mata help ekak karanna puLuvandha?",
    expectedOutput: "මට help එකක් කරන්න පුළුවන්ද?",
  },
  {
    id: "Pos_Fun_0004",
    input: "man gedhara yanavaa.",
    expectedOutput: "මන් ගෙදර යනවා",
  },
  {
    id: "Pos_Fun_0005",
    input: "oyaa heta panthi yanna enavadha? .",
    expectedOutput: "ඔයා හෙට පන්ති යන්න එනවද?",
  },
 {
    id: "Pos_Fun_0006",
    input: "mama heta nivaadu aavama Avidhinna yamu .",
    expectedOutput: "මම හෙට නිවාඩු ආවම අවිදින්න යමු ",
  }, 
 {
    id: "Pos_Fun_0007",
    input: "bro api mee  paaranam hariyata vaeda tika velavata karagamu naththam oova ekathu unaama paadam karanna hari karadharayi .",
    expectedOutput: "bro අපි මේ  පාරනම් හරියට වැඩ ටික වෙලවට කරගමු නත්තම් ඕව එකතු උනාම පාඩම් කරන්න හරි කරදරයි.",
  }, 
 {
    id: "Neg_Fun_0008",
    input: "oyaa      gedhara yanavadha? .",
    expectedOutput: "ඔයා ගෙදaර යනවද? ",
  }, 
 {
    id: "Neg_Fun_0009",
    input: "oyaalaa enakan balan idhala barima tan mama panthiyata yanna thiranaya kalaa  ",
    expectedOutput: " ඔයාලා එනකන් බලන් ඉදල බැරිම තැන මම පන්තියට යන්න තිරනය කලා",
  }, 
 {
    id: "Neg_Fun_0010",
    input: "karunaakaralamata mage thaena dhennavadha?  ",
    expectedOutput: "කරුනාකරල මට මගේ තැන දෙන්නවද?",
  }, 
 {
    id: "Pos_Fun_0011",
    input: "hari hari ooka dhan adu veyi ivasan innakoo",
    expectedOutput: "හරි හරි ඕක දැන් අඩු වෙයි ඉවසන් ඉන්නකෝ.",
  }, 
 {
    id: "Neg_Fun_0012",
    input: "adha ammaa vadata giyee kaama hadhalaa nathiva  hindha adha kama kaden genna veyi kiyala malli kivvaa ",
    expectedOutput: "අද අම්මා වැඩට ගියේ කැම හදලා නැතිව  හින්ද අද කම කඩෙන් ගෙන්න වෙයි කියල මල්ලි කිව්වා",
  }, 
 {
    id: "Pos_Fun_0013",
    input: "mata adha havasata gamanak yanna thiyenavaa .  raee saadhayata enna puluvan veyidha baeri veidha kiyalaa vishvasayak nam naehae enna baeri vunoth samaavenna haridha tharaha venna epaa  ",
    expectedOutput: "මට අද හවසට ගමනක් යන්න තියෙනවා .  රෑ සාදයට එන්න පුලුවන් වෙයිද බැරි වේද කියලා විශ්වසයක් නම් නැහැ එන්න බැරි වුනොත් සමාවෙන්න හරිද තරහ වෙන්න එපා   ",
  }, 
 {
    id: "Pos_Fun_0014",
    input: "IIlaga paasal nivaaduvata apee gedhara hamooma ekka api maathara aachchilaagee gedhara yannayi innee   ",
    expectedOutput: "ඊලග පාසල් නිවාඩුවට අපේ ගෙදර හමෝම එක්ක අපි මාතර ආච්චිලාගේ ගෙදර යන්නයි ඉන්නේ  ",
  }, 
 {
    id: "Neg_Fun_0015",
    input: "kasunuyi kamaluyi adha padi gaththama AEdhuma ganna kiribathgoda yanavaa kivvaa .",
    expectedOutput: "කසුනුයි කමලුයි අද පඩි ගත්තම ඇදුම ගන්න කීරිබත්ගොඩ යනවා කිව්වා ",
  }, 
 {
    id: "Pos_Fun_0016",
    input: "giya maasee vidhuli bila gevvee naethi nisaa memase rathu bilak AEvith ee hindha vidhuli bila puluvan ikmanata gevanna naeththam vidhuliya kapanna venava kiyalaa mahaththayaa kivvaa ",
    expectedOutput: "ගිය මාසේ විදුලි බිල ගෙව්වේ නැති නිසා මෙමසෙ රතු බිලක් ඇවිත් ඒ හින්ද විදුලි බිල පුලුවන් ඉක්මනට ගෙවන්න නැත්තම් විදුලිය කපන්න වෙනව කියලා මහත්තයා කිව්වා ",
  }, 
 {
    id: "Pos_Fun_0017",
    input: "adha naendhaa rata idhan enavaa kivvadha?",
    expectedOutput: "අද නැන්දා රට ඉදන් එනවා කිව්වද?",
  }, 
 {
    id: "Pos_Fun_0018",
    input: "mama kondee paata karan aavaa kiyala ammaa mata hodhatama baennaa.",
    expectedOutput: "මම කොන්ඩේ පාට කරන් ආවා කියල අම්මා මට හොදටම බැන්නා.",
  }, 
 {
    id: "Pos_Fun_0019",
    input: "mokoo vennee me tikee?",
    expectedOutput: " මොකෝ වෙන්නේ මේ ටිකේ?",
  }, 
 {
    id: "Pos_Fun_0020",
    input: "giya sathiyee ara paarsalaya aavaadha ? ekee monavadha thibunee?",
    expectedOutput: "ගිය සතියේ අර පාර්සලය ආවාද ? එකේ මොනවද තිබුනේ?",
  }, 
 {
    id: "Pos_Fun_0021",
    input: "mama adha kaduvela  yanavaa",
    expectedOutput: "මම අද කඩුවෙල  යනවා",
  }, 
 {
    id: "Pos_Fun_0022",
    input: "giya sathiyee oyaa panthi aavee naehae needha?",
    expectedOutput: "ගිය සතියේ ඔයා පන්ති ආවේ නැහැ නේද? ",
  }, 
 {
    id: "Pos_Fun_0023",
    input: "gaerij ekata vaahane hadhapu salli dhunnadha? ",
    expectedOutput: "ගැරිජ් එකට වාහනෙ හදපු සල්ලි දුන්නද? ",
  }, 
 {
    id: "Pos_Fun_0024",
    input: "mama ee potha mula idhalama kiyavalaa thiyenavaa oyaa ee potha kiyavalaa naehae dha?   ",
    expectedOutput: "මම ඒ පොත මුල ඉදලම කියවලා තියෙනවා ඔයා ඒ පොත කියවලා නැහැ ද? ",
  }, 
 {
    id: "Pos_Fun_0025",
    input: "adha nam vahi vagee needha?",
    expectedOutput: "අද නම් වහි වගේ නේද?",
  }, 
 {
    id: "Pos_Fun_0026",
    input: "mama kavadhaavath sikarat bilaa naehae ",
    expectedOutput: "මම කවදාවත් සිකරට් බිලා නැහැ ",
  }, 
 {
    id: "Pos_Fun_0027",
    input: "heta vedhdhi meeka karaganna baeri vunoth mata exam  lakunu adu veevi ",
    expectedOutput: " හෙට වෙද්දි මේක කරගන්න බැරි වුනොත් මට exam  ලකුනු අඩු වේවි.",
  }, 
 {
    id: "Pos_Fun_0028",
    input: "hariyata vaeda kaloth exam eka amaaru vena ekak naehae ",
    expectedOutput: "හරියට වැඩ කලොත් exam එක අමාරු වෙන එකක් නැහැ ",
  }, 
 {
    id: "Pos_Fun_0029",
    input: "chaanaka sir aluthin car ekak aran thibbaa eekanam maru vaahanee",
    expectedOutput: "චානක sir අලුතින් car එකක් අරන් තිබ්බා ඒකනම් මරු වාහනේ" ,
  }, 
 {
    id: "Pos_Fun_0030",
    input: "iiyee nam aege amaaruvatath ekka aedhata  vaetuna gaman nindha giyaa",
    expectedOutput: "ඊයේ නම් ඇගෙ අමාරුවටත් එක්ක ඇදට  වැටුන ගමන් නින්ද ගියා",
  }, 
 {
    id: "Pos_Fun_0031",
    input: "exam eka laga thiyaagena mokadha oyaa mee pissu natannee?",
    expectedOutput: "exam එක ලග තියාගෙන මොකද ඔයා මේ පිස්සු නටන්නේ?",
  }, 
 {
    id: "Pos_Fun_0032",
    input: "kavishka mata note tika ikmanata dhunnanm mata paadam karanna ganna thibbaa",
    expectedOutput: "කවිශ්ක මට note ටික ඉක්මනට දුන්නන්ම් මට පාඩම් කරන්න ගන්න තිබ්බා",
  }, 
 {
    id: "Neg_Fun_0033",
    input: "pinidhu thamaa haemadhaama apee kuppiya dhannee ",
    expectedOutput: "පිනිදු තමා හැමදාම අපේ කුප්පිය දන්නේ " ,
  }, 
 {
    id: "Neg_Fun_0034",
    input: "oyaa iyee rata kavee monavadha?  ",
    expectedOutput: "ඔයා ඊයේ රැට කැවේ මොනවද?  ",
  }, 
 {
    id: "Neg_Fun_0035",
    input: " ithinithinmeetikeemokadhavennee",
    expectedOutput: " ඉතින් ඉතින් මේ ටිකේ මොකද වෙන්නේ",
  },
];

for (const tc of testCases) {
  test(tc.id, async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/");
    const inputBox = page.locator(
      'textarea[placeholder="Input Your Singlish Text Here."]',
    );
    const outputBox = page
      .locator('div:has(> div.panel-title:has-text("Sinhala")) div.w-full.h-80')
      .first();
    await inputBox.fill(tc.input);
    //In here check expected output exactly matches the output
    await expect(outputBox).toContainText(tc.expectedOutput, {
      timeout: 15000,
    });
  });
}