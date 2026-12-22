// research-map 1.1.0, https://github.com/xuyiqing/research-map
// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. With layout: overlap the bubbles
// are overlapping circles, and a paper in two themes sits where they overlap. With layout: network each
// theme is a hub, each paper hangs from its hub on a line with a few words under its dot, and a click on a
// paper or a hub shows dotted lines to the other themes a paper speaks to. With where:, buttons above the
// map light up the papers set in one place. With timeline: beside, a
// wide box shows the map and the timeline side by side, and what you point at shows in both. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var D = {"owner":"Ruilin Lai","style":"bubbles","layouts":{"wide":{"W":600,"H":295,"Ht":295,"map":[[389.3,94.1],[286.1,205.5],[308.2,197.7],[208.5,93.0],[230.9,93.4],[313.7,177.5],[349.7,112.1],[303.7,220.6],[386.5,119.5],[365.3,126.9],[369.6,106.7],[329.0,192.3],[368.0,84.4]],"time":[[541.0,144.0],[579.0,204.0],[493.7,213.5],[493.7,55.5],[361.0,55.5],[560.0,204.0],[560.0,125.0],[541.0,204.0],[560.0,144.0],[541.0,125.0],[579.0,125.0],[541.0,223.0],[579.0,144.0]],"ghost":[],"labels":[{"x":215.7,"y":48.5,"size":13.2,"lines":["Global project finance"],"w":163,"anchor":"middle"},{"x":379.3,"y":22.7,"size":14.7,"lines":["Courts and repression","in autocracies"],"w":173,"anchor":"middle"},{"x":301.0,"y":268.5,"size":14.3,"lines":["Propaganda, media and","political communication"],"w":184,"anchor":"middle"}],"halos":[{"x":215.7,"y":93.1,"r":36.6},{"x":379.3,"y":96.4,"r":48.8},{"x":301.0,"y":205.9,"r":46.3}],"axis":{"left":361,"right":40,"top":8,"lane":79.0,"y0":2023,"y1":2026}},"tall":{"W":320,"H":337,"Ht":209,"map":[[116.2,245.0],[249.6,169.0],[226.6,173.5],[121.9,73.8],[122.3,96.2],[206.4,179.0],[157.2,234.3],[234.4,151.4],[121.9,222.7],[143.7,216.5],[136.9,237.8],[221.2,194.3],[134.3,258.6]],"time":[[207.5,166.5],[278.5,176.0],[269.0,139.5],[89.0,139.5],[89.0,86.5],[259.5,176.0],[169.5,166.5],[240.5,176.0],[150.5,185.5],[150.5,166.5],[188.5,166.5],[297.5,176.0],[169.5,185.5]],"ghost":[],"labels":[{"x":122.1,"y":21.2,"size":13.2,"lines":["Global project","finance"],"w":103,"anchor":"middle"},{"x":125.3,"y":310.1,"size":14.7,"lines":["Courts and repression","in autocracies"],"w":173,"anchor":"middle"},{"x":277.1,"y":62.7,"size":14.3,"lines":["Propaganda,","media and","political","communication"],"w":104,"anchor":"end"}],"halos":[{"x":122.1,"y":81.0,"r":36.6},{"x":125.3,"y":244.6,"r":48.8},{"x":234.9,"y":166.3,"r":46.3}],"axis":{"tall":true,"left":44,"top":73,"colw":90.0,"y0":2023,"y1":2026,"names":[["Global project","finance"],["Courts and","repression in","autocracies"],["Propaganda,","media and","political","communication"]],"fs":10.8,"off":[0,0,0],"years":[[2023,86.5],[2024,113.0],[2025,139.5],[2026,176.0]]}}},"themes":[{"id":"global-project-finance","name":"Global project finance","color":"#7a5c00"},{"id":"courts-and-repression-in-autocracies","name":"Courts and repression in autocracies","color":"#0b4f6c"},{"id":"propaganda-media-and-political-communication","name":"Propaganda, media and political communication","color":"#a23b2a"}],"papers":[{"t":"Liberal Education and Illiberal Judgments","h":"Liberal Education and Illiberal Judgments","a":["Ruilin Lai","Jean Hong"],"v":"Conditionally accepted, American Political Science Review","y":"Forthcoming","w":true,"u":"","s":"","ab":"Do elites' educational backgrounds matter in autocracies? Conventional wisdom suggests that elites educated in democratic Western countries are more likely to endorse liberal principles, such as respect for individual rights and the rule of law. This study, by contrast, argues that Western-educated authoritarian elites may act strategically and make illiberal decisions that abet the regime's repression due to career concerns, as their educational background can provoke distrust from the autocrat \u2026","f":"","th":1},{"t":"Can Autocratic Power Influence the Media in Democracies? Evidence from China\u2019s Expulsion of American Journalists","h":"Autocratic Power and Media in Democracies","a":["Ruilin Lai"],"v":"Political Science Research and Methods 14(1)","y":"2026","w":false,"u":"https://www.cambridge.org/core/journals/political-science-research-and-methods/article/can-autocratic-power-influence-the-media-in-democracies-evidence-from-chinas-expulsion-of-american-journalists/2D914BE0B0F42FC3BA986D1975DD7BE6","s":"","ab":"Can autocratic governments influence foreign media? This study finds that political pressures from autocrats can motivate the media in democracies to tone down their negativity. Exploiting China's sudden expulsion of American journalists in March 2020, I show that US news outlets targeted by the expulsion adopted a more positive tone toward China in their subsequent coverage, compared to outlets that were not targeted. Further analyses confirm that the observed pattern \u2026","f":"","th":2},{"t":"Capturing the Fourth Estate: Government Influence on U.S. Newspaper Coverage of Foreign Leaders","h":"Capturing the Fourth Estate","a":["Ruilin Lai"],"v":"British Journal of Political Science 55","y":"2025","w":false,"u":"https://www.cambridge.org/core/journals/british-journal-of-political-science/article/capturing-the-fourth-estate-government-influence-on-us-newspaper-coverage-of-foreign-leaders/AC28671BEF26FF7F7D8C4046D82628DF","s":"","ab":"Governments worldwide seek to influence the stories reporters write. This article examines whether and how the US government shapes the variations in domestic news outlets\u2019 coverage of foreign leaders across time and space. Leveraging data collected from five major US newspapers on more than 1,500 foreign leaders, I find that US news outlets, acting in line with the government\u2019s interests, tend to limit their coverage of human rights violators who \u2026","f":"","th":2},{"t":"Who Funds Whose Infrastructure: Dyadic Analysis of Global Project Finance Loans","h":"Who Funds Whose Infrastructure","a":["Jean Hong","Ruilin Lai","Ilker Karaca"],"v":"Review of International Political Economy 32(2)","y":"2025","w":false,"u":"https://www.tandfonline.com/doi/full/10.1080/09692290.2024.2421515?src=exp-la","s":"","ab":"Global project finance investments have become one of the primary funding mechanisms for large infrastructure projects worldwide over the past few decades. This paper examines the country-level dynamics of global project finance loans from 1981 to 2018, using data from all project finance deals reported in the DealScan database. Our analysis reveals that most international project finance loans originate from banks and financial institutions in advanced democracies, while the recipient \u2026","f":"","th":0},{"t":"Political Institutions and Global Project Finance Loans","h":"Political Institutions and Project Finance","a":["Jean Hong","Ruilin Lai","Ilker Karaca"],"v":"International Studies Quarterly 67(2)","y":"2023","w":false,"u":"https://academic.oup.com/isq/article/67/2/sqad025/7133994","s":"","ab":"This paper explores the link between political institutions and the size of global bank loans received to fund project finance (PF) transactions, a commonly used funding method for domestic infrastructure construction. We theorize that lenders\u2019 political risk assessments lead to a prioritization of political predictability over other institutional features of host countries. This indicates that, all else being equal, full democracies and politically closed regimes have advantages in attracting global \u2026","f":"","th":0},{"t":"After Repression: The Impacts of Confession Propaganda upon Failed Uprisings","h":"Confession Propaganda","a":["Ruilin Lai","Eddy Yeung","Matthew Gabel"],"v":"Under review","y":"Under review","w":true,"u":"","s":"","ab":"In the aftermath of unsuccessful uprisings, many autocrats publicly broadcast dissidents' confessions to their wrongdoings. Despite the prevalence of confession propaganda in autocracies worldwide, its influence on the public\u2014the very audience exposed to such political messaging\u2014remains unclear. We develop an identity-based theory to hypothesize about the impacts of confession propaganda on different political camps and experimentally test the observable implications in Hong Kong, where the political divide between regime supporters \u2026","f":"","th":2},{"t":"Judicial Involvement and Public Reactions to Repression","h":"Judicial Involvement and Repression","a":["Ruilin Lai","Deniz Aksoy"],"v":"Under review","y":"Under review","w":true,"u":"","s":"","ab":"In many non-democracies, the judiciary often plays an important role in enabling or facilitating state repression. Existing theories of autocratic legalism suggest that by providing a legal fa\u00e7ade and veneer of procedural fairness, judicial institutions can help legitimize repressive state actions in the eyes of both domestic and international audiences. However, there is limited empirical evidence for this theoretical expectation. Using pre-registered online survey experiments conducted in Turkey and the \u2026","f":"","th":1},{"t":"Brand Cues as a Source of Perceived Media Bias","h":"Brand Cues and Media Bias","a":["Ruilin Lai","Leonid Peisakhin","Greg Chih-Hsin Sheen"],"v":"Under review","y":"Under review","w":true,"u":"","s":"","ab":"Substantive content of reporting in partisan media is believed to be the main source of media bias. In contrast, we demonstrate that brand cues are an alternative, and often overlooked, such source. We show that consumers assume reporting to be biased based solely on their preconceived ideas about news brands and not on the substance of reporting. The evidence comes from a survey experiment in Taiwan where we attribute the \u2026","f":"","th":2},{"t":"Prosecutors, Lawyers, and Repression in Autocratic Courts","h":"Prosecutors and Repression","a":["Ruilin Lai","Jean Hong"],"v":"Under review","y":"Under review","w":true,"u":"","s":"","ab":"Conventional wisdom holds that autocrats' successful use of the judiciary for repression depends on judges' compliance. This study, however, contends that such compliance is neither assured nor always required for judicial repression to occur. Even without fully compliant judges, the regime can still further its repressive agenda by strategically assigning more experienced, better-resourced prosecutors to dissident cases and exploiting dissidents' greater reliance on the government-provided legal aid for their defense \u2026","f":"","th":1},{"t":"Dissidents\u2019 Acquittals in Autocratic Courts","h":"Dissidents\u2019 Acquittals","a":["Ruilin Lai"],"v":"Under review","y":"Under review","w":true,"u":"","s":"","ab":"Autocratic regimes often subject dissidents to trial; however, not all such trials end in convictions and prison sentences. While conventional wisdom suggests that acquittals of dissidents undermine regimes, this study posits that they can, in fact, be strategically used by autocrats to mitigate public backlash against repression. I empirically test this claim in Hong Kong, where many defendants were acquitted in political trials following the failed pro-democracy uprising in 2019 \u2026","f":"","th":1},{"t":"Judicial Repression and Opposition to Autocracy","h":"Judicial Repression and Opposition","a":["Ruilin Lai"],"v":"Working paper","y":"Working paper","w":true,"u":"","s":"","ab":"Many autocratic governments use the judiciary to suppress political opposition, yet little is known about the effectiveness of this strategy. This study argues that while judicial repression cannot compel its subjects to comply with the regime, it can deter observers from dissenting against the regime. I test this argument in Hong Kong, where thousands of protesters have been tried in courts since the city\u2019s failed democratic uprising in 2019. Leveraging \u2026","f":"","th":1},{"t":"Populist Rhetoric Engages but Does Not Persuade: Evidence from 90 Countries and Three Experiments","h":"Populist Rhetoric","a":["Ruilin Lai","Christopher Lucas","Jacob M. Montgomery","Margit Tavits"],"v":"Working paper","y":"Working paper","w":true,"u":"","s":"","ab":"Populism is blamed for many of democracy's troubles, in part because its rhetoric is thought to win over mass audiences, especially online. We test that premise and find little support for it. In more than 28 million Facebook posts from over 26,000 candidates and 1,600 parties across 90 countries, posts attacking elites attract far more likes, comments, and shares than other posts\u2014but the reactions they provoke turn negative, with anger \u2026","f":"","th":2},{"t":"Public Reactions to Judicial Resistance during Democratic Backsliding","h":"Public Reactions to Judicial Resistance","a":["Ruilin Lai","Hsu Yumin Wang","Matthew Gabel"],"v":"Working paper","y":"Working paper","w":true,"u":"","s":"","ab":"Courts have played an increasingly central role in countering democratic erosion. Yet this growing role in democratic defense presents a difficult dilemma: the actions needed to resist autocratization may also weaken the public support on which judicial authority depends. This study approaches judicial resistance as a problem of public legitimacy and develops expectations about how citizens evaluate different forms of resistance and the conditions under which support for resistance varies \u2026","f":"","th":1}],"links":[[0,8,0.359,"judges, cases, repression"],[0,9,0.42,"dissidents, trials, likely"],[0,10,0.225,"tried, repression, kong"],[1,2,0.505,"coverage, outlets, media"],[1,7,0.201,"media, effects, news"],[1,11,0.151,"media, negative, influence"],[2,6,0.175,"government, government influence, domestic"],[2,7,0.296,"media, media bias, bias"],[3,4,0.845,"global, project, finance"],[4,9,0.1,"regimes, regime, political"],[5,8,0.236,"repression, uprisings, failed"],[5,9,0.382,"repression, dissidents, autocrats"],[5,10,0.355,"repression, political, kong"],[6,8,0.239,"repression, judicial, legal"],[6,11,0.262,"audiences, experiments, reactions"],[6,12,0.467,"judicial, public, public reactions"],[7,11,0.194,"media, effects, united states"],[8,9,0.41,"autocratic courts, repression, dissidents"],[8,10,0.496,"repression, judicial, judicial repression"],[8,12,0.192,"judicial, courts, defense"],[9,10,0.289,"repression, courts, trials"],[10,12,0.187,"judicial, courts, democratic"],[11,12,0.155,"support, experiments, reactions"]]}, CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Change the colors here; theme colors are in themes.yaml. */\n.rmap { --rmap-ink: #3d4950; --rmap-muted: #636d73; --rmap-title: #0b4f6c; --rmap-link: #137595;\n  --rmap-line: rgba(11, 79, 108, .10); --rmap-mat: #e5eef2;\n  position: relative; margin: 6px 0 12px; color: var(--rmap-ink); line-height: 1.6; }\n.rmap *, .rmap *::before, .rmap *::after { box-sizing: border-box; }\n.rmap a { color: var(--rmap-link); text-decoration: none; }\n.rmap a:hover { text-decoration: underline; }\n.rmap-wrap { position: relative; }\n.rmap-row { position: relative; display: flex; align-items: center; gap: 28px; }  /* timeline: beside */\n.rmap-row > .rmap-wrap { min-width: 0; }\n.rmap-svg { width: 100%; height: auto; display: block; overflow: visible; margin: 0 auto; }\n.rmap-key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 18px; color: var(--rmap-muted); font-size: 13px; margin: 6px 0 0; }\n.rmap-views a.rmap-on { color: var(--rmap-ink); font-weight: 600; }\n.rmap-key .rmap-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--rmap-muted); border: 2px solid var(--rmap-muted); margin: 0 4px -1px 10px; }\n.rmap-key .rmap-dot:first-child { margin-left: 0; }\n.rmap-key .rmap-dot.rmap-hollow { background: #fff; }\n.rmap-link { stroke: #9aa9b1; stroke-opacity: 0; fill: none; transition: stroke-opacity .2s; }\n.rmap-node { cursor: pointer; transition: opacity .2s; outline: none; }\n.rmap-node circle { stroke-width: 2.4; transition: transform .18s ease-out; }\n.rmap-node.rmap-hot circle { transform: scale(1.6); }\n.rmap-node:focus-visible circle { stroke-width: 4; }\n.rmap-label { font-size: 13.5px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; transition: opacity .4s; cursor: pointer; }\n.rmap-label:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-halo { fill-opacity: .09; cursor: pointer; transition: fill-opacity .2s, opacity .4s; }\n.rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo { stroke-opacity: 0; }\n/* layout: overlap: each circle drawn with a thin edge, so the overlaps read */\n.rmap-venn .rmap-halo { fill-opacity: .1; stroke-opacity: .35; stroke-width: 1.2; }\n.rmap-venn .rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo.rmap-held, .rmap-venn .rmap-halo.rmap-held { fill-opacity: .22; }\n.rmap-svg.rmap-grabbing, .rmap-svg.rmap-grabbing * { cursor: grabbing !important; -webkit-user-select: none; user-select: none; }\n/* the year a published paper first came out (posted:), shown on the timeline while you point at it */\n.rmap-ghost { pointer-events: none; }\n.rmap-ghost path { fill: none; stroke-width: 1.8; stroke-opacity: .8; }\n.rmap-ghost circle { fill: #fff; stroke-width: 2.4; stroke-dasharray: 3 2.4; }\n.rmap-band { fill: none; stroke: #c3cdd2; stroke-opacity: .7; stroke-linecap: round; pointer-events: none; }\n.rmap-bands { transition: opacity .4s; }\n.rmap-hover { font-size: 12.5px; fill: var(--rmap-ink); paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; pointer-events: none; }\n.rmap-axis { opacity: 0; transition: opacity .4s; pointer-events: none; }\n.rmap-axis line { stroke: var(--rmap-line); }\n.rmap-axis .rmap-lane { font-size: 12.5px; font-weight: 600; text-anchor: end; dominant-baseline: middle; }\n.rmap-axis .rmap-year { font-size: 12px; fill: var(--rmap-muted); text-anchor: middle; }\n.rmap-axis .rmap-lane-top { text-anchor: middle; dominant-baseline: auto; font-size: 12.5px; }\n.rmap-axis .rmap-year-side { text-anchor: end; }\n/* pointing at a dot, or showing one theme, dims the rest */\n.rmap-svg.rmap-dim .rmap-bands { opacity: .25; }\n.rmap-svg.rmap-dim .rmap-halo { opacity: .5; }\n.rmap-svg.rmap-dim .rmap-node { opacity: .2; }\n.rmap-svg.rmap-dim .rmap-node.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-link.rmap-on { stroke-opacity: .85; stroke: #56656d; }\n.rmap-svg.rmap-dim .rmap-label { opacity: .35; }\n.rmap-svg.rmap-dim .rmap-label.rmap-on { opacity: 1; }\n/* the timeline hides the bubbles, bands and theme names */\n.rmap-svg.rmap-time .rmap-halos, .rmap-svg.rmap-time .rmap-bands { opacity: 0; pointer-events: none; }\n.rmap-svg.rmap-time .rmap-axis { opacity: 1; }\n.rmap-svg.rmap-time .rmap-label, .rmap-svg.rmap-time.rmap-dim .rmap-label { opacity: 0; pointer-events: none; }\n/* layout: network: each theme a solid hub with its name inside; each paper on a line from its hub, a few\n   words under its dot; a dotted line to another theme shows after a click on the paper or on a hub */\n.rmap-net .rmap-halo { fill-opacity: 1; }\n.rmap-net .rmap-halo:hover { fill-opacity: .86; }\n.rmap-net .rmap-halo.rmap-held { fill-opacity: .8; }\n.rmap-label.rmap-in { stroke: none; pointer-events: none; }\n.rmap-label.rmap-in:hover { text-decoration: none; }\n.rmap-spokes { pointer-events: none; transition: opacity .4s; }\n.rmap-spoke path { fill: none; stroke-linecap: round; transition: opacity .2s; }\n.rmap-spoke .rmap-main { stroke-width: 2.4; stroke-opacity: .55; }\n.rmap-spoke .rmap-also { stroke-width: 1.6; stroke-dasharray: 2 5; opacity: 0; }\n.rmap-spoke.rmap-open .rmap-also { opacity: 1; }\n.rmap-name { font-size: 11.5px; fill: var(--rmap-ink); text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 3px; stroke-linejoin: round; transition: opacity .3s; }\n.rmap-svg.rmap-dim .rmap-spoke { opacity: .15; }\n.rmap-svg.rmap-dim .rmap-spoke.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-spoke.rmap-on .rmap-main { stroke-opacity: .9; }\n.rmap-svg.rmap-net.rmap-dim .rmap-halo { opacity: .4; }\n.rmap-svg.rmap-net.rmap-dim .rmap-halo.rmap-on { opacity: 1; }\n.rmap-svg.rmap-net.rmap-dim .rmap-label.rmap-in { opacity: 1; }\n.rmap-svg.rmap-time .rmap-spokes, .rmap-svg.rmap-time .rmap-name { opacity: 0; pointer-events: none; }\n/* where: buttons above the map; the papers set elsewhere fade, unless you point at one */\n.rmap-where { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0 0 8px; font-size: 13px; color: var(--rmap-muted); }\n.rmap-where button { font: inherit; color: var(--rmap-title); background: #fff; border: 1px solid var(--rmap-title); border-radius: 4px; padding: 1px 8px; cursor: pointer; }\n.rmap-where button[aria-pressed=\"true\"] { background: var(--rmap-title); color: #fff; }\n.rmap-svg .rmap-node.rmap-out:not(.rmap-hot), .rmap-svg.rmap-dim .rmap-node.rmap-out.rmap-on:not(.rmap-hot) { opacity: .13; }\n.rmap-svg .rmap-spoke.rmap-out, .rmap-svg.rmap-dim .rmap-spoke.rmap-out.rmap-on { opacity: .1; }\n/* the card */\n.rmap-pop { position: absolute; z-index: 5; width: 540px; max-width: 100%; background: rgba(255,255,255,.78);\n  -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); border: 1px solid #d3dee3; border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(11, 79, 108, .16); padding: 20px 22px 16px; font-size: 15px; line-height: 1.6; }\n.rmap-pop[hidden] { display: none; }\n@media (hover: hover) { .rmap-pop { cursor: grab; } .rmap-pop a, .rmap-pop button { cursor: pointer; } }\n/* touch: a held finger scans or moves the map's dots and circles, and a finger drags the card, so no text\n   selection or press menu there */\n.rmap-svg, .rmap-pop { -webkit-touch-callout: none; }\n.rmap-pop { touch-action: none; }\n@media (hover: none) { .rmap-svg, .rmap-pop { -webkit-user-select: none; user-select: none; } }\n.rmap-pop.rmap-drag { cursor: grabbing; user-select: none; -webkit-user-select: none; box-shadow: 0 12px 36px rgba(11, 79, 108, .24); }\n.rmap-pop .rmap-x { position: absolute; top: 6px; right: 8px; border: 0; background: none; font-size: 24px; line-height: 1; color: var(--rmap-muted); cursor: pointer; padding: 4px; }\n.rmap-pop .rmap-head { display: grid; grid-template-columns: 180px 1fr; gap: 18px; align-items: start; padding-right: 14px; }\n.rmap-pop .rmap-head:not(:has(img)) { grid-template-columns: 1fr; }\n.rmap-pop img { width: 180px; height: 180px; object-fit: contain; background: var(--rmap-mat); border-radius: 4px; }\n.rmap-pop .rmap-tag { display: block; font-size: 13px; margin-bottom: 2px; font-weight: 600; }\n.rmap-pop .rmap-t { display: block; font-weight: 600; font-size: 18px; color: var(--rmap-title); line-height: 1.35; margin: 1px 0 6px; }\n.rmap-pop .rmap-au, .rmap-pop .rmap-ve { color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-s { margin: 14px 0 0; }\n.rmap-pop .rmap-ab { margin: 14px 0 0; color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-go { margin: 12px 0 0; font-weight: 600; }\n@media (prefers-reduced-motion: reduce) { .rmap-node circle { transition: none; } }\n/* narrow screens: a smaller card, the picture above the text */\n@media (max-width: 640px) {\n  .rmap-pop { padding: 14px 16px 12px; font-size: 14px; line-height: 1.5; }\n  .rmap-pop .rmap-head { grid-template-columns: 1fr; }\n  .rmap-pop img { width: 100%; height: 140px; }\n  .rmap-pop .rmap-t { font-size: 16.5px; }\n}\n";
  if (!D) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {};
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    // a finger held still for a moment, then slid: the page does not scroll, and the slide drives
    // start/move/end. A finger that moves first scrolls the page as usual.
    var hold = function (elm, ok, start, move, end) {
      elm.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1 || !ok(e)) return;
        var last = e.touches[0], x0 = last.clientX, y0 = last.clientY, on = false;
        var timer = setTimeout(function () { on = true; start(last); }, 250);
        var tm = function (m) {
          last = m.touches[0];
          if (on) { m.preventDefault(); move(last); }
          else if (Math.abs(last.clientX - x0) + Math.abs(last.clientY - y0) > 10) stop();
        };
        var stop = function () {
          clearTimeout(timer);
          elm.removeEventListener("touchmove", tm); window.removeEventListener("touchend", stop); window.removeEventListener("touchcancel", stop);
          if (!on) return;
          on = false; end();
          // the tap a browser may send when the finger lifts must not open or close a card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        };
        elm.addEventListener("touchmove", tm, { passive: false });
        window.addEventListener("touchend", stop); window.addEventListener("touchcancel", stop);
      }, { passive: true });
    };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    // where: buttons above the map; one place at a time, and the papers set elsewhere fade
    var place1 = "", MANY = "\u0000many";
    var inPlace = function (f) { var w = f.wh || []; return !place1 || (place1 === MANY ? w.length > 1 : w.indexOf(place1) >= 0); };
    var whereBar = function (panes) {
      var bar = document.createElement("p"), chips = [];
      bar.className = "rmap-where";
      bar.appendChild(document.createElement("span")).textContent = "Where:";
      var apply = function () {
        chips.forEach(function (c) { c.b.setAttribute("aria-pressed", c.v === place1); });
        panes.forEach(function (q) { q.where(inPlace); });
      };
      var add = function (name, v) {
        var was = place1; place1 = v;
        var n = D.papers.filter(inPlace).length;
        place1 = was;
        if (v === MANY && !n) return;
        var b = document.createElement("button");
        b.type = "button"; b.textContent = name + " " + n;
        b.addEventListener("click", function (e) { e.stopPropagation(); place1 = place1 === v ? "" : v; apply(); });
        bar.appendChild(b); chips.push({ b: b, v: v });
      };
      add("All", "");
      D.where.forEach(function (w) { add(w, w); });
      add("More than one", MANY);
      apply();
      return bar;
    };

    var render = function (mode) {
      var beside = mode === "beside", B = D.layouts[mode], panes = [];
      box.innerHTML = '<div class="' + (beside ? "rmap-row" : "rmap-wrap") + '"></div>' +
        '<p class="rmap-key"><span class="rmap-k"><i class="rmap-dot"></i>Published <i class="rmap-dot rmap-hollow"></i>Working paper</span>' +
        (beside ? "" : '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a> \u00b7 <a href="#" data-mv="time">Timeline</a></span>') + "</p>";
      var host = box.firstChild;
      if (beside) {
        // the map and the timeline side by side, each pane as wide as its drawing, so both share one scale
        ["map", "time"].forEach(function (v) {
          var w = document.createElement("div");
          w.className = "rmap-wrap";
          w.style.flex = B[v].W + " 1 0";
          host.appendChild(w);
          panes.push(pane(w, host, B[v], v, panes));
        });
      } else panes.push(pane(host, host, B, "both", panes));
      if (D.where) box.insertBefore(whereBar(panes), host);
      cur.esc = function () { panes.forEach(function (q) { q.esc(); }); };
      cur.outside = function () { panes.forEach(function (q) { q.outside(); }); };
    };

    // one drawing: view "both" (the map, which switches to the timeline), "map" or "time". The card goes
    // in popHost, so a card opened on the timeline may reach over the map beside it. A pane tells the
    // other panes what the reader points at, opens or filters, and they show the same paper or theme.
    var pane = function (wrap, popHost, L, view, panes) {
      var W = L.W, H = L.H, Ht = L.Ht || L.H, M = L.map || L.time, TM = L.time || L.map, api = {};
      var others = function (fn) { panes.forEach(function (q) { if (q !== api) fn(q); }); };

      var venn = D.style === "overlap", net = D.style === "network" && !!L.halos;
      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        var ts = f.ts || [f.th];  // every theme the paper is in; f.th, its home theme, sets its color
        ts.forEach(function (k) { count[k]++; });
        return { f: f, theme: f.th, ts: ts, nb: {} };
      });
      P.forEach(function (p, i) { p.m = M[i]; p.tm = TM[i]; var at = view === "time" ? p.tm : p.m; p.x = at[0]; p.y = at[1]; });

      wrap.innerHTML = '<svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' +
        (view === "time" ? "Timeline" : "Map") + " of " + P.length + ' papers, grouped by theme"></svg>';
      var svg = wrap.querySelector("svg"), pop = document.createElement("div");
      pop.className = "rmap-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Paper details"); pop.hidden = true;
      popHost.appendChild(pop);
      if (view === "time") svg.classList.add("rmap-time");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size
      if (venn) svg.classList.add("rmap-venn");
      if (net) svg.classList.add("rmap-net");

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis || {}, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg);
      if (!L.axis) {  // a map-only pane has no timeline
      } else if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16 + A.off[i], style: "fill:" + t.color + ";font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        A.years.forEach(function (yy) {
          if (yy[0] === A.y1 || (yy[0] - A.y0) % every === 0 && A.y1 - yy[0] >= every) el("text", { x: A.left - 8, y: yy[1] + 4, class: "rmap-year rmap-year-side" }, axis).textContent = yy[0];
        });
      } else {
        if ((W - A.left - A.right) / span < 34) every = 2;  // a label on every other year when years sit close
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + (y - A.y0) / span * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8, style: "fill:" + t.color, class: "rmap-lane" }, axis).textContent = t.name;
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= A.y1; y++) if (y === A.y1 || (y - A.y0) % every === 0 && A.y1 - y >= every) el("text", { x: xOf(y), y: Ht - 18, class: "rmap-year" }, axis).textContent = y;
      }

      var spokeG = el("g", { class: "rmap-spokes" }, svg);
      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), ghostG = el("g", { class: "rmap-ghost" }, svg);
      var nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null, held = null;  // held: a paper whose card is open in the other pane
      var setTheme = function (k) {
        if (pinned !== null) { pinned = null; pop.hidden = true; moved = null; }
        held = null;
        themeOn = k;
        svg.classList.toggle("rmap-dim", k !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.ts.indexOf(k) >= 0); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === k); });
        sync();
      };
      var showTheme = function (k) {
        closePop();
        var to = themeOn === k ? null : k;
        setTheme(to);
        others(function (q) { q.peerTheme(to); });
      };
      var haloEl = [];
      (L.halos || []).forEach(function (h, k) {
        var c = haloEl[k] = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color + ";stroke:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      if (!venn && !net && L.halos) D.links.forEach(function (l) {  // overlapping circles and hubs need no bands
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      // the halos as drawn: a finger may move one for a moment (below)
      var H0 = (L.halos || []).map(function (h) { return { x: h.x, y: h.y, r: h.r }; });
      var bandPath = function (a, b) {
        var h1 = H0[a], h2 = H0[b];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        return "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2;
      };
      var bands = Object.keys(pair).map(function (k) {
        var ab = k.split("-").map(Number);
        return { a: ab[0], b: ab[1], e: el("path", { class: "rmap-band", d: bandPath(ab[0], ab[1]), "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG) };
      });
      var labels = !L.labels ? [] : T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        // layout: network: the name sits inside its hub, in white
        var e = el("text", { class: "rmap-label" + (lb.inside ? " rmap-in" : ""), x: x, y: lb.y, style: "fill:" + (lb.inside ? "#fff" : t.color) }, labelG);
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      // layout: network: a line from each paper to its hub, and a dotted one to every other theme it is
      // in (shown after a click on the paper or on a hub). The lines follow dots and hubs as they move.
      var hubOff = T.map(function () { return [0, 0]; });  // a hub moved by a finger or the mouse
      var spokes = !net ? [] : P.map(function (p) {
        var g = el("g", { class: "rmap-spoke" }, spokeG);
        return { g: g, to: [p.theme].concat(p.ts.filter(function (k) { return k !== p.theme; })).map(function (k, m) {
          return { k: k, e: el("path", { class: m ? "rmap-also" : "rmap-main", style: "stroke:" + T[k].color }, g) };
        }) };
      });
      var drawSpokes = function () {
        spokes.forEach(function (s, i) {
          var p = P[i], x = p.x + p.dx, y = p.y + p.dy;
          s.to.forEach(function (o, m) {
            var h = H0[o.k], hx = h.x + hubOff[o.k][0], hy = h.y + hubOff[o.k][1];
            var dx = x - hx, dy = y - hy, d = Math.sqrt(dx * dx + dy * dy) || 1, d1 = "";
            if (d > h.r) {  // from the hub's edge, with a slight bend
              var sx = hx + dx / d * h.r, sy = hy + dy / d * h.r, bend = m ? 0.1 : 0.06;
              d1 = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " Q" + ((sx + x) / 2 - (y - sy) * bend).toFixed(1) + "," + ((sy + y) / 2 + (x - sx) * bend).toFixed(1) + " " + x.toFixed(1) + "," + y.toFixed(1);
            }
            o.e.setAttribute("d", d1);
          });
        });
      };
      // which lines and hubs stay lit: those of the lit papers; the dotted lines only for a paper whose
      // card is open, or for the papers of a hub that was clicked
      var lit = null;
      var sync = function () {
        if (!net) return;
        var on = {};
        if (themeOn !== null) P.forEach(function (p) { if (p.ts.indexOf(themeOn) >= 0) p.ts.forEach(function (k) { on[k] = 1; }); });
        else if (lit !== null) (pinned === lit || held === lit ? P[lit].ts : [P[lit].theme]).forEach(function (k) { on[k] = 1; });
        spokes.forEach(function (s, i) {
          s.g.classList.toggle("rmap-on", P[i].g.classList.contains("rmap-on"));
          s.g.classList.toggle("rmap-open", pinned === i || held === i || themeOn !== null && P[i].ts.indexOf(themeOn) >= 0);
        });
        haloEl.forEach(function (c, k) { c.classList.toggle("rmap-on", !!on[k]); labels[k].classList.toggle("rmap-on", !!on[k]); });
      };

      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = T[p.theme].color;
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);
        el("circle", { r: R, style: "fill:" + (p.f.w ? "#fff" : c) + ";stroke:" + c }, g);  // inline, so the host page's CSS cannot recolor it
        if (net && p.f.n) el("text", { class: "rmap-name", y: R + 13 }, g).textContent = p.f.n;  // a few words under the dot
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () { if (!fromTouch() && !grip) enter(i); });
        g.addEventListener("mouseleave", function () { if (!fromTouch() && !grip) leave(); });
        var toggle = function () { if (pinned === i) closePop(); else openPop(i); };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
        p.g = g;
      });
      // touch: hold a finger on the map for a moment, then slide it; the paper nearest the finger shows as
      // if pointed at (its title and links), and lifting the finger clears it
      var touched = null;
      var nearest = function (t) {
        var m = svg.getScreenCTM(); if (!m) return null;
        var pt = new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()), best = null, bd = (R * 4) * (R * 4);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        return best;
      };
      var scrub = function (t) {
        var i = nearest(t);
        if (i === touched) return;
        if (touched !== null) leave();
        touched = i;
        if (i !== null) enter(i);
      };
      // on the map (not the timeline), a held finger on a dot picks it up and moves it, its title and links
      // showing; on a theme circle's empty space it moves the circle with its papers and name. Both glide back
      // home when the finger lifts. Elsewhere the finger scans, as above.
      var grip = null;
      var toMap = function (t) { var m = svg.getScreenCTM(); return m ? new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()) : null; };
      var showTheme1 = function (k, ox, oy) {  // draw circle k, its name and its bands moved by (ox, oy)
        var h = H0[k];
        haloEl[k].setAttribute("cx", h.x + ox); haloEl[k].setAttribute("cy", h.y + oy);
        if (labels[k]) labels[k].setAttribute("transform", "translate(" + ox + "," + oy + ")");
        H0[k] = { x: h.x + ox, y: h.y + oy, r: h.r };
        bands.forEach(function (b) { if (b.a === k || b.b === k) b.e.setAttribute("d", bandPath(b.a, b.b)); });
        H0[k] = h;
        if (net) { hubOff[k] = [ox, oy]; drawSpokes(); }
      };
      var circleHome = function (g) {
        var k = g.theme, ox = g.mx, oy = g.my;
        P.forEach(function (q) { if (q.theme === k) { q.x -= ox; q.y -= oy; q.dx += ox; q.dy += oy; } });
        kick();
        var step = function () {
          ox *= 0.86; oy *= 0.86;
          if (Math.abs(ox) + Math.abs(oy) < 0.3) ox = oy = 0;
          showTheme1(k, ox, oy);
          if (ox || oy) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      var gripStart = function (t, mouse) {  // mouse: no scan when the press is not on a dot or circle
        var pt = toMap(t); if (!pt) return;
        grip = null;
        if (!svg.classList.contains("rmap-time")) {
          var i = null, bd = (R * 2.4) * (R * 2.4);
          P.forEach(function (q, j) { var dx = q.x + q.dx - pt.x, dy = q.y + q.dy - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; i = j; } });
          if (i !== null) {
            grip = { dot: i, ox: P[i].x - pt.x, oy: P[i].y - pt.y, hx: P[i].x, hy: P[i].y };
            enter(i);
            return;
          }
          for (var k = H0.length - 1; k >= 0; k--) {
            var h = H0[k];
            if ((h.x - pt.x) * (h.x - pt.x) + (h.y - pt.y) * (h.y - pt.y) < h.r * h.r) {
              grip = { theme: k, px: pt.x, py: pt.y, mx: 0, my: 0 };
              haloEl[k].classList.add("rmap-held");
              return;
            }
          }
        }
        if (!mouse) scrub(t);
      };
      var gripMove = function (t) {
        if (!grip) return scrub(t);
        var pt = toMap(t); if (!pt) return;
        if (grip.dot !== undefined) {
          var q = P[grip.dot];
          q.x = Math.max(R, Math.min(W - R, pt.x + grip.ox)); q.y = Math.max(R, Math.min(H - R, pt.y + grip.oy));
          nudge(grip.dot); hoverLabel(q); place();
        } else {
          var k = grip.theme, h = H0[k];
          var mx = Math.max(h.r - h.x, Math.min(W - h.r - h.x, grip.mx + pt.x - grip.px)), my = Math.max(h.r - h.y, Math.min(H - h.r - h.y, grip.my + pt.y - grip.py));
          var dx = mx - grip.mx, dy = my - grip.my;
          grip.mx = mx; grip.my = my; grip.px = pt.x; grip.py = pt.y;
          showTheme1(k, mx, my);
          P.forEach(function (q) { if (q.theme === k) { q.x += dx; q.y += dy; } });
          place();
        }
      };
      var gripEnd = function () {
        if (grip) {
          if (grip.theme !== undefined) { haloEl[grip.theme].classList.remove("rmap-held"); circleHome(grip); }
          else {
            var q = P[grip.dot];
            q.dx += q.x - grip.hx; q.dy += q.y - grip.hy; q.x = grip.hx; q.y = grip.hy;
            leave();
          }
          grip = null;
          return;
        }
        if (touched !== null) leave();
        touched = null;
      };
      hold(svg, function () { return true; }, gripStart, gripMove, gripEnd);
      // the mouse drags a dot or a circle too: press on it and move; a short wobble is still a click, and
      // what was moved glides back when the button is let go
      svg.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0) return;
        var x0 = e.clientX, y0 = e.clientY, on = false;
        var off = function () { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
        var move = function (m) {
          if (!on) {
            var dx = m.clientX - x0, dy = m.clientY - y0;
            if (dx * dx + dy * dy < 16) return;
            gripStart({ clientX: x0, clientY: y0 }, true);
            if (!grip) { off(); return; }
            on = true; svg.classList.add("rmap-grabbing");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          gripMove(m);
        };
        var up = function () {
          off();
          if (!on) return;
          svg.classList.remove("rmap-grabbing");
          gripEnd();
          // the click that ends a drag must not open a card or a theme
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop();
        else if (held !== null) others(function (q) { q.closePop(); });
        else if (themeOn !== null) showTheme(themeOn);
      });

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
        if (net) drawSpokes();
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        if (grip) return;  // a dragged dot or circle: no drift
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        if (net && p.f.n && !svg.classList.contains("rmap-time")) return;  // its name is already under the dot
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var enter = function (i) {
        if (pinned === null && themeOn === null && held === null) focus(i); else hoverLabel(P[i]);
        nudge(i);
        others(function (q) { q.peerHover(i); });
      };
      var leave = function () {
        nudge(null);
        if (pinned === null && themeOn === null && held === null) unfocus(); else hoverG.textContent = "";
        others(function (q) { q.peerLeave(); });
      };
      var focus = function (i, quiet) {  // quiet: no title (the reader points at the paper in the other pane)
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        if (quiet) hoverG.textContent = ""; else hoverLabel(p);
        showPosted(i);
        lit = i; sync();
      };
      // on the timeline, a published paper with posted: also shows the year it first came out (a hollow
      // dot in a slot kept free for it), joined to the published dot by a curve
      var G = {};
      (L.ghost || []).forEach(function (g) { G[g[0]] = [g[1], g[2]]; });
      var showPosted = function (i) {
        ghostG.textContent = "";
        var g = G[i], p = P[i];
        if (!g || !svg.classList.contains("rmap-time")) return;
        // an arc that bows over the dots between the two years (to the left of them on the tall timeline)
        var c = T[p.theme].color, x = p.tm[0], y = p.tm[1];
        var bow = Math.min(0.22 * Math.hypot(x - g[0], y - g[1]) + 8, A.tall ? 0.45 * A.colw : 0.45 * A.lane);
        var d = "M" + g[0] + "," + g[1] + " Q" + (A.tall ? Math.min(g[0], x) - 2 * bow + "," + (g[1] + y) / 2
                                                          : (g[0] + x) / 2 + "," + (Math.min(g[1], y) - 2 * bow)) + " " + x + "," + y;
        el("path", { d: d, style: "stroke:" + c }, ghostG);
        el("circle", { cx: g[0], cy: g[1], r: R, style: "stroke:" + c }, ghostG);
      };
      var unfocus = function () {
        hoverG.textContent = ""; ghostG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
        lit = null; sync();
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, u = safeUrl(f.u), img = safeUrl(f.f);
        if (themeOn !== null) { themeOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); }
        pinned = i; held = null; focus(i);
        others(function (q) { q.peerPin(i); });
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag">' + p.ts.map(function (k) { return '<span style="color:' + esc(T[k].color) + '">' + esc(T[k].name) + "</span>"; }).join(" \u00b7 ") + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          '<div class="rmap-au">' + byLine(f) + '</div><div class="rmap-ve"><em>' + esc(f.v) + "</em>" + yearOf(f) + "</div>" +
          (f.ps ? '<div class="rmap-ve">Working paper ' + esc(f.ps) + " \u2192 published " + esc(f.y) + "</div>" : "") + "</div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (u ? '<p class="rmap-go"><a href="' + esc(u) + '" target="_blank" rel="noopener">Read the paper \u2197</a></p>' : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      // drag the card with the mouse to see the dots under it; it then stays where it was put, for the
      // next paper too, until it is closed (a finger: hold it on the card first)
      var moved = null;
      pop.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("button")) return;
        var x0 = e.clientX, y0 = e.clientY, l0 = pop.offsetLeft, t0 = pop.offsetTop, on = false;
        var move = function (m) {
          var dx = m.clientX - x0, dy = m.clientY - y0;
          if (!on) {
            if (dx * dx + dy * dy < 16) return;  // a short wobble is still a click
            on = true; pop.classList.add("rmap-drag");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          var w = popHost.getBoundingClientRect();
          moved = [Math.max(0, Math.min(l0 + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(t0 + dy, w.height - 30))];
          pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
        };
        var up = function () {
          window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
          if (!on) return;
          pop.classList.remove("rmap-drag");
          // the click that ends a drag must not close the card
          var eat = function (c) { c.stopPropagation(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      // no ghost copy of the card's picture or link when the mouse drags the card
      pop.addEventListener("dragstart", function (e) { e.preventDefault(); });
      // a finger drags the card at once, from anywhere on it; a tap on its links still works
      var grab = null;
      pop.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1) { grab = null; return; }
        var t = e.touches[0]; grab = { x: t.clientX, y: t.clientY, l: pop.offsetLeft, t: pop.offsetTop, on: false };
      }, { passive: true });
      pop.addEventListener("touchmove", function (e) {
        if (!grab || e.touches.length !== 1) return;
        e.preventDefault();  // the page never scrolls under the card
        var t = e.touches[0], dx = t.clientX - grab.x, dy = t.clientY - grab.y;
        if (!grab.on) { if (Math.abs(dx) + Math.abs(dy) < 6) return; grab.on = true; pop.classList.add("rmap-drag"); }
        var w = popHost.getBoundingClientRect();
        moved = [Math.max(0, Math.min(grab.l + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(grab.t + dy, w.height - 30))];
        pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
      }, { passive: false });
      pop.addEventListener("touchend", function () {
        if (grab && grab.on) {
          pop.classList.remove("rmap-drag");
          // the tap a browser may send when the finger lifts must not follow a link or close the card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        }
        grab = null;
      });
      var placePop = function (p) {
        if (moved) { pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px"; return; }
        var r = svg.getBoundingClientRect(), w = popHost.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () {
        var was = pinned;
        pinned = null; pop.hidden = true; moved = null; unfocus();
        if (was !== null) others(function (q) { q.peerUnpin(); });
      };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          if (themeOn !== null) showTheme(themeOn);
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          var h = time ? Ht : H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      // what the other pane asks for
      api.peerHover = function (i) { if (pinned === null && themeOn === null && held === null) focus(i, true); nudge(i); };
      api.peerLeave = function () { nudge(null); if (pinned === null && themeOn === null && held === null) unfocus(); };
      api.peerPin = function (i) { setTheme(null); held = i; focus(i, true); };
      api.peerUnpin = function () { held = null; if (pinned === null && themeOn === null) unfocus(); };
      api.peerTheme = function (k) { unfocus(); setTheme(k); };
      api.closePop = function () { closePop(); };
      api.where = function (ok) {
        P.forEach(function (p, i) {
          p.g.classList.toggle("rmap-out", !ok(p.f));
          if (spokes[i]) spokes[i].g.classList.toggle("rmap-out", !ok(p.f));
        });
      };
      api.esc = function () { if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn); };
      api.outside = function () { if (pinned !== null) closePop(); };
      place();
      return api;
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    // With timeline: beside, a box wide enough to show both at four fifths of their size or more gets them
    // side by side.
    var mode = null, S = D.layouts.beside;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (S && w >= 0.8 * (S.map.W + S.time.W + 28) + (mode === "beside" ? -20 : mode ? 20 : 0)) m = "beside";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll("[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
})();
