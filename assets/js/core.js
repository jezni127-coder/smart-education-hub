/* SMART EDUCATION HUB - shared page logic (resources data, search, i18n, rendering). Cached by the browser instead of being repeated in every page. */
var PAGE = document.body.getAttribute("data-page") || "home";

  // Every Join button reads this one link.
  var CHANNEL_URL = "https://whatsapp.com/channel/0029Vb8fQgFLikg3ctFGBU24";
  Array.prototype.forEach.call(document.querySelectorAll("[data-join]"), function (el) { el.href = CHANNEL_URL; });

  var I18N = {
    en: {
      unit: "m",
      strataAria: "The five ocean depth zones, from the sunlit surface down to the deepest trenches",
      joinShort: "Join channel",
      eyebrow: "A/L Science · WhatsApp channel",
      h1: "The ultimate hub for A/L Science learners.",
      lede: "Free notes, past papers and model papers, shared by university-selected Science stream students.",
      joinWa: "Join on WhatsApp",
      seeSubjects: "See subjects",
      z1n: "Sunlight zone", z1d: "Where photosynthesis happens",
      z2n: "Twilight zone", z2d: "Light fades out",
      z3n: "Midnight zone", z3d: "No sunlight at all",
      z4n: "Abyssal zone", z4d: "Near-freezing, crushing pressure",
      z5n: "Hadal zone", z5d: "The deepest trenches",
      strataNote: "Ocean zones by depth. The deepest point, Challenger Deep, is about 10,935 m down.",
      subTag: "Subjects",
      subH: "Five A/L subjects, one place.",
      subIntro: "Pick your subject and find notes, papers and practice questions for it in the channel.",
      s1: "Biology", s2: "Chemistry", s3: "Physics", s4: "Combined Maths", s5: "ICT",
      matTag: "Free study materials",
      matH: "Everything you need to revise.",
      matIntro: "The study materials in the channel are free.",
      m1n: "Structured notes", m1d: "Topic by topic, easy to revise from.",
      m2n: "Past papers", m2d: "Practise with real exam questions.",
      m3n: "Model papers", m3d: "Get used to the format and pace of the exam.",
      m4n: "Term test papers", m4d: "Check your progress through the year.",
      m5n: "Study guides", m5d: "Plan what to study and how.",
      m6n: "Practice questions", m6d: "Extra learning materials to test yourself.",
      langsNote: "Material is shared in English, Tamil and Sinhala.",
      updTag: "Stay updated",
      updH: "More than study material.",
      updIntro: "Follow the channel for the updates that matter to A/L students.",
      u1: "Exam timetables", u2: "Educational opportunities", u3: "Competitions and challenges", u4: "Announcements", u5: "Doubt support",
      joinTag: "How to join",
      joinH: "Join the channel in 3 simple steps.",
      joinIntro: "You need WhatsApp on your phone.",
      st1n: "Tap the join button", st1d: "It opens the SMART EDUCATION HUB channel in WhatsApp.",
      st2n: "Tap Follow", st2d: "New posts appear in the Updates tab.",
      st3n: "Switch on notifications", st3d: "Use the bell icon so you do not miss a post.",
      finalH: "Start revising today.",
      finalP: "Follow SMART EDUCATION HUB for free notes, papers and updates.",
      foot: "SMART EDUCATION HUB · A/L Science learners",
      contactTag: "Promotions",
      contactH: "Promote with us.",
      contactP: "Want to promote an educational or career opportunity to A/L students? Message the channel owner on WhatsApp.",
      contactBtn: "Message on WhatsApp",
      libTag: "Resource library",
      libH: "Open and start studying.",
      libIntro: "Files and folders open in Google Drive in a new tab.",
      fAll: "All", open: "Open", kFile: "File", kFolder: "Folder"
    },
    ta: {
      unit: "மீ",
      strataAria: "சூரிய ஒளி படும் மேற்பரப்பு முதல் ஆழமான அகழிகள் வரையிலான ஐந்து கடல் ஆழ மண்டலங்கள்",
      joinShort: "சேனலில் இணை",
      eyebrow: "A/L அறிவியல் · வாட்ஸ்அப் சேனல்",
      h1: "A/L அறிவியல் மாணவர்களுக்கான முழுமையான தளம்.",
      lede: "இலவசக் குறிப்புகள், கடந்தகால வினாத்தாள்கள், மாதிரி வினாத்தாள்கள் ஆகியவை பல்கலைக்கழகத்துக்குத் தெரிவான விஞ்ஞானப் பிரிவு மாணவர்களால் பகிரப்படுகின்றன.",
      joinWa: "வாட்ஸ்அப்பில் இணையுங்கள்",
      seeSubjects: "பாடங்களைப் பார்க்க",
      z1n: "சூரிய ஒளி மண்டலம்", z1d: "ஒளிச்சேர்க்கை நடக்கும் இடம்",
      z2n: "அந்தி மண்டலம்", z2d: "ஒளி மங்கத் தொடங்கும்",
      z3n: "நள்ளிரவு மண்டலம்", z3d: "சூரிய ஒளியே இல்லை",
      z4n: "ஆழ்கடல் மண்டலம்", z4d: "உறைநிலைக்கு அண்மித்த குளிர், பெரும் அழுத்தம்",
      z5n: "ஹேடல் மண்டலம்", z5d: "மிக ஆழமான அகழிகள்",
      strataNote: "ஆழத்தின்படி கடல் மண்டலங்கள். மிக ஆழமான இடமான சலஞ்சர் டீப் சுமார் 10,935 மீ ஆழத்தில் உள்ளது.",
      subTag: "பாடங்கள்",
      subH: "ஐந்து A/L பாடங்கள், ஒரே இடத்தில்.",
      subIntro: "உங்கள் பாடத்தைத் தேர்ந்தெடுத்து, அதற்கான குறிப்புகள், வினாத்தாள்கள், பயிற்சி வினாக்களைச் சேனலில் பெறுங்கள்.",
      s1: "உயிரியல்", s2: "இரசாயனவியல்", s3: "பௌதிகவியல்", s4: "இணைந்த கணிதம்", s5: "தகவல் தொடர்பாடல் தொழில்நுட்பம் (ICT)",
      matTag: "இலவசப் படிப்பு உதவிகள்",
      matH: "திருப்புதலுக்குத் தேவையான அனைத்தும்.",
      matIntro: "சேனலில் உள்ள படிப்பு உதவிகள் இலவசம்.",
      m1n: "ஒழுங்கமைக்கப்பட்ட குறிப்புகள்", m1d: "தலைப்பு வாரியாக, திருப்புதலுக்கு எளிதாக.",
      m2n: "கடந்தகால வினாத்தாள்கள்", m2d: "உண்மையான பரீட்சை வினாக்களுடன் பயிற்சி செய்யுங்கள்.",
      m3n: "மாதிரி வினாத்தாள்கள்", m3d: "பரீட்சையின் வடிவத்தையும் வேகத்தையும் பழகுங்கள்.",
      m4n: "தவணைப் பரீட்சை வினாத்தாள்கள்", m4d: "ஆண்டு முழுவதும் உங்கள் முன்னேற்றத்தைச் சரிபாருங்கள்.",
      m5n: "படிப்பு வழிகாட்டிகள்", m5d: "எதை, எப்படிப் படிப்பது என்று திட்டமிடுங்கள்.",
      m6n: "பயிற்சி வினாக்கள்", m6d: "உங்களைச் சோதித்துக்கொள்ள கூடுதல் கற்றல் உதவிகள்.",
      langsNote: "ஆங்கிலம், தமிழ், சிங்களம் ஆகிய மொழிகளில் பகிரப்படுகிறது.",
      updTag: "தகவல்கள்",
      updH: "படிப்பு உதவிகளுக்கும் மேலாக.",
      updIntro: "A/L மாணவர்களுக்குத் தேவையான தகவல்களுக்குச் சேனலைப் பின்தொடருங்கள்.",
      u1: "பரீட்சை நேரசூசிகள்", u2: "கல்வி வாய்ப்புகள்", u3: "போட்டிகளும் சவால்களும்", u4: "அறிவிப்புகள்", u5: "சந்தேகங்களுக்கு உதவி",
      joinTag: "இணைவது எப்படி",
      joinH: "3 எளிய படிகளில் சேனலில் இணையுங்கள்.",
      joinIntro: "உங்கள் கைபேசியில் வாட்ஸ்அப் இருக்க வேண்டும்.",
      st1n: "இணைவதற்கான பொத்தானைத் தொடுங்கள்", st1d: "வாட்ஸ்அப்பில் SMART EDUCATION HUB சேனல் திறக்கும்.",
      st2n: "Follow ஐத் தொடுங்கள்", st2d: "புதிய பதிவுகள் Updates தத்தலில் தோன்றும்.",
      st3n: "அறிவிப்புகளை இயக்குங்கள்", st3d: "எந்தப் பதிவையும் தவறவிடாமல் இருக்க மணி ஐகானைப் பயன்படுத்துங்கள்.",
      finalH: "இன்றே திருப்புதலைத் தொடங்குங்கள்.",
      finalP: "இலவசக் குறிப்புகள், வினாத்தாள்கள், தகவல்களுக்கு SMART EDUCATION HUB ஐப் பின்தொடருங்கள்.",
      foot: "SMART EDUCATION HUB · A/L அறிவியல் மாணவர்கள்",
      contactTag: "விளம்பரம்",
      contactH: "எங்களுடன் விளம்பரம் செய்யுங்கள்.",
      contactP: "A/L மாணவர்களுக்கு ஒரு கல்வி அல்லது தொழில் வாய்ப்பை அறிமுகப்படுத்த விரும்புகிறீர்களா? சேனல் உரிமையாளருக்கு வாட்ஸ்அப்பில் செய்தி அனுப்புங்கள்.",
      contactBtn: "வாட்ஸ்அப்பில் செய்தி அனுப்புங்கள்",
      libTag: "வளங்கள் நூலகம்",
      libH: "திறந்து படிக்கத் தொடங்குங்கள்.",
      libIntro: "கோப்புகளும் கோப்புறைகளும் புதிய தத்தலில் Google Drive இல் திறக்கும்.",
      fAll: "அனைத்தும்", open: "திற", kFile: "கோப்பு", kFolder: "கோப்புறை"
    },
    si: {
      unit: "මී.",
      strataAria: "හිරු එළිය වැටෙන මතුපිටේ සිට ගැඹුරුම අගාධ දක්වා සාගර ගැඹුරු කලාප පහ",
      joinShort: "නාලිකාවට එක්වන්න",
      eyebrow: "උසස් පෙළ විද්‍යා · WhatsApp නාලිකාව",
      h1: "උසස් පෙළ විද්‍යා ශිෂ්‍යයන් සඳහා සම්පූර්ණ මධ්‍යස්ථානය.",
      lede: "විශ්වවිද්‍යාලවලට තෝරාගත් විද්‍යා අංශයේ සිසුන් විසින් බෙදාගන්නා නොමිලේ සටහන්, පසුගිය ප්‍රශ්න පත්‍ර සහ ආදර්ශ ප්‍රශ්න පත්‍ර.",
      joinWa: "WhatsApp හි එක්වන්න",
      seeSubjects: "විෂයන් බලන්න",
      z1n: "හිරු එළිය කලාපය", z1d: "ප්‍රභාසංශ්ලේෂණය සිදුවන තැන",
      z2n: "සන්ධ්‍යා කලාපය", z2d: "ආලෝකය අඩු වීමට පටන් ගනී",
      z3n: "මධ්‍යරාත්‍රී කලාපය", z3d: "හිරු එළිය කිසිසේත් නැත",
      z4n: "අගාධ කලාපය", z4d: "මිදෙන තරම් සීතල, දැඩි පීඩනය",
      z5n: "හේඩල් කලාපය", z5d: "ගැඹුරුම අගාධ",
      strataNote: "ගැඹුර අනුව සාගර කලාප. ගැඹුරුම ස්ථානය වන චැලෙන්ජර් ඩීප් මීටර් 10,935ක් පමණ ගැඹුරේ පිහිටා ඇත.",
      subTag: "විෂයන්",
      subH: "උසස් පෙළ විෂය පහ, එකම තැනක.",
      subIntro: "ඔබේ විෂය තෝරාගෙන, එයට අදාළ සටහන්, ප්‍රශ්න පත්‍ර සහ පුහුණු ප්‍රශ්න නාලිකාවෙන් සොයාගන්න.",
      s1: "ජීව විද්‍යාව", s2: "රසායන විද්‍යාව", s3: "භෞතික විද්‍යාව", s4: "සංයුක්ත ගණිතය", s5: "තොරතුරු හා සන්නිවේදන තාක්ෂණය (ICT)",
      matTag: "නොමිලේ අධ්‍යයන සම්පත්",
      matH: "පුනරීක්ෂණයට අවශ්‍ය සියල්ල.",
      matIntro: "නාලිකාවේ ඇති අධ්‍යයන සම්පත් නොමිලේ ලැබේ.",
      m1n: "සංවිධානාත්මක සටහන්", m1d: "මාතෘකා අනුව, පුනරීක්ෂණයට පහසු ලෙස.",
      m2n: "පසුගිය ප්‍රශ්න පත්‍ර", m2d: "සැබෑ විභාග ප්‍රශ්න සමඟ පුහුණු වන්න.",
      m3n: "ආදර්ශ ප්‍රශ්න පත්‍ර", m3d: "විභාගයේ ආකෘතියට සහ වේගයට හුරු වන්න.",
      m4n: "වාර පරීක්ෂණ ප්‍රශ්න පත්‍ර", m4d: "වර්ෂය පුරා ඔබේ ප්‍රගතිය පරීක්ෂා කරන්න.",
      m5n: "අධ්‍යයන මාර්ගෝපදේශ", m5d: "කුමක් කෙසේ ඉගෙන ගන්නදැයි සැලසුම් කරන්න.",
      m6n: "පුහුණු ප්‍රශ්න", m6d: "ඔබව පරීක්ෂා කරගැනීමට අමතර ඉගෙනුම් සම්පත්.",
      langsNote: "සම්පත් ඉංග්‍රීසි, දෙමළ සහ සිංහල භාෂාවලින් බෙදාගැනේ.",
      updTag: "යාවත්කාලීන තොරතුරු",
      updH: "අධ්‍යයන සම්පත්වලට වඩා වැඩි යමක්.",
      updIntro: "උසස් පෙළ සිසුන්ට වැදගත් තොරතුරු සඳහා නාලිකාව අනුගමනය කරන්න.",
      u1: "විභාග කාලසටහන්", u2: "අධ්‍යාපනික අවස්ථා", u3: "තරඟ සහ අභියෝග", u4: "නිවේදන", u5: "සැක දුරු කිරීමට සහාය",
      joinTag: "එක්වන්නේ කෙසේද",
      joinH: "පියවර 3කින් නාලිකාවට එක්වන්න.",
      joinIntro: "ඔබේ දුරකථනයේ WhatsApp තිබිය යුතුය.",
      st1n: "එක්වන්න බොත්තම ඔබන්න", st1d: "එය WhatsApp හි SMART EDUCATION HUB නාලිකාව විවෘත කරයි.",
      st2n: "Follow ඔබන්න", st2d: "නව පළ කිරීම් Updates ටැබයේ දිස්වේ.",
      st3n: "දැනුම්දීම් සක්‍රීය කරන්න", st3d: "කිසිදු පළ කිරීමක් මග නොහැරීමට සීනුව අයිකනය භාවිතා කරන්න.",
      finalH: "අදම පුනරීක්ෂණය අරඹන්න.",
      finalP: "නොමිලේ සටහන්, ප්‍රශ්න පත්‍ර සහ යාවත්කාලීන තොරතුරු සඳහා SMART EDUCATION HUB අනුගමනය කරන්න.",
      foot: "SMART EDUCATION HUB · උසස් පෙළ විද්‍යා ශිෂ්‍යයන්",
      contactTag: "ප්‍රවර්ධන",
      contactH: "අප සමඟ ප්‍රචාරය කරන්න.",
      contactP: "උසස් පෙළ සිසුන් වෙත අධ්‍යාපනික හෝ වෘත්තීය අවස්ථාවක් ප්‍රචාරය කිරීමට කැමතිද? නාලිකාවේ හිමිකරුට WhatsApp හරහා පණිවිඩයක් යවන්න.",
      contactBtn: "WhatsApp හරහා පණිවිඩයක් යවන්න",
      libTag: "සම්පත් පුස්තකාලය",
      libH: "විවෘත කර ඉගෙනීම අරඹන්න.",
      libIntro: "ගොනු සහ ෆෝල්ඩර නව ටැබයක Google Drive හි විවෘත වේ.",
      fAll: "සියල්ල", open: "විවෘත කරන්න", kFile: "ගොනුව", kFolder: "ෆෝල්ඩරය"
    }
  };
  // Resource library. Add new groups or items here; labels carry all three languages.
  function L(en, ta, si) { return { en: en, ta: ta || en, si: si || en }; }
  var EN_MED = L("English medium", "ஆங்கில மொழி மூலம்", "ඉංග්‍රීසි මාධ්‍යය");
  var TA_MED = L("Tamil medium", "தமிழ் மொழி மூலம்", "දෙමළ මාධ්‍යය");
  var RES = [
    { id: "bio", nameKey: "s1", code: "BIO", groups: [
      { t: L("Provincial full papers · Grade 13 · 2025 batch · 3rd term exam",
             "மாகாண முழு வினாத்தாள்கள் · தரம் 13 · 2025 குழு · 3ஆம் தவணைப் பரீட்சை",
             "පළාත් සම්පූර්ණ ප්‍රශ්න පත්‍ර · 13 ශ්‍රේණිය · 2025 කණ්ඩායම · 3 වන වාර විභාගය"),
        soon: L("More papers coming soon.", "மேலும் வினாத்தாள்கள் விரைவில்.", "තවත් ප්‍රශ්න පත්‍ර ඉක්මනින්."),
        items: [
          { n: L("Southern Province", "தென் மாகாணம்", "දකුණු පළාත"), m: "EN", k: "folder",
            note: L("Part 2 only, with marking scheme", "பகுதி 2 மட்டும், புள்ளித்திட்டத்துடன்", "2 වන කොටස පමණි, ලකුණු දීමේ පටිපාටිය සමඟ"),
            u: "https://drive.google.com/drive/folders/1qYYYRGdHwURPGnqtz93lilYz-cnD8nCJ" },
          { n: L("Western Province", "மேல் மாகாணம்", "බස්නාහිර පළාත"), m: "EN", k: "file",
            u: "https://drive.google.com/file/d/1ualaeY5yy63mncJsnt35E0nCzKE0OrQn/view?usp=drivesdk" },
          { n: L("Sabaragamuwa Province", "சப்ரகமுவ மாகாணம்", "සබරගමුව පළාත"), m: "EN", k: "file",
            u: "https://drive.google.com/file/d/12jYk6H8i3S8rR1dqC8-SmV8zRaTQZxTO/view?usp=drivesdk" },
          { n: L("Uva Province", "ஊவா மாகாணம்", "ඌව පළාත"), m: "EN", k: "file",
            u: "https://drive.google.com/file/d/1ZLejItI3lQvNqqbc17pSdPJV2e7W8zRt/view?usp=drivesdk" }
        ] }
    ] },
    { id: "chem", nameKey: "s2", code: "CHEM", groups: [
      { t: L("Unit 02 · Structure & Bonding · Tamil medium",
             "அலகு 02 · கட்டமைப்பும் பிணைப்பும் · தமிழ் மொழி மூலம்",
             "ඒකකය 02 · ව්‍යුහය සහ බන්ධන · දෙමළ මාධ්‍යය"),
        items: [
          { n: L("Theory book", "கோட்பாட்டுப் புத்தகம்", "න්‍යාය පොත"), m: "TA", k: "file",
            u: "https://drive.google.com/file/d/1Sfzx7kh8b6FjB6C_vmP-xqpo8r0uM1_r/view?usp=drivesdk" },
          { n: L("Revision book 1 + marking", "திருப்புதல் நூல் 1 + புள்ளித்திட்டம்", "පුනරීක්ෂණ පොත 1 + ලකුණු දීමේ පටිපාටිය"), m: "TA", k: "folder",
            u: "https://drive.google.com/drive/folders/1qAVtiN8pUmAh3WgFrP4IIRI9H5HhQr53" },
          { n: L("Revision book 2 + marking", "திருப்புதல் நூல் 2 + புள்ளித்திட்டம்", "පුනරීක්ෂණ පොත 2 + ලකුණු දීමේ පටිපාටිය"), m: "TA", k: "folder",
            u: "https://drive.google.com/drive/folders/1rcsnJnEd5StxwMCgtuS4uxo7qYQqVlz5" }
        ] }
    ] },
    { id: "phy", nameKey: "s3", code: "PHY", groups: [
      { t: L("Complete handwritten notes", "முழுமையான கையெழுத்துக் குறிப்புகள்", "සම්පූර්ණ අතින් ලියූ සටහන්"),
        items: [
          { n: TA_MED, m: "TA", k: "folder", u: "https://drive.google.com/drive/folders/1JtknF5oD3EaNhZNdEDqxaxReKUH5C1_f" },
          { n: EN_MED, m: "EN", k: "folder", u: "https://drive.google.com/drive/folders/148fmNsBClujASm-nyYWiPVA86quFbmxl" }
        ] },
      { t: L("Physics practical notes", "பௌதிகவியல் செய்முறைக் குறிப்புகள்", "භෞතික විද්‍යා ප්‍රායෝගික සටහන්"),
        items: [
          { n: TA_MED, m: "TA", k: "file", u: "https://drive.google.com/file/d/1ukl8Nb7LrLFos4DTzLpvNpQwCbiyWOUO/view?usp=drivesdk" },
          { n: EN_MED, m: "EN", k: "file", u: "https://drive.google.com/file/d/1-4AVN1tJJPCqAANkgJNDhSL9y7HL9Dk1/view?usp=drivesdk" }
        ] },
      { t: L("Practical guide", "செய்முறை வழிகாட்டி", "ප්‍රායෝගික මාර්ගෝපදේශය"),
        items: [
          { n: TA_MED, m: "TA", k: "file", u: "https://drive.google.com/file/d/1qorWtWsxk8nXj-QusZn3feW6XPJr7Chb/view?usp=drivesdk" },
          { n: EN_MED, m: "EN", k: "file", u: "https://drive.google.com/file/d/1YrdekKNp6x7Eo7rJgLkQakMrRGWRKIOn/view?usp=drivesdk" }
        ] }
    ] }
  ];

  // ---- Added resources. Row format: Name|Medium|f(file) d(folder) w(channel post)|id  (labels show in English for all 3 languages)
  var SK = { maths: "s4", ict: "s5", tech: "sTech", comm: "sComm", arts: "sArts" }, SN = { maths: "Combined Maths", ict: "ICT", gen: "General", tech: "Technology", comm: "Commerce", arts: "Arts" }, SC = { maths: "MATHS", ict: "ICT", gen: "GEN", tech: "TECH", comm: "COMM", arts: "ARTS" };
  (window.SEH_SUBJECTS || []).forEach(function (s) { SN[s.id] = s.name; SC[s.id] = s.code; });
  function url(k, i) {
    if (i.indexOf("http") === 0) return i;
    if (k === "f") return "https://drive.google.com/file/d/" + i + "/view?usp=drivesdk";
    if (k === "d") return "https://drive.google.com/drive/folders/" + i;
    return "https://whatsapp.com/channel/0029Vb8fQgFLikg3ctFGBU24/" + i;
  }
  function add(sid, title, rows) {
    var s = RES.filter(function (x) { return x.id === sid; })[0];
    if (!s) { s = { id: sid, nameKey: SK[sid], name: L(SN[sid]), code: SC[sid], groups: [] }; RES.push(s); }
    var seen = {}; s.groups.forEach(function (g) { g.items.forEach(function (i) { seen[i.u] = 1; }); });
    var g = s.groups.filter(function (x) { return x.t.en === title; })[0];
    if (!g) { g = { t: L(title), items: [] }; s.groups.push(g); }
    rows.trim().split("\n").forEach(function (r) {
      r = r.trim().split("|"); var u = url(r[2], r[3]), nk = r[0].toLowerCase() + "|" + r[1];
      if (seen[u] || g.items.some(function (i) { return i.n.en.toLowerCase() + "|" + i.m === nk; })) return;
      seen[u] = 1; g.items.push({ n: L(r[0]), m: r[1], k: r[2] === "d" ? "folder" : "file", u: u });
    });
    if (!g.items.length) s.groups = s.groups.filter(function (x) { return x !== g; });
  }

  // BIOLOGY
  add("bio", "Past papers + marking schemes", `
2019–2026 AL full papers + marking|TA|d|1REJU6WgIQTHSmVITZ8fQsy2BZGojlABz
2019–2026 AL papers + marking|EN|d|1BD83FReF0_T1RIVstmCrjvoDY81pmDVw
2026 AL batch full papers + marking|TA|d|1YiJsp1Q9AaLRVzHL5gZ9EeKYRNOj5rvl
Mora A/L papers 2015–2026|TA|d|1fJ7ip0xWp8i3m3c6qYqEOXrRmipQ6Q1p`);
  add("bio", "FWC term papers + schemes", `
1st term 2019–2027|TA|d|18dfUUjLO5yOi3OEB-RUCA2u9fOOPZbPg
1st term 2023–2027|EN|d|16OaZYJlNQo2-DZJDo_b8jS3DdZEWOKIW
4th term 2020–2025|TA|d|1lmQHThhlk3zVxDFadDm4u6eGobJFF4gQ
Central Province · Grade 12 · 3rd term (MCQ + essay)|EN|f|1jxvyk7HyewHvRCaEffzt7dsOBRzzy4yk`);
  add("bio", "Books & practical notes", `
AL Biology resource book|EN|d|1oCUR2bqw2gBz_JGZUQccpeIr115yO6wO
Practical guide|TA|f|1u90PvH-5xK_tqNhI332O7m93GKlGH_97
Practical complete note|TA|f|1k5F5zFwLQzLVj700NxIJSlkgnZbJQ7nC`);
  add("bio", "Handwritten short notes · English medium", `
Introduction to Biology|EN|f|1w3SSC3JBherh7z8AH6DXIiQLQoJIQCWm
Protista & Fungi|EN|f|1kyfRo9uXCb5ERzke11NmiK1oXxJcz5Sz
Plant form and function|EN|f|1CDjyfQGaI9ycrPXEKwiuVfTExUtJeeCU
Animal form and function|EN|f|1q-m3ULjupXVYbddY4Cj-sc6U5OxR8LZT
Unit 5 · Animal form and function (channel post)|EN|w|4041
Microbiology|EN|f|1TG0dJyY0pm2g2iNlhyR912lj5eWI2XTI
Invertebrates & Vertebrates|EN|f|1YON9nrc7pNmtocy7QeiyGnum2wkr06rS`);
  add("bio", "Unit-wise papers", `
Units 1–10 papers + answers|TA|d|16p1K-9RV2dfE36EaKXrB7mrHiQ_oQY8G
Unit 02|EN|f|1XJFR-j2jLFOvQKZKXmyUkpjeRVxXhefF
Unit 03|EN|f|18BNE_RbeEg42mi6stNLbWDaFRIxbW28D
Unit 04|EN|f|1quBLMlTEMP8g45Hp_7UuEMvUvK_SXwhe
Unit 05 – 12|EN|f|1GP7K9H3or2eFwTtR6Vc87tOZKopDK_xe
Unit 05 – 13|EN|f|187YOTdWAZDeII6CfzVmjU10B_TOV2AGI
Unit 06 & 07|EN|f|1jRZ6TOcyX5vuTtZG2Q6gOZ8m92JcUFMa
Unit 09|EN|f|1ExhQv6-XlX9GN0lmPTYQUlPvz03Uxclm`);
  add("bio", "Essays & MCQs", `
Essay collection|TA|d|14wEZBwuypYSw5FtvGcD57UxQV3el7qQ1
Essay collection|EN|d|13pMZmk6NzRFpluV-r_YsRGpz57y660n0
Classified structured essays · Unit 1–10 · 1990–2020|EN|d|1pAB5w5eO1q1L_S4yj0qi7Eyf4uXI7DE5
Classified MCQs · Unit 2–10 · up to 2020|EN|d|1dYLvXG1W-UdYPaQCINetD9D2amnqueLo
2000+ classified MCQ book|TA|f|13eHzCWKo6xpaNqIzaQ7bCKJ0x3nquovW`);

  // CHEMISTRY
  add("chem", "Past papers + marking schemes", `
2026 AL batch full papers + marking|TA|d|1qdOy1IcCCTGVpAwJihEVoib-f-O3JSry
Mora A/L papers 2015–2026|TA|d|1qtl5LTAC0YKcqZbk6Mq8s__cpUXNd4kI
2027 full papers (Amila Sir) · FP 1 – 9 + marking|TA·EN|w|4208
2027 full papers (Amila Sir) · FP 10 + marking|TA·EN|d|1JwjADXwEX2O17XUclTH0x6w2OHxRdm1e
FWC 1st term 2021–2027 (marking in English)|TA·EN|d|1TU3x2eOcK1BLwetwor6OTYP5EHao3iRz
FWC 4th term 2019–2025 (marking in English)|TA|d|1ZfA1WVYFM5TgnjARFP2_Y6mIJ2gRpvdE
Central Province · Grade 12 · 3rd term (MCQ + essay)|EN|f|11Kdli8ReaEafI0APmjHz2rFo5dnuHXEa
2000+ classified MCQ book|TA|d|1BU2qC0gfVAUmyW0k1j0v6B2z-CKut3u0`);
  add("chem", "Complete handwritten notes · Tamil medium", `
Atomic Structure|TA|f|1HZXT3zpYddDPau07fxL_XPtgWB3pUskg
Structure and Bonding|TA|f|1syYSJNydieiVObBWHB3Xe082xcABIh_B
Chemical Calculation|TA|f|1nyAqH_9lE-yXhuuuBk7D_4Ulsc-_nUpu
Gases|TA|f|1XE-PdSQpXDp_jE2so6pgzcDl4SS6byYT
Energetics|TA|f|1A5erncAlm8iXe12_vHKgEOaMX7eAlLvs
Inorganic Chemistry|TA|f|1ZZaOmfLwDB5fq-FRdqeShQQmmziGvKWb
Organic Chemistry|TA|f|1_zTcUoKVQFbO8BkEY80CYRYuG2PEHQJU
Chemical Kinetics|TA|f|1JL77KT9g6vGdV_PKR0ALbkyJhZzPSAn6
Equilibrium|TA|d|14Rk5SIJfxwU3GFilhih5hDkikMwlFy-c
Electrochemistry|TA|f|18Q9gOqLEiWYMevQLAD9i7y9gh4s1qN6c`);
  add("chem", "Complete handwritten notes · English medium", `
Atomic Structure|EN|f|1Lh8dQUfmOW7wUqJmjHyIesGFYG2jm8ku
Structure and Bonding|EN|f|1TTOeJXpvsOCrGpZPkJEINDh6Nnl75kfa
Chemical Calculation|EN|f|1G95RJ-vwAlr7lLJ6h9Wb8ljETDBi9wbQ
Energetics|EN|f|1kAW5_lxVyQdZkr_T209YZCeiALHzkAN_
Inorganic Chemistry|EN|f|1SueaJDidZpb_1x2vbFPOLqgbOLEQM2Eh
Organic Chemistry|EN|d|1gUlDS6X-HGevYSERKDnKRM_rukIjl6Pe
Chemical Kinetics|EN|f|1poFWWprFu_LkuoqV-0_SSNszC24PqR0G
Equilibrium|EN|f|1XMMRN5tkHe2hMogEvsjybjyVHfMkuL9O
More notes · Section 01|EN|d|1GrdH4XugAKPkWWvwr6z9MMh8zQUFp_2a
More notes · Section 02|EN|w|4080`);
  add("chem", "Amila Sir · Tamil medium theory books", `
Unit 01 · Periodic Trends|TA|f|1ULK3Hn-7ZH-_IV2mcLLp17_92q7R-4E4
Unit 04|TA|d|1iDhciwCWkJsp-AXTo8EP36tlEwgOvJVD`);
  add("chem", "Unit 02 & 03 · Bonding, Calculation, Redox", `
Unit 02 quick recap · Primary & secondary interactions|TA·EN|w|4116
Unit 03 revision books with practice Q&A|TA·EN|d|1aygmUQnvnyFsFOjnunrM-f8lTj8inb3f
Unit 03 Redox revision book|TA|f|13YVrE-SfDLKl571ni2Xxc9aiQmc1Np8J
Unit 03 Redox revision book|EN|f|1x3U5Y2jfXLUKVibnF6fbcsTUf5VkIlBa
Redox completed tute|EN|f|1HSu2zPYYyAzzweX8_gF8Dj-7pyHpeugk`);
  add("chem", "Unit 06 · Inorganic Chemistry", `
Inorganic Night completed tute (Amila Sir)|EN|f|1KTLm9rPkmDoGO_g8tGA7ajsJiGLKTlMc
Inorganic Night tute|EN|f|1r5hgj0Vxo2a3WntO9qp-rCJNcHdL7HIg
Completed note|TA|f|1cr7U3NlYMIh4668AXNUZN_-IO6FM5qvL
Complete short note|EN|f|1P_1XXMSbkCImugTuFpRUggVtQs8QoN_q
Special short note|EN|f|17USv9l6RPVhVWTUY3zZxmhE3VhE54xA9
Complete notes · groups, d/s-block, qualitative analysis|EN|d|1kpOJ4Xzg_9gl-ISf8U9YC8XUbqYPbpkb`);
  add("chem", "Unit 07–10 · Organic Chemistry", `
Theory books 1–3 (Amila Sir)|TA·EN|d|1fWD8UAxFGPdJY0OTv4CPaqwKghUWu02n
Organic conversion practice sets|TA·EN|d|1A6lREj-PhvDkSWnMQ7MRAa2epbPA4pj
Organic reactions (summary)|TA·EN|d|14qyRksgDKowa-IiF3OxaEjmd9vLG084v
Organic mechanisms|TA·EN|d|1pXIe-G-619Wgz72N1aYBYVAHbOfyjTQE
Organic reactions chart|TA·EN|f|1rd_11WVe6-tcb9xnkXnNzv_Rl683XOJx
Organic identification tests|TA·EN|f|1AmDuQha-ThJ9AHE-f4sSLzpRh-8KIOTw
Organic explanation workbook|EN|f|1u611_9VDf8oSC8dRDWJPSTI6RRcdkcl3
Workbook completed tute|EN|f|1rCwQ_I339Dfdur8G5RaMw4r8QoNJFd7c
Short notes 1|TA|f|1KkwWLZOv3b7QPExLU5-foEii1oMv4Re2
Short notes 2|TA|f|1GdQFU-XmT8xN-Ns0g6--Ezclu4nUNyxZ
Organic reactions 1|TA|f|1CzjVqCOyThRTxrdAl5f7CJpKW06cI_R5
Organic reactions 2|TA|f|1HGwtajJBMndQ2RJTUJ7acq_5i7Pae1oA`);
  add("chem", "Unit 11 · Chemical Kinetics (Amila Sir)", `
Handwritten note|EN|f|1FnL0rNeUqXSdFxh29Vab06sX7Sdbmipn
Short note|EN|f|18-VrSkEAcAs-MjtUuPhkkRKUfNmBfZ95
Past paper MCQs|EN|f|1ga2us70Fa1RjHbSw5UvCUGclXM4aIqD7
MCQ points|EN|f|12Osq_tb9qfVKNWPCT5ZsfmRd-EMjgBaU`);
  add("chem", "Unit 13 · Electrochemistry (Amila Sir)", `
Theory book|TA|f|1Fu2VjPhAPCjZ06tEh8RUUgl-NTBoQG9A
Theory book|EN|f|1_I1qFTS_M8HSsZPqKO-QqEascbKC7WaL
Completed theory tute|EN|f|1NLB_uwkMsKc-Jn6HisxWOpp5BpMbbIxN
Past paper MCQs 2019–2025 with answers|TA·EN|d|1-S0lhbiYFHoNqTaQX7Dfo0wRQOJj9ARn`);
  add("chem", "Industrial Chemistry · English medium", `
Theory books|EN|d|1i19sacBMim_zo6hLvzAITKoBb_xg-DVb
Review book|EN|f|1-IQfYUOelutbY9Utx4EXx72yVe9KIkz0
MCQ points|EN|d|1otAD88DcCHLW53xjrbsZ-gzTo1BdH_t3
Production short notes|EN|f|1K-yf_VaVQU4dryfdVhosW2M0Rtk2lFiy`);
  add("chem", "Coordinate Complexes", `
Past paper essay questions 2015–2024|EN|f|1WofV3VP50l1NJ1R-8qsgxcfUVouMhyIb
Answers to the essay questions|EN|f|19AdjF9AIx58MCny9_Z6YSJYQJmIuH-4T`);

  // PHYSICS
  add("phy", "Past papers + marking schemes", `
2026 AL batch full papers + marking|TA|d|1MQ1PcasUC7nNXJliivCp2xO-VIscIsNS
Mora A/L papers 2015–2026|TA|d|1OCwA88oPGRO7n3YK_uaNkosy66EPR-yI
FWC 1st term 2019–2027 (few markings in English)|TA|d|1aaWQ26JEDFacG7ZiplJm-KD05qll4h1C
FWC 1st term 2023–2027|EN|d|1lbe3VFJp3EDjXWE6ZSLUHQPjRmUp5i8V
FWC 4th term 2019–2026|TA|d|1GnYsrXIlo7aQa53_PhOcqxz0qzvMo4Qn
Central Province · Grade 12 · 3rd term (MCQ + essay)|EN|f|1fst0_oog1vrGTMI63akPeBKbMcV61e4V
AP Sir main paper 1 + reviews|TA·EN|d|1OzHmzwJBARmG-y64hBXfAF2mgKY-q8Zy
AP Sir main paper 2 + reviews|TA·EN|d|1IKDGeqEUVtxqqIsriNY26TkKWE7bIiIc
AP Sir main paper 3 + reviews|TA·EN|d|1pFdbDUfFiA15tlyWahX9SudOK6nrJ6y8
2028 batch · 360° paper discussion papers + marking|EN|d|1fb4sMzsRfJ1txajzVpRNYrHCQjjbO59m
2000+ classified MCQ book|TA|d|1_MdJQfTqL1LZstoHxgpDsVqKtaZZDMWh`);
  add("phy", "Formulas, short notes & resource book", `
Important formulas|TA|f|1P5CEBOxVqei0ZZp4KAZkw6lmNK90rWjx
Full short note · Unit 01–11|TA|f|1w-bdBU2VxRPo8szI9oUxPtwTabk05ako
Full short note · Unit 01–11 (part 1)|EN|f|1rKHaDgP_J_hG1PmqJ-jOACzkfpDktsKH
Full short note · Unit 01–11 (part 2)|EN|f|1jGz6QfPRy4fFqqAjAUgdE4n52rlh6XR9
Resource book|TA|d|1KFScLK-Vh7ThsOKAQXjZS50I9kPxdhSR
Circular Motion short note (Janindu Sir)|EN|f|1u_ON4OVU8aNrN42Z5Wu641pnTVij6nvB
Measurement & Mechanics short note 1 (Janindu Sir)|EN|f|1amUwnlEEy8GWa7zDTEq5Ev954RmkiEzs
Measurement & Mechanics short note 2 (Janindu Sir)|EN|f|1KFBy3zR5ycM3ZUHchsh5k-U2aehbZ-dP`);
  add("phy", "Handwritten notes by unit · Tamil medium", `
Unit 01 · Measurement|TA|f|12GdWYT6eQwvXfhBnB5-t-ie6toy9nHmZ
Unit 02 · Mechanics|TA|f|1TiOupiDHa6BSpmKKXxo67jVuPJCy0M1x
Unit 03 · Light|TA|f|1_KqtDJyuzleVhXVpWMIBOsWXdR7vp2NI
Unit 03 · Sound|TA|f|1QFkWqy0X6ZiAGsWK6w2o2gLnmimk5pl5
Unit 04 · Thermal Physics|TA|f|1VCoeVSlm692ugELg9Uk1iwgLwrCGg3Gs
Unit 05 · Gravitational Field|TA|f|1bLxpnvElx7FqOWhIIBTtvCSkHv1u-2av
Unit 06 · Electric Field|TA|f|108wD01SWwRI6Ok2JKsKhM3CBv_RSeTAg
Unit 07 · Magnetic Field|TA|f|10XTjh7UvPi-sGPhpUb5J8NVFLoE9EAkb
Unit 08 · Current Electricity|TA|f|1AsqausTDeHBewYxQ3YE4Z27SdigTb2gt
Unit 09 · Electronics|TA|f|1reh8JzuXjemK1XaGNzuDq_5fYm1ZIy8B
Unit 10 · Properties of Matter|TA|f|1TtRh5tLuZFsAr3vQ3_unSeWdzdPQWGjw
Unit 11 · Matter and Radiation|TA|f|1EHREAZDu4OQzvqdNrTNi70byfx0lkW83`);
  add("phy", "Practical resources", `
Practical guide book (with removed practicals)|TA|f|10GBrwLFryCX95WHtUC1GKCmAPF5WMvT7
Practical handwritten note|TA|f|1pr9NzkceY-6BT1rR3yiROBbEOTDdPjSm
Practical handwritten · Mechanics|EN|f|1_KNdUdt2XDjV7aGqwJ4j1rm7H9x2bFip
Practical handwritten · Light|EN|f|1hj72dBLXzNdBhr_6nm4Tqkxx4iyhz-m7
Practical handwritten · Sound|EN|f|1nDTu1qmlk1Ekf6M5hlvWUwjOT2q7IZHa
Practical handwritten · Thermal Physics|EN|f|147ou45PFvvxAsSi26b-0VeGxVoNt3Rqp
Practical handwritten · Current Electricity|EN|f|1q28texCAyhfci7VDAoSQe0Kl-7FQ7Xka
Practical handwritten · Properties of Matter|EN|f|1UGfWkMKEfSfA2BVo8yrNePQz7inr9ONW`);
  add("phy", "Theory tutes · Tamil medium", `
Viscosity (Anuradha Perera Sir)|TA|f|1m7yD6ARgeq9HkLtRHK26rCEEaTAQR2gR
Elasticity|TA|f|192uIwy2iyUrq0b5qVGh2D3vDc_kLEmkj
Surface Tension|TA|f|120Wvemi-ldEwZi1aZNK-Fc8O1vgwuw8O
Matter & Radiation|TA|f|1tK2TpixkmeBOahr6ed2_ajakGiqnI8wD
Gravitational Field|TA|f|16hCaniU29A9s_d_ui-44ZFjijuNl2AEz
Gravitational Field tute reviews|TA|f|19jT5SjhkZp_s5-enXCAgPfbIDpNLJEa8
Gravitational Field (more)|TA|d|17DkTqRd2ZDwmLJ4l5M24naQL9hYyIwh3
Properties of Matter|TA|d|1W22HvFnw9wO7E2gSia40HGa7BjExliQI
Simple Harmonic Motion|TA|f|1o6rMy4KH1swRdPlSd2U1anZlHpANCkB6
Gas Laws|TA|f|1fSAYItmwvS78rO27GIGFoEqA87YodUtE
Mechanics · force, friction, momentum, vectors, work & energy…|TA|d|1iGAwpAGzAMc3cQ9TBRqs1RTmpH3deARk`);
  add("phy", "Theory tutes + practice questions · English medium (Janindu Sir)", `
Vectors & Motion|EN|d|1HvSItWV0HzBY3_BytcWyfaoKVPdFQTkm
Work, Power & Energy|EN|d|1TvGDkyjZcihd5_a3KRmrz6oL-7ttc_hI
Waves & Oscillations|EN|d|1KDnFMPshA1NapKK_3oaTBEmNdZMUFdat
Waves & Oscillations · full lesson recordings|EN|y|https://www.youtube.com/playlist?list=PL7FOn9MKzQv9_-a8FJNmEhi2Af21e3oVj
Coplanar Forces|EN|d|1b7t7UFR2oaypeWsJNg0VmZAd4wpBXPw9
Fluid Mechanics|EN|f|1SSfECiRmGHzF3GhUmjmmhZUPY8pkr4gr
Light|EN|f|1Xh_W1gzn6p3ySUvMbZ26Fgwd1j3kOSTX
Matter & Radiation|EN|f|1wIzjE32E5UrvjEgCbCFbsLHQPFh3pnyK
Gravitational Field|EN|d|1R1Mh4jVmv60YSj1EYe_WvVBwB4aoW7hL
Electrostatic Fields|EN|f|1a-DDPEjo6WB2_Wf8eeG9OV9sm1jZSzQZ
Thermal Physics|EN|d|1_P-19QlajnmzDVRCKEfJ0__ksgL7lA1h
Properties of Matter|EN|d|1rfbSmtUJHFBUaJZIFy1hy99aBgsRjDeE`);

  // COMBINED MATHS
  add("maths", "Past papers + marking schemes", `
Mora A/L papers 2015–2026|TA|d|1vm5NM6R3V4wMK6wXW1wv16Ka5e-N0eAM
FWC 1st term 2022–2027|TA|d|1KURS3-DRb9tWesuo0pb510fFGG41Rzud`);

  // ICT (GIT)
  add("ict", "GIT · 2027 students", `
Short notes|TA|f|1xDmoflS7dnmdlYfk5fWXziZzz2xoDQqH
Short notes|EN·SI|f|1lWV6S8W7qaUFcvJOcJ92-RCHY0Mw3K_j
Complete note|EN|f|1QzSSPd9qvkZglhqnjw82m-XGrWZAkSSX
Teacher's guide|TA|f|1B8Jd1_IX3X0ollkbqfieMWnCwvr3k9vm
Teacher's guide|EN|f|1tlNQz1uIfiZi8DwLMp2eZi8fVwYcVn8T
Past papers + marking schemes 2019–2025|TA|d|10rHaCjYk9Uu_Xf_KfU8JlT331k7edSZs
Past papers + marking schemes 2019–2025|EN|d|18yMgXTC6Ki44OeGVBYrsxSMlVCNdQ-DI`);

  // GENERAL
  add("gen", "A/L Z-score cut-off marks", `
2019|EN|f|1U2rETwfoySaF73CI8NTvrcSFmZDs0-IX
2020|EN|f|1MS8BNVUAAWHIBLGqvRJ-BN7mfFPyzqho
2021|EN|f|1eoXn8mAmklC8_cZjORkT6tihAUB3pbPu
2022|EN|f|1dtAIAFvQjdrQaIJ93YgnCF0bJbeMX-Ay
2023|EN|f|1WRc3y-sctP2QzcsdDfTA5QYBOPJlTKJF
2024|EN|f|1v_WPt3QKIHnzmblHyBao6V9oYEBCUG5c
2025|EN|f|1hWVW5C9RPLypUg8S67nZNde5uOZr9mIi
2026|EN|f|1W8PZcu_mH6l-5ZKoVBE5dwGwZoQhSOeu`);
  add("gen", "2026 AL batch · final exam papers + marking · Science stream", `
All papers (GCE AL final exam)|TA|d|1_w6_pQqz3puyEVpp8Q0RV8x2x7n7iGKS
Eastern Province|TA|d|1wOD_Kgy9UrOr02j4UeeTPw6nPOQ07qk8
Ministry of Education (MOE)|TA|d|1CH13mhqGlEZW3rMe1fEuzX3objtTVDCp
Northern Province|TA|d|1FDCleMnTb2UkJ7F9GSVZmLxIdGHnSUzA
GMSA|TA|d|1Hd-Lklp1yy3wY0LvCtEqIB5oT0dImCXr
Dream Way|TA|d|1yh6tfZDo834yohbJqq5oLq1LcbGnhFyj
AAE|TA|d|1qWm67XrD0MltjCxums2g7Neit-O_ehla`);
  add("gen", "Exam info", `
FWC exam time table|EN|w|4011`);


  // ---- round 2 resources
  add("bio", "Diagrams · English medium", `
Diagram 01|EN|f|1GhGlq1kgfJZnFevgmYCB1FPNegsLSG8q
Diagram 02|EN|f|1PRowUbvHyF8r_GxHjk3VYhhIWGgCj6bl
Diagram 03|EN|f|1hiP7aaGO3g5hizpMQ7o8aRxK78ZXwn-Y
Diagram 04|EN|f|1VzFUjOGkN4q29bC1ROp1UuCLpaSJTgFV
Diagram 05|EN|f|1hvhEUZl6JoxBIxwRKgkdN83KGwF0uMJm
Diagram 06|EN|f|1dgJX4NpPGxJ4RViD9Ctal295CQ-RQcbU
Diagram 07|EN|f|1c6TN_8lgEERWc2WhnYOkPJzk-pl5pSZP
Diagram 08|EN|f|1i9hOIbG2qTjbjSC-TP5K_5cNtECgNFD_`);
  add("bio", "Theory & practical notes · English medium", `
Practical note 01|EN|f|1DmM-jN82i1Pgx39qQL64ArMsx8t4exGQ
Theory note 01|EN|f|13ePvX_kcRE6fvqrR9NVBrb-G98YgDKp-
Theory note 02|EN|f|1VJ3FDQ37XVUjTb-gw0Yl0fbWU7Qnmi41
Theory note 03|EN|f|12R8KCD4GDpzgjPomXQeHfIMQ2XGEtwG-
Theory note 04|EN|f|1AEiKO-AMxz808dX5laGdVxcpTZmjJgj8
Theory note 05|EN|f|1t-rBdWYqXZZoIwytfmQldj-rtNvFwyEv
Theory note 06|EN|f|18I7Nn3nj6hkKmGuIPWd90NuHQDDfSFlz
Theory note 07|EN|f|1NoxkaEHxdZUpR-WtAwdJ6U5g3oOZZsD1
Theory note 08|EN|f|1WB9VJcynVQzxvx-LRqdB0nzS9anHmBo0`);
  add("bio", "English medium resource folders", `
All Biology resources|EN|d|1BZI8v0ZZZ_9iN2O3MwXKXsvTOxCFP2DM
Past papers|EN|d|12kz8EsLQNDGgoSLyU2bjG9UJ2dmL-ftg
Marking schemes|EN|d|1qexKe5qNZkMwCCpa4Ze8qB54NAftDbGg
Resource book|EN|d|1idiGUtqLU_2pUZXuDDFkZ6ShdMCyyDPX`);
  add("bio", "Tamil medium library", `
2000+ questions|TA|d|1PXqwIbZPOui5ZeZdAHbbdLHz4z1W0L62
Elaborations|TA|d|1yI_UGHhBjAYFwLfnnLgFodmzoESW0Hav
Mora papers|TA|d|1pfNMfjAkwAh447IouwYFeVIYGusP2yF8
Past papers|TA|d|1nx9tjW1YV4w0j0pGjBOeC5baIQVQ_Hfu
Practical book|TA|d|132tPEYIbjH-asRjU6dzowpzzWrVys8CM
Resource books (updated)|TA|d|1h_lU-zTkFic5so27X5Y3kGWtGaII6wmG
Self study book|TA|d|1H2XV6_DdpPRvAuOCBTUh1t5nc_B5A5pn
Support seminar papers|TA|d|1MfeCptlf3TzLZHacZlVGreWVDnLMlCBp
Syllabus|TA|d|1Nc0REfO_cs1V52eRYxC9kASvfYZg3Txc
Teacher's guide|TA|d|1TXgDhc72H8n21imXftEMrEWf4NONgVbW`);
  add("bio", "2024 final model papers · Tamil medium", `
AUSDAV 2024|TA|d|1BYdrnhNoCxVkHdCxR-qrgKqUwpVBApSK
Central Province|TA|d|1QUU0QjBm65vy0JC9e19e0_9JrHogu20W
Dream Way 2024|TA|d|1YMys80r-nrCn4UABdpDAMwS0xOxnui7T
FWC 2024 · 6th term|TA|d|1i6FPvS7fZDLGy8SMXKWpVFxJ7ISx7jUZ
GMSA Ampara|TA|d|1QpnHPk5k39g63Qdz0ko65KLYchH7vgvP
Moratuwa 2024|TA|d|1CgMreoJYm_A9lgjHQXXyQjGCETrzBlpz
Moulana Sir|TA|d|1tdxTAvHPEC7mif1SJbjxoRUmtBnVga5R
Northern Province · 6th term|TA|d|1TD73HRYXPaP6j46SSd5DFFsBnc2Y97GJ
Royal College 2024|TA|d|1WPeaedFLZbBxgPaU1GCZNZkeDVpqMOCe
Sabaragamuwa|TA|d|1-Ain-86qHt8cPHZGE0kPr55T3OYcCu5v
Uva 2024|TA|d|1NKFiVqUxE5MJq8p0mBxN12dbLvKE7vo9
Western Province 2024|TA|d|1KrNj1snUf15iQAwjdNS-gwmCmCaXYSs8`);

  add("chem", "Tamil medium library", `
2000+ questions|TA|d|1-ZC3d5Yypg8NcNs6jsoXlEs-UR08jBTZ
Elaborations|TA|d|1OF21zsN8AHmw1L9LgOQmpgi-3Z1COO-Y
Mora papers|TA|d|1f2HlPvt20wF1h-GSCQID9X9Bi6zIsG3_
Past papers|TA|d|1ITGr985ItJyVAVShPaxm16S0RvGx7a9A
Practical book|TA|d|1UbEpCYI93EZRbjeK2G5TNszIMPGKDWAc
Resource book|TA|d|1S5DAMx9cUiOvLwGpcBjQnQsX3VLHZsbu
Support seminar papers|TA|d|1csmFmr8fZunxevPmRE9kuT0UUEl2CXau
Syllabus|TA|d|19b597C4Ypc7ktIY-l9YIywY1c9yaXT_4
Teacher's guide|TA|d|1KvgVLa1BnS74Vo-j_Kfmi-3FPD9GVN0O`);
  add("chem", "2024 final model papers · Tamil medium", `
Central Province|TA|d|1k8jHhHClPBseU_kX5rYTgwaE6POBe84V
Dream Way 2024|TA|d|1vMKQapZ5gbkkdhdt2rySoDTG7bLcZIzI
FWC 2024|TA|d|1G488ZaVWVBxZgZ9DrLHVSE9qGHKAh4yz
GMSA Ampara|TA|d|1npzVO5aRZ59ZU8uE09WVHjZWLgi9QYl0
Moratuwa 2024|TA|d|14mZPZ5Qs7n8Sdo6P-Oe4_1-AZ-eF7UBe
Northern Province|TA|d|11poXlUOWJAX9KfoABdJQKYB3WGNzk8D4
North Western Province|TA|d|16sGRHWkmzb0lZu5RT5oRIgEpgEeZdYw8
Royal College 2024|TA|d|1rvwc-2PygeY9TQSDY-D_3Yj-TiVl93Fg
Uva 2024|TA|d|1luruWh7BA123Hm_1aqn68xL85gfaF19i
Western Province|TA|d|1OJeoVYHVFHnTB5CmhaBI_7J7qha3C4g5`);
  add("chem", "English medium resource folders", `
All Chemistry resources|EN|d|1dExtzXQK1yzoK63bvwnptjKdCGQ0smCp
Past papers|EN|d|159g60171lAWSzwCCGajrJipu32PIb4x1
Marking schemes|EN|d|1NTa8WiFKQHNBsW5-uw10_cgXYX9iFR03
Resource book|EN|d|1rN5lTHKZGWQNqRhHrz3AoovBTncmAYLB
Review|EN|d|1st_h0-dHYEUnZwy6u1IfjXssevDPSgCM
School papers · all Chemistry papers (G12 + G13)|EN|d|13k9OlO5qqp3ROSlkAo6DOQU-kJv8uoqR`);

  add("phy", "Tamil medium library", `
2000+ questions|TA|d|18eE1wDaOhKhGf_r1gwzg-ThHEOj_DSXU
Elaborations|TA|d|1GT3vtjYkg0tUF1woFsvu_TaCNS_7h_b2
JK Sir's question books|TA|d|16XQSNpoRXE9JWiYsScvjH4gctItPM__2
Mora papers|TA|d|1ESRRAGkPjg9qGKCvV-aa8sXUYo6FZK94
Past papers|TA|d|1D40sF9idrRspTeP2qp0emr01Hl3D4Lbx
Practical book|TA|d|1ZW13CEYLJHbtdusvIE9hIXwG31cOJOWS
Resource books|TA|d|1eKNzro8q6PivvFyaa5PerhOPTpDnWZA-
Support seminar papers|TA|d|14yQFds2nxkTnzel1CXlg8DSxR1k-61qp
Syllabus|TA|d|1WUcEXTx7YtvXCVCw8dslAXnYTOK9dn-6
Teacher's guide|TA|d|14G2i-wenY1wS7HosjGq0nDbkbPr5VqT7`);
  add("phy", "2024 final model papers · Tamil medium", `
AUSDAV 2024|TA|d|1pYrfsL10UnEnYpXCqvdmYKBpewRuLnBc
Central Province|TA|d|1pw7oxLpQv8I94cFeE5RzAQi9eTt0EhN6
Dream Way 2024|TA|d|1N-d39HVvTSgsorQv1wOhAuD6oYLqIGbe
FWC 2024 · 6th term|TA|d|12d9OadOpPXdA-rrYNDRiwnwbosvhqiFj
GMSA Ampara|TA|d|1cFlPlj_c9Ty6b2WYWtKVMdj6-nWXKc9a
Moratuwa 2024|TA|d|1biXwbi7aMKPBHoiM_HT93WQpJmKiXY5N
Northern Province|TA|d|16ExnpeORacbq4f-qo8VlYG3esOQ0aUBw
Prof. Kainga Bandara|TA|d|1XOENJPJeRrMj943JLaKZEbV-UvRnpvx5
Royal College 2024|TA|d|1pZfIJm9NVhnYnaNsMoz73MuxrxL77Nm-`);
  add("phy", "English medium resource folders", `
All Physics resources|EN|d|14ZAsWU6eITwJH2403YeQqLApsKvuTMLz
Classified essay questions|EN|d|1O-OfXfArtX7YOb37bo-Ojn8y5rrjh0CV
Classified MCQs|EN|d|1Kkqj6fB9D1iLxR3xOAOik1VNSlbMrjaF
Past papers|EN|d|1MbSBqd8uvvX4e2eiUfgzzS5xpCM_tQOs
Marking schemes|EN|d|1eMpSkzzRLQ0fe3qCzak_vvXaYi0FndWp
Resource book|EN|d|1jvNDplzasgb0cvMaWjKSZYbRycZWrCQR`);

  add("maths", "Tamil medium library", `
Ganeshalingam Sir's books|TA|d|1eO6EXzVZfLfMJzyffqZQrI9YVnRCd0yd
Mora papers|TA|d|1XRIHChP5aMp2lplaSZJwK6SYcnOo0Zl8
Past papers|TA|d|1mBfKQ0c7iHZ8Itdk6z4kvNdQ2iYvOfFA
Self study practical book|TA|d|1kIO6LN4s_I7VDOBVvEgJJPafffI1UbPK
Support seminar papers|TA|d|1v5xOr70ee-jcL6yVMnl8oH_SXUpOsfHD
Syllabus|TA|d|1gHsLqljM_VPF8lP8ss3GHftjFBqDobAg
Teacher's guide|TA|d|1GScXnR-AFVJvXWburr7jAWikL2Mzh20u`);
  add("maths", "2024 final model papers · Tamil medium", `
Central Province|TA|d|1ZKZGLerkLXNWOweWzshsmITchMaQRxXg
Department model 2024|TA|d|1waz2JKOVaEOdN0ezSMoMc9xW2qvpx6FJ
FWC 2024 · 6th term|TA|d|1pDQrIkhva5A2X9mh4xQ4hi3qwc06SavD
Moratuwa 2024|TA|d|1Yd2_WI3itD5tMHcXegXEPN6vdewXxwOc
Northern Province · 6th term|TA|d|1jGwMyQ0lzMyE8KpesjLOmDgeLlwIjL2n
North Western Province|TA|d|1d8zgw_gclCtiJCd3Uh_zML-x7SyReea5
Royal College 2024|TA|d|1ZkoKeGQEdGtZdsVCFyY7ONIJbOqZT42V
Uva 2024|TA|d|1bvubTkoMtN5XURySsij8jJUeT9PFix3U
Western Province 2024|TA|d|1OJ-Vr-tiOy_rh3KONB85m0P2husIGp1I`);
  add("maths", "English medium resource folders", `
All Combined Maths resources|EN|d|1yDkVZCjl84tGxFHyQFenCH0su92XyJNr
Past papers|EN|d|1DmHvMLbUO7H5-R4zbrEV52McIi4wJLTC
Marking schemes|EN|d|1tfvc44XiMXjR7NB_ZXYsWqW9XKIBO17X`);

  add("gen", "English medium full papers 2021–2023", `
All English medium resources|EN|d|1cHMLTzcaofCC9uVhe8W_oXv8BpKBP8q8
2021 (2022) full paper|EN|d|1EtzInXW8TIJD5kjc2wwMlWo2FP6q0ahJ
2021 (2022) papers|EN|d|13wnut0dPQFFvAqUIoPUbf2XKGQCLlRLT
2021 (2022) marking schemes|EN|d|1E_GSqFfWZeipAWzgruPWeOoUv5bDjef-
2022 (2023) papers|EN|d|1G3bgrhnNgMZxy7xDwtD5SGAOoCmzneSb
2022 (2023) paper|EN|d|16hCsUmIJaYGENIk7Sjt7O5bEoQME6PvI
2022 (2023) marking|EN|d|1l8K0bP-WwXZ5DuWVVmz__Rb_GZJmSAjP
2023 papers|EN|d|1uw-IhL768l_bSU8KBw2U5xpNtFramPrA`);
  add("gen", "Past papers 1990–2023", `
Year-wise past papers 1990–2023|EN|d|1M5SXwYN-W0jZWIHppzQJkxpWN5F3MECZ
MCQ answers 1990–2001|EN|d|13qRLHoRAohpwfvQyqMdXQ1JzSz03pCQc`);
  add("gen", "School & provincial paper collections (Biology · Chemistry · Physics)", `
Ananda College|EN|d|1yNCv7RqEahnwHxBoyVrnHFG6O6EWKNp8
Devi Balika|EN|d|1_1lq9MWioOGz1IufuBo7kdpkscxFk-Gg
FWC · Thodaimanaru|EN|d|1WvIiIFjQagqYBCA6ikMQSBLqiCIgcY3T
G.C.E. A/L papers|EN|d|17j05JQWUvmwecnChhWjQewUCpSmjvgcV
Government papers|EN|d|1XdcKjqPSjNgWko36Nzw1TV704WNzKhfv
Isipathana College|EN|d|1pPZhfgVY8GphUDi0t4UZ3H11AWqwpjyp
Mora exams|EN|d|1Ndx5WgxXm7FkF1v3Vb0RRsbe5rIzQK3a
Mora exam series|EN|d|1-B-MLwmhECo5YxQJFFvVw4-DOAy7Kvw_
Musaeus College|EN|d|1A85i-uSbmdAS6ZmkdzXNheyqH7z-vs78
Nalanda College|EN|d|1LpNG1a9NCbnHHSbSBfFyQaTyaUqEfVna
Pre Medicine Association · Colombo|EN|d|1V7NUKss9h90At3pe0D4QRVl-z0sRJhVB
Pre Medicine Association · Kurunegala|EN|d|14a2LG6q0bJex_0cvDt9pOOtNSd-CyAI8
Provincial papers (all provinces)|EN|d|1yiTlMbNSEx2QrzYlVBsD3RUuuVbBanMB
Rathnavali Balika|EN|d|1rysYa3v7YQ0aES3CYvfp8CL4WcQ8gXip
Royal College|EN|d|1wLwQ5dSekbXSr4NKmFUa4Oqq7kJLqGnw`);


  // ---- round 3 resources
  add("gen", "Year-wise past papers · 1990 – 2023", `
1990|EN|d|10iazViMfjdEQQ3xpQp-HzE8qA8uJuIWA
1991|EN|d|1YpX3zocl4UUf1Uqs5R7BQZfEpLe4Ta54
1992|EN|d|1LhaHCEgVsc8kdt6_XZCNtaQWXWKDBOdg
1993|EN|d|1cxiVDqkd0OxNfclsBWjQcLpiQs9ScLYO
1994|EN|d|1GwNiISVvh46tlSTJ1kVfsJe7bEUlVnMZ
1995|EN|d|1evjGMHwjf_dF-xm4Bpw1jmMVjuz3ARA-
1996|EN|d|1HYwW6hUtixQHZpOgdreIW1MU8cvbEmtT
1997|EN|d|1MGpKLF08092L-imVlwdJCRgg4FJorbfr
1998|EN|d|18p2i_HvIu8PsNdwM1SzJtWiY0-7KNc31
1999|EN|d|1qH-LaYUI9fArfGc5hdNauNK6jO1CXvbT
2000|EN|d|1HkF-WtBV1aAccJGN4nnLFE0JUD66os-v
2001|EN|d|1k9nOHRONyN5Ewaz_B_GE0m6ba8uPHM1x
2002|EN|d|1kV4P24aS7H6K97FOt5q_IBH161ZycdLd
2003|EN|d|1EX9EXBsupiO3ttoB3t1gpvu8NXMdj0T9
2004|EN|d|15cL8QGyT2jffQojXQxyAEEKXCYmkbKEd
2005|EN|d|1VKNDGGr1gs-qff2JbvI_QzI3TmT8HLF3
2006|EN|d|1zZiKovSpzcBO2urgvouDAowIQ3NjnQPa
2007|EN|d|1fVFWy607DAHemHYJTPwEHIYVK7q-ZzSx
2008|EN|d|1_Wrwu0xvNVoFy1Btf2l8qT40oh5lpbEb
2009|EN|d|1bxjZUF8EQt75OYLTuISWzt5cn4Z_DTwT
2010|EN|d|1vQonLAQKjIrriTn9gfHhnDJejVbLPbB9
2011|EN|d|1scboq3HA5Wzo082o92duIBsGsQaWwetV
2012|EN|d|14N-2SAEUZgd80Wy6lddDYGwTCjdkMN3b
2013|EN|d|1No8ZlmrRAvzSizBB3Jyv0o_QCWdqgvmE
2014|EN|d|11OAoarqYF99GjU0J-7bWxgtM9no3lCvK
2015|EN|d|1oO1SQOECn9p4nQ9YJtMJS-qrm6Sp3FSb
2016|EN|d|1JbudhMk4rXTGT1RcETsRGkCUDK0MqYCu
2017|EN|d|1z1utvwt0x1QnyUhu7vhjcyZyzNY5FAkD
2018|EN|d|1K6vAxO4iun-nSIsIoF_EBCneC3uvbr_m
2019|EN|d|1cmLyRBEgYWPP7_nEr0yvAP_8fkaeUKv1
2020|EN|d|1MMD-xIOpfKWFhhfQlpti5M8FwC8ok_46
2021|EN|d|1aia7_9jcHngdRoFmpD83Dl-BXS17YiBN
2022|EN|d|1gMVrJ6c0csIEtcBH0Era-TNRdRtm84Du
2023|EN|d|10hy0BtAVsu-Cf-j9j0Y0LoJf4xRJf8lP`);

  add("chem", "Grade 13 school papers · English medium", `
Devi Balika 2020|EN|f|12DnpE-bQ1HNYOOS_VQPRTlll37SbAIAp
Devi Balika 2022|EN|f|1JVRqFN4ywN2YVU-mdt-Le7zPNV47fvR1
Devi Balika 2023|EN|f|1rvNWclU5cmrjzoClUKhGLFi-T29aRhC4
North Western Province 2016|EN|f|1jtHxFpefGD1Bri51fqxEwh5Bj4ExqANZ
North Western Province 2018|EN|f|1yxnRj9q491pt_MQ6PeYJc98K2O8HcMls
North Western Province 2018 · set 2|EN|f|1jgGAcI2iui9PGKGt863nN50KBNk9jlyK
North Western Province 2019|EN|f|1MuPtQXjp1_A_y5pwuZPXkQ1bZuI7Hybw
North Western Province 2019 · set 2|EN|f|1jaSd8stzxW74Y-U7syh9fVZalPiHZxt1
North Western Province 2020|EN|f|1T2lf_YMHFAo2RgVAu7vtghLkPQquhPwU
North Western Province 2020 · set 2|EN|f|14Or9ZPUPFv62eu06By2yQIZUe02weJTq
North Western Province 2020 · Paper 1 / FWC|EN|f|1qt2qYkNipMEivYxpQci0cUMElj-HUHyn
Royal College 2010|EN|f|1Fv8ywRQeHGdoHoIUfDsB9f47nIE78SGa
Royal College 2016|EN|f|1TOc4yMODI8lK20H5YSd7ENxcRtMgAffO
Royal College 2018|EN|f|1BAXFTb4YT1RQwrlO3yyR9q2N0oHCaG0N
Royal College 2023|EN|f|1QsYLsAhnd9Z2v7mD7wNhaYkXD3nImkBY
Royal College final MCQ 2020|EN|f|1rpdSL05wpdkvey7jLy2rOfo_mSdtOYBO
Royal College 3rd term marking scheme 2023|EN|f|1zCn0nvC7pNmtocy7QeiyGnum2wkr06rS
Taxila Central 2021|EN|f|1cmEexw7-einr-Xo_9MC-7NH5kl-kCGNj
Taxila Central 2023|EN|f|1Z8rQaqErked_3ranPQCBPwFG4_eOdo3A
Vishaka Vidyalaya 2021|EN|f|12Qgpa1UcI9lHt5c1bifso-wBkSKjpdA7
Sabaragamuwa 2nd term 2022|EN|f|1J_B7d9KqwT4NWsrc-6P4ndffF1cVBiiy
Sabaragamuwa 2022|EN|f|1V73uSri0m2K3eqIjzvpJTDk62Utm5R-a
Ananda College 2022|EN|f|1TsG6gDZSejV-w2i-jHuASmfpjlaca3aS
Anula Vidyalaya 2020|EN|f|1q_kSNkBfc4dENLG3TKGUkGDtnW59KBcO
D.S. Senanayake 2020|EN|f|1tDPD1IH0vhY0A_heUsS3-6FMhaPw2fUW
Sripalee College 2023|EN|f|1lNySRT1Kp-Qc9cdZSS4D7ameRh5PgLI0
St. Peter's (SP) 2019|EN|f|11UNZMRiStlY-4dp_NgfhcIHE191-KH_H
Zahira College 2020|EN|f|1bCXFjG1vqULPYxiDP4cUCuxSXETd6HMX`);
  add("chem", "Grade 12 school papers · English medium", `
Grade 12 2nd term paper|EN|f|19puIQbN7tbHlKmBnsNYgEGwqJ6DBFkGI
Royal College 2nd term 2023|EN|f|1sTkVB_u5Je059V3oHXhlQy1oPmJRLID6
Zahira College 1st term 2019|EN|f|15Ip_umFe4FAUkYrX11wHl8bU9pMwG0ad
Zahira College 2019|EN|f|1khnCobTtnk_h5FYiTG7mpXEeFVKXq6Li
Zahira College 2020|EN|f|1MU2x7681A6KMmp1Vc_yVrEj8gVTK79ML
Jaffna FWC 2016|EN|f|1trxaQRLjjBxNp_-d8-vlJsB7_-6XLfXe
North Western Province FWC 2018|EN|f|1Q4imnxRvB04EBMmu5_67k5NSvereo-_r
North Western Province FWC 2019|EN|f|1Y0FOEpZfVSZaWyR0kzL22XpfHj0Pg94q
North Western Province 2018|EN|f|1p0fAOfhG1C7pA7gjTVvnM0L3UvCQUhyx
North Western Province 2018 · set 2|EN|f|1zVmpmjUVhRNqfZBllNol8-smgVdB6TRR
North Western Province 2019|EN|f|1SsLbUSv5f8IeaoBzbyXmf-qkJxdTEPSr
North Western Province 2020|EN|f|1qAvF47asokMCHm38E0h65L4mzWJSS6DW
Rathnavali Balika 2017|EN|f|1owxDNCNCbyhiPnjrFTeZI19k8B7EjEZF
Rathnavali Balika 2020|EN|f|13jcG77cQ0DRj7SxFlG_HTx0LQ5QsxlNi
Rathnavali Balika 2022|EN|f|1m9UYI7SUbMZl1ERmY0TdDR0Zetpruau7
Rathnavali Balika 2022 · set 2|EN|f|1g31z4z497xEknusDECowJPAISRjvavAE
Central Province 2021|EN|f|1w7xWELGf4QdiPkAkr9xH0o_vyFVerLn8
Musaeus College 2021|EN|f|1RAWwbJ2FIj1BKz-fQDt9o9e1tpk_1iLd
St. Peter's (SP) 2019|EN|f|1T0D5DlCapJqDIv5wT1kXnf1m0LNtIF25`);
  add("chem", "Paper sets · Paper I, IIA, IIB, IIC", `
Chemistry G13|EN|f|17n2UGhIDgjenlMmZEsncPIrSx85byASd
Chemistry G12|EN|f|12DPiS0dR8AX8Y17wPwQeIqXeMJ-v1tIE
Chemistry G12 · Paper IIA|EN|f|1bT5y3i228BFqOXSEIiZcBP6Y-2kuxIHx
Chemistry G12 · Paper IIB|EN|f|10WElYJO0vtpzWRmv5N-Fk0VkwESknZQ6
Paper I|EN|f|1ugJprXABFpc-HEhs24_3ow1IEVfVWvxC
Paper IIA|EN|f|15HW0dUnWcSR49SsVoSmtZgcDbmcieyzX
Paper II · B, C|EN|f|1m3PnSzVCaKAX3Lzp6Dr76cTRAyVGvf6C
Ionization questions|EN|f|1ByZVOTN-V1xlWJy3ZbqdSI3w7CAB_x9r`);

  add("bio", "School & provincial papers · Biology", `
Ananda College|EN|d|1BKt-vIBHnWmwfP7s-6HnsGuWNIaygyaq
Devi Balika|EN|d|1WG2eqg4SOEhUv7KKa5rJXDo6xDsfBarf
FWC · Thodaimanaru|EN|d|1-3-EfMs288_lCeEW7vevzsbiU7vjfXHQ
G.C.E. A/L|EN|d|1OgJquCNE4vce1KOobTza8hSEylIBxSJe
Government papers|EN|d|1JJa_Kvve3RZPgo4OAonIMxp-oWudgEcN
Mora exams · past papers|EN|d|1KqtsDq3mCV-UOxhS8_j8CJg04b_4-cmm
Mora exam series|EN|d|1ZXIh4JEBJdZ1cn_nqbL6xQua5mfd3Ywb
Pre Medicine Association · Colombo|EN|d|1ik1e4r1W9wzkK1CbXDA2u9Iv7nvPanFr
Pre Medicine Association · Kurunegala|EN|d|1apvY2m7fq56NWR_q4MJQ_0loS9akx-E3
Central Province|EN|d|1xF-NvObVEtXDwpX9atihreixdINp07u6
North Western Province|EN|d|1ybSGUdIXHMwgwp6xZSX2WVQnar0ZRS65
Northern Province|EN|d|1sY5CJI7yj1vP7g8eQih3d9BDLf3HXPI5
Western Province|EN|d|1RJbZZcpyLJdYnlLJW6MpnNw9DzIZrwdm
Rathnavali Balika|EN|d|1o-sjF0koavEFywdLZGzwND6ZQ3kjcRUq
Royal College|EN|d|1JzFVlELgBYufZQFcRciFJD7L8Va2AEIn`);
  add("chem", "School & provincial papers · Chemistry folders", `
Ananda College|EN|d|1aIkigxcPc_7hxozkVhnz_NIKSHwL3fIO
Devi Balika|EN|d|1agZ93HnTWn06lDzETQQV7D_t1_SbZ0KE
FWC · Thodaimanaru|EN|d|1xE21mzNk2-ckBrrxzp15jAqWRCvCBw3V
G.C.E. A/L|EN|d|170UWlsQiU2biKXPVGF2OEOfiZGc1JCLs
Mora exams · past papers|EN|d|1rzbsssENHNvToLwx7hpT2V1cxqiRfHXQ
Mora exam series|EN|d|1mPrYLQzWfd-pNtbxzRArCLci-5RORual
Nalanda College|EN|d|1iS_QnBWjXif9FLGHuME8AQtSANusxDxj
Pre Medicine Association · Colombo|EN|d|1_e3Se70-TNVQFT0QIMhk0rSv1Lt4iv-Q
Pre Medicine Association · Kurunegala|EN|d|1_E5RCl9_xrt2Rd7_1MQkuJpZ2gMt2gAg
Central Province|EN|d|1mPOUGaGguaIZe2WPz5BzYnu_jSYokwE-
North Central Province|EN|d|1SVxHpFkZJPm32glLUNy6O7m3DBfq0fhD
North Western Province|EN|d|11SMAeeoFtz8R4T1ojtYxTMm1k636308Y
Sabaragamuwa Province|EN|d|1x1HX9Rp4wmZLNAhcJbWNVkrfIqt074W_
Southern Province|EN|d|1i7STiYyiTiaN8ll2dSFySdIYGA-1etX-
Western Province|EN|d|1CtJbhYlXUbeY2dBPVVogJsE6SMi1o1T-
Rathnavali Balika|EN|d|1VaAPsVeVWkhAM0eB-HnhjiqAuwyoHMxH
Royal College|EN|d|1S2EHrJtM_l48AHV_5SxF_DmO7jxDAce5`);
  add("phy", "School & provincial papers · Physics", `
Ananda College|EN|d|1gsyyM2wcx_bQNgGMxLlIxNGMT3Bj2qLa
Devi Balika|EN|d|1bRKgyu-niY62ytO7fc0PU2pY-TS8y8Io
FWC · Thodaimanaru|EN|d|1A0Rh99XS1d_fFZxH4e56zo0HWpcpn_Er
G.C.E. A/L|EN|d|1-2TLd3fEzuwjvXtjyb7myPqui11R6qgc
Isipathana College|EN|d|1G61CpE910bdUF_Z1wUFSLivDPci16NdF
Mora exams · past papers|EN|d|1ltRxIelLKu9KDCk4z7SIlq-j_MBVeNUW
Mora exam series|EN|d|1UuqEqecKYH7aq-UZn8piyw0zDCVU71ah
Musaeus College|EN|d|1meb7KlpcAgilUUqLScUbUT57q7sE1CxN
Pre Medicine Association · Colombo|EN|d|1SMdQbC7_A77uBoUJMsERn5m1fT0hINlu
Pre Medicine Association · Kurunegala|EN|d|151UPE582lRhSwHkQ6iqGzt32dOxJS304
Central Province|EN|d|1TWxsyBAFXa8yzrH9MNf89fHsZeNIdxdX
North Central Province|EN|d|19qG_v7t7CTGoSTjDo7iFJq45K_JvjWk7
Western Province|EN|d|14QyGROZN26HGoRYlhn-bocF2nVzcMij5
Rathnavali Balika|EN|d|1DUlQ-MzJMUMOIBIiASqZIhXsSQjBMh_x`);
  add("ict", "Mora ICT papers", `
Mora exams · ICT papers|EN|d|161ms7NwCp6YnFW3EJ5j7ZXbGyuBH6y0B`);


  function catOf(t) {
    t = t.toLowerCase();
    var R = [["diag", /diagram/, "\uD83D\uDDBC\uFE0F"], ["notes", /note|handwritten/, "\uD83D\uDCDD"], ["prac", /practical/, "\uD83E\uDDEA"],
      ["ques", /mcq|essay|question|2000/, "\u2753"], ["paper", /paper|marking|model|year-wise|final|term/, "\uD83D\uDCC4"],
      ["info", /z-score|exam info/, "\uD83D\uDCCA"], ["book", /./, "\uD83D\uDCDA"]];
    for (var i = 0; i < R.length; i++) if (R[i][1].test(t)) return { k: R[i][0], i: R[i][2] };
  }

  // ---- round 4 resources
  add("phy", "Resource book, guide & notes", `
Objective Physics resource book|EN|d|1ZxlcvemN1hf4YMjwhb3vz3qWvbhVDz2i
Teacher's guide|EN|f|1e50pfsNlVO9m7Vj1FtH6pP2e2WvxIpzv
Current Electricity notes|EN|f|1XGDJAhsUNpqCXllkAS5XY4ck6_UNy4cp`);
  add("phy", "Question analysis", `
MCQ analysis|EN|f|12B5_06KxbqCECvMOeF8INUJgPYeOWGdx
Essay questions · unit analysis|EN|f|1Tbvvbm2eYs4HWG9CETLvOcSiey4FKdU3`);
  add("phy", "Past papers 1980 – 2023 · Sinhala medium", `
Physics past papers 1980–2023|SI|d|1Z4DmWL_uvQoWcHy7dRuPdQHapXv5_V5j`);
  add("phy", "Practical past paper", `
Physics practical past paper|EN|f|1KNz54r5ZLyRsdv0E1yOhn3PizCHksFbG`);
  add("chem", "Past papers & reviews", `
Chemistry past papers|EN|d|1o41C9yC3j7dkP0oBWhHBEq2O7ZI0Gbpk
Chemistry reviews|EN|d|155ejqALzoAP3XeSct8H89Byruo2PB1nA
Chemistry past papers|SI|d|1ndWjuOCkY8S7RIp-WCDCAAm_DVLbRdBC
Amila Sir · 2024–25 EM notes + 2025 ETP paper|EN|d|1-uJFetMaqDoqsOoCuuuViCVNxJO9rMSi`);
  add("chem", "Unit notes & summaries", `
Unit 01 notes|EN|f|1fmfz5GTEfivGHlQmevFbDCRbVJTjmR9_
Inorganic full notes|EN|f|1RNs65AEkYX59SGUx5usGdUSrowTVN9St
Industrial chemistry summary|EN|f|1unnqqxldGjr61c-tI4W4eFlKZbT_Ix6V
Organic chemistry mechanisms|EN|f|1IpBooYIvF0lGV54KXiygkg9lxEK-eGi6
Oxidation & reduction|EN|f|1CtJECvsrjP1BpchSkhUM6OTnmBQgehs2`);
  add("chem", "Question practice & reviews", `
Inorganic essay Q&A (Mora)|EN|f|1eQRuZI1Ntu8x88j6kF5wlMLiFrqfiseE
Inorganic past paper essay review|EN|f|1w7Vf0MDeDKo7u5iFpHB6zGAdKqbgWo8k
Kinetics MCQ review|EN|f|1RigOQ4lRp0oHxIp41ojQQDZFrNnfz9WL
Organic · 300 conversions|EN|f|1lvpccXaaVhRy0GzFlNRq1_pyKNtrvTFp`);

  var MED = "all";
  var MED_NAME = { all: "All mediums", en: "English medium", ta: "Tamil medium", si: "Sinhala medium" };
  function vis(it) { return MED === "all" || !it.m || it.m.toLowerCase().split("\u00b7").indexOf(MED) >= 0; }
  function refreshCounts() {
    var tot = 0; RES.forEach(function (s) { tot += countOf(s.id); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-count]"), function (el) { el.textContent = countOf(el.getAttribute("data-count")); });
    var sn = document.getElementById("st-n"); if (sn) sn.textContent = tot + "+";
    var pc = document.getElementById("p-count"); if (pc) pc.textContent = countOf(PAGE);
    var pm = document.getElementById("p-med"); if (pm) pm.textContent = "\u00b7 " + MED_NAME[MED];
    var sr = document.getElementById("st-res");
    if (sr) { sr.textContent = countOf(PAGE); var ng = 0; RES.forEach(function (x) { if (x.id === PAGE) x.groups.forEach(function (g) { if (g.items.some(vis)) ng++; }); }); document.getElementById("st-grp").textContent = ng; document.getElementById("st-med").textContent = { all: "All", en: "English", ta: "Tamil", si: "Sinhala" }[MED]; }
  }
  var EQ = [["paper","ppr","pprs","pp","exam"],["note","tute","tutorial","handwritten"],["mcq","objective"],["essay","eq","seq","structured"],["pesuru","pesaru","classified"],["chem","chemistry","chemical"],["phy","physic"],["bio"],["math","mathematic","combined","cm"],["ict","git","computer"],["marking","scheme","answer","key"],["practical","prac","lab"],["book","resource","reference","guide"],["mora","moratuwa"],["tamil","ta","tm"],["english","en","em"],["sinhala","si","sm"],["review","revision","recap"],["model","final"],["unit","chapter"]];
  var STOP = { medium: 1, the: 1, of: 1, for: 1, and: 1, a: 1, in: 1, to: 1, me: 1, show: 1 };
  function nrm(t) { return t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim().split(" ").filter(Boolean); }
  function st(w) { return w.length > 3 ? w.replace(/(es|s)$/, "") : w; }
  function lev(a, b) { var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[m][n]; }
  function alts(w) { var o = [w]; EQ.forEach(function (g) { if (g.indexOf(w) >= 0) o = o.concat(g); }); return o.map(st); }
  function tokScore(a, tw) { var best = 0; a.forEach(function (x) { tw.forEach(function (t) { var s = 0;
    if (t === x) s = 3; else if (x.length >= 3 && t.length >= 3 && (t.indexOf(x) === 0 || x.indexOf(t) === 0)) s = 2; else if (x.length >= 4 && lev(x, t) <= (x.length >= 7 ? 2 : 1)) s = 1.5;
    if (s > best) best = s; }); }); return best; }
  function sname(s) { return I18N.en[s.nameKey] || (s.name && s.name.en) || s.id; }
  function reqBtn(q) {
    var a = mk("a", "btn small", "Request a resource on WhatsApp");
    a.href = "https://wa.me/94766917337?text=" + encodeURIComponent("Resource request: " + (q || document.title.split("|")[0].trim()) + "\nMedium: ");
    a.target = "_blank"; a.rel = "noopener";
    a.style.cssText = "display:table;margin:16px auto;background:#25d366;color:#04210f;border-color:#25d366";
    return a;
  }
  function runSearch(q) {
    var res = document.getElementById("results"); if (!res) return;
    var qt = nrm(q || "").filter(function (w) { return !STOP[w]; }); res.textContent = "";
    document.body.classList.toggle("searching", qt.length > 0); if (!qt.length) return;
    var qa = qt.map(function (w) { return alts(st(w)); }), hits = [], weak = [];
    RES.forEach(function (s) { s.groups.forEach(function (g) { g.items.forEach(function (it) {
      if (!vis(it)) return;
      if (!it._t) { var mt = (it.m || "").toLowerCase().split("\u00b7").map(function (c) { return { ta: "tamil தமிழ்", en: "english", si: "sinhala සිංහල" }[c] || ""; }).join(" ");
        it._t = nrm(it.n.en + " " + g.t.en + " " + sname(s) + " " + s.id + " " + mt).map(st); }
      var sc = 0, miss = 0; qa.forEach(function (a) { var m = tokScore(a, it._t); if (m) sc += m; else miss++; });
      if (sc > 0) (miss === 0 ? hits : weak).push({ it: it, s: s, g: g, sc: sc });
    }); }); });
    var out = (hits.length ? hits : weak).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 80), T = I18N.en;
    var box = mk("div", "group"); box.setAttribute("data-cat", "paper");
    var gh = mk("div", "ghead"); gh.appendChild(mk("span", "gico", "\uD83D\uDD0E"));
    gh.appendChild(mk("h4", null, out.length ? (hits.length ? "" : "Closest matches for ") + "\u201C" + q.trim() + "\u201D" : "No match for \u201C" + q.trim() + "\u201D"));
    gh.appendChild(mk("span", "gcount", String(out.length))); box.appendChild(gh);
    var list = mk("div", "items");
    if (!out.length) list.appendChild(mk("p", "soon", "Try another word, e.g. paper, notes, mcq, redox, 2024, tamil."));
    out.forEach(function (h) { var it = h.it, a = mk("div", "item");
      a.appendChild(mk("span", "ico", it.k === "folder" ? "\uD83D\uDCC1" : "\uD83D\uDCC4"));
      var txt = mk("span", "txt"), nm = mk("span", "nm", it.n.en); if (it.m) nm.appendChild(mk("span", "badge", it.m)); txt.appendChild(nm);
      txt.appendChild(mk("span", "note", sname(h.s) + " \u00b7 " + h.g.t.en)); a.appendChild(txt);
      var op = mk("a", "open", T.open + " \u2197"); op.href = it.u; op.target = "_blank"; op.rel = "noopener"; a.appendChild(op); list.appendChild(a); });
    box.appendChild(list); res.appendChild(box); res.appendChild(reqBtn(q.trim()));
  }
  (function () { var qe = document.getElementById("q"); if (qe) qe.addEventListener("input", function () { runSearch(qe.value); }); })();

  // ---- round 5 resources
  add("gen", "Mora papers · year by year", `
2015|EN|d|1DfXAYVQUVqaUpyZrw37R55iST6S4eH5s
2016|EN|d|16DgLIwjhCR26Q7kkFjUwBzuBtQCVOqA1
2017|EN|d|1dBv8uoBlWZA26N789Sp3nvk0E1-Lo5CM
2018|EN|d|1i5xEfJ9LIxIqG7Konw_oYFXb52Vpy2vp
2019|EN|d|1j8gxaKEq5yLDvbX9zu2-3sywot2AGpQg
2020|EN|d|1VdAvYYDSi3mSPexJ-wuS28Yc8sPkBI3R
2021|EN|d|1lh7JwVnqEY99VfdnwHehXPPqzyiVmaEd
2022|EN|d|1awhmkfwLsMwl5W6KjDqcxIC_n-uvcTVf
2023|EN|d|1SjxKWGTWd6CjTLAoy16LRiGDl4u1j913
2024|EN|d|1axpNoHkCASt1mb4tWjRJwdSaLEusUnsF
2025|EN|d|179qspqnoLzI7f2J6IqxJKhgDIE2aUmdv
2026|EN|d|1IqIxW323YNLR6LYYjndUu1WLL9AXMzT3`);
  add("bio", "More school & provincial papers", `
Vishaka College|EN|d|1gGQxPuAOh3_eT7ve7dfrPGhOP_VF80HF
Rathnavali Balika|EN|d|1k4Ucl9b6T7oqPZJ16sncVh7Mv8E1jrDM
Ananda College · term test|EN|d|1x2KUudcCfShZYmOgRMDcY0_YNgSQ3NH8
Devi Balika · term test|EN|d|1FMS6Sq1YiMF0wCIIteGax97cPbnKIH1Z
Government papers|EN|d|120OxhuQqtCiHCfm2jhXmgzuplAgGWXjm
Pre Medicine Association · Colombo|EN|d|12ovydxXzaspeHeEljiQkxWupRyELYOEt
Pre Medicine Association · Kurunegala|EN|d|1NSFbHPo6kwx41on4MZyf4HUIWwF1IQXO
North Western Province|EN|d|1Jv464UKjM9U9lJ3Pe5Z6BY5oEETHtJFg
Northern & Western Province|EN|d|1kQmiM9rigy_PSDvqyd0lp1sTUHh-cbDt`);
  add("bio", "FWC term papers · Grade 12 & 13", `
Grade 12 · English medium|EN|d|1oE56fLcSDehny0k471Qi8L3vxr-Xsrog
Grade 13 · English medium|EN|d|1PMvgOec18yKYCYDWaGyuQ2qCW6J7uX_z
Grade 12 · Tamil medium|TA|d|1kcNBJpwQ0TZ2RoYGoZ-9tbTpS64nXvG_
Grade 13 · Tamil medium|TA|d|1YLnbln98WwHVEE0xorcPvSwASUQ8qzl5`);
  add("bio", "English medium papers & reviews", `
EM past papers|EN|d|1dfcX6Ej9RaYXQf2CKniUIKyubf0OacyU
EM Pesuru reviews|EN|d|1NjnTDchESk91L-oE-aTmlfCxCu7q3CVQ
EM resource books|EN|d|10XFy1ER9OsduUWhsa3x-bX4qj1Az2-_v`);
  add("bio", "Classified questions (Pesuru) · English medium", `
Pesuru MCQs|EN|d|1UuGJCPEgFR6KHgk5V5Cuvgc5BIlAjPgj
Pesuru SEQs|EN|d|1zBOvX636DT7gsdoX9kI2EWUHNSEWirs8
Essay classified|EN|f|1yLFUkoX6dLotc9gXhNKR6H5Rzu7FoXAe`);
  add("bio", "Practical handbooks", `
Practical handbook|EN|f|1MsHX_lkCNuxNuzDCyDXSVXfQlWht-5wa
Practicals · Dr. Mangalehi|EN|f|1huFNqodlDyUJOae-DHhAP_vsWyNBKu75`);
  add("chem", "More school & provincial papers", `
Vishaka College|EN|d|1M22mm5sXf5t891yykpUxAwfIs_q5rZoN
Rathnavali Balika|EN|d|1_GhNfbAcbIFiXeFse1AnOhHjTBQcgkZk
Pre Medicine Association · Kurunegala|EN|d|1ECRCqrExjv3KyHH2VM3Kym2xfBA_EOaw
North Western Province|EN|d|1croEt4G1r6bk5RlKAePiNSe6ScPGq6WQ`);
  add("chem", "FWC term papers · Grade 12 & 13", `
Grade 12 · English medium|EN|d|1c3R8PBK_bMp1nj1JHy48CZ6j0JNxY2Tb
Grade 13 · English medium|EN|d|1Fk8hVUaeg7_VT0XnLHyYs0sUHNCM0SrN
Grade 12 · Tamil medium|TA|d|14gfN_Rej2Ybd6paJosYjUjF-GUW_hEew
Grade 13 · Tamil medium|TA|d|1aDwn7PXrrYlKh_Nv53jwnW3Lmtyfqdmg`);
  add("phy", "More school & provincial papers", `
Vishaka College|EN|d|1c8n60QafQOH7xSPh85ck8rAjblrjLof-
Rathnavali Balika|EN|d|1yjJo6C2I_UXs7lBZ48fz1ap2QP-3rax_
Devi Balika · term test|EN|d|1WwdILponJUF_y7QMbsJXHAIg5161P-HH
Isipathana College|EN|d|1MrXmqMNfxbibtrR6VWmrW5Ua_xDiSLxn
North Central Province|EN|d|1FrT_E6QCuFMFCjtCLwenvUUVT-AFSMMV`);
  add("phy", "FWC term papers · Grade 12 & 13", `
English medium|EN|d|1e8k3W660kdn9mYZ9suuGUrfcfVCpyEU9
Grade 12 · Tamil medium|TA|d|1V7H2lZDhFY859CTntXH8Le4j0RZakU6L
Grade 13 · Tamil medium|TA|d|1Xgb-I8eNcPLXmuX8dq7y_o6JXYVVQKgt`);
  add("maths", "FWC term papers · Grade 12 & 13", `
Grade 12 · English medium|EN|d|1SuL6FyBpXy-Tb6FWyEkhdYfAmh5hM4eF
Grade 13 · English medium|EN|d|1Uc8C9guvfREsnqg0acs0WkqJq8XPwDoJ
Grade 12 · Tamil medium|TA|d|1uurLfoorGvSGBiRE2nmTM8KiE1ycJ7p-
Grade 13 · Tamil medium|TA|d|1HenziqqZT1xgkbHMsuD5QNsTyzZHsjUy`);
  add("maths", "English medium books & papers", `
Nilmini A books|EN|d|1EAe_GwSYG-quXa_fEnd_pvUUoq4s2jGw
Past papers 2000–2026|EN|d|1zTsTwZHdPSP5HGRzZ8czzJEQogIjfnjM
Reference books|EN|d|1arlJl1xm7Z_5HF12-Fg_j22AUWjbrdr0
Resource book|EN|d|1jGJlWi4k9L-_cd8tTFqGkfAAF9gQC6wF`);
  add("maths", "Classified questions (Pesuru)", `
EM Pesuru questions|EN|d|1_Wbs7fkMLp_lsyZ_0H9FIwlhkrj-Sky3
SM Pesuru questions|SI|d|1IIkHSLZEvy71iTGt4mLT45xQBmRH2ROJ
SM Pesuru answers|SI|d|1RGqnO_uTAH_PUZitolm6B8NrFeb0Qv_R`);
  add("maths", "Sinhala medium past papers", `
SM past papers|SI|d|1GbP9Da-nH0TO6czd6ouzVA0_PN7npDnj`);
  add("maths", "Notes & syllabus", `
A/L syllabus|EN|f|10v6FAdttZA6dQS8oQ0E4BYCFFlavofAe
SL & Circle theory notes|EN|f|1cTvZav_n9LdvQyY8Pjmp3xzsZ012BMUS`);
  add("ict", "FWC term papers · Grade 12 & 13", `
Grade 12 · English medium|EN|d|1dgsYJw95ldwfr6Nbpp_Sb9vl48Dj3Gzq
Grade 13 · English medium|EN|d|1WH8kK1pVIArFmKt--_7nB2sNlV0XvmGH
Grade 12 · Tamil medium|TA|d|14yLnCwgvEMzJmNahMjBGS6kqWfx-Ewrl
Grade 13 · Tamil medium|TA|d|184mvZyTAejwws9CAkalPITpABKsxHh6I`);
  add("ict", "Past papers, Pesuru & reviews", `
ICT past papers|EN|d|1ZCBbt2wKIHmWwXhFITjeC4o-DjeF2lrt
EM Pesuru|EN|d|1X_UlKj-Hhf33bw7V8nlHTM1ryqbw3464
EM ICT reviews|EN|d|1R3kW-fxkYWNKXDEHLK7iN09a9VaksWuj`);


  // ---- round 6 resources
  add("phy", "MCQ reviews · Prof. S.R.D. Rosa", `
MCQ reviews 2000–2024|EN|d|1bTXMQPpha7kUM3YX2eJeRBg0PNjKzk5q
MCQ reviews|TA|d|1KOIUXoOdbnAH6EGjsUk893yFXhC7TXE2
MCQ reviews 1994–2025|SI|d|1sc1u-pOM_NnBlEjy9otvOGoenJzzauqi`);
  add("phy", "Resource book, guide & notes", `
Complete theory notes|EN|d|1qNGXzXin2aYn-y4_KIvS_C9toK5uVSsN`);
  add("phy", "Question analysis", `
JK Sir MCQ books & answers|TA|d|1OLnXRm40QVOrxQaDyoRobYcZsigdp3oM`);
  add("bio", "MCQs & schemes · Tamil medium", `
Paper 6 MCQs 2015–2025 + scheme|TA|d|1RqJ1IdZf8xfxuwQ5kBCWcMR1KnEUw0Bn
Biology MCQs & scheme 2016–2025|TA|d|1zdY63S_A-xmTfakpPEocldzRuVqom2lc`);
  add("bio", "Tamil medium library", `
Updated resource book|TA|d|1qYfcjFM-IDrWsNFjXJ8qaAX2joSedXmA`);
  add("chem", "MCQs & schemes · Tamil medium", `
Chemistry MCQs & scheme 2016–2025|TA|d|10Ivg9NiYNbeX3F5XeYkLSyjqUfenADIR`);
  add("chem", "Notes & MCQ points", `
Chemistry notes|EN|d|1IA_zOyam3pglJDA1tSJ8FPDU6bwE-Bt2
Chemistry notes|TA|d|1Z6P0tys-Q4Zn1XYxZUQzUMt9EYbQg7f
Chemistry MCQ points|EN|d|1FKnKLu0x-e9unRV9hsMkv9_nInYBeYDS`);
  add("maths", "English medium · books, papers & questions", `
Additional reading & practice books|EN|d|1WLdUsfNKUKoyuC3iYWhNzmL8SOgzzhin
Theory notes|EN|d|1bM9gnKj4ElzBgqWpaQtMjShvBO55h2mm`);
  // remove repeats: same link twice in a subject keeps the first
  RES.forEach(function (s) {
    var seen = {};
    s.groups.forEach(function (g) { g.items = g.items.filter(function (i) { if (seen[i.u]) return false; seen[i.u] = 1; return true; }); });
    s.groups = s.groups.filter(function (g) { return g.items.length; });
  });


  // ---- round 7 resources
  add("bio", "English medium · past papers 2016 – 2022", `
2016|EN|f|1ALHZ4eKoLd8eo6CVRTyCEOOgp7_VM6wk
2017|EN|f|1PHgq35xD-3WizCQhJIRQiN3uqec4RJw7
2018|EN|f|1iM3GwONAb8cCR8rqTogpvL-aA2zjbFx1
2019|EN|f|19yEkedmIFEoQ2P8GHN6U4gcggoFUXFnS
2020|EN|f|1BXORPE-LfWaDg1esH7i6Bm5bcpjcW2qI
2021|EN|f|1BMqxLPDurTonDM8Hwmxjg0r1EI9rbrux
2022 · MCQ|EN|f|1Rcycf8SDeXOk6QtnEwjcPFPUELIU06FO
2022 · Essay|EN|f|1XATTgOz_E6GCy6e-nuRSFa17IoGviGeq`);
  add("bio", "Tamil medium · model papers, schemes & short notes", `
All Biology folder|TA|d|1-Cax71dGk957qDbgGDowxgLgFyrc5-oB
Model papers|TA|d|1-oF0vbJm9fOfn2y2gkcmYsEmwU6mlm_R
Past papers|TA|d|1-jOC0KXnf_IKt89UOAgINAuMQRtaC9Tu
Schemes|TA|d|1-m7hMswd3QtW_VcOxuud2yYWrD2iqAuc
Short notes|TA|d|1-hz5voOIomO3tGp1tSh9b1gaNw-pwWVT`);
  add("bio", "2024 papers · English medium", `
2024 Part 1 (MCQ)|EN|f|19IjvgK4MyDcYwfd3t5G73MPgwVH8hP7X
2024 Essay|EN|f|139caV5ONzaTNtC47LovAmeAKhYeUptaX`);
  add("bio", "Royal College papers", `
Royal College · Biology||d|18UvE2Sy4G8z1r3pxmrrXjLeCFe5sIfzw
2024 Biology paper||f|1WebEgVehWWWSh5u3PEDWhSbPr0O69QhD`);
  add("chem", "Tamil medium · model papers, schemes & short notes", `
All Chemistry folder|TA|d|1-DQ6hJs7FUF7wpjo9ZFMrokjcH7GXc6y
Model papers|TA|d|108R2wpMx9TyETl130c333xC0Ned2577u
Past papers|TA|d|10B-0SBD8IHxXpkj3IeQLCya8SHVxJEYt
Schemes|TA|d|10DcW6K-qYnOSV5HftExAVL86f9oh_dn1
Short notes|TA|d|1056miyio1cZ7VzELeyqIN46KIgCMtyM-`);
  add("chem", "Splash notes · Geeth Hewavitharana", `
Chemical calculation splash||d|1_GjNmjtGH0jceZu3fz4i0Xxud-6QoiDG
Gas splash||d|1T3PSdlWEiNjEQ5NflE7XyBgDLmpgNTT8
Inorganic splash||d|1pSAvkZ7GJTbHqVuEN5vcGKoHS1W4kPTY
Kinetic splash||d|1XY2KlUMmezHUHnobuegot3L17Vg_-YCE
Organic splash||d|1ohXYQLhjoMaYj3ffAhvXh71udVClnojX
Physical splash||d|1NosF8THHzKePqA0lh9PjHfwPQeYgxfQu
Splash notes · extra file||f|1maJ1DjCa8XBkuWk72Egl8tR2cZHxCm_h`);
  add("chem", "Tamil medium · topic notes & discussions", `
Anion qualitative analysis|TA|f|16UWqxLhT-xw_3sLQ5q54TmwZ9ezZEd5X
Chemical kinetics notes|TA|f|1T5WS0FaS5VswifMCAIkCyKwpvQ6R-FW-
Energetics · theory & paper discussion|TA|f|1ekVKs0k24hgUWJ_DBpoWGNaI_DR27t1V
Gas past paper 1|TA|f|1JqILUZO2u2Wa5kP3p2XV0x05AYhN8NJj
Hybridization|TA|f|1S5Vp-RNtA9VFBmfXVGxcD-J0WspHb4NX
Industrial notes 1|TA|f|1Ali6DNOvxcaeFCkp4INMPnJXDXM97-mK
Inorganic 1|TA|f|1lTShuUhLfJVS7gnIjv91JEipUBB5xiFm
Inorganic short notes|TA|f|1Cbhd-kslexj2ri0xAuLuBRazgFcfOQO-
Inorganic|TA|f|1-Bt_kRMpKrGfy8lS0eTLKukfggGOmoIO
Kinetics exam 1|TA|f|1J5Y7dSo_ymW9f82jWUla9GQfhd8tswGF
Lewis structure|TA|f|1zd6hxnED6Wb4rQ4gEAu8UewzGh6z4sKQ
p-block notes & past paper MCQ discussion|TA|f|12TWETrsoHhBVr7zE7CJqF9A3f9Lc1lwL
Unit 9 · conversions|TA|f|1mptvR0Rvq6g5UR0wSR3Qmi2wayDvpY_k
Unit 4 · gaseous state past paper|TA|f|1IeW0k9kVEXfmKR7Hos6_XpONVyd-HGkj
Unit 1 · theory & paper discussion|TA|f|1yKMUx10NyjEphfQTNMfeI8y-SDk6OOdZ
s-block notes|TA|f|1eUqXbOumWiZErFxQTqwEKsErci2GtbfW
Physical chemistry|TA|f|16f8HDoicjTJ4yZWX0M5s6o2wOcG4EVpy`);
  add("chem", "Royal College papers", `
Royal College · Chemistry||d|1hTGFtZzvt0QcR_gyG3gXQvVCkKQCBGve
2024 Chemistry paper||f|1H465jvSKerCC-xUl01hiSFvxzs9UuEC8`);
  add("phy", "Tamil medium · FWC, model papers, schemes & short notes", `
All Physics folder|TA|d|1-N55gyvb_TgAzdhSyrT0vNUsOwclpdkL
FWC|TA|d|10STw7-n2QgejDNdvv5qCkPbrdAbcrfsT
Model papers|TA|d|1-aF4TIs3-UitUd3rxSfPjk6QY-tq70ev
Past papers|TA|d|1-WgAHuOe0aydJMfqf6nd4ezbm22VRIPb
Scheme|TA|d|1-Wqm-lGcnOqmO2_2-my3rrChMEZpwvS3
Short notes|TA|d|1-SzL0rWO3V36nOSGvHEpUMKva24jurn7`);
  add("phy", "Royal College papers", `
Royal College · Physics||d|1EIdFP5o1UbY5T7ZLWaRztvbjKuA2dY33
2024 Physics paper||f|1LgwhiuYigCxfIVIU1WutzXeB3W5pDmKG
2024 Physics scheme||f|1jUDy9ctBgh5wNrdlcPVmpzM_MIS8h3be`);
  add("maths", "Pure Maths · Tamil medium", `
Circulation|TA|f|1s1dsYm_wAsS9RtEMsFPXNgTXeUoIRV1k
Series|TA|f|1q5X1rgkkaMpTnCv1MYEVN7ZB19nxWX_T
Determinants|TA|f|1NVKGZHXpnm3CxXdhIi_wK6zNBtCVlwQQ
Matrices|TA|f|1z0OvHK27Fj3izsUwmPWPBLJf5KGwFXo9
Trigonometry (1)|TA|f|1ZG6vwvzT3g7vV36VFwK4ZfcaFFGFloUn
Trigonometry (2)|TA|f|1Kh_pBodL2edZzpszQpXFViAEd9k4QBrd
Calculus|TA|f|1Obh_N1Bzfso9y74xAzJgdIj-jCW6eVMB
Quadratic functions (irupaadi saarpugal)|TA|f|19L9jY0dPo9ARxwPE9oQOK_eT8JfDiqUR
Quadratic equations (irupaadi samanpaadu)|TA|f|1RQ3dgih86rH1YLePnoAytUz6PmVS7hdm
Complex numbers|TA|f|1fo5PGu2jDvTIuRYCZWC1vEItnwaaL3Bw
Inequalities|TA|f|1VhnQ8QuBoKhutRCqlmzbguk5-Ks5b8fB
Meethithottam|TA|f|1iDR9Wgdxaaz8vQ11YppiaEpBkm8uLqhW`);
  add("maths", "Applied Maths · Tamil medium", `
Relative velocity|TA|f|1pHl8KhRDg-X0E29Ak88Xb-eq7tyFKYza
Projectiles|TA|f|1lM0yz7_BlL_OBPWre1ImIUirCIgHx6Zz
Statistics|TA|f|1hRALGDK8DRJw9IiEjubYvFbUMffBJ82Z
Work, power & energy|TA|f|12fj-UveSoL25Gp6n0BH2OZl1i8vyqCen
Coplanar forces (oru thala visaigal)|TA|f|1nuE2jXgOPLmic6yBxwFOk1tYj7RAUGEa
Circular motion|TA|f|1QDAOyugqYEvB2L_m-P5be5e09tJ6evIZ
Friction|TA|f|1diqhbds7TA5ivlSvYP7GlLttyBiBAJSo
Impact|TA|f|1ip4kl7zKr6EhNG7jfD0w_ut_88SF5wps
Simple harmonic motion|TA|f|16mFtG_FhO9UsSZtLdxQ6h1WZwhq42saN`);
  add("maths", "Royal College 2024 papers", `
Applied Maths paper||f|1QF0wxffP91Zxoji1AXY_jFCLGwTCmAts
Pure Maths paper||f|11Q5E6NYAR4tpykCqf_Ua5qZ6HSV5VYRT`);

  var libFilter = "all";

  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function applyFilter() {
    Array.prototype.forEach.call(document.querySelectorAll("#lib .sblock"), function (b) {
      b.hidden = libFilter !== "all" && b.getAttribute("data-s") !== libFilter;
    });
    Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-f") === libFilter ? "true" : "false");
    });
  }
  function renderLibrary() {
    var T = I18N[lang];
    var root = document.getElementById("lib");
    if (!root) return;
    root.textContent = "";
    RES.filter(function (s) { return s.id === PAGE; }).forEach(function (s) {
      var sb = mk("div", "sblock");
      sb.setAttribute("data-s", s.id);
      var h = mk("h3");
      h.appendChild(document.createTextNode(T[s.nameKey] || s.name[lang]));
      h.appendChild(mk("span", "code", s.code));
      sb.appendChild(h);
      s.groups.forEach(function (g, gi) {
        var gv = g.items.filter(vis); if (!gv.length) return;
        var gr = mk("div", "group"); var ct = catOf(g.t.en); gr.setAttribute("data-cat", ct.k);
        gr.id = "g-" + s.id + "-" + gi;
        var gh = mk("div", "ghead");
        gh.appendChild(mk("span", "gico", ct.i));
        gh.appendChild(mk("h4", null, g.t[lang]));
        gh.appendChild(mk("span", "gcount", String(gv.length)));
        gr.appendChild(gh);
        var list = mk("div", "items"); if (gv.length >= 6 && gv.every(function (it) { return it.n.en.length <= 24; })) list.className = "items tiles";
        gv.forEach(function (it) {
          var a = mk("div", "item");
          a.appendChild(mk("span", "ico", it.k === "folder" ? "\uD83D\uDCC1" : "\uD83D\uDCC4"));
          var txt = mk("span", "txt");
          var nm = mk("span", "nm", it.n[lang]);
          if (it.m) nm.appendChild(mk("span", "badge", it.m));
          txt.appendChild(nm);
          txt.appendChild(mk("span", "note", (it.note ? it.note[lang] + " \u00b7 " : "") + (it.k === "folder" ? T.kFolder : T.kFile)));
          a.appendChild(txt);
          var op = mk("a", "open", T.open + " \u2197");
          op.href = it.u; op.target = "_blank"; op.rel = "noopener";
          a.appendChild(op);
          list.appendChild(a);
        });
        gr.appendChild(list);
        if (g.soon) gr.appendChild(mk("p", "soon", g.soon[lang]));
        sb.appendChild(gr);
      });
      root.appendChild(sb);
      var jump = document.getElementById("jump");
      if (jump) {
        jump.textContent = "";
        s.groups.forEach(function (g, gi) {
          if (!g.items.some(vis)) return;
          var a = mk("a", "chip", catOf(g.t.en).i + " " + g.t[lang]); a.setAttribute("data-cat", catOf(g.t.en).k);
          a.href = "#g-" + s.id + "-" + gi;
          jump.appendChild(a);
        });
      }
    });
    if (!root.querySelector(".group")) root.appendChild(mk("p", "soon", "No resources in this medium yet. Try another medium."));
    root.appendChild(reqBtn(""));
    applyFilter();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) {
    c.addEventListener("click", function () { libFilter = c.getAttribute("data-f"); applyFilter(); });
  });

  var ZONE_KEYS = ["z1n", "z2n", "z3n", "z4n", "z5n"];
  var ZONE_LIMITS = [200, 1000, 4000, 6000, 10936];
  var MAX_DEPTH = 10935; // Challenger Deep, metres
  var lang = "en";

  var depthEl = document.getElementById("depth");
  var zoneEl = document.getElementById("zone");
  var footEl = document.getElementById("foot-depth");
  var ticking = false;

  function update() {
    ticking = false;
    var T = I18N[lang];
    var doc = document.documentElement;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    var f = Math.min(1, Math.max(0, window.scrollY / max));
    var d = Math.round(f * MAX_DEPTH);
    var idx = ZONE_LIMITS.length - 1;
    for (var i = 0; i < ZONE_LIMITS.length; i++) { if (d < ZONE_LIMITS[i]) { idx = i; break; } }
    var zoneName = T[ZONE_KEYS[idx]];
    var amount = d.toLocaleString("en-US") + " " + T.unit;
    depthEl.textContent = amount;
    zoneEl.textContent = zoneName;
    if (footEl) footEl.textContent = zoneName + " · " + amount;
  }

  function setLang(next) {
    MED = next; lang = (next === "ta" || next === "si") ? next : "en";
    var T = I18N[lang];
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i]"), function (el) {
      var key = el.getAttribute("data-i");
      var v = T[key] !== undefined ? T[key] : I18N.en[key]; if (v !== undefined) el.textContent = v;
    });
    var stEl = document.getElementById("strata"); if (stEl) stEl.setAttribute("aria-label", T.strataAria);
    ["all", "en", "ta", "si"].forEach(function (code) {
      document.getElementById("med-" + code).setAttribute("aria-pressed", MED === code ? "true" : "false");
    });
    try { localStorage.setItem("dos-med", MED); } catch (e) {}
    renderLibrary();
    runSearch((document.getElementById("q") || {}).value);
    refreshCounts();
    update();
  }

  ["all", "en", "ta", "si"].forEach(function (code) {
    document.getElementById("med-" + code).addEventListener("click", function () { setLang(code); });
  });
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update);

  Object.assign(I18N.en, {
    eyebrow: "A/L · All streams · Free · WhatsApp channel", h1: "Dive deep into A/L studies.",
    lede: "Free notes, past papers and tutes for Biological Science, Physical Science, Technology, Commerce and Arts. For English, Tamil and Sinhala medium students.",
    seeSubjects: "Browse resources", subH: "Choose your subject.",
    subIntro: "Pick your stream and subject. Every page is sorted into notes, past papers, tutes and more.",
    statRes: "resources", statLang: "mediums", statFreeB: "Free", statFree: "for everyone",
    home: "Home", gen: "General", back: "← All subjects", resWord: "resources"
  });
  Object.assign(I18N.ta, {
    eyebrow: "A/L அறிவியல் · இலவசம் · WhatsApp சேனல்", h1: "A/L அறிவியலில் ஆழமாக மூழ்குங்கள்.",
    lede: "உயிரியல், இரசாயனவியல், பௌதிகவியல், கணிதம், ICT பாடங்களுக்கான இலவசக் குறிப்புகள், கடந்தகால வினாத்தாள்கள். ஆங்கிலம், தமிழ், சிங்களத்தில்.",
    seeSubjects: "வளங்களைப் பாருங்கள்", subH: "உங்கள் பாடத்தைத் தேர்ந்தெடுங்கள்.",
    subIntro: "ஒவ்வொரு பாடத்திற்கும் தனிப் பக்கம் உண்டு. குறிப்புகள், வினாத்தாள்கள் என வகைப்படுத்தப்பட்டுள்ளன.",
    statRes: "வளங்கள்", statLang: "மொழிகள்", statFreeB: "இலவசம்", statFree: "அனைவருக்கும்",
    home: "முகப்பு", gen: "பொது", back: "← அனைத்து பாடங்களும்", resWord: "வளங்கள்"
  });
  Object.assign(I18N.si, {
    eyebrow: "A/L විද්‍යා · නොමිලේ · WhatsApp නාලිකාව", h1: "A/L විද්‍යාවේ ගැඹුරටම කිමිදෙන්න.",
    lede: "ජීව විද්‍යාව, රසායන විද්‍යාව, භෞතික විද්‍යාව, ගණිතය සහ ICT සඳහා නොමිලේ සටහන් සහ පසුගිය ප්‍රශ්න පත්‍ර. ඉංග්‍රීසි, දෙමළ සහ සිංහලෙන්.",
    seeSubjects: "සම්පත් බලන්න", subH: "ඔබේ විෂය තෝරන්න.",
    subIntro: "සෑම විෂයකටම වෙනම පිටුවක් ඇත. සටහන්, ප්‍රශ්න පත්‍ර ලෙස වර්ග කර ඇත.",
    statRes: "සම්පත්", statLang: "භාෂා", statFreeB: "නොමිලේ", statFree: "සැමට",
    home: "මුල් පිටුව", gen: "පොදු", back: "← සියලු විෂයන්", resWord: "සම්පත්"
  });
  var total = 0;
  function countOf(id) { var n = 0; RES.forEach(function (s) { if (s.id === id) s.groups.forEach(function (g) { n += g.items.filter(vis).length; }); }); return n; }
  RES.forEach(function (s) { total += countOf(s.id); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-count]"), function (el) { el.textContent = countOf(el.getAttribute("data-count")); });
  var stN = document.getElementById("st-n"); if (stN) stN.textContent = total + "+";
  var pc = document.getElementById("p-count"); if (pc) pc.textContent = countOf(PAGE); var sr = document.getElementById("st-res"); if (sr) { sr.textContent = countOf(PAGE); var ng = 0; RES.forEach(function (x) { if (x.id === PAGE) x.groups.forEach(function (g) { if (g.items.some(vis)) ng++; }); }); document.getElementById("st-grp").textContent = ng; document.getElementById("st-med").textContent = { all: "All", en: "English", ta: "Tamil", si: "Sinhala" }[MED]; }
  Array.prototype.forEach.call(document.querySelectorAll(".subnav a"), function (a) {
    if (a.getAttribute("data-p") === PAGE) a.setAttribute("aria-current", "page");
  });

Object.assign(I18N.en, { stOther: "Other streams", stMore: "More", sTech: "Technology", sComm: "Commerce", sArts: "Arts", stBio: "Biological Science", stPhy: "Physical Science", hChoose: "Choose your stream", hCd: "Exam countdown", hNew: "Recently added", noteSoon: "Resources for this stream are being collected. Join the WhatsApp channel to get them first.", adSoon: "📢 Ads are coming soon. Please check back later." });
  Object.assign(I18N.ta, { stOther: "பிற பிரிவுகள்", stMore: "மேலும்", sTech: "தொழில்நுட்பம்", sComm: "வணிகம்", sArts: "கலை", stBio: "உயிரியல் விஞ்ஞானப் பிரிவு", stPhy: "பௌதிக விஞ்ஞானப் பிரிவு", hChoose: "உங்கள் பிரிவைத் தேர்ந்தெடுங்கள்", hCd: "பரீட்சை எண்ணிக்கை", hNew: "புதிதாகச் சேர்க்கப்பட்டவை", noteSoon: "இந்தப் பிரிவுக்கான வளங்கள் சேகரிக்கப்படுகின்றன. முதலில் பெற வாட்ஸ்அப் சேனலில் இணையுங்கள்.", adSoon: "📢 விளம்பரங்கள் விரைவில் வரும். சிறிது நேரம் கழித்துப் பாருங்கள்." });
  Object.assign(I18N.si, { stOther: "වෙනත් අංශ", stMore: "තවත්", sTech: "තාක්ෂණය", sComm: "වාණිජ", sArts: "කලා", stBio: "ජීව විද්‍යා අංශය", stPhy: "භෞතික විද්‍යා අංශය", hChoose: "ඔබේ අංශය තෝරන්න", hCd: "විභාගයට ඉතිරි දින", hNew: "අලුතින් එක් කළ", noteSoon: "මෙම අංශය සඳහා සම්පත් එකතු කරමින් පවතී. මුලින්ම ලබාගැනීමට WhatsApp නාලිකාවට එක්වන්න.", adSoon: "📢 දැන්වීම් ඉක්මනින් එනු ඇත. පසුව නැවත බලන්න." });
  var start = "all";
  try {
    var saved = localStorage.getItem("dos-med");
    if (saved === "all" || saved === "en" || saved === "ta" || saved === "si") start = saved;
  } catch (e) {}
  setLang(start);

