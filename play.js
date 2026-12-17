/* =====================================================================
   CUS3322 City Cultures: pre-class games and post-class quizzes
   Edit the words in GAMES and QUIZ. In every quiz question, the FIRST
   answer is the correct one; the site shuffles them for students.
   In GAMES, "stars" lists the scores needed for 1, 2 and 3 stars.
   ===================================================================== */
(() => {

/* Change false to true to keep each quiz closed until its lecture day. */
const QUIZ_OPENS_ON_LECTURE_DAY = false;

const GAMES = {
  1: { type:"overload", title:"Overload", unit:"points", stars:[100,220,340], seconds:45,
    desc:"The city is shouting at you. Can you still notice the quiet things?",
    how:"Tap the pale cards to notice quiet moments. Leave the loud yellow ones alone. Everything on screen wears down your nerves. <strong>Tune out</strong> calms you, but you lose whatever was there.",
    quiet:["An old man waters a plant on the pavement","Two strangers share an umbrella","Someone shouts for the minibus to stop","Incense burns at a doorstep shrine","A queue forms for milk tea","A child counts in three languages","A delivery rider naps on his bike","Chess players argue under a flyover","A worker video-calls her daughter","Aunties dance in the underpass","Someone feeds pigeons by the ‘No feeding’ sign","A shopkeeper practises a song","Laundry drips above the noodle stall"],
    loud:["SALE! 70% OFF","PING! 9 NEW MESSAGES","HONK HONK","SCAN THE QR CODE","DRILLING","LIMITED OFFER","BREAKING NEWS","LAST CHANCE","DOWNLOAD THE APP","FLASH DEAL","BEEP BEEP BEEP"],
    ask:"What do you tune out every day on your way to campus?" },

  2: { type:"wander", title:"The Long Way", unit:"points", stars:[20,40,60],
    desc:"Cross the city before time runs out. The short way is safe. The long way is interesting.",
    how:"Tap a square next to you, or use the arrow keys. ✨ is something worth finding. 👥 is a slow crowd. Reach the 🚩 in time, or you keep only half your points. You are a different person each time.",
    /* who, minutes, minutes lost in a crowd, opening line */
    walkers:[
      ["an office worker with a relaxed boss",32,2,"You have 32 minutes, and nobody is counting."],
      ["a delivery rider",17,2,"You have 17 minutes. A late order costs you money."],
      ["a parent with a pushchair",26,4,"You have 26 minutes, but every crowd costs you 4."],
      ["a tourist",30,3,"You have 30 minutes, and everyone expects you to stare."],
      ["a cleaner after a night shift",20,2,"You have 20 minutes to catch the bus home."]],
    finds:["a shrine behind a drainpipe","a tailor working under the stairs","a tree growing out of a wall","a painted sign for a shop that closed","music from an upstairs dance class","a cat asleep on a pile of newspapers","a stone step worn down in the middle","a lane that smells of dried fish","a man repairing one umbrella","a window with forty plants","a doorway that became a bookshelf"],
    ask:"Who can wander a city freely, and who can’t?" },

  3: { type:"merge", title:"Merge City", unit:"points",
    desc:"Start with small workshops. Finish with a global city.",
    how:"Swipe, or use the arrow keys. Everything slides. Two matching blocks merge into the next stage. If the board fills up, the game is over.",
    /* icon, name, colour, what to say the first time it appears */
    levels:[
      ["🧵","Workshop","#F4D35E",""],
      ["🏭","Factory","#F7B24A","Workshops merge into factories. The industrial city is running."],
      ["🏗️","Factory block","#F2836B","Production is stacked floor upon floor."],
      ["🛍️","Mall","#E58FBF","The machines stop. This block used to make clothes. Now it sells them."],
      ["🏢","Offices","#8F9CF0","Services overtake manufacturing."],
      ["🏦","Finance centre","#5FB6E5","Factories far away are now managed from here. Sassen studied cities like this."],
      ["🌃","Famous skyline","#7CCB92","The buildings are now an image, used to sell the city."],
      ["🌐","Global city","#FFFFFF","You made it."]],
    ask:"Name one place in Hong Kong that feels modern and postmodern at the same time." },

  4: { type:"square", title:"Hold the Square", unit:"squares kept", stars:[10,14,18],
    desc:"Fences are closing in from the corners. Fill the square with life before they do.",
    how:"Tap an empty square to place the next use. Then the fences move. A use is <strong>safe</strong> (white border) when it touches two uses of a different kind. A rally 📣 next to a fence pulls one fence down.",
    uses:[["🪑","Benches","#7CCB92"],["🍢","Stalls","#F7B24A"],["💃","Dancers","#E58FBF"],["📣","Rally","#5FB6E5"]],
    ask:"Which public space near you is slowly being fenced off, and who would notice?" },

  6: { type:"stack", title:"Stack the Block", unit:"floors", stars:[10,18,28],
    desc:"One small plot. How high can you go?",
    how:"Tap, or press space, to drop each floor. Anything that hangs over the edge is lost. A perfect drop on a <strong>shared floor</strong> (market, garden, community room) makes the tower wider again.",
    /* name, colour, shared floor? */
    kinds:[["Homes","#F2836B",0],["Shops","#8F9CF0",0],["Offices","#5FB6E5",0],["Wet market","#F7B24A",1],["Garden","#7CCB92",1],["Community room","#E58FBF",1]],
    ask:"Where in your own building do neighbours meet by accident?" },

  7: { type:"shoot", title:"One Street, Six Clients", unit:"points", stars:[250,500,720], film:9,
    desc:"Six clients want a photo of the same street. None of them wants the same street.",
    how:"Drag the frame. People keep moving, so wait for the right moment, then take the photo. You have 9 shots for 6 jobs. Faster photos score more.",
    jobs:[
      {who:"The tourism office", text:"Lively and local: the fruit stall with a child. Keep the notice out.", must:["stall","child"], not:["notice"], cap:"‘A lively local market’"},
      {who:"The residents’ group", text:"The redevelopment notice, with someone still working in the street.", must:["notice","trolley"], not:["tourist"], cap:"‘Still working, but for how long?’"},
      {who:"The cafe owner", text:"My cafe, with someone taking a photo. No laundry, please.", must:["cafe","tourist"], not:["laundry"], cap:"‘A hidden gem, now open’"},
      {who:"The newspaper", text:"Old and new in one picture: the crane above the hardware shop.", must:["crane","shop"], not:[], cap:"‘The last hardware shop’"},
      {who:"The developer", text:"The cafe, clean and modern. No laundry, trolleys or children.", must:["cafe"], not:["laundry","trolley","child"], cap:"‘A district on the rise’"},
      {who:"A grandparent", text:"The board game and the cat. No tourists.", must:["chess","cat"], not:["tourist"], cap:"‘Same table, every afternoon’"}],
    ask:"Nobody lied, but the six photos disagree. Whose photo would you trust, and why?" },

  8: { type:"changed", title:"What Changed?", unit:"points", stars:[350,600,800],
    desc:"A street is changing, one small detail at a time. Catch each change.",
    how:"Study the street. It blinks, and one thing is different. Tap the place that changed, even if something has gone. You get less time each round, and three mistakes end the game.",
    start:[["laundry",330,108],["stall",16,180],["shop",186,165],["shop",440,165],["cat",330,254],["child",128,284],["chess",222,270],["trolley",428,268]],
    changes:[
      ["notice","add",322,192,"A redevelopment notice goes up."],
      ["cafe","swap",440,165,"A hardware shop has become a cafe."],
      ["laundry","remove",330,108,"Nobody hangs laundry here any more."],
      ["stall","lamps",16,180,"Two of the fruit stall’s lamps are gone. Business is slow."],
      ["cat","remove",330,254,"The shop cat is gone."],
      ["chess","remove",222,270,"The board game players have lost their spot."],
      ["tourist","add",560,258,"Someone has come to photograph the street."],
      ["trolley","remove",428,268,"The person collecting cardboard has moved on."],
      ["crane","add",496,4,"A crane stands behind the roofs."],
      ["child","remove",128,284,"The child no longer plays here."]],
    ask:"Which change did you miss? How would you write field notes that catch it?" },

  9: { type:"renew", title:"Renewal", unit:"points", years:6, homes:160, keep:5,
    desc:"You have six years, nine old blocks and not enough money.",
    how:"Act on two blocks each year. Build <strong>160 homes</strong> and keep <strong>at least 5 of the 9 neighbours</strong>. Selling a block raises the rent next door. At 2 rent marks the neighbours are pushed out. At 3 cracks the block is closed.",
    people:[["🍜","Noodle shop"],["👴","Retired docker"],["🏮","Paper-craft shop"],["🩺","Nurse’s family"],["💈","Barber"],["🧵","Tailor"],["🀄","Mahjong club"],["🛒","Corner grocer"],["👵","Grandmother"]],
    ask:"Which decision would the residents have made differently?" },

  10: { type:"stall", title:"Keep the Stall Open", unit:"points", stars:[100,200,300], seconds:62,
    desc:"You sell snacks in Kwun Tong. The town centre is about to be rebuilt around you.",
    how:"Tap where you want to go, or use the arrow keys. Reach customers 🙋 before they leave. Orange squares are about to be closed off, so get out of them. You have three stalls. Survive from 1998 to 2021.",
    events:[
      [1998,"Redevelopment of the town centre is announced. Nobody knows when it will start."],
      [2007,"The Urban Renewal Authority starts the project. Hoardings go up faster."],
      [2013,"Fly the Flyover 01 opens under the Kwun Tong Bypass. The bottom row is open to everyone, and customers there are worth double."]],
    ask:"What would you do if your home or shop was under redevelopment for this long?" },

  11: { type:"retell", title:"Pass It On", unit:"points", stars:[250,400,550], seconds:50,
    desc:"A memory lives only as long as someone tells it. Don’t let them fall.",
    how:"Tap a memory to retell it and send it back up. If it reaches the ground, it is forgotten. Watch the words: retelling changes them.",
    /* each memory, followed by how it changes as it is retold */
    memories:[
      ["Grandma sold fish at the pier","Grandma sold flowers at the pier","Grandma sang at the pier","Grandma was famous at the pier"],
      ["The typhoon took our shop sign","The typhoon took our roof","The typhoon took the whole street","There was no typhoon"],
      ["We played football on the roof","We played football every night","We nearly turned professional","We won the cup"],
      ["Uncle came with one suitcase","Uncle came with only a coat","Uncle came with nothing","Uncle always lived here"],
      ["The clock rang at noon","The clock rang at midnight","The clock never rang","What clock?"],
      ["Mum worked in a toy factory","Mum managed a toy factory","Mum owned a toy factory","Mum invented the toy"],
      ["Six families shared one phone","Six families shared one kitchen","Everyone shared everything","Everyone was happy then"],
      ["The estate had a ghost","The estate had two ghosts","Everyone knew the ghost","The ghost paid rent"]],
    ask:"Which story in your own family has changed with each retelling? Who decides the final version?" },

  12: { type:"fund", title:"The Art Fund", unit:"points", stars:[400,650,800], budget:12,
    desc:"Eight art projects want your money. Some of them are not what they seem.",
    how:"Read each pitch, ask questions, then fund it or turn it down. You have only 12 questions for 8 bids. Fund work that the neighbourhood shapes. Three mistakes and you lose the job.",
    asks:["Who decides?","Who makes it?","What happens to the neighbours?"],
    /* name, pitch, three answers, 1 = fund or 0 = turn down, what happened */
    bids:[
      ["Rainbow Stairs","A bright staircase that will be all over social media.",["The mall’s marketing team.","A design agency that has not visited yet.","The tea stall at the bottom has been told to leave."],0,"It would look lovely in photos, with the tea stall just out of frame. That is artwashing."],
      ["The Long Table","The plan is a drawing on a napkin. There is no budget sheet.",["Twelve stallholders, who meet on Mondays.","Anyone who brings a dish.","They eat together once a month."],1,"The paperwork was poor and the project was good. The relationships are the artwork."],
      ["Voices of the Old Street","A moving tribute to a vanishing community.",["The developer approves every quote.","Actors, reading lines by a copywriter.","They were moved out last spring."],0,"The voices were not theirs, and the people were already gone."],
      ["The Bank Wall","A mural yard, paid for entirely by a bank.",["Residents hold every seat on the panel.","Local teenagers and two painters.","Their rents are fixed in writing for five years."],1,"The money came from above. The decisions didn’t."],
      ["The People’s Garden","‘Grassroots, organic and bottom-up’, says the leaflet.",["A property agent, who set up the ‘residents’ group’ last month.","A contractor.","The garden closes when the flats go on sale."],0,"It used all the right words. Asking who decides exposed it."],
      ["Factory Wall Cinema","Films on a factory wall. The organisers admit it may be noisy.",["Workers and tenants vote on each film.","Volunteers with a borrowed projector.","Some will complain. They are invited to the planning meetings."],1,"Sharing a space includes arguing about it."],
      ["The Golden Wave","A giant sculpture by a world-famous artist, free for everyone.",["The property company’s board.","The artist’s studio overseas.","The benches will be removed to make room."],0,"It is free to look at, but there is nowhere left to sit."],
      ["The Repair Room","A shopfront paid for by a public arts body.",["The arts body picks the team. The team and the neighbours choose everything else.","Artists, and anyone with a broken fan.","They get a place to meet, until the lease ends."],1,"It is a mix, like many real projects. Woofer Ten in Yau Ma Tei worked in a similar way."]],
    ask:"Think of one artwork you pass often. Who decided it should be there?" },

  14: { type:"skyline", title:"Save the Skyline", unit:"points", stars:[150,260,360], rounds:18,
    desc:"The whole course is falling from the sky. Catch each idea before it lands.",
    how:"Match each falling clue to its thinker. Quick answers and streaks score more. A wrong answer makes the clue fall faster. You have four towers to lose.",
    thinkers:[
      ["Henri Lefebvre",["The right to the city","Residents, not just elites, should shape the city","‘Nobody asked us about the new square’"]],
      ["Saskia Sassen",["The global city","A few cities run the world economy through finance and services","Deals made here move factories elsewhere"]],
      ["Michel de Certeau",["‘Walking in the City’","The Practice of Everyday Life","A shortcut the planners never drew"]],
      ["M. Christine Boyer",["The City of Collective Memory","Thousands share old photos of a lost pier","A city’s past as a shared story"]],
      ["Barrie Shelton",["The volumetric city","The Making of Hong Kong","Podiums, footbridges and rooftops, all connected"]],
      ["Louis Wirth",["‘Urbanism as a Way of Life’","Size, density and diversity create new relationships","A thousand neighbours, and you know three"]],
      ["Georg Simmel",["‘The Metropolis and Mental Life’","The blasé attitude","Nobody looks up on the crowded train"]],
      ["Walter Benjamin",["The flâneur","A book on Charles Baudelaire","Strolling through the arcades, buying nothing"]]],
    ask:"Which of these ideas changed how you see your own neighbourhood?" }
};

/* [question, [correct answer, wrong, wrong, wrong], explanation] */
const QUIZ = {
  1:[
    ["What does it mean to call a city a ‘cultural product’?",["People’s ideas and habits shape it","It sells art and souvenirs","It is designed only by its government","It has many museums and theatres"],"Cities are made by culture, and they are also sites where culture is made."],
    ["How does the course first frame Hong Kong?",["As a city that went from colony to global city","As a typical European industrial town","As a national capital","As a city untouched by colonial history"],"This history is the backdrop for the whole course."],
    ["According to Simmel, how do people in the metropolis cope with constant stimulation?",["They become blasé and reserved","They move back to the countryside","They make friends with everyone","They stop working"],"In ‘The Metropolis and Mental Life’, the blasé attitude protects people from overload."]],
  2:[
    ["Who is the flâneur?",["A wanderer who observes city life","A worker on the night shift","A planner who designs wide boulevards","A shopper looking for a bargain"],"The flâneur stands for a modern way of experiencing the city: strolling and watching."],
    ["For Louis Wirth, which features of a city create new social relationships?",["Size, density and social diversity","Wealth, power and beauty","Climate, harbour and trade routes","Parks, museums and monuments"],"‘Urbanism as a Way of Life’ links these features to how city people relate to each other."],
    ["Why is early 20th-century Central a useful example this week?",["It was a modern city shaped by colonial rule","It was the world’s first industrial city","It had no links with other cities","It was a farming village"],"Comparing it with London and Chicago shows that modern cities did not all develop the same way."]],
  3:[
    ["Which economic shift is linked to the postmodern city?",["From manufacturing to services and consumption","From services to farming","From shopping to heavy industry","From global trade to local barter"],"Hong Kong after the 1980s is the lecture’s main example."],
    ["What makes a ‘global city’ in Saskia Sassen’s sense?",["It helps run the global economy through finance and services","It has the largest population in the world","It has an international airport","It was once the centre of an empire"],"The term is about a city’s role in the world economy, not its size."],
    ["What is Harbour City an example of in this lecture?",["A megamall in a consumer city","A public housing estate","An urban commons run by residents","A factory district"],"Megamalls show how shopping came to shape urban space and city identity."]],
  4:[
    ["What does ‘the right to the city’ claim?",["Inhabitants should help shape urban space","Everyone should own a flat","Cities should govern themselves as countries","Tourists should travel for free"],"Lefebvre’s idea is about power over space, not only access to it."],
    ["How does ‘place’ differ from ‘space’ in this lecture?",["Place is lived in and full of meaning","Place is larger than space","Place is always outdoors","Place appears on official maps and space does not"],"Space is the abstract, planned version. Place is where life happens."],
    ["Which is the clearest example of an urban commons?",["A street market people share and defend","A members-only clubhouse","A gated car park","A VIP lounge in a mall"],"Commons are shared resources that people use together and sometimes fight to protect."]],
  6:[
    ["What does ‘volumetric’ add to the idea of a vertical city?",["City life is linked in three dimensions, at many levels","Buildings are measured in litres","Every building has the same height","The city has stopped growing"],"Think of podiums, rooftops and walkways as well as towers."],
    ["What are tong lau?",["Shophouses, with trade below and homes above","Covered footbridges","Government office towers","Fishing villages on stilts"],"They are one of the lecture’s examples of community within density."],
    ["Why can a street market be seen as a commons?",["People share it for trade and social life","Every stall is free","It is closed to visitors","Only officials may use it"],"It supports grassroots commerce and daily contact between people."]],
  7:[
    ["What is visual ethnography?",["Studying and sharing how people live through images and film","Designing logos for cities","Taking photos only of famous buildings","Collecting paintings for a museum"],"The image is a way of doing research, not just decoration."],
    ["When you choose what goes inside the frame, what are you doing?",["Interpreting the scene","Recording everything that is there","Removing your own point of view","Proving a fact"],"Every frame leaves something out. Reflecting on that is part of the method."],
    ["Why does the lecture use a scene from ‘Chungking Express’?",["To see how film conveys the city’s maze-like space and pace","To learn the history of public housing","To practise writing subtitles","To compare box office results"],"Films influence how we imagine urban space."]],
  8:[
    ["How does the lecture describe Sham Shui Po’s street markets?",["As community support networks","As tourist attractions only","As a problem to be cleared","As a type of shopping mall"],"People go there to buy things, but also to help and know each other."],
    ["Hip cafes open among old hardware shops. What might this be a sign of?",["Gentrification","Industrialization","Decolonization","Suburbanization"],"It is a sign, not proof. You would also look at rents, customers and who is leaving."],
    ["Which field note is the most useful?",["‘4.15 pm: three older women share a bench and sort vegetables’","‘The market was nice and very interesting to walk around’","‘A poor area with lots of people’","‘Typical Hong Kong’"],"Concrete details of time, people and actions are evidence. Labels and judgments are not."]],
  9:[
    ["What is displacement?",["People or shops being pushed out as an area changes","Moving a statue to a museum","Building a new railway line","Tourists visiting a new district"],"Redevelopment often displaces working-class residents and the local culture they sustain."],
    ["How does the lecture present the Blue House Cluster in Wan Chai?",["As a successful community-driven heritage project","As a new shopping mall","As a failed protest","As an office development"],"It contrasts with cases where the old fabric was lost."],
    ["What do the Star Ferry and Queen’s Pier protests show?",["People claiming a say in what the city keeps","Passengers asking for cheaper fares","Support for faster redevelopment","A dispute between two ferry companies"],"The lecture reads them as claims to the right to the city."]],
  10:[
    ["What was Kwun Tong known for before its renewal?",["Industry and a blue-collar community","Luxury hotels","Rice farming","Film studios"],"That history makes the change in its town centre so striking."],
    ["What makes a redevelopment ‘top-down’?",["Authorities and developers lead the decisions","It begins with the top floor","Residents vote on every step","It uses only tall buildings"],"Bottom-up projects start with the people who use a place."],
    ["You are observing the new Town Centre. Which question tells you most about community life?",["Who lingers here, and who is moved on?","How tall is the tallest tower?","How many escalators are there?","Which brands have shops?"],"How people use a space shows you more than how it was designed."]],
  11:[
    ["What is collective memory?",["Shared stories a community builds about its past","A perfect record of events","One person’s diary","A computer archive"],"It is constructed, so it can be contested. Boyer explores it through the city."],
    ["Why might estate residents hold their own photo exhibition?",["To tell their story in their own terms","To raise the price of their flats","To replace the estate office","To enter a tourism contest"],"Storytelling is a way to claim a place in the city."],
    ["Which of these is oral history?",["A recorded interview with a retired hawker","A government census table","A property advertisement","A satellite image"],"Oral history keeps voices that official records often miss."]],
  12:[
    ["What is ‘artwashing’?",["Using art to make development look good without involving locals","Cleaning old murals","Teaching art in village schools","Residents painting their own street"],"The art may be attractive. The question is whom it serves."],
    ["What does ‘commoning’ through art mean?",["Making shared spaces and relationships through art","Selling art at low prices","Copying famous artworks","Putting all art in one museum"],"The emphasis is on the doing, not only the finished work."],
    ["What did People’s Pitch do in Kwun Tong?",["Turned a back street into a temporary football field","Built a stadium for a professional team","Opened a sports shop","Painted a mural inside a mall"],"The project drew attention to the lack of public space."]],
  14:[
    ["Rents rise, old shops close and new cafes open. Which concept fits best?",["Gentrification","The flâneur","The volumetric city","Oral history"],"You met this in Sham Shui Po and Kwun Tong."],
    ["Thousands share old photos of a demolished pier. Which concept helps explain this?",["Collective memory","Artwashing","Urban density","The global city"],"Communities build shared stories about places, even after they are gone."],
    ["A square is redesigned and nobody asks the people who use it. Which idea questions this?",["The right to the city","The cinematic city","The blasé attitude","Festival marketplaces"],"Lefebvre would ask why inhabitants had no say."],
    ["A company pays for murals while tenants are being evicted. What might this be?",["Artwashing","Commoning","Visual ethnography","Flânerie"],"The art can distract from who is losing out."],
    ["What makes a photo essay ethnographic?",["It uses images to understand how people live","It uses expensive equipment","It shows only beautiful places","It avoids all writing"],"It also reflects on your own point of view."]]
};

/* =====================================================================
   CODE: no need to edit below this line.
   ===================================================================== */

document.head.append(Object.assign(document.createElement("style"), {textContent:`
.play{background:var(--card);border-radius:20px;padding:18px;margin-top:18px}
.pane .play{background:var(--bg)}
.play.quiz{margin-top:28px}
.phead{display:flex;gap:14px;align-items:flex-start}
.phead h3{margin:0;font-size:19px}
.phead p{margin-top:3px;font-size:16px;color:var(--ink2)}
.pic{flex:none;width:44px;height:44px;border-radius:11px;background:var(--c);display:grid;place-items:center}
.pic svg{width:24px;height:24px;fill:none;stroke:#1C1C1E;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.stage{margin-top:16px;outline:0}
.stage p+p{margin-top:8px}
.stage>.btn{margin-top:14px}
.stage .btn:disabled{opacity:.45;cursor:default}
.count{font-size:15px;color:var(--ink2)}
.askq{font:600 19px/1.35 var(--round);margin:4px 0 12px}
.opt{display:block;width:100%;padding:13px 16px;margin-top:8px;border-radius:14px;background:var(--fill);font-size:16px;line-height:1.35;font-weight:500}
.opt small{display:block;font-size:14px;font-weight:400;color:var(--ink2)}
.opt:disabled{cursor:default;color:inherit}
.opt.good{background:#BFE8CC;color:#0B3B1E}
.opt.bad{background:#FFD0CB;color:#5A120B}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.two>*{text-align:center;margin:0!important}
.fb{margin-top:14px}
.res{font:700 25px/1.2 var(--round)}
.stars{font-size:38px;line-height:1.1;color:#F2A900;letter-spacing:3px}
.stars span{color:var(--ink2);opacity:.3}
.bring{margin-top:14px!important;padding:13px 15px;border-radius:14px;background:var(--fill)}
.full{display:block;width:100%;text-align:center;padding:15px}
.hud{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:15px;color:var(--ink2);margin-bottom:10px}
.hud b{font:700 18px var(--round);color:var(--ink);font-variant-numeric:tabular-nums}
.gauge{height:12px;border-radius:6px;background:var(--fill);overflow:hidden;margin-bottom:10px}
.gauge b{display:block;height:100%;width:0;background:#34C27B}
.gauge b.hot{background:#FF5A4A}
.say{min-height:3em;margin-top:10px!important;font-size:16px}
.board{position:relative;overflow:hidden;border-radius:16px;background:#102A43;color:#fff;margin:0 auto;cursor:pointer;touch-action:none;
  user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.board.calm{touch-action:manipulation}
.tiles{display:grid;gap:4px;padding:6px;max-width:420px}
.tiles>*{aspect-ratio:1;min-width:0;min-height:0;overflow:hidden;border-radius:8px;display:grid;place-content:center;justify-items:center;text-align:center;
  background:#1D4263;color:#fff;font-size:22px;line-height:1.15;font-style:normal}
.tiles small{font:600 11px/1.2 var(--sans)}
.tiles.big>*{aspect-ratio:auto;min-height:104px;padding:6px 3px;color:#1C1C1E}
.tiles .safe{box-shadow:inset 0 0 0 3px #fff}
.tiles .sel{box-shadow:inset 0 0 0 4px #0A84FF}
.field{height:380px}
.field.low{height:250px}
.bub,.memo{position:absolute;display:grid;place-items:center;text-align:center;color:#1C1C1E;touch-action:none}
.bub{width:47%;height:17.500%;padding:4px 8px;border-radius:14px;font-size:14px;line-height:1.2}
.bub.quiet{background:#DCE9F2}
.bub.loud{background:#FFD23F;font-weight:800}
.memo{top:0;width:31%;height:86px;padding:5px;border-radius:12px;background:#FFF3D6;font-size:13px;line-height:1.2;font-weight:600}
.memo.low{background:#FFB4A8}
canvas.board{display:block;width:100%;max-width:360px;height:auto}
.scene{display:block;width:100%;height:auto;border-radius:14px;touch-action:none;cursor:pointer}
.scene+.scene{margin-top:8px}
.scene.cam{cursor:move}
.brief{min-height:4.400em}
.want{display:flex;flex-wrap:wrap;gap:6px;min-height:32px;margin-top:10px!important;font-size:14px}
.want span{padding:4px 10px;border-radius:12px;background:var(--fill)}
.want .yes{background:#BFE8CC;color:#0B3B1E}
.want .no{background:#FFD0CB;color:#5A120B}
.roll{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-bottom:16px}
.roll figure{margin:0;background:#fff;color:#1C1C1E;padding:6px 6px 9px;box-shadow:0 1px 5px rgba(0,0,0,.25);font-size:13px;line-height:1.3}
.roll svg{display:block;width:100%;margin-bottom:6px}
.roll strong{display:block}
.bid{padding:15px;border-radius:14px;background:#FFF9EA;color:#1C1C1E}
.stamp{display:inline-block;padding:4px 12px;border:3px solid currentColor;border-radius:8px;font:800 18px var(--round);transform:rotate(-4deg);margin-top:12px}
.drop{position:absolute;left:6%;right:6%;top:0;margin:0;padding:11px 12px;border-radius:14px;background:#fff;color:#1C1C1E;font:600 16px/1.3 var(--round);text-align:center}
.drop.hit{background:#BFE8CC}
.city{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;gap:10px;padding:0 16px}
.city i{flex:1;border-radius:5px 5px 0 0;background:repeating-linear-gradient(#F7B24A 0 9px,#D9922B 9px 12px);transform-origin:bottom;transition:transform .5s}
.city i.gone{transform:scaleY(.07)}
@media (prefers-reduced-motion:no-preference){
  .pop{animation:pop .18s ease-out}
  .bub{animation:pop .16s ease-out}
  .bub.loud{animation:shake .35s infinite alternate}
  .stamp{animation:stamp .22s ease-in}
  @keyframes pop{from{transform:scale(.6)}}
  @keyframes shake{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg) scale(1.02)}}
  @keyframes stamp{from{transform:scale(2.4) rotate(8deg);opacity:0}}
}
`}));

/* Progress, saved on the student's own device */
const KEY = "cus3322-play";
let S = {g:{}, q:{}, best:{}, stars:{}, sound:false};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} marks(); };

