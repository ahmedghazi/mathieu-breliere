import project from './documents/project'
import settings from './singletons/settings'
import home from './singletons/home'
import infos from './singletons/infos'
import projects from './singletons/projects'
import tag from './documents/tag'
import page from './documents/page'
import client from './documents/client'

import blockContent from './objects/blockContent'
import linkExternal from './objects/linkExternal'
import linkInternal from './objects/linkInternal'
import linkIcon from './objects/linkIcon'
import linkOverlay from './objects/linkOverlay'
import mediaImage from './objects/mediaImage'
import mediaVideo from './objects/mediaVideo'
import {seoSchema} from './features/seo'
import embed from './objects/embed'

/** opt-in localization (see schemaTypes/locale) — not used by any field below by default */
// import localeString from './locale/localeString'
// import localeText from './locale/localeText'
// import localeBlockContent from './locale/localeBlockContent'

export const schemaTypes = [
  settings,
  project,
  projects,
  home,
  infos,
  tag,
  client,
  page,

  seoSchema,
  blockContent,
  linkExternal,
  linkInternal,
  linkIcon,
  linkOverlay,

  mediaImage,
  mediaVideo,
  embed,
]
export default schemaTypes
