// Contenu de la page d'accueil dans la langue de l'adresse : /en, /ja, /zh, /ru, le reste en français
import * as fr from './portfolio.jsx'
import * as en from './portfolio.en.jsx'
import * as ja from './portfolio.ja.jsx'
import * as zh from './portfolio.zh.jsx'
import * as ru from './portfolio.ru.jsx'

// Langues qui ont une vraie page : code (attribut lang et menu) → adresse
export const PAGE_LANGUAGES = {
  fr: { path: '/', data: fr },
  en: { path: '/en', data: en },
  ja: { path: '/ja', data: ja },
  'zh-CN': { path: '/zh', data: zh },
  ru: { path: '/ru', data: ru },
}

const prefix = window.location.pathname.split('/')[1]
export const lang =
  Object.keys(PAGE_LANGUAGES).find((code) => code !== 'fr' && PAGE_LANGUAGES[code].path === `/${prefix}`) ?? 'fr'

// La page des liens est commune à toutes les langues
export const { socials, linksName, linksPhoto } = fr

const data = PAGE_LANGUAGES[lang].data
export const { identity, about, research, projects, skills, certifications, references, ui } = data

// Chronologie du plus récent au plus ancien : les fichiers de contenu sont écrits dans l'ordre
// des dates, on les retourne ici une seule fois pour toutes les langues
export const experience = [...data.experience].reverse()
export const education = [...data.education].reverse().map((school) => ({
  ...school,
  items: [...school.items].reverse(),
}))