/* Small helpers */
const week = n => WEEKS.find(w => w.n === n);
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const one = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const deal = list => { let bag = []; return () => { if (!bag.length) bag = mix(list); return bag.pop(); }; };
const focus = st => st.focus({preventScroll:true});
const later = (box, ms, fn) => setTimeout(() => { if (box.isConnected) fn(); }, ms);
const near = (i, W, H = W) => {
  const x = i % W, y = Math.floor(i / W), r = [];
  if (x > 0) r.push(i - 1);
  if (x < W - 1) r.push(i + 1);
  if (y > 0) r.push(i - W);
  if (y < H - 1) r.push(i + W);
  return r;
};

/* Runs a game many times a second, and stops when the student leaves */
function loop(box, step){
  let last = 0;
  const tick = t => {
    if (!box.isConnected || !box.getClientRects().length) return;
    const dt = last ? Math.min(.05, (t - last) / 1000) : 0;
    last = t;
    step(dt);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* Sound is off until the student turns it on */
let audio = null;
function beep(f, ms = 90, type = "triangle"){
  if (!S.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime;
    o.type = type; o.frequency.value = f;
    v.gain.setValueAtTime(.12, t);
    v.gain.exponentialRampToValueAtTime(.001, t + ms / 1000);
    o.connect(v); v.connect(audio.destination);
    o.start(t); o.stop(t + ms / 1000);
  } catch (e) {}
}
const good = () => beep(660);
const great = () => { beep(660); setTimeout(() => beep(990, 160), 90); };
const bad = () => { beep(150, 220, "sawtooth"); if (navigator.vibrate) navigator.vibrate(60); };
const soundWord = () => S.sound ? "Sound: on" : "Sound: off";

/* Score line, boards and controls */
const hud = (...c) => `<div class="hud">${c.map(([k, v]) => `<span>${k} <b data-h="${k}">${v}</b></span>`).join("")}</div>`;
const set = (st, k, v) => { const b = st.querySelector(`[data-h="${k}"]`); if (b && b.textContent !== String(v)) b.textContent = v; };
const tiles = (W, count, tag = "i", cls = "") => `<div class="board tiles ${cls}" style="grid-template-columns:repeat(${W},minmax(0,1fr))">${`<${tag}></${tag}>`.repeat(count)}</div>`;
const cellAt = (cells, e) => cells.indexOf(e.target.closest(".tiles>*"));
const press = (b, fn) => { b.onpointerdown = fn; b.onclick = e => { if (!e.detail) fn(); }; };
function arrows(b, fn, enter){
  b.setAttribute("tabindex", "0");
  b.onkeydown = e => {
    const d = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[e.key];
    if (d) { e.preventDefault(); fn(d[0], d[1]); }
    else if (enter && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (!e.repeat) enter(); }
  };
  b.focus({preventScroll:true});
}

function add(st, label, fn){
  const b = document.createElement("button");
  b.className = "btn main"; b.textContent = label; b.onclick = fn;
  st.append(b); b.focus({preventScroll:true});
}

/* The result screen. r = {score, title, text, extra, stars} */
function end(st, n, r){
  const g = GAMES[n], old = S.best[n];
  const stars = r.stars === undefined ? g.stars.filter(x => r.score >= x).length : r.stars;
  S.g[n] = 1;
  S.best[n] = old === undefined ? r.score : Math.max(old, r.score);
  S.stars[n] = Math.max(S.stars[n] || 0, stars);
  save();
  if (stars > 1) great();
  const best = old === undefined ? "" : r.score > old ? "That is your new best." : `Your best is ${old}.`;
  st.innerHTML = `${r.extra || ""}<p class="stars" role="img" aria-label="${stars} of 3 stars">${"★".repeat(stars)}<span>${"★".repeat(3 - stars)}</span></p>
    <p class="res">${r.title}</p><p><strong>${r.score} ${g.unit}.</strong> ${best}</p><p>${r.text}</p>
    <p class="bring"><strong>Bring to class:</strong> ${g.ask}</p>
    <div class="btns"><button class="btn main" data-play="game">Play again</button><button class="btn" data-copy>Copy my result</button><button class="btn" data-sound>${soundWord()}</button></div>`;
  const btns = [...st.querySelectorAll(".btns .btn")], copy = st.querySelector("[data-copy]");
  /* A short pause, so fast tapping does not restart the game by accident */
  btns.forEach(b => b.disabled = true);
  setTimeout(() => btns.forEach(b => b.disabled = false), 700);
  copy.onclick = async () => {
    const line = `City Cultures week ${n}, ${g.title}: ${r.score} ${g.unit}, ${stars} of 3 stars`;
    try { await navigator.clipboard.writeText(line); copy.textContent = "Copied"; } catch (e) { copy.textContent = line; }
  };
  focus(st);
}

/* A street drawn for weeks 7 and 8 */
const person = (x, f, h, c) => `<rect x="${x - 9}" y="${f - h + 15}" width="18" height="${h - 15}" rx="8" fill="${c}"/><circle cx="${x}" cy="${f - h + 8}" r="8" fill="#B98563"/><path d="M${x - 8} ${f - h + 7}a8 8 0 0116 0z" fill="#2B2320"/>`;
const label = (x, y, s, t, c) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;
const THINGS = {
  cafe:{size:[130,110], name:"the new cafe", draw:() => `<rect width="130" height="110" fill="#F6F1E6"/><rect width="130" height="26" fill="#2F4A43"/>${label(65,19,16,"COFFEE","#fff")}<rect x="10" y="38" width="66" height="48" fill="#8FB7C4"/><rect x="88" y="38" width="32" height="72" fill="#2F4A43"/>`},
  shop:{size:[120,110], name:"the hardware shop", draw:() => `<rect width="120" height="110" fill="#6C7A86"/><rect width="120" height="26" fill="#B3312C"/>${label(60,20,17,"五金","#fff")}<path d="M8 38h104M8 50h104M8 62h104M8 74h104M8 86h104M8 98h104" stroke="#94A1AC" stroke-width="4"/>`},
  stall:{size:[150,95], name:"the fruit stall", draw:k => {
    let s = `<path d="M6 12v80M144 12v80" stroke="#555" stroke-width="4"/><path d="M0 0h150l-6 24H6z" fill="#2E7D5B"/><path d="M30 0h30l-2 24H32zM90 0h30l-4 24H92z" fill="#fff"/>`;
    for (let i = 0; i < k; i++) { const x = 150 * (i + .5) / k; s += `<path d="M${x} 24v9" stroke="#333" stroke-width="2"/><path d="M${x - 10} 45l5-12h10l5 12z" fill="#E0312F"/>`; }
    s += `<rect y="68" width="150" height="27" fill="#8A5A3B"/>`;
    for (let i = 0; i < 9; i++) s += `<circle cx="${11 + i * 16}" cy="63" r="7" fill="${["#E58A00","#D6452F","#7BA63B"][i % 3]}"/>`;
    return s; }},
  notice:{size:[102,62], name:"the redevelopment notice", draw:() => `<rect x="1" y="1" width="100" height="60" fill="#fff" stroke="#C0392B" stroke-width="4"/>${label(51,26,17,"NOTICE","#C0392B")}${label(51,47,12,"Redevelopment","#222")}`},
  crane:{size:[90,110], name:"the crane", draw:() => `<path d="M20 110V10M2 24h86M20 10l52 14M78 24v28" stroke="#D9822B" stroke-width="5" fill="none"/>`},
  laundry:{size:[90,34], name:"the laundry", draw:() => `<path d="M0 3h90" stroke="#444" stroke-width="2"/><path d="M6 3h20v26H6z" fill="#5FB6E5"/><path d="M34 3h22v20H34z" fill="#fff"/><path d="M64 3h18v30H64z" fill="#E58FBF"/>`},
  chess:{size:[90,62], name:"the board game players", draw:() => `${person(12,62,48,"#4C6FA8")}${person(78,62,48,"#8C5E9E")}<path d="M36 42v20M54 42v20" stroke="#5E3F2A" stroke-width="4"/><rect x="25" y="36" width="40" height="7" fill="#D9B07A"/><circle cx="33" cy="33" r="3.5" fill="#C0392B"/><circle cx="45" cy="33" r="3.5" fill="#222"/><circle cx="57" cy="33" r="3.5" fill="#C0392B"/>`},
  trolley:{size:[88,66], name:"the person with the trolley", draw:() => `${person(12,66,62,"#3F7D6B")}<path d="M22 32h10v26h52" stroke="#444" stroke-width="4" fill="none"/><path d="M37 38h44v18H37zM42 22h34v15H42zM46 8h26v13H46z" fill="#BC8A55" stroke="#8B6138" stroke-width="2"/><circle cx="42" cy="61" r="5" fill="#222"/><circle cx="76" cy="61" r="5" fill="#222"/>`},
  tourist:{size:[36,72], name:"the person taking a photo", draw:() => `${person(13,72,70,"#D9822B")}<rect x="18" y="12" width="16" height="11" rx="2" fill="#222"/><circle cx="28" cy="17.5" r="3.5" fill="#8FB7C4"/>`},
  child:{size:[50,50], name:"the child with a ball", draw:() => `${person(12,50,44,"#D8407C")}<circle cx="39" cy="42" r="8" fill="#fff" stroke="#222" stroke-width="2"/>`},
  cat:{size:[34,22], name:"the cat", draw:() => `<path d="M4 16q-6-9 0-13" stroke="#333" stroke-width="3" fill="none"/><ellipse cx="14" cy="15" rx="11" ry="6" fill="#333"/><path d="M21 11V2l4 3h4l3-3v9a5.5 5.5 0 01-11 0z" fill="#333"/>`}
};
const STREET_A = [["crane",496,4],["laundry",28,116],["cafe",14,165],["notice",149,192],["stall",256,180],["shop",412,165],["cat",424,254],["chess",506,262],["tourist",70,258],["trolley",150,268],["child",300,284]];
/* If there is a crane, it must be first in the list, so it stands behind the buildings */
function street(list, lamps){
  let s = `<rect width="600" height="340" fill="#CFE6F2"/>`;
  [[0,40,200,"#E8B9A4"],[200,66,212,"#AFCDB9"],[412,112,188,"#EBD796"]].forEach(([x, y, w, c]) => {
    if (list[0][0] === "crane" && x === 412) s += `<g transform="translate(${list[0][1]} ${list[0][2]})">${THINGS.crane.draw()}</g>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${275 - y}" fill="${c}"/>`;
    for (let wy = y + 14; wy < 146; wy += 34) for (let wx = x + 14; wx < x + w - 20; wx += 35) s += `<rect x="${wx}" y="${wy}" width="20" height="18" fill="#6E8796" opacity=".65"/>`;
  });
  s += `<rect y="275" width="600" height="65" fill="#C3C6CC"/>`;
  return s + list.filter(t => t[0] !== "crane").map(([k, x, y]) => `<g data-k="${k}" transform="translate(${x} ${y})">${THINGS[k].draw(lamps)}</g>`).join("");
}

/* Games */
const PLAY = {

  /* Week 1 */
  overload(st, g, n){
    st.innerHTML = `${hud(["Time", g.seconds], ["Score", 0], ["Streak", 0])}<div class="gauge" role="img" aria-label="Your nerves"><b></b></div><div class="board field"></div><button class="btn main full">Tune out</button>`;
    const f = st.querySelector(".field"), bar = st.querySelector(".gauge b"), slots = Array(10).fill(null);
    const quiet = deal(g.quiet), loud = deal(g.loud), seen = [];
    let time = g.seconds, nerves = 10, score = 0, streak = 0, wait = .4, outs = 0, missed = 0;
    const clear = i => { slots[i].b.remove(); slots[i] = null; };
    const spawn = () => {
      const free = [...slots.keys()].filter(i => !slots[i]);
      if (!free.length) return;
      const i = one(free), q = Math.random() < .5, b = document.createElement("button"), text = q ? quiet() : loud();
      b.className = `bub ${q ? "quiet" : "loud"}`;
      b.textContent = text;
      b.style.left = (i % 2 ? 51 : 2) + "%";
      b.style.top = (Math.floor(i / 2) * 19.6 + 1.2) + "%";
      press(b, () => {
        if (!slots[i] || slots[i].b !== b) return;
        clear(i);
        if (q) { streak++; score += 10 + Math.min(streak, 5) * 2; nerves += 3; seen.push(text); good(); }
        else { streak = 0; nerves += 10; bad(); }
      });
      f.append(b);
      slots[i] = {b, q, life:2.2 + 1.2 * time / g.seconds};
    };
    st.querySelector(".full").onclick = () => {
      slots.forEach((s, i) => { if (s) { if (s.q) missed++; clear(i); } });
      outs++; streak = 0; nerves = Math.max(0, nerves - 40); wait = .7; beep(220, 160);
    };
    loop(f, dt => {
      time -= dt; wait -= dt;
      if (wait <= 0) { spawn(); wait = .45 + .55 * Math.max(0, time) / g.seconds; }
      slots.forEach((s, i) => { if (s && (s.life -= dt) <= 0) { if (s.q) missed++; clear(i); } });
      nerves = Math.max(0, nerves + dt * (slots.filter(Boolean).length - 1));
      bar.style.width = Math.min(100, nerves) + "%";
      bar.classList.toggle("hot", nerves > 70);
      set(st, "Time", Math.max(0, Math.ceil(time))); set(st, "Score", score); set(st, "Streak", streak);
      if (nerves < 100 && time > 0) return;
      const burst = nerves >= 100, list = [...new Set(seen)].slice(-3).map(x => `‘${x}’`).join(", ");
      end(st, n, {score,
        title: burst ? "Overloaded" : seen.length >= 15 ? "You kept your eyes open" : "You got through the day",
        text: `You noticed ${seen.length} quiet moments, missed ${missed} and tuned out ${outs} ${outs === 1 ? "time" : "times"}. ${burst ? "You let in too much. " : ""}Simmel called this tuning out the blasé attitude: it protects us, and it costs us. ${list ? `This course treats all of it as culture, including ${list}.` : "The quiet things you missed are what this course is about."}`});
    });
  },

  /* Week 2 */
  wander(st, g, n){
    const W = 7, goal = W - 1, start = W * (W - 1), [who, mins, slow, line] = one(g.walkers), find = deal(g.finds);
    const spots = mix([...Array(W * W).keys()].filter(i => i !== goal && i !== start)), kind = {}, found = [];
    spots.slice(0, 10).forEach(i => kind[i] = "find");
    spots.slice(10, 19).forEach(i => kind[i] = "crowd");
    const seen = new Set(), been = new Set([start]);
    let at = start, left = mins, over = false;
    st.innerHTML = `${hud(["Minutes left", mins], ["Found", 0])}${tiles(W, W * W, "i", "calm")}<p class="say" aria-live="polite">You are <strong>${who}</strong>. ${line}</p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say");
    const draw = () => {
      cells.forEach((c, i) => {
        if (Math.abs(i % W - at % W) + Math.abs(Math.floor(i / W) - Math.floor(at / W)) <= 2) seen.add(i);
        c.textContent = i === at ? "🚶" : i === goal ? "🚩" : !seen.has(i) ? "" : kind[i] === "find" ? "✨" : kind[i] === "crowd" ? "👥" : "";
        c.style.background = i === at ? "#F7B24A" : been.has(i) ? "#7FB2D9" : seen.has(i) ? "#2F6490" : "#17364F";
      });
      set(st, "Minutes left", Math.max(0, left)); set(st, "Found", found.length);
    };
    const finish = () => {
      const ok = at === goal && left >= 0, k = found.length;
      end(st, n, {score: k * (ok ? 10 : 5),
        title: !ok ? "You ran out of time" : k >= 5 ? "You are a flâneur" : k <= 2 ? "You are a commuter" : "You are a bit of both",
        text: `As ${who}, you found ${k ? found.slice(-3).join(", ") + (k > 3 ? ` and ${k - 3} more` : "") : "nothing at all"}. The flâneur strolls and watches, but strolling takes time, and some people have more of it. Play again and you may be someone else.`});
    };
    const go = i => {
      if (over || !near(at, W).includes(i)) return;
      at = i; been.add(i);
      left -= kind[i] === "crowd" ? slow : 1;
      if (kind[i] === "find") { const x = find(); found.push(x); say.textContent = `You find ${x}.`; delete kind[i]; good(); }
      else if (kind[i] === "crowd") { say.textContent = `You push through a crowd. That took ${slow} minutes.`; beep(200); }
      else beep(330, 40);
      draw();
      if (i === goal || left <= 0) { over = true; later(b, 900, finish); }
    };
    b.onclick = e => { const i = cellAt(cells, e); if (i >= 0) go(i); };
    arrows(b, (dx, dy) => {
      const x = at % W + dx, y = Math.floor(at / W) + dy;
      if (x >= 0 && x < W && y >= 0 && y < W) go(y * W + x);
    });
    draw();
  },

  /* Week 3 */
  merge(st, g, n){
    const W = 4, L = g.levels, c = Array(W * W).fill(0);
    let fresh = new Set(), score = 0, top = 1, over = false, p = null;
    st.innerHTML = `${hud(["Score", 0], ["Biggest", L[0][1]])}${tiles(W, W * W)}<p class="say" aria-live="polite">Swipe, or use the arrow keys.</p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say");
    const spawn = () => {
      const e = [...c.keys()].filter(i => !c[i]);
      if (!e.length) return;
      const i = one(e);
      c[i] = Math.random() < .88 ? 1 : 2; top = Math.max(top, c[i]); fresh.add(i);
    };
    const draw = () => {
      cells.forEach((x, i) => {
        const t = L[c[i] - 1];
        x.innerHTML = t ? `${t[0]}<small>${t[1]}</small>` : "";
        x.style.background = t ? t[2] : "";
        x.style.color = "#1C1C1E";
        x.classList.remove("pop");
        if (fresh.has(i)) { void x.offsetWidth; x.classList.add("pop"); }
      });
      set(st, "Score", score); set(st, "Biggest", L[top - 1][1]);
    };
    const stuck = () => c.every((v, i) => v && near(i, W).every(j => c[j] !== v));
    const finish = () => {
      const small = c.filter(v => v >= 1 && v <= 3).length;
      end(st, n, {score, stars: top >= 8 ? 3 : top === 7 ? 2 : top >= 5 ? 1 : 0,
        title: top >= 8 ? "You built a global city" : `You stopped at: ${L[top - 1][1].toLowerCase()}`,
        text: `${small} ${small === 1 ? "workshop or factory was" : "workshops and factories were"} still on the board at the end, squeezed into the gaps. The shift from making things to selling, managing and showing things is never complete. Many cities are modern and postmodern at once.`});
    };
    const move = (dx, dy) => {
      if (over) return;
      const was = c.join(), before = top;
      let made = 0;
      fresh = new Set();
      for (let k = 0; k < W; k++) {
        const idx = [0, 1, 2, 3].map(j => dx ? k * W + (dx < 0 ? j : W - 1 - j) : (dy < 0 ? j : W - 1 - j) * W + k);
        const v = idx.map(i => c[i]).filter(Boolean), out = [];
        for (let j = 0; j < v.length; j++) {
          if (v[j] === v[j + 1]) { out.push(v[j] + 1); fresh.add(idx[out.length - 1]); score += 2 ** (v[j] + 1); made = Math.max(made, v[j] + 1); j++; }
          else out.push(v[j]);
        }
        idx.forEach((i, j) => c[i] = out[j] || 0);
      }
      if (c.join() === was) return;
      top = Math.max(top, made);
      if (made) beep(280 + made * 80);
      if (top > before) say.textContent = L[top - 1][3];
      if (top < 8) spawn();
      draw();
      if (top >= 8 || stuck()) { over = true; if (top < 8) say.textContent = "No space left."; later(b, 1100, finish); }
    };
    b.onpointerdown = e => { p = [e.clientX, e.clientY]; b.setPointerCapture(e.pointerId); };
    b.onpointercancel = () => { p = null; };
    b.onpointerup = e => {
      if (!p) return;
      const x = e.clientX - p[0], y = e.clientY - p[1];
      p = null;
      if (Math.max(Math.abs(x), Math.abs(y)) < 22) return;
      if (Math.abs(x) > Math.abs(y)) move(Math.sign(x), 0); else move(0, Math.sign(y));
    };
    arrows(b, move);
    spawn(); spawn(); draw();
  },

  /* Week 4 */
  square(st, g, n){
    const W = 6, gates = [0, 5, 30, 35], c = Array(W * W).fill(null), U = g.uses;
    gates.forEach(i => c[i] = "x");
    const pick = () => Math.random() < .17 ? 3 : Math.floor(Math.random() * 3);
    const used = i => typeof c[i] === "number";
    const safe = i => used(i) && near(i, W).filter(j => used(j) && c[j] !== c[i]).length > 1;
    const targets = () => [...c.keys()].filter(i => c[i] !== "x" && !safe(i) && near(i, W).some(j => c[j] === "x"));
    let now = pick(), then = pick(), round = 0, over = false;
    st.innerHTML = `${hud(["Place", ""], ["Next", ""], ["Kept", 0])}${tiles(W, W * W, "button", "calm")}<p class="say" aria-live="polite">Start anywhere. Mix different uses, so they protect each other.</p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say");
    const draw = () => {
      cells.forEach((x, i) => {
        const v = c[i], s = safe(i);
        x.textContent = v === "x" ? "🚧" : v === null ? "" : U[v][0];
        x.style.background = v === "x" ? "#5B3A2E" : v === null ? "" : U[v][2];
        x.classList.toggle("safe", s);
        x.setAttribute("aria-label", `Row ${Math.floor(i / W) + 1}, column ${i % W + 1}: ${v === "x" ? "fence" : v === null ? "empty" : U[v][1] + (s ? ", safe" : "")}`);
      });
      set(st, "Place", `${U[now][0]} ${U[now][1]}`); set(st, "Next", U[then][0]); set(st, "Kept", c.filter((v, i) => used(i)).length);
    };
    b.onclick = e => {
      const i = cellAt(cells, e);
      if (over || i < 0 || c[i] !== null) return;
      let text = "", sealed = false, lost = 0;
      c[i] = now; round++;
      if (now === 3) {
        const f = near(i, W).filter(j => c[j] === "x" && !gates.includes(j));
        if (f.length) { c[one(f)] = null; text = "The rally pulled a fence down. "; great(); }
      }
      now = then; then = pick();
      const steps = round % 3 ? 1 : 2;
      for (let k = 0; k < steps; k++) {
        const t = targets();
        if (!t.length) { sealed = true; break; }
        const j = one(t);
        if (used(j)) lost++;
        c[j] = "x";
      }
      if (lost) bad(); else good();
      say.textContent = text + (sealed ? "The fences have nowhere left to go." : lost ? "A fence took a space that stood alone." : steps === 2 ? "The fences took two squares." : "The fences took one square.");
      draw();
      if (!sealed && c.includes(null)) return;
      over = true;
      later(b, 1200, () => {
        const score = c.filter(v => v !== "x").length;
        end(st, n, {score,
          title: sealed ? "You shut the fences out" : score >= 14 ? "The square is still public" : "Mostly fenced off",
          text: "No single use could hold the square. Benches, stalls, dancers and rallies lasted when they stood next to each other. A commons works the same way: it stays open because different people keep using it and defend it together."});
      });
    };
    draw();
  },

  /* Week 6 */
  stack(st, g, n){
    const W = 360, H = 420, fh = 28, K = g.kinds, bag = deal([0, 0, 0, 0, 1, 1, 2, 2, 3, 4, 5]);
    st.innerHTML = `${hud(["Floors", 0], ["Perfect", 0])}<canvas class="board" role="img" aria-label="A tower. Press space to drop the next floor."></canvas><p class="say" aria-live="polite"></p>`;
    const cv = st.querySelector("canvas"), c = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), say = st.querySelector(".say");
    cv.width = W * dpr; cv.height = H * dpr; c.scale(dpr, dpr);
    const t = [{x:80, w:200, k:1}], bits = [];
    let cur = null, cam = 0, perfect = 0, over = false;
    const Y = i => H - 30 - (i + 1) * fh + cam;
    const fresh = () => {
      const w = t[t.length - 1].w, fromLeft = t.length % 2 === 1, k = bag();
      cur = {x: fromLeft ? 0 : W - w, w, k, dir: fromLeft ? 1 : -1};
      say.textContent = K[k][2] ? `${K[k][0]}: a shared floor. Line it up exactly and the tower gets wider.` : `${K[k][0]}. Tap to drop.`;
    };
    const finish = () => {
      const up = t.slice(1), shared = up.filter(f => K[f.k][2]).length, homes = up.filter(f => f.k === 0).length;
      end(st, n, {score: up.length,
        title: up.length >= 28 ? "A true vertical city" : up.length >= 10 ? "A typical Hong Kong mix" : "It fell early",
        text: `You stacked ${homes} floors of homes and ${shared} shared floors on one small plot. Every careless drop left less room for everyone above, and only shared floors could give space back. Markets, gardens and community rooms do something similar in a dense city.`});
    };
    const drop = () => {
      if (over || !cur) return;
      const p = t[t.length - 1], a = Math.max(cur.x, p.x), z = Math.min(cur.x + cur.w, p.x + p.w), y = Y(t.length);
      if (z - a < 8) { over = true; bits.push({x:cur.x, w:cur.w, k:cur.k, y, v:0}); cur = null; bad(); later(cv, 900, finish); return; }
      if (Math.abs(cur.x - p.x) <= 7) {
        const grow = K[cur.k][2] ? Math.max(0, Math.min(20, 220 - p.w)) : 0;
        t.push({x: clamp(p.x - grow / 2, 0, W - p.w - grow), w: p.w + grow, k: cur.k});
        perfect++; great();
      } else {
        t.push({x:a, w:z - a, k:cur.k});
        bits.push({x: cur.x < p.x ? cur.x : z, w: cur.w - (z - a), k: cur.k, y, v:0});
        good();
      }
      set(st, "Floors", t.length - 1); set(st, "Perfect", perfect);
      fresh();
    };
    const block = (f, y) => {
      const [name, col] = K[f.k];
      c.fillStyle = col; c.fillRect(f.x, y, f.w, fh - 2);
      if (c.measureText(name).width + 10 < f.w) { c.fillStyle = "#1C1C1E"; c.fillText(name, f.x + f.w / 2, y + fh / 2); }
    };
    cv.onpointerdown = drop;
    arrows(cv, () => {}, drop);
    fresh();
    loop(cv, dt => {
      cam += (Math.max(0, t.length - 8) * fh - cam) * Math.min(1, dt * 6);
      if (cur) {
        cur.x += cur.dir * Math.min(300, 115 + 5 * t.length) * dt;
        if (cur.x < 0) { cur.x = 0; cur.dir = 1; }
        if (cur.x > W - cur.w) { cur.x = W - cur.w; cur.dir = -1; }
      }
      c.fillStyle = "#102A43"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2C5573"; c.fillRect(0, H - 30 + cam, W, 30);
      c.font = "600 13px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      t.forEach((f, i) => { const y = Y(i); if (y < H && y > -fh) block(f, y); });
      bits.forEach(f => { f.v += 900 * dt; f.y += f.v * dt; if (f.y < H) block(f, f.y); });
      if (cur) block(cur, Y(t.length));
    });
  },

  /* Week 7 */
  shoot(st, g, n){
    const W = 230, H = 180, jobs = mix(g.jobs), list = STREET_A.map(t => t.slice()), roll = [];
    let x = 185, y = 90, film = g.film, score = 0, j = 0, t = 0, shown = "", down = false, over = false;
    st.innerHTML = `${hud(["Film", film], ["Score", 0], ["Job", ""])}<p class="brief"></p>
      <svg class="scene cam" viewBox="0 0 600 340" role="group" aria-label="A street with a camera frame. Use the arrow keys to move it and Enter to take a photo.">${street(list, 5)}<path class="dim" fill-rule="evenodd" fill="#000" opacity=".45"/><rect class="vf" width="${W}" height="${H}" fill="none" stroke="#fff" stroke-width="5"/></svg>
      <p class="want"></p><button class="btn main full">Take photo</button><p class="say" aria-live="polite"></p>`;
    const svg = st.querySelector("svg"), dim = svg.querySelector(".dim"), vf = svg.querySelector(".vf"), want = st.querySelector(".want"), say = st.querySelector(".say");
    const movers = [["tourist", 32], ["trolley", -26], ["child", 58]].map(([k, v]) => ({p:list.find(q => q[0] === k), e:svg.querySelector(`[data-k="${k}"]`), v}));
    const inside = k => {
      const [, tx, ty] = list.find(q => q[0] === k), [w, h] = THINGS[k].size, cx = tx + w / 2, cy = ty + h / 2;
      return cx >= x && cx <= x + W && cy >= y && cy <= y + H;
    };
    const move = (nx, ny) => {
      x = clamp(nx, 0, 600 - W); y = clamp(ny, 0, 340 - H);
      dim.setAttribute("d", `M0 0H600V340H0zM${x} ${y}h${W}v${H}h-${W}z`);
      vf.setAttribute("x", x); vf.setAttribute("y", y);
    };
    const brief = () => { t = 0; set(st, "Job", `${j + 1} of ${jobs.length}`); st.querySelector(".brief").innerHTML = `<strong>${jobs[j].who}:</strong> ${jobs[j].text}`; };
    const finish = () => end(st, n, {score,
      extra: `<div class="roll">${roll.map(r => `<figure><svg viewBox="${r.x} ${r.y} ${W} ${H}" role="img" aria-label="Photo for ${r.job.who}">${r.s}</svg><figcaption><strong>${r.job.who}</strong>${r.job.cap}</figcaption></figure>`).join("")}</div>`,
      title: roll.length === jobs.length ? "Six clients, one street" : `${roll.length} of ${jobs.length} photos accepted`,
      text: "Every photo is real, and each one tells a different story about the same street. What you leave out is a decision too. Remember that when you frame your photo essay."});
    const shot = () => {
      if (over) return;
      const job = jobs[j], lack = job.must.filter(k => !inside(k)), extra = job.not.filter(inside);
      film--;
      if (!lack.length && !extra.length) {
        const pts = 100 + Math.max(0, Math.round(50 - t * 3));
        score += pts; j++; great();
        roll.push({x, y, job, s:street(list, 5)});
        say.textContent = `${job.who}: ‘Perfect.’ +${pts}`;
        if (j < jobs.length && film) brief();
      } else {
        bad();
        say.textContent = `${job.who}: ‘${lack.length ? `Where is ${THINGS[lack[0]].name}?` : `Why can I see ${THINGS[extra[0]].name}?`}’`;
      }
      set(st, "Film", film); set(st, "Score", score);
      if (j === jobs.length || !film) { over = true; later(svg, 1000, finish); }
    };
    const at = e => { const r = svg.getBoundingClientRect(); move((e.clientX - r.left) * 600 / r.width - W / 2, (e.clientY - r.top) * 340 / r.height - H / 2); };
    svg.onpointerdown = e => { down = true; svg.setPointerCapture(e.pointerId); at(e); };
    svg.onpointermove = e => { if (down) at(e); };
    svg.onpointerup = svg.onpointercancel = () => { down = false; };
    arrows(svg, (dx, dy) => move(x + dx * 15, y + dy * 15), shot);
    st.querySelector(".full").onclick = shot;
    move(x, y); brief();
    loop(svg, dt => {
      t += dt;
      movers.forEach(m => {
        m.p[1] += m.v * dt;
        if (m.p[1] > 620) m.p[1] = -90; else if (m.p[1] < -90) m.p[1] = 620;
        m.e.setAttribute("transform", `translate(${m.p[1].toFixed(1)} ${m.p[2]})`);
      });
      if (over) return;
      const job = jobs[j];
      const html = job.must.map(k => `<span class="${inside(k) ? "yes" : ""}">${inside(k) ? "✓" : "○"} ${THINGS[k].name}</span>`).join("") + job.not.filter(inside).map(k => `<span class="no">✕ ${THINGS[k].name}</span>`).join("");
      if (html !== shown) { want.innerHTML = html; shown = html; }
    });
  },

  /* Week 8 */
  changed(st, g, n){
    const all = mix(g.changes);
    let items = g.start.map(t => t.slice()), lamps = 4, lives = 3, i = 0, hits = 0, score = 0, t0 = 0, open = false, ax = 300, ay = 170;
    const pic = () => street(items, lamps), first = pic();
    const apply = ([k, act, x, y]) => {
      if (act === "lamps") lamps = 2;
      else if (act === "swap") items = items.map(t => t[1] === x && t[2] === y ? [k, x, y] : t);
      else if (act === "remove") items = items.filter(t => !(t[0] === k && t[1] === x && t[2] === y));
      else if (k === "crane") items.unshift([k, x, y]);
      else items.push([k, x, y]);
    };
    st.innerHTML = `${hud(["Round", ""], ["Score", 0], ["Mistakes left", 3])}<div class="gauge"><b></b></div><svg class="scene" viewBox="0 0 600 340" role="group" aria-label="A street. Use the arrow keys to move the marker and Enter to choose."></svg><p class="say" aria-live="polite"></p>`;
    const svg = st.querySelector("svg"), bar = st.querySelector(".gauge b"), say = st.querySelector(".say");
    const finish = () => {
      all.slice(i).forEach(apply);
      const view = (s, text) => `<svg class="scene" viewBox="0 0 600 340" role="img" aria-label="${text}">${s}</svg>`;
      end(st, n, {score, extra: `${view(first, "The street before")}${view(pic(), "The street after ten changes")}<br>`,
        title: `You caught ${hits} of ${all.length} changes`,
        text: "Above are the first street and the last one. No single change looked important, but together they show a street being gentrified. This is why field notes record what, where and when: nobody remembers the cat."});
    };
    const round = () => {
      if (i === all.length || !lives) return finish();
      const look = Math.max(2.2, 4.6 - i * .28);
      open = false;
      set(st, "Round", `${i + 1} of ${all.length}`);
      say.textContent = "Look closely.";
      svg.innerHTML = pic();
      bar.style.transition = "none"; bar.style.width = "100%";
      void bar.offsetWidth;
      bar.style.transition = `width ${look}s linear`; bar.style.width = "0";
      later(svg, look * 1000, () => {
        svg.innerHTML = `<rect width="600" height="340" fill="#102A43"/>`;
        apply(all[i]);
        later(svg, 350, () => { svg.innerHTML = pic(); open = true; t0 = performance.now(); say.textContent = "What changed? Tap the place."; });
      });
    };
    const choose = (px, py) => {
      if (!open) return;
      open = false;
      const [k, , x, y, text] = all[i], [w, h] = THINGS[k].size, pad = 22;
      const ok = px > x - pad && px < x + w + pad && py > y - pad && py < y + h + pad;
      if (ok) { hits++; score += 60 + Math.max(0, Math.round(40 - (performance.now() - t0) / 1000 * 8)); great(); }
      else { lives--; bad(); }
      svg.insertAdjacentHTML("beforeend", `<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" rx="12" fill="none" stroke="${ok ? "#0B8A4B" : "#E0312F"}" stroke-width="7"/>`);
      say.innerHTML = `<strong>${ok ? "Yes." : "It was here."}</strong> ${text}`;
      set(st, "Score", score); set(st, "Mistakes left", lives);
      i++;
      later(svg, 2100, round);
    };
    svg.onpointerdown = e => { const r = svg.getBoundingClientRect(); choose((e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 340 / r.height); };
    arrows(svg, (dx, dy) => {
      ax = clamp(ax + dx * 20, 0, 600); ay = clamp(ay + dy * 20, 0, 340);
      if (!svg.querySelector(".aim")) svg.insertAdjacentHTML("beforeend", '<circle class="aim" r="15" fill="none" stroke="#0A84FF" stroke-width="6"/>');
      const a = svg.querySelector(".aim");
      a.setAttribute("cx", ax); a.setAttribute("cy", ay);
    }, () => choose(ax, ay));
    round();
  },

  /* Week 9 */
  renew(st, g, n){
    const W = 3, B = mix(g.people).map(([icon, who]) => ({icon, who, s:"old", rent:0, wear:0})), gone = [];
    let year = 1, acts = 2, money = 6, homes = 0, sel = -1, over = false;
    st.innerHTML = `${hud(["Year", ""], ["Money", ""], ["Homes", ""], ["Neighbours", ""])}${tiles(W, 9, "button", "big calm")}<p class="say" aria-live="polite">Choose a block. You can act on two blocks each year.</p><div class="acts"></div>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say"), panel = st.querySelector(".acts");
    const stay = () => B.filter(x => x.s === "old" || x.s === "kept").length;
    const dots = (k, max) => "●".repeat(Math.min(k, max)) + "○".repeat(Math.max(0, max - k));
    const look = {new:["🏢","New flats","#AFC3D6"], chain:["🏬","Chain store","#C9C2D8"], shut:["⛔","Closed, unsafe","#B9B4AE"]};
    const draw = () => {
      cells.forEach((c, i) => {
        const x = B[i], l = look[x.s];
        c.innerHTML = l ? `${l[0]}<small>${l[1]}</small>` : x.s === "kept" ? `${x.icon}🏠<small>${x.who}</small><small>Here to stay</small>` : `${x.icon}<small>${x.who}</small><small>Rent ${dots(x.rent, 2)}</small><small>Cracks ${dots(x.wear, 3)}</small>`;
        c.style.background = l ? l[2] : x.s === "kept" ? "#9BDCAE" : x.rent >= 2 || x.wear >= 2 ? "#FFB27A" : "#F7DE9A";
        c.classList.toggle("sel", i === sel);
      });
      set(st, "Year", `${Math.min(year, g.years)} of ${g.years}`); set(st, "Money", `$${money}`); set(st, "Homes", `${homes}/${g.homes}`); set(st, "Neighbours", `${stay()}/9`);
      const x = B[sel], o = (a, name, text, cost = 0) => `<button class="opt" data-a="${a}" ${money < cost ? "disabled style='opacity:.45'" : ""}>${name}<small>${text}</small></button>`;
      panel.innerHTML = over ? "" : (!x ? "" : x.s === "new" || x.s === "kept" ? "<p>This block is finished.</p>"
        : o("sell", "Sell to a developer", `+$4, +40 homes. ${x.s === "old" ? "The neighbours leave, and rents" : "Rents"} rise next door.`)
          + (x.s === "old" ? o("fix", "Repair it", "−$2. Rent marks and cracks go back to zero.", 2) + o("join", "Rebuild it with the residents", "−$4, +30 homes. They stay for good.", 4) : ""))
        + `<button class="opt" data-a="skip">End the year now</button>`;
    };
    const finish = () => {
      const k = stay(), okHomes = homes >= g.homes, okPeople = k >= g.keep;
      end(st, n, {score: homes + k * 20, stars: okHomes && okPeople ? 3 : okHomes || okPeople ? 1 : 0,
        title: okHomes && okPeople ? "New homes, same neighbours" : okHomes ? "The neighbours paid the price" : okPeople ? "The people waiting for homes paid" : "Everyone paid the price",
        text: `You built ${homes} homes and kept ${k} of 9 neighbours. ${gone.length ? `Gone: ${gone.join(", ").toLowerCase()}.` : "Nobody had to leave."} Some left without any decision from you, because rent spread from the block next door. That is how displacement often works.`});
    };
    const endYear = () => {
      const news = [], out = [];
      B.forEach((x, i) => { if (x.s === "old" && x.rent >= 2) { x.s = "chain"; gone.push(x.who); out.push(i); news.push(`${x.who}: pushed out by the rent.`); } });
      out.forEach(i => near(i, W).forEach(j => { if (B[j].s === "old") B[j].rent++; }));
      B.forEach(x => { if (x.s === "old" && Math.random() < .4 && ++x.wear >= 3) { x.s = "shut"; gone.push(x.who); news.push(`${x.who}: closed, the building is unsafe.`); } });
      if (news.length) bad(); else good();
      say.innerHTML = `<strong>End of year ${year}.</strong> ${news.length ? news.join(" ") : "Nobody had to leave this year."}`;
      year++; acts = 2; sel = -1;
      if (year > g.years) { over = true; draw(); later(b, 1800, finish); } else draw();
    };
    b.onclick = e => { const i = cellAt(cells, e); if (over || i < 0) return; sel = i; draw(); };
    panel.onclick = e => {
      const a = e.target.closest("[data-a]");
      if (!a || a.disabled || over) return;
      const act = a.dataset.a, x = B[sel];
      if (act === "skip") return endYear();
      if (act === "sell") {
        if (x.s === "old") gone.push(x.who);
        x.s = "new"; money += 4; homes += 40;
        near(sel, W).forEach(j => { if (B[j].s === "old") B[j].rent++; });
        say.textContent = "Sold. The neighbouring blocks feel it first.";
      } else if (act === "fix") { x.rent = 0; x.wear = 0; money -= 2; say.textContent = `${x.who}: repaired, and the rent is settled for now.`; }
      else { x.s = "kept"; money -= 4; homes += 30; say.textContent = `${x.who}: staying for good.`; }
      good(); sel = -1; acts--;
      if (acts) { say.textContent += " One more action this year."; draw(); } else endYear();
    };
    draw();
  },

  /* Week 10 */
  stall(st, g, n){
    const W = 7, H = 6, N = W * H, wall = Array(N).fill(0), warn = Array(N).fill(0), cust = Array(N).fill(0);
    let at = 17, to = -1, step = 0, t = 0, lives = 3, score = 0, served = 0, wait = 1.5, call = .5, said = 0, flyover = false, over = false;
    st.innerHTML = `${hud(["Year", 1998], ["Score", 0], ["Stalls left", 3])}${tiles(W, N)}<p class="say" aria-live="polite"></p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say");
    const bottom = i => i >= W * (H - 1);
    const serve = () => { if (cust[at] > 0) { cust[at] = 0; served++; score += flyover && bottom(at) ? 20 : 10; good(); } };
    /* The next step on the shortest open path, or -1 */
    const nextStep = goal => {
      const prev = {[at]:at}, q = [at];
      while (q.length) {
        const a = q.shift();
        if (a === goal) break;
        near(a, W, H).forEach(z => { if (!(z in prev) && wall[z] <= 0) { prev[z] = a; q.push(z); } });
      }
      if (goal === at || !(goal in prev)) return -1;
      let z = goal;
      while (prev[z] !== at) z = prev[z];
      return z;
    };
    const draw = () => cells.forEach((c, i) => {
      const s = i === at ? "🍢" : wall[i] > 0 ? "🚧" : cust[i] > 0 ? "🙋" : "";
      const bg = warn[i] > 0 ? "#E8742A" : wall[i] > 0 ? "#5B3A2E" : i === at ? "#F7B24A" : flyover && bottom(i) ? "#2E8F62" : "#1D4263";
      if (c.textContent !== s) c.textContent = s;
      if (c.dataset.bg !== bg) { c.dataset.bg = bg; c.style.background = bg; }
    });
    const finish = year => {
      const won = lives > 0;
      if (won) score += lives * 20;
      end(st, n, {score, title: won ? "Still trading in 2021" : `Your last stall closed in ${year}`,
        text: `You served ${served} customers. ${won ? "Now the Yue Man Square mall has opened, and you have to find a new corner." : "The Yue Man Square mall opened in 2021."} From announcement to mall took 23 years, and people lived and worked inside that wait. The flyover space shows how a leftover corner can become a commons, at least for a while.`});
    };
    b.onpointerdown = e => { const i = cellAt(cells, e); if (i >= 0) to = i; };
    arrows(b, (dx, dy) => {
      const x = at % W + dx, y = Math.floor(at / W) + dy, i = y * W + x;
      if (x < 0 || x >= W || y < 0 || y >= H || wall[i] > 0) return;
      at = i; to = -1; serve();
    });
    loop(b, dt => {
      if (over) return;
      t += dt;
      const year = Math.min(2021, Math.floor(1998 + 23 * t / g.seconds));
      while (said < g.events.length && year >= g.events[said][0]) {
        const [y, text] = g.events[said++];
        say.innerHTML = `<strong>${y}.</strong> ${text}`;
        if (y === 2013) { flyover = true; great(); for (let i = W * (H - 1); i < N; i++) wall[i] = warn[i] = 0; }
      }
      /* New hoardings */
      wait -= dt;
      if (wait <= 0) {
        const i = Math.random() < .3 ? at : Math.floor(Math.random() * N);
        if (wall[i] <= 0 && warn[i] <= 0 && !(flyover && bottom(i))) warn[i] = 1.3;
        wait = year < 2007 ? 1 : .6;
      }
      for (let i = 0; i < N; i++) {
        if (wall[i] > 0) wall[i] -= dt;
        if (cust[i] > 0) cust[i] -= dt;
        if (warn[i] > 0 && (warn[i] -= dt) <= 0) {
          if (i === at) { lives--; bad(); say.textContent = "A hoarding came down on your stall."; }
          else { wall[i] = 6 + 6 * t / g.seconds; cust[i] = 0; }
        }
      }
      /* New customers */
      call -= dt;
      if (call <= 0) {
        const free = [...cust.keys()].filter(i => i !== at && wall[i] <= 0 && warn[i] <= 0 && cust[i] <= 0);
        if (cust.filter(v => v > 0).length < 3 && free.length) cust[one(free)] = 6;
        call = .7;
      }
      /* Walking */
      step -= dt;
      if (to >= 0 && step <= 0) {
        const z = nextStep(to);
        if (z < 0) to = -1; else { at = z; step = .12; serve(); }
      }
      set(st, "Year", year); set(st, "Score", score); set(st, "Stalls left", lives);
      draw();
      if (!lives || t >= g.seconds) { over = true; later(b, 700, () => finish(year)); }
    });
  },

  /* Week 11 */
  retell(st, g, n){
    const H = 380, CARD = 86, pool = mix(g.memories), up = [], lost = [];
    let t = 0, due = 0, points = 0;
    st.innerHTML = `${hud(["Time", g.seconds], ["Remembered", 0], ["Score", 0])}<div class="board field"></div>`;
    const f = st.querySelector(".field");
    const words = m => m.v[Math.min(m.v.length - 1, Math.floor(m.told / 2))];
    const launch = () => {
      const v = pool.pop(), b = document.createElement("button");
      const lane = [0, 1, 2].sort((p, q) => up.filter(m => m.lane === p).length - up.filter(m => m.lane === q).length)[0];
      const m = {v, b, lane, y:0, vy:0, told:0};
      b.className = "memo"; b.textContent = v[0]; b.style.left = (1.5 + lane * 33) + "%";
      press(b, () => { m.told++; m.vy = -125; b.textContent = words(m); beep(380 + m.told * 25); });
      f.append(b); up.push(m);
    };
    launch();
    loop(f, dt => {
      t += dt;
      if (t >= due && pool.length) { launch(); due += 6; }
      const pull = 24 + 44 * t / g.seconds;
      up.slice().forEach(m => {
        m.vy += pull * dt; m.y += m.vy * dt;
        if (m.y < 0) { m.y = 0; m.vy = 0; }
        m.b.style.transform = `translateY(${m.y.toFixed(1)}px)`;
        m.b.style.zIndex = Math.round(m.y);
        m.b.classList.toggle("low", m.y > H * .52);
        if (m.y > H - CARD) { m.b.remove(); up.splice(up.indexOf(m), 1); lost.push(m); bad(); }
      });
      points += up.length * dt * 2;
      set(st, "Time", Math.max(0, Math.ceil(g.seconds - t))); set(st, "Remembered", up.length); set(st, "Score", Math.round(points));
      const allGone = !up.length && !pool.length;
      if (t < g.seconds && !allGone) return;
      const total = up.length + lost.length, changed = up.filter(m => words(m) !== m.v[0]);
      end(st, n, {score: Math.round(points) + up.length * 25,
        title: `You kept ${up.length} of ${total} memories`,
        text: `${changed.slice(0, 4).map(m => `‘${m.v[0]}’ became ‘${words(m)}’.`).join(" ")} ${lost.length ? `Forgotten: ${lost.slice(0, 3).map(m => `‘${m.v[0]}’`).join(", ")}.` : "Nothing was forgotten."} A memory survives because people retell it, and retelling changes it. Collective memory is built, so it can also be argued over.`});
    });
  },

  /* Week 12 */
  fund(st, g, n){
    const list = mix(g.bids);
    let i = 0, left = g.budget, right = 0, wrong = 0;
    const show = () => {
      if (i === list.length || wrong === 3) {
        return end(st, n, {score: right * 100 + (wrong < 3 ? left * 10 : 0),
          title: wrong === 3 ? "You have been replaced" : right === list.length ? "Nobody fooled you" : "The fund is spent",
          text: `You judged ${right} of ${i} bids well. The useful question was often not who paid, or how good it looked, but who got to decide.`});
      }
      const [name, pitch, facts, ok, after] = list[i];
      st.innerHTML = `${hud(["Bid", `${i + 1} of ${list.length}`], ["Questions left", left], ["Mistakes", `${wrong} of 3`])}
        <div class="bid"><p class="askq">${name}</p><p>${pitch}</p><div class="facts"></div></div>
        <div class="qs">${g.asks.map((q, k) => `<button class="opt" data-q="${k}" ${left ? "" : "disabled style='opacity:.45'"}>${q}</button>`).join("")}</div>
        <div class="two"><button class="btn main" data-v="1">Fund it</button><button class="btn" data-v="0">Turn it down</button></div>`;
      const qs = st.querySelector(".qs"), two = st.querySelector(".two"), facts1 = st.querySelector(".facts");
      qs.onclick = e => {
        const b = e.target.closest("[data-q]");
        if (!b || b.disabled || !left) return;
        const k = +b.dataset.q;
        left--; b.remove(); beep(440);
        facts1.insertAdjacentHTML("beforeend", `<p style="margin-top:10px"><strong>${g.asks[k]}</strong> ${facts[k]}</p>`);
        set(st, "Questions left", left);
        if (!left) qs.querySelectorAll(".opt").forEach(x => { x.disabled = true; x.style.opacity = .45; });
      };
      two.onclick = e => {
        const b = e.target.closest("[data-v]");
        if (!b) return;
        const yes = b.dataset.v === "1", well = yes === !!ok;
        if (well) { right++; great(); } else { wrong++; bad(); }
        qs.remove(); two.remove();
        facts1.insertAdjacentHTML("beforeend", `<span class="stamp" style="color:${yes ? "#0B7A43" : "#B3261E"}">${yes ? "FUNDED" : "TURNED DOWN"}</span>`);
        st.insertAdjacentHTML("beforeend", `<p class="fb"><strong>${well ? "Good call." : "Not the best call."}</strong> ${after}</p>`);
        set(st, "Mistakes", `${wrong} of 3`);
        i++;
        add(st, i === list.length || wrong === 3 ? "See result" : "Next bid", show);
      };
      focus(st);
    };
    show();
  },

  /* Week 14 */
  skyline(st, g, n){
    const names = g.thinkers.map(t => t[0]), LIMIT = 125;
    const clues = mix(g.thinkers.flatMap(([who, list]) => list.map(text => ({who, text})))).slice(0, g.rounds);
    let i = 0, y = 0, speed = 0, towers = 4, score = 0, streak = 0, hits = 0, busy = true;
    st.innerHTML = `${hud(["Score", 0], ["Streak", 0], ["Clue", ""])}<div class="board field low"><p class="drop"></p><div class="city">${[64, 92, 54, 80].map(h => `<i style="height:${h}px"></i>`).join("")}</div></div><div class="two"></div><p class="say" aria-live="polite"></p>`;
    const f = st.querySelector(".field"), drop = st.querySelector(".drop"), city = st.querySelector(".city"), two = st.querySelector(".two"), say = st.querySelector(".say");
    const next = () => {
      if (i === clues.length || !towers) {
        return end(st, n, {score, title: towers === 4 ? "Not a brick out of place" : towers ? "The skyline still stands" : "The skyline is gone",
          text: `You matched ${hits} of ${clues.length} clues and saved ${towers} of 4 towers. These eight thinkers are tools for your presentation and essays. Pick the one who helps you see something new.`});
      }
      const q = clues[i];
      y = 0; busy = false;
      speed = LIMIT / (8.5 - 5 * i / clues.length);
      drop.classList.remove("hit"); drop.textContent = q.text; drop.style.transform = "translateY(0)";
      two.innerHTML = mix([q.who, ...mix(names.filter(x => x !== q.who)).slice(0, 3)]).map(x => `<button class="opt">${x}</button>`).join("");
      set(st, "Clue", `${i + 1} of ${clues.length}`);
    };
    two.onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled || busy) return;
      if (b.textContent === clues[i].who) {
        busy = true; hits++; streak++;
        score += 10 + Math.round(10 * (1 - y / LIMIT)) + Math.min(streak, 5) * 2;
        b.classList.add("good"); drop.classList.add("hit"); say.textContent = ""; good();
        i++; later(f, 380, next);
      } else { b.disabled = true; b.classList.add("bad"); streak = 0; speed *= 1.8; bad(); }
      set(st, "Score", score); set(st, "Streak", streak);
    };
    next();
    loop(f, dt => {
      if (busy) return;
      y += speed * dt;
      drop.style.transform = `translateY(${Math.min(y, LIMIT).toFixed(1)}px)`;
      if (y < LIMIT) return;
      busy = true; towers--; streak = 0; bad();
      city.children[towers].classList.add("gone");
      say.innerHTML = `‘${clues[i].text}’ was <strong>${clues[i].who}</strong>.`;
      set(st, "Streak", 0);
      i++; later(f, 1300, next);
    });
  }
};

