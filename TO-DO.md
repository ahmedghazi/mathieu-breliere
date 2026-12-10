- [x] splash
- # player mux
- # pagination
- # home scroll snap desktop
- # home scroll snap mobile
- [x] back to index
- [x] infos fade in out + fond blanc
- [x] nav avec . active pb quand infos ouvert
- [x] projet ajouter champs client
- [x] infos convoquer les clients
- [x] home padding (projects)
- [x] anime splash Mathieu 1, Director 2, centré y, Mathieu descend, Director disparait, fade vers la home
- [x] mobile

J’ai regardé Desktop d’abord, je te fais les commentaires par mail comme il n’y en a pas beaucoup :

- [x] L’animation n’est pas comme je l’avais en tête, il faut qu’il y ait moins de mouvement :

1. Mathieu Brelière (centré dans la hauteur et à gauche)
2. Director of Photography sur la même ligne
3. DOP disparaît en même temps que Mathieu Brelière descend vers sa position finale et qu’il y a un fade vers la Home

- [x] Bien caler la ligne à gauche des 3 onglets. Elle bouge légèrement d’une page à l’autre

- [x] Peux-tu doubler les projets de la Home pour voir si l’équerre se place bien?

- [x] Est-ce que le player s’affiche d’office comme actuellement ou ne le fait-on pas apparaître au Hover?

- [x] Quand on est en fullscreen, « fullscreen » devient quel mot? « Minimized » ? « Back » ?

- [x] Les mots liés dans Infos sont gris pour moi donc je mettrais Insta en gris je pense.

- [x] Peux-tu simuler avec une assez longue liste de Clients comme sur le Figma?

- [x] Quand on est sur Infos, on a du mal à revenir sur Selected ou Index, on doit cliquer plusieurs fois sur mon ordi?

- [x] Pour cette page Info, c’est mieux sur fond blanc. Je me demande s’il ne faut pas animer légèrement l’apparition des infos de façon plus graduelle.
- - tu as quoi en tête pour l'animation?

Je regarderai le Mobile quand c’est fini sur Desktop.

- - tu peux regarder

- [x] pb de zoom sur mobile projects
- [x] pb fullscreen sur mobile
  - iPhone : ouvre le lecteur natif iOS (pas de fullscreen d'élément sur iPhone, iOS 26 compris), donc nos contrôles custom n'y sont pas
  - [ ] si le client veut garder les contrôles custom sur iPhone : faux fullscreen en CSS (wrapper `position: fixed; inset: 0`), mais la barre d'adresse Safari reste visible
- [x] pb de fond noir ou jaune sur certaines pages
- [x] fleche sur credits
- [ ] maj des urls revalidate
- [x] home lock
- [ ] dans index et selected play max 10sec
- [x] page texte
- [x] slug projects comme sur le site prod (404)
