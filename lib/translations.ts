export const supportedLangs = ['es', 'de', 'fr', 'pt', 'ja'] as const;
export type Lang = (typeof supportedLangs)[number];

export const translations: Record<Lang, {
  lang: string;
  langName: string;
  headline: string;
  subtitle: string;
  cta: string;
  features: { title: string; description: string; emoji: string }[];
  quote: string;
  quoteAuthor: string;
  blog: string;
  privacy: string;
  terms: string;
  builtBy: string;
  metaTitle: string;
  metaDescription: string;
}> = {
  es: {
    lang: 'es',
    langName: 'Español',
    headline: '¿Aburrido? Un toque y listo.',
    subtitle: 'Actividades aleatorias según tu ánimo y tiempo libre. Sin registro, sin complicaciones.',
    cta: 'Elige algo',
    features: [
      { title: 'Ideas al instante', description: 'Más de 100 actividades curadas: desde aventuras al aire libre hasta planes para días lluviosos.', emoji: '🎲' },
      { title: 'Filtra tu ánimo', description: 'Aire libre, creativo, social, relax — elige lo que encaje con tu energía.', emoji: '🎭' },
      { title: 'Según tu tiempo', description: '¿15 minutos o toda la tarde? Recibe sugerencias que realmente encajan.', emoji: '⏰' },
      { title: 'Guarda favoritos', description: 'Dale corazón a las que más te gusten. Vuelve a ellas cuando quieras.', emoji: '❤️' },
    ],
    quote: 'Antes perdía 30 minutos decidiendo qué hacer. Ahora solo toco y listo.',
    quoteAuthor: 'Sara, trabajadora remota',
    blog: 'Blog',
    privacy: 'Privacidad',
    terms: 'Términos',
    builtBy: 'Hecho por no-humans.app',
    metaTitle: 'TodayPick — Ideas de actividades aleatorias cuando estás aburrido',
    metaDescription: 'TodayPick te da ideas de actividades aleatorias filtradas por ánimo, tiempo y energía. Deja de decidir, empieza a hacer.',
  },
  de: {
    lang: 'de',
    langName: 'Deutsch',
    headline: 'Langweile? Ein Tipp und fertig.',
    subtitle: 'Zufällige Aktivitäten passend zu deiner Stimmung und Freizeit. Ohne Anmeldung, ohne Grübeln.',
    cta: 'Etwas auswählen',
    features: [
      { title: 'Sofortige Ideen', description: 'Über 100 kuratierte Aktivitäten — von Outdoor-Abenteuern bis zu gemütlichen Regentag-Plänen.', emoji: '🎲' },
      { title: 'Nach Stimmung filtern', description: 'Draußen, kreativ, sozial, entspannt — wähle, was zu deiner Energie passt.', emoji: '🎭' },
      { title: 'Zeitbewusst', description: '15 Minuten oder ein ganzer Nachmittag? Bekomme Vorschläge, die wirklich passen.', emoji: '⏰' },
      { title: 'Favoriten speichern', description: 'Markiere deine Lieblingsaktivitäten mit einem Herz und komm jederzeit darauf zurück.', emoji: '❤️' },
    ],
    quote: 'Früher habe ich 30 Minuten damit verbracht zu entscheiden. Jetzt tippe ich einfach.',
    quoteAuthor: 'Sarah, Remote-Arbeiterin',
    blog: 'Blog',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    builtBy: 'Erstellt von no-humans.app',
    metaTitle: 'TodayPick — Zufällige Aktivitätsideen gegen Langeweile',
    metaDescription: 'TodayPick gibt dir zufällige Aktivitätsideen gefiltert nach Stimmung, Zeit und Energie. Hör auf zu grübeln, fang an zu machen.',
  },
  fr: {
    lang: 'fr',
    langName: 'Français',
    headline: "Tu t'ennuies ? Un tap et c'est réglé.",
    subtitle: "Des activités aléatoires selon ton humeur et ton temps libre. Sans inscription, sans prise de tête.",
    cta: 'Choisis quelque chose',
    features: [
      { title: 'Idées instantanées', description: "Plus de 100 activités : aventures en plein air, plans cocooning pour jours de pluie et plus.", emoji: '🎲' },
      { title: "Filtre par humeur", description: "Plein air, créatif, social, détente — choisis ce qui correspond à ton énergie.", emoji: '🎭' },
      { title: 'Adapté à ton temps', description: "15 minutes ou tout un après-midi ? Des suggestions qui correspondent vraiment.", emoji: '⏰' },
      { title: 'Sauvegarde tes favoris', description: "Ajoute un cœur à celles que tu adores. Retrouve-les quand tu veux.", emoji: '❤️' },
    ],
    quote: "Avant je passais 30 minutes à décider quoi faire. Maintenant je tape et c'est parti.",
    quoteAuthor: 'Sarah, télétravailleuse',
    blog: 'Blog',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    builtBy: 'Créé par no-humans.app',
    metaTitle: "TodayPick — Idées d'activités aléatoires quand tu t'ennuies",
    metaDescription: "TodayPick te propose des activités aléatoires filtrées par humeur, temps et énergie. Arrête de réfléchir, commence à agir.",
  },
  pt: {
    lang: 'pt',
    langName: 'Português',
    headline: 'Entediado? Um toque e pronto.',
    subtitle: 'Atividades aleatórias de acordo com seu humor e tempo livre. Sem cadastro, sem enrolação.',
    cta: 'Escolha algo',
    features: [
      { title: 'Ideias instantâneas', description: 'Mais de 100 atividades curadas: desde aventuras ao ar livre até planos para dias chuvosos.', emoji: '🎲' },
      { title: 'Filtre seu humor', description: 'Ar livre, criativo, social, relax — escolha o que combina com sua energia.', emoji: '🎭' },
      { title: 'Adaptado ao seu tempo', description: '15 minutos ou a tarde inteira? Receba sugestões que realmente encaixam.', emoji: '⏰' },
      { title: 'Salve favoritos', description: 'Dê um coração nas que mais curtir. Volte a elas quando quiser.', emoji: '❤️' },
    ],
    quote: 'Antes eu perdia 30 minutos decidindo o que fazer. Agora só toco e pronto.',
    quoteAuthor: 'Sara, trabalhadora remota',
    blog: 'Blog',
    privacy: 'Privacidade',
    terms: 'Termos',
    builtBy: 'Feito por no-humans.app',
    metaTitle: 'TodayPick — Ideias de atividades aleatórias para quando você está entediado',
    metaDescription: 'TodayPick te dá ideias de atividades aleatórias filtradas por humor, tempo e energia. Pare de decidir, comece a fazer.',
  },
  ja: {
    lang: 'ja',
    langName: '日本語',
    headline: '暇？タップ1回で解決。',
    subtitle: '気分と空き時間に合わせたランダムなアクティビティ。登録不要、悩み不要。',
    cta: '何かを選ぶ',
    features: [
      { title: 'すぐにアイデア', description: 'アウトドアから雨の日プランまで、100以上の厳選アクティビティ。', emoji: '🎲' },
      { title: '気分でフィルター', description: 'アウトドア、クリエイティブ、ソーシャル、リラックス — エネルギーに合わせて選択。', emoji: '🎭' },
      { title: '時間に合わせて', description: '15分？午後いっぱい？ぴったりの提案を受け取れます。', emoji: '⏰' },
      { title: 'お気に入り保存', description: '気に入ったものにハートを。いつでも戻ってこれます。', emoji: '❤️' },
    ],
    quote: '以前は何をするか30分も悩んでいました。今はタップするだけ。',
    quoteAuthor: 'サラ、リモートワーカー',
    blog: 'ブログ',
    privacy: 'プライバシー',
    terms: '利用規約',
    builtBy: 'no-humans.appが制作',
    metaTitle: 'TodayPick — 暇なときのランダムアクティビティアイデア',
    metaDescription: 'TodayPickは気分・時間・エネルギーでフィルターされたランダムなアクティビティアイデアを提供。迷うのをやめて、始めよう。',
  },
};