/* Quiz */
function quiz(st, n){
  const list = QUIZ[n];
  let i = 0, hit = 0;
  const show = () => {
    if (i === list.length) {
      S.q[n] = Math.max(S.q[n] || 0, hit); save();
      st.innerHTML = `<p class="res">${hit} of ${list.length}</p><p>${hit === list.length ? "All correct. You’re ready for next week." : "Look at the key ideas above, then try again."}</p><button class="btn" data-play="quiz">Try again</button>`;
      return focus(st);
    }
    const [q, o, why] = list[i];
    st.innerHTML = `<p class="count">${i + 1} of ${list.length}</p><p class="askq">${q}</p>${mix(o).map(x => `<button class="opt">${x}</button>`).join("")}`;
    focus(st);
    const all = [...st.querySelectorAll(".opt")];
    all.forEach(b => b.onclick = () => {
      const right = b.textContent === o[0];
      if (right) hit++;
      all.forEach(x => {
        x.disabled = true;
        if (x.textContent === o[0]) { x.classList.add("good"); x.textContent = "✓ " + x.textContent; }
        else if (x === b) { x.classList.add("bad"); x.textContent = "✕ " + x.textContent; }
      });
      st.insertAdjacentHTML("beforeend", `<p class="fb"><strong>${right ? "Correct." : "Not quite."}</strong> ${why}</p>`);
      i++;
      add(st, i === list.length ? "See score" : "Next", show);
    });
  };
  show();
}

/* Cards on each week's page */
function card(n, kind){
  const w = week(n), g = GAMES[n], isGame = kind === "game";
  const closed = !isGame && QUIZ_OPENS_ON_LECTURE_DAY && today < w.lecture;
  const title = isGame ? `Before class: ${g.title}` : n === 14 ? "After class: the whole course" : "After class: quick quiz";
  const quizBest = S.q[n] === undefined ? "" : ` Your best score is ${S.q[n]} of ${QUIZ[n].length}.`;
  const gameBest = S.best[n] === undefined ? "" : ` Your best is ${S.best[n]} ${g.unit}, with ${S.stars[n] || 0} of 3 stars.`;
  const desc = isGame ? g.desc + gameBest : `${QUIZ[n].length} questions, just for practice.${quizBest}`;
  const icon = isGame ? '<path d="M8 5l11 7-11 7z"/>' : '<path d="M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7"/>';
  const start = isGame
    ? `<p>${g.how}</p><div class="btns"><button class="btn main" data-play="game">Play</button><button class="btn" data-sound>${soundWord()}</button></div>`
    : '<button class="btn main" data-play="quiz">Start quiz</button>';
  return `<section class="play ${kind}" data-n="${n}" style="--c:${color(w)}"><div class="phead"><span class="pic"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></span><div><h3>${title}</h3><p>${desc}</p></div></div>
    <div class="stage" tabindex="-1">${closed ? "<p>Opens on the day of the lecture.</p>" : start}</div></section>`;
}
const plainWeek = weekHTML;
weekHTML = n => {
  let h = plainWeek(n);
  if (GAMES[n]) h = h.replace("</ul>", x => x + card(n, "game"));
  if (QUIZ[n]) h = h.replace('<div class="pager">', x => card(n, "quiz") + x);
  return h;
};

document.addEventListener("click", e => {
  if (e.target.closest("[data-sound]")) {
    S.sound = !S.sound; save(); good();
    document.querySelectorAll("[data-sound]").forEach(x => x.textContent = soundWord());
    return;
  }
  const b = e.target.closest("[data-play]");
  if (!b) return;
  const box = b.closest(".play"), st = box.querySelector(".stage"), n = +box.dataset.n;
  if (!st.dataset.on) {
    st.dataset.on = "1";
    /* Dragging inside a game should not close the week sheet on phones */
    ["touchstart", "touchend"].forEach(t => st.addEventListener(t, x => x.stopPropagation(), {passive:true}));
  }
  if (b.dataset.play === "quiz") { quiz(st, n); return; }
  PLAY[GAMES[n].type](st, GAMES[n], n);
  st.scrollIntoView({block:"center"});
});

/* Show progress in the list of weeks */
function marks(){
  document.querySelectorAll("#weeklist a").forEach(a => {
    const s = a.querySelector("small"), n = +a.dataset.n;
    if (!s.dataset.base) s.dataset.base = s.textContent;
    const game = S.best[n] !== undefined ? `, game ${S.stars[n] || 0}/3 stars` : S.g[n] ? ", game played" : "";
    s.textContent = s.dataset.base + game + (S.q[n] !== undefined ? `, quiz ${S.q[n]}/${QUIZ[n].length}` : "");
  });
}
marks();

/* Mention the next game on the home page */
if (next && GAMES[next.w.n]) {
  const b = $("next").querySelector(".btns");
  if (b) b.insertAdjacentHTML("beforebegin", `<p style="margin-top:8px">Before class, play <a href="#week-${next.w.n}">${GAMES[next.w.n].title}</a></p>`);
}
route();
})();
