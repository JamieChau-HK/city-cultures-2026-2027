/* =====================================================================
   CUS3322 City Cultures: pre-class games and post-class quizzes
   Edit the words in GAMES and QUIZ. In every quiz question, the FIRST
   answer is the correct one; the site shuffles them for students.
   In GAMES, "stars" lists the scores needed for 1, 2 and 3 stars, and
   "theory" is [thinker, work, one-sentence idea], shown before and after.
   ===================================================================== */
(() => {

/* Change false to true to keep each quiz closed until its lecture day. */
const QUIZ_OPENS_ON_LECTURE_DAY = false;

const GAMES = {
  1: { type:"overload", title:"Overload", icon:"🌆", unit:"points", stars:[150,320,480], seconds:60,
    theory:["Georg Simmel","‘The Metropolis and Mental Life’ (1903)","The city floods the senses, so people grow a blasé shell. It protects the nerves, but it also makes everything look the same."],
    desc:"From the morning rush to the neon night, the city is shouting at you. Can you still notice the quiet things?",
    how:"Tap the <strong>paper notes</strong> to notice quiet moments. ✨ Gold notes are rare and worth triple. Leave the <strong>neon signs</strong> alone, and watch out for adverts dressed up as everyday life. Everything on screen wears down your nerves. <strong>Tune out</strong> calms you, but you lose whatever was there.",
    phases:[[0,"7.40 am · Tuen Ma line, rush hour","#1E3A5F","#4E7FA8"],[20,"1 pm · Lunch crowd, Mong Kok","#6B2F2A","#D98A4E"],[40,"9 pm · Neon on Nathan Road","#140C2E","#5A2066"]],
    tags:{care:"Small acts of care", ritual:"Rituals", play:"Play", work:"Hidden work", talk:"Talk", gold:"Rare moments"},
    quiet:[["An old man waters a plant on the pavement","care"],["Two strangers share an umbrella","care"],["Incense burns at a doorstep shrine","ritual"],["A queue forms for milk tea","ritual"],["A child counts in three languages","talk"],["A delivery rider naps on his bike","work"],["Chess players argue under a flyover","play"],["A domestic worker video-calls her daughter","talk"],["Aunties dance in the underpass","play"],["Someone feeds pigeons by the ‘No feeding’ sign","care"],["A shopkeeper hums a Cantopop song","play"],["Laundry drips above the noodle stall","work"],["A cleaner rests on an upturned bucket","work"],["A grandfather reads the racing pages aloud","talk"],["Paper offerings burn in a metal bin","ritual"],["Schoolkids share one pair of earphones","play"],["A cobbler fixes a heel in an alley","work"],["Neighbours swap gossip by the lift","talk"],["Someone leaves rice out for a street cat","care"],["A man bows at an Earth God shrine","ritual"]],
    gold:["A Cantonese opera singer practises at the bus stop","A toddler teaches her grandma a dance","An old neon sign flickers on one last time","A stranger runs to return a dropped Octopus card"],
    traps:["‘Candid’ café moment #sponsored","Authentic old Hong Kong™, now in a mall","A smiling grandma… on a bank poster","‘Real local life’ walking tour, book now"],
    loud:["SALE! 70% OFF","PING! 9 NEW MESSAGES","HONK HONK","SCAN THE QR CODE","DRILLING","LIMITED OFFER","BREAKING NEWS","LAST CHANCE","DOWNLOAD THE APP","FLASH DEAL","BEEP BEEP BEEP","MIND THE GAP","NEW FLATS FROM $4.8M","DING DING DING"],
    ask:"What do you tune out every day on your way to campus?" },

  2: { type:"wander", title:"The Long Way", icon:"🚶", unit:"points", stars:[30,55,80],
    theory:["Walter Benjamin and Louis Wirth","The flâneur · ‘Urbanism as a Way of Life’ (1938)","The flâneur strolls and watches without hurry. Wirth adds that size, density and diversity turn neighbours into strangers who share brief, polite encounters."],
    desc:"Cross the city before time runs out. The short way is safe. The long way is interesting. Who you are decides how freely you can wander.",
    how:"Tap a square next to you, or use the arrow keys. ✨ is something worth finding, 💬 is a brief encounter with a stranger, 👥 is a slow crowd and 🚫 is closed to you. Reach the 🚩 in time, or you keep only half your points. You are a different person each time, sometimes in 1905.",
    /* who, minutes, minutes lost in a crowd, opening line, closed squares */
    walkers:[
      ["an office worker with a relaxed boss",32,2,"You have 32 minutes, and nobody is counting.",0],
      ["a delivery rider",17,2,"You have 17 minutes. A late order costs you money.",0],
      ["a parent with a pushchair",26,4,"You have 26 minutes, but every crowd costs you 4.",0],
      ["a tourist",30,3,"You have 30 minutes, and everyone expects you to stare.",0],
      ["a cleaner after a night shift",20,2,"You have 20 minutes to catch the bus home.",0],
      ["a domestic worker on her Sunday off",28,2,"It is your one free day. You have 28 minutes, but guards move you on from some private plazas.",4],
      ["a Chinese clerk in Victoria City, 1905",26,2,"Since 1904, a law has reserved the Peak for non-Chinese residents. In this game, those squares are closed to you.",6],
      ["a British trader in Victoria City, 1905",30,3,"Colonial rules open every street to you. You have 30 minutes.",0]],
    finds:["a shrine behind a drainpipe","a tailor working under the stairs","a tree growing out of a wall","a painted sign for a shop that closed","music from an upstairs dance class","a cat asleep on a pile of newspapers","a stone step worn down in the middle","a lane that smells of dried fish","a man repairing one umbrella","a window with forty plants","a doorway that became a bookshelf"],
    meets:["a nod from a jogger you see every day","directions from a stranger who speaks three languages","a joke with a fruit seller","a shared look when the bus brakes hard","a stranger who holds the door for you","an argument about the best egg tart"],
    ask:"Who can wander a city freely, and who can’t?" },

  3: { type:"merge", title:"Merge City", icon:"🏗️", unit:"points",
    theory:["Saskia Sassen","The global city · Cities in a World Economy","A few cities become command centres. They manage factories that have moved elsewhere, through finance, law and business services."],
    desc:"Start with small workshops in 1965. Survive sixty years of history. Finish with a global city.",
    how:"Swipe, or use the arrow keys. Everything slides, and two matching blocks merge into the next stage. Real events hit the board as the years pass. Watch the bar below: what does your city do for a living?",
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
    /* year, headline, what happens, effect */
    events:[
      [1980,"Factories move north","China’s opening lets Hong Kong factories move across the border to the Pearl River Delta. Two workshops leave the board.","leave"],
      [1997,"Asian financial crisis","Property prices fall. A mall or office block loses a level.","crash"],
      [2003,"SARS, then the Individual Visit Scheme","After a hard spring, mainland visitors arrive in large numbers. Every mall earns 64 points.","tour"],
      [2008,"Global financial crisis","Banks wobble worldwide. A finance centre shrinks back to offices.","fin"]],
    ask:"Name one place in Hong Kong that feels modern and postmodern at the same time." },

  4: { type:"square", title:"Hold the Square", icon:"🪑", unit:"squares kept", stars:[10,14,18],
    theory:["Henri Lefebvre","The right to the city","Planners produce abstract space. People turn it into lived place by using it. The right to the city is the right to keep doing that, together."],
    desc:"Fences are closing in from the corners. Fill the square with life before they do.",
    how:"Tap an empty square to place the next use. Then the fences move. A use is <strong>safe</strong> (white border) when it touches two uses of a different kind. A rally 📣 next to a fence pulls one fence down. Every sixth turn is <strong>Sunday</strong>: picnics 🧺 spread out and the fences rest. Every fifth turn a guard moves on one use that stands alone.",
    uses:[["🪑","Benches","#7CCB92"],["🍢","Stalls","#F7B24A"],["💃","Dancers","#E58FBF"],["📣","Rally","#5FB6E5"],["🧺","Picnic","#F4D35E"]],
    ask:"Which public space near you is slowly being fenced off, and who would notice?" },

  6: { type:"stack", title:"Stack the Block", icon:"🏙️", unit:"floors", stars:[10,18,28],
    theory:["Barrie Shelton","The Making of Hong Kong: From Vertical to Volumetric (2011)","Hong Kong is not just tall. Podiums, footbridges and rooftops connect at many levels, so city life happens in three dimensions."],
    desc:"One small plot. How high can you go, and can you connect to the city around you?",
    how:"Tap, or press space, to drop each floor. Anything that hangs over the edge is lost. A perfect drop on a <strong>shared floor</strong> (market, garden, community room) makes the tower wider again. When a <strong>footbridge</strong> flashes at your level, a perfect drop links the towers and widens yours.",
    /* name, colour, shared floor?, icon */
    kinds:[["Flats","#F2836B",0,"🏠"],["Shops","#8F9CF0",0,"🛍️"],["Offices","#5FB6E5",0,"💼"],["Tutoring centre","#C9A0DC",0,"📚"],["Wet market","#F7B24A",1,"🐟"],["Podium garden","#7CCB92",1,"🌳"],["Community room","#E58FBF",1,"🀄"]],
    milestones:{3:"Above the podium. The street is now just one level among many.",8:"The lift is now your main street.",14:"Hundreds of neighbours, and you might know three of them.",20:"Up in the clouds. Shared floors matter more than ever.",28:"A true vertical city."},
    ask:"Where in your own building do neighbours meet by accident?" },

  7: { type:"shoot", title:"One Street, Six Clients", icon:"📸", unit:"points", stars:[250,500,720], film:9, pick:6,
    theory:["Gillian Rose","Visual Methodologies (2016)","An image makes meaning in three places: how it was made, what it shows, and how audiences see it. Framing is already interpretation."],
    desc:"Six clients want a photo of the same street. None of them wants the same street.",
    how:"Drag the frame. People keep moving, so wait for the right moment, then take the photo. You have 9 shots for 6 jobs, and the clients change each time. Faster photos score more.",
    jobs:[
      {who:"The tourism office", text:"Lively and local: the fruit stall with a child. Keep the notice out.", must:["stall","child"], not:["notice"], cap:"‘A lively local market’"},
      {who:"The residents’ group", text:"The redevelopment notice, with someone still working in the street.", must:["notice","trolley"], not:["tourist"], cap:"‘Still working, but for how long?’"},
      {who:"The cafe owner", text:"My cafe, with someone taking a photo. No laundry, please.", must:["cafe","tourist"], not:["laundry"], cap:"‘A hidden gem, now open’"},
      {who:"The newspaper", text:"Old and new in one picture: the crane above the hardware shop.", must:["crane","shop"], not:[], cap:"‘The last hardware shop’"},
      {who:"The developer", text:"The cafe, clean and modern. No laundry, trolleys or children.", must:["cafe"], not:["laundry","trolley","child"], cap:"‘A district on the rise’"},
      {who:"A grandparent", text:"The board game and the cat. No tourists.", must:["chess","cat"], not:["tourist"], cap:"‘Same table, every afternoon’"},
      {who:"A food blogger", text:"The fruit stall with the cat nearby. No crane.", must:["stall","cat"], not:["crane"], cap:"‘Where locals really shop’"},
      {who:"A heritage group", text:"The hardware shop and the board game players. No crane.", must:["shop","chess"], not:["crane"], cap:"‘Living heritage’"},
      {who:"A planning consultant", text:"The notice, with no residents, washing or children in sight.", must:["notice"], not:["child","trolley","chess","laundry"], cap:"‘Site ready for renewal’"}],
    ask:"Nobody lied, but the six photos disagree. Whose photo would you trust, and why?" },

  8: { type:"changed", title:"What Changed?", icon:"🔍", unit:"points", stars:[400,700,950],
    theory:["Field observation","Gentrification, noticed slowly","Gentrification rarely arrives in one day. Good field notes record time, place and action, so slow change becomes visible evidence."],
    desc:"A street is changing, one small detail at a time. Catch each change, then write it down like an ethnographer.",
    how:"Study the street. It blinks, and one thing is different. Tap the place that changed, even if something has gone. Then pick the field note you would write. You get less time each round, and three wrong taps end the game.",
    start:[["laundry",330,108],["stall",16,180],["shop",186,165],["shop",440,165],["cat",330,254],["child",128,284],["chess",222,270],["trolley",428,268]],
    /* thing, change, x, y, what happened, the useful field note */
    changes:[
      ["notice","add",322,192,"A redevelopment notice goes up.","A red ‘Redevelopment’ notice is pasted on the wall near the shop."],
      ["cafe","swap",440,165,"A hardware shop has become a cafe.","The hardware shop on the right now sells coffee. Its shutters are gone."],
      ["laundry","remove",330,108,"Nobody hangs laundry here any more.","No laundry hangs from the first-floor poles today."],
      ["stall","lamps",16,180,"Two of the fruit stall’s lamps are gone. Business is slow.","The fruit stall has 2 lamps lit, not 4. Fewer customers than last visit."],
      ["cat","remove",330,254,"The shop cat is gone.","The black cat is not on the shop step. First time I have not seen it."],
      ["chess","remove",222,270,"The board game players have lost their spot.","The two men with the board game are not at their table."],
      ["tourist","add",560,258,"Someone has come to photograph the street.","A visitor photographs the shopfronts for several minutes."],
      ["trolley","remove",428,268,"The person collecting cardboard has moved on.","The person who collects cardboard did not pass by during my hour here."],
      ["crane","add",496,4,"A crane stands behind the roofs.","A tower crane is now visible above the rooftops to the east."],
      ["child","remove",128,284,"The child no longer plays here.","No children play on the pavement after school today."]],
    times:["Mon 9.10 am","Tue 11.40 am","Wed 2.15 pm","Thu 4.30 pm","Fri 6.05 pm","Sat 10.20 am","Sun 3.45 pm"],
    vague:["The street feels a bit different today.","Something seems to have changed. Hard to say what.","The atmosphere is not the same as before.","It all looks less lively, I think."],
    judge:["The neighbourhood is obviously being ruined.","Typical gentrification. Nothing new here.","Rich newcomers have taken over the street.","The old street was simply better."],
    ask:"Which change did you miss? How would you write field notes that catch it?" },

  9: { type:"renew", title:"Renewal", icon:"🏚️", unit:"points", years:6, homes:160, keep:5,
    theory:["Urban renewal in Hong Kong","Displacement · heritage movements","Redevelopment often pushes out working-class residents and the culture they sustain. The Blue House Cluster in Wan Chai showed that renewal can keep people in place."],
    desc:"You have six years, nine old blocks and not enough money. Every year brings a surprise.",
    how:"Act on two blocks each year. Build <strong>160 homes</strong> and keep <strong>at least 5 of the 9 neighbours</strong>. Selling a block raises the rent next door. At 2 rent marks the neighbours are pushed out. At 3 cracks the block is closed. Each new year brings an event.",
    people:[["🍜","Noodle shop","Forty years of the same broth."],["👴","Retired docker","I helped build this harbour."],["🏮","Paper-craft shop","Who will make the lanterns now?"],["🩺","Nurse’s family","The hospital was ten minutes away."],["💈","Barber","I knew every head on this street."],["🧵","Tailor","My customers can’t follow me to a mall."],["🀄","Mahjong club","Where will the aunties go on Tuesdays?"],["🛒","Corner grocer","I gave credit to half the street."],["👵","Grandmother","I was born on this floor."]],
    /* headline, what happens, effect */
    events:[
      ["Typhoon season","Two old blocks get a new crack.","storm"],
      ["Heritage campaign","Residents get one block graded. Its rent is frozen for good.","grade"],
      ["Repair subsidy","The government offers $2 for repairs.","cash"],
      ["Property boom","Rents rise next to every new block.","boom"],
      ["Community meeting","Residents help plan. Rebuilding with them costs $3 this year.","meet"],
      ["A quiet year","Nothing big happens. The neighbours watch the cranes anyway.","none"]],
    ask:"Which decision would the residents have made differently?" },

  10: { type:"stall", title:"Keep the Stall Open", icon:"🍢", unit:"points", stars:[120,240,360], seconds:62,
    theory:["Top-down renewal and temporary commons","Kwun Tong Town Centre · Fly the Flyover","Big projects take decades. People keep living and trading inside the wait, and leftover spaces can become commons for a while."],
    desc:"You sell snacks in Kwun Tong. The town centre is about to be rebuilt around you, and your customers are about to change.",
    how:"Tap where you want to go, or use the arrow keys. Reach customers before they leave. Orange squares are about to be closed off, so get out of them. You have three stalls. Survive from 1998 to 2021, and watch who your customers become.",
    /* icon, who, points */
    customers:[["👷","factory workers",10],["🧓","older residents",10],["💼","office workers",12],["🎨","flyover visitors",15]],
    events:[
      [1998,"Redevelopment of the town centre is announced. Nobody knows when it will start. Most customers are factory workers 👷 and older residents 🧓."],
      [2007,"The Urban Renewal Authority starts the project. Hoardings go up faster."],
      [2011,"The government plans to turn Kowloon East into a second business district. Office workers 💼 arrive, and they pay more."],
      [2013,"Fly the Flyover 01 opens under the Kwun Tong Bypass. The bottom row is open to everyone, and visitors there 🎨 are worth double."]],
    ask:"What would you do if your home or shop was under redevelopment for this long?" },

  11: { type:"retell", title:"Pass It On", icon:"📼", unit:"points", stars:[300,480,650], seconds:60, tapes:3,
    theory:["M. Christine Boyer","The City of Collective Memory","A city’s past survives as shared images and stories. They are selected, retold and staged, so memory is built, and it can be argued over."],
    desc:"A memory lives only as long as someone tells it. Don’t let them fall, and choose which ones to record.",
    how:"Tap a memory to retell it and send it back up. If it reaches the ground, it is forgotten. Watch the words: retelling changes them. You have three 📼 tapes. Press Record, then tap a memory to save it exactly as it is now.",
    /* icon, then each memory followed by how it changes as it is retold */
    memories:[
      ["🐟","Grandma sold fish at the pier","Grandma sold flowers at the pier","Grandma sang at the pier","Grandma was famous at the pier"],
      ["🌀","The typhoon took our shop sign","The typhoon took our roof","The typhoon took the whole street","There was no typhoon"],
      ["⚽","We played football on the roof","We played football every night","We nearly turned professional","We won the cup"],
      ["🧳","Uncle came with one suitcase","Uncle came with only a coat","Uncle came with nothing","Uncle always lived here"],
      ["🕰️","The pier clock rang at noon","The pier clock rang at midnight","The clock never rang","What clock?"],
      ["🧸","Mum worked in a toy factory","Mum managed a toy factory","Mum owned a toy factory","Mum invented the toy"],
      ["☎️","Six families shared one phone","Six families shared one kitchen","Everyone shared everything","Everyone was happy then"],
      ["👻","The estate had a ghost","The estate had two ghosts","Everyone knew the ghost","The ghost paid rent"],
      ["✈️","Planes flew low over Kowloon City","You could see the passengers’ faces","You could wave to the pilots","A plane once landed on our roof"],
      ["🏯","Our dentist worked in the Walled City","Our dentist had no licence","Everyone feared the Walled City","Nobody really lived there"],
      ["⛴️","We took the Star Ferry to school","We took the ferry every day for fun","The ferry was always free","We swam across instead"]],
    ask:"Which story in your own family has changed with each retelling? Who decides the final version?" },

  12: { type:"fund", title:"The Art Fund", icon:"🎨", unit:"points", stars:[400,650,800], budget:12,
    theory:["Community arts in Hong Kong","Commoning through art · artwashing","Art can build shared spaces and relationships, or decorate development that pushes people out. Ask who decides, who makes it, and who stays."],
    desc:"Eight art projects want your money. Some of them are not what they seem. The neighbourhood is watching.",
    how:"Read each pitch, ask questions, then fund it or turn it down. You have only 12 questions for 8 bids. Fund work that the neighbourhood shapes. Three mistakes and you lose the job.",
    asks:["Who decides?","Who makes it?","What happens to the neighbours?"],
    /* name, pitch, three answers, 1 = fund or 0 = turn down, what happened, icon */
    bids:[
      ["Rainbow Stairs","A bright staircase that will be all over social media.",["The mall’s marketing team.","A design agency that has not visited yet.","The tea stall at the bottom has been told to leave."],0,"It would look lovely in photos, with the tea stall just out of frame. That is artwashing.","🌈"],
      ["The Long Table","The plan is a drawing on a napkin. There is no budget sheet.",["Twelve stallholders, who meet on Mondays.","Anyone who brings a dish.","They eat together once a month."],1,"The paperwork was poor and the project was good. The relationships are the artwork.","🍲"],
      ["Voices of the Old Street","A moving tribute to a vanishing community.",["The developer approves every quote.","Actors, reading lines by a copywriter.","They were moved out last spring."],0,"The voices were not theirs, and the people were already gone.","🎭"],
      ["The Bank Wall","A mural yard, paid for entirely by a bank.",["Residents hold every seat on the panel.","Local teenagers and two painters.","Their rents are fixed in writing for five years."],1,"The money came from above. The decisions didn’t.","🖌️"],
      ["The People’s Garden","‘Grassroots, organic and bottom-up’, says the leaflet.",["A property agent, who set up the ‘residents’ group’ last month.","A contractor.","The garden closes when the flats go on sale."],0,"It used all the right words. Asking who decides exposed it.","🌱"],
      ["Factory Wall Cinema","Films on a factory wall. The organisers admit it may be noisy.",["Workers and tenants vote on each film.","Volunteers with a borrowed projector.","Some will complain. They are invited to the planning meetings."],1,"Sharing a space includes arguing about it.","🎬"],
      ["The Golden Wave","A giant sculpture by a world-famous artist, free for everyone.",["The property company’s board.","The artist’s studio overseas.","The benches will be removed to make room."],0,"It is free to look at, but there is nowhere left to sit.","🗿"],
      ["The Repair Room","A shopfront paid for by a public arts body.",["The arts body picks the team. The team and the neighbours choose everything else.","Artists, and anyone with a broken fan.","They get a place to meet, until the lease ends."],1,"It is a mix, like many real projects. Woofer Ten in Yau Ma Tei worked in a similar way.","🔧"]],
    ask:"Think of one artwork you pass often. Who decided it should be there?" },

  14: { type:"skyline", title:"Save the Skyline", icon:"🌃", unit:"points", stars:[170,300,420], rounds:20,
    theory:["The whole course","Ten thinkers, one city","Each thinker is a lens. Pick the one that helps you see something in Hong Kong that you could not see before."],
    desc:"The whole course is falling from the night sky. Catch each idea before it lands.",
    how:"Match each falling clue to its thinker. Quick answers and streaks score more. A wrong answer makes the clue fall faster. You have four towers to lose. Every clue you miss goes on your revision list.",
    thinkers:[
      ["Henri Lefebvre",["Le Droit à la ville (1968)","Residents, not just elites, should shape the city","‘Nobody asked us about the new square’"]],
      ["David Harvey",["‘The Right to the City’ in New Left Review (2008)","Building and rebuilding cities soaks up surplus capital","To remake the city is to remake ourselves"]],
      ["Saskia Sassen",["The global city","A few cities run the world economy through finance and services","Deals made here move factories elsewhere"]],
      ["Michel de Certeau",["‘Walking in the City’","The Practice of Everyday Life","A shortcut the planners never drew"]],
      ["M. Christine Boyer",["The City of Collective Memory","Thousands share old photos of a lost pier","A city’s past as a shared story"]],
      ["Barrie Shelton",["The volumetric city","The Making of Hong Kong","Podiums, footbridges and rooftops, all connected"]],
      ["Louis Wirth",["‘Urbanism as a Way of Life’","Size, density and diversity create new relationships","A thousand neighbours, and you know three"]],
      ["Georg Simmel",["‘The Metropolis and Mental Life’","The blasé attitude","Nobody looks up on the crowded train"]],
      ["Walter Benjamin",["The flâneur","A book on Charles Baudelaire","Strolling through the arcades, buying nothing"]],
      ["Gillian Rose",["Visual Methodologies","Three sites of an image: production, image, audiences","Ask who made the photo, and who it was made for"]]],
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
.pic.emo{font-size:24px;line-height:1}
.pic svg{width:24px;height:24px;fill:none;stroke:#1C1C1E;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.stage{margin-top:16px;outline:0;position:relative}
.stage p+p{margin-top:8px}
.stage>.btn{margin-top:14px}
.stage .btn:disabled{opacity:.45;cursor:default}
.banner{position:relative;height:96px;border-radius:16px;overflow:hidden;margin-bottom:12px;background:linear-gradient(var(--c),#102A43 150%)}
.banner svg,.backdrop svg{position:absolute;left:0;bottom:0;width:100%;height:72%;fill:rgba(16,42,67,.55)}
.banner .lw,.backdrop .lw{fill:#FFE9A8;opacity:.75}
.banner span{position:absolute;right:16px;top:12px;font-size:42px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,.35))}
.thinker{font-size:15px;color:var(--ink2);margin-bottom:6px}
.backdrop{position:absolute;inset:0;pointer-events:none}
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
.theory{margin-top:14px!important;padding:13px 15px;border-radius:14px;background:var(--fill);border-left:5px solid var(--c)}
.theory b{display:block;font:700 12px var(--round);letter-spacing:.07em;text-transform:uppercase;color:var(--ink2);margin-bottom:3px}
.notebook{padding:14px 16px;border-radius:14px;background:#FFF9EA;color:#3A3226;margin-bottom:14px;font-size:15px;line-height:1.45;
  background-image:repeating-linear-gradient(transparent 0 25px,rgba(95,182,229,.22) 25px 26px)}
.notebook p+p{margin-top:8px}
.nbh{font:700 17px var(--round)}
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
.tiles.big>*{aspect-ratio:auto;min-height:104px;padding:6px 3px;color:#1C1C1E;border-top:6px solid rgba(0,0,0,.18)}
.tiles .safe{box-shadow:inset 0 0 0 3px #fff}
.tiles .sel{box-shadow:inset 0 0 0 4px #0A84FF}
.tiles .fog{background:repeating-linear-gradient(135deg,#132E45 0 6px,#183850 6px 12px)}
.tiles.m{background:linear-gradient(#34356F,#8A4F80)}
.tiles.m>*{background:rgba(255,255,255,.1);box-shadow:inset 0 -5px 0 rgba(0,0,0,.18)}
.tiles.plaza{background:#24394A}
.tiles.plaza>*{background:#4A6274}
.tiles .fence{background:repeating-linear-gradient(45deg,#F7B24A 0 7px,#2B2320 7px 14px)}
.minimap{display:grid;gap:2px;width:150px;margin:0 auto 6px}
.minimap i{aspect-ratio:1;border-radius:3px}
.mixbar{display:flex;height:14px;border-radius:7px;overflow:hidden;max-width:420px;margin:10px auto 0;background:var(--fill)}
.mixbar span{width:0;transition:width .4s}
.mixkey{font-size:13px;color:var(--ink2);text-align:center;margin-top:6px!important}
.mixkey i{display:inline-block;width:10px;height:10px;border-radius:3px;margin:0 4px 0 10px;vertical-align:-1px}
.field{height:380px}
.field.tall{height:420px}
.field.low{height:250px;background:radial-gradient(circle at 20% 30%,#fff 0 1px,transparent 2px) 0 0/60px 50px,radial-gradient(circle at 70% 60%,rgba(255,255,255,.7) 0 1px,transparent 2px) 0 0/85px 70px,linear-gradient(#070D2B,#2C3C78)}
.field.mem{height:400px;background:linear-gradient(#2E2240,#8A4F5E)}
.phase{position:absolute;left:0;right:0;top:6px;text-align:center;font:700 13px var(--round);color:#fff;opacity:.92}
.bub,.memo{position:absolute;text-align:center;color:#1C1C1E;touch-action:none}
.bub{display:grid;place-items:center;width:47%;height:16.5%;padding:4px 8px;border-radius:12px;font-size:14px;line-height:1.2}
.bub.quiet{background:#F6F1E6;color:#3A3226;font-family:Georgia,serif;font-style:italic;box-shadow:0 3px 0 rgba(0,0,0,.25)}
.bub.gold{background:linear-gradient(135deg,#FFF3C4,#FFD23F);color:#4A3500;font-weight:700;box-shadow:0 0 16px rgba(255,210,63,.85)}
.bub.loud{background:#140C2E;color:#FFE66B;border:2px solid #FF4FA3;font-weight:800;letter-spacing:.03em;box-shadow:0 0 12px #FF4FA3,inset 0 0 10px rgba(255,79,163,.5);text-shadow:0 0 6px #FFD23F}
.memo{top:0;width:31%;height:96px;padding:5px;border-radius:12px;background:#FFF3D6;font-size:13px;line-height:1.2;font-weight:600;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;box-shadow:0 4px 10px rgba(0,0,0,.35)}
.memo .mi{font-size:20px;line-height:1}
.memo.low{background:#FFB4A8}
.field.recmode .memo{outline:3px dashed #FF5A4A;outline-offset:2px}
.shelf{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;font-size:14px}
.shelf span{padding:4px 10px;border-radius:12px;background:var(--fill)}
canvas.board{display:block;width:100%;max-width:360px;height:auto}
.scene{display:block;width:100%;height:auto;border-radius:14px;touch-action:none;cursor:pointer}
.scene+.scene{margin-top:8px}
.scene.cam{cursor:move}
.brief{min-height:4.400em}
.want{display:flex;flex-wrap:wrap;gap:6px;min-height:32px;margin-top:10px!important;font-size:14px}
.want span{padding:4px 10px;border-radius:12px;background:var(--fill)}
.want .yes{background:#BFE8CC;color:#0B3B1E}
.want .no{background:#FFD0CB;color:#5A120B}
.notes{margin-top:6px}
.roll{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-bottom:16px}
.roll figure{margin:0;background:#fff;color:#1C1C1E;padding:6px 6px 9px;box-shadow:0 1px 5px rgba(0,0,0,.25);font-size:13px;line-height:1.3}
.roll svg{display:block;width:100%;margin-bottom:6px}
.roll strong{display:block}
.faces{font-size:24px;letter-spacing:3px;text-align:center;margin:0 0 10px}
.bid{padding:15px;border-radius:14px;background:#FFF9EA;color:#1C1C1E;box-shadow:0 2px 0 rgba(0,0,0,.12)}
.bidtop{display:flex;align-items:center;gap:12px}
.bidtop .askq{margin:0}
.bidicon{font-size:38px;line-height:1}
.pitch{font-style:italic;margin-top:10px}
.stamp{display:inline-block;padding:4px 12px;border:3px solid currentColor;border-radius:8px;font:800 18px var(--round);transform:rotate(-4deg);margin-top:12px}
.drop{position:absolute;left:6%;right:6%;top:0;margin:0;padding:11px 12px;border-radius:14px;background:#fff;color:#1C1C1E;font:600 16px/1.3 var(--round);text-align:center;
  box-shadow:0 0 0 3px rgba(255,210,63,.6),0 0 22px rgba(255,210,63,.55)}
.drop.hit{background:#BFE8CC}
.city{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;gap:10px;padding:0 16px}
.city i{flex:1;border-radius:5px 5px 0 0;transform-origin:bottom;transition:transform .5s;
  background:repeating-linear-gradient(var(--tc) 0 5px,transparent 5px 12px),linear-gradient(90deg,var(--tc) 18%,#FFE9A8 18% 36%,var(--tc) 36% 64%,#FFE9A8 64% 82%,var(--tc) 82%)}
.city i.gone{transform:scaleY(.07)}
.fx{position:absolute;z-index:30;pointer-events:none;font:800 20px/1 var(--round);white-space:nowrap;transform:translate(-50%,-50%);text-shadow:0 1px 3px rgba(0,0,0,.6);animation:fx .9s ease-out forwards}
@keyframes fx{to{transform:translate(-50%,-170%);opacity:0}}
.conf{position:absolute;z-index:30;top:20px;left:50%;width:8px;height:12px;border-radius:2px;pointer-events:none;animation:conf 1.6s cubic-bezier(.2,.7,.4,1) forwards}
@keyframes conf{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
@media (prefers-reduced-motion:no-preference){
  .popin{animation:popk .18s ease-out}
  .bub{animation:popk .16s ease-out}
  .bub.loud{animation:buzz .35s infinite alternate}
  .stamp{animation:stamp .22s ease-in}
  .shk{animation:shk .35s}
  .flashb{animation:flashb .7s}
  @keyframes popk{from{transform:scale(.6)}}
  @keyframes buzz{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg) scale(1.02)}}
  @keyframes stamp{from{transform:scale(2.4) rotate(8deg);opacity:0}}
  @keyframes shk{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
  @keyframes flashb{from{filter:brightness(1.8) saturate(1.4)}}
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
const rect = el => el.getBoundingClientRect();
const near = (i, W, H = W) => {
  const x = i % W, y = Math.floor(i / W), r = [];
  if (x > 0) r.push(i - 1);
  if (x < W - 1) r.push(i + 1);
  if (y > 0) r.push(i - W);
  if (y < H - 1) r.push(i + W);
  return r;
};

/* Floating points, shakes and confetti */
function fx(st, r, text, col = "#7CF0A8"){
  if (!st.isConnected) return;
  const s = rect(st), e = document.createElement("span");
  e.className = "fx"; e.textContent = text; e.style.color = col;
  e.style.left = (r.left + r.width / 2 - s.left) + "px";
  e.style.top = (r.top + r.height / 2 - s.top) + "px";
  st.append(e);
  setTimeout(() => e.remove(), 950);
}
const shake = el => { el.classList.remove("shk"); void el.offsetWidth; el.classList.add("shk"); };
function confetti(st){
  if (!matchMedia("(prefers-reduced-motion:no-preference)").matches) return;
  const cols = ["#F2836B","#F7B24A","#F4D35E","#7CCB92","#5FB6E5","#8F9CF0","#E58FBF"];
  for (let i = 0; i < 30; i++) {
    const s = document.createElement("i");
    s.className = "conf"; s.style.background = one(cols);
    s.style.setProperty("--x", Math.round(Math.random() * 340 - 170) + "px");
    s.style.setProperty("--y", Math.round(Math.random() * 240 + 60) + "px");
    s.style.setProperty("--r", Math.round(Math.random() * 720 - 360) + "deg");
    st.append(s);
    setTimeout(() => s.remove(), 1700);
  }
}

/* A little skyline, the same every time for the same seed */
function cityline(w, h, seed){
  let s = "", x = 0, k = (seed * 997 + 13) % 233280;
  const r = () => (k = (k * 9301 + 49297) % 233280) / 233280;
  while (x < w) {
    const bw = 14 + r() * 30, bh = h * (.3 + r() * .65);
    s += `<rect x="${x.toFixed(1)}" y="${(h - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}"/>`;
    for (let wy = h - bh + 6; wy < h - 5; wy += 9) for (let wx = x + 3; wx < x + bw - 5; wx += 7) if (r() < .3) s += `<rect class="lw" x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="3" height="4"/>`;
    x += bw + 2;
  }
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}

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
  const th = g.theory ? `<p class="theory"><b>Theory link</b><strong>${g.theory[0]}</strong>, ${g.theory[1]}. ${g.theory[2]}</p>` : "";
  st.innerHTML = `${r.extra || ""}<p class="stars" role="img" aria-label="${stars} of 3 stars">${"★".repeat(stars)}<span>${"★".repeat(3 - stars)}</span></p>
    <p class="res">${r.title}</p><p><strong>${r.score} ${g.unit}.</strong> ${best}</p><p>${r.text}</p>${th}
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
  if (stars === 3) confetti(st);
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
const SKYBACK = (() => {
  let s = "", x = -6, k = 41;
  const r = () => (k = (k * 9301 + 49297) % 233280) / 233280;
  while (x < 600) { const w = 24 + r() * 34, h = 150 + r() * 120; s += `<rect x="${x.toFixed(0)}" y="${(275 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#B5D0E0"/>`; x += w + 3; }
  return s;
})();
/* If there is a crane, it must be first in the list, so it stands behind the buildings */
function street(list, lamps){
  let s = `<rect width="600" height="340" fill="#D7ECF6"/>${SKYBACK}`;
  [[0,40,200,"#E8B9A4"],[200,66,212,"#AFCDB9"],[412,112,188,"#EBD796"]].forEach(([x, y, w, c]) => {
    if (list[0][0] === "crane" && x === 412) s += `<g transform="translate(${list[0][1]} ${list[0][2]})">${THINGS.crane.draw()}</g>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${275 - y}" fill="${c}"/><rect x="${x}" y="${y - 5}" width="${w}" height="5" fill="#000" opacity=".12"/>`;
    for (let wy = y + 14; wy < 146; wy += 34) for (let wx = x + 14; wx < x + w - 20; wx += 35) {
      s += `<rect x="${wx}" y="${wy}" width="20" height="18" fill="#6E8796" opacity=".65"/>`;
      if ((wx + wy) % 3 === 0) s += `<rect x="${wx + 2}" y="${wy + 20}" width="15" height="7" fill="#EEF0F2" stroke="#9AA3AB"/>`;
    }
  });
  s += `<path d="M160 35V14M151 20h18" stroke="#555" stroke-width="2"/><rect x="236" y="47" width="28" height="15" fill="#8E949C"/><path d="M240 62v4M260 62v4" stroke="#6B7178" stroke-width="2"/>`;
  s += `<rect x="212" y="76" width="24" height="70" rx="3" fill="#B3312C" stroke="#FFD23F" stroke-width="2"/>${label(224,102,15,"大","#FFE9A8")}${label(224,128,15,"押","#FFE9A8")}`;
  s += `<rect x="428" y="120" width="104" height="24" rx="4" fill="#1C1C1E" stroke="#E58FBF" stroke-width="2"/>${label(480,138,15,"茶餐廳","#FF9ECF")}`;
  s += `<rect y="275" width="600" height="65" fill="#C3C6CC"/><path d="M0 276h600" stroke="#9EA3AA" stroke-width="3"/><rect y="322" width="600" height="18" fill="#7D838B"/><path d="M0 331h600" stroke="#F4D35E" stroke-width="2" stroke-dasharray="18 14"/>`;
  return s + list.filter(t => t[0] !== "crane").map(([k, x, y]) => `<g data-k="${k}" transform="translate(${x} ${y})">${THINGS[k].draw(lamps)}</g>`).join("");
}

/* Games */
const PLAY = {

  /* Week 1 */
  overload(st, g, n){
    st.innerHTML = `${hud(["Time", g.seconds], ["Score", 0], ["Streak", 0])}<div class="gauge" role="img" aria-label="Your nerves"><b></b></div>
      <div class="board field tall"><div class="backdrop">${cityline(400, 240, 3)}</div><p class="phase"></p></div>
      <button class="btn main full">Tune out</button><p class="say" aria-live="polite">Notice the quiet things. Ignore the noise.</p>`;
    const f = st.querySelector(".field"), bar = st.querySelector(".gauge b"), ph = st.querySelector(".phase"), say = st.querySelector(".say"), slots = Array(10).fill(null);
    const quiet = deal(g.quiet), loud = deal(g.loud), gold = deal(g.gold), trap = deal(g.traps), seen = [];
    let time = g.seconds, nerves = 10, score = 0, streak = 0, wait = .4, outs = 0, missed = 0, fooled = 0, phase = 0;
    const clear = i => { slots[i].b.remove(); slots[i] = null; };
    const spawn = () => {
      const free = [...slots.keys()].filter(i => !slots[i]);
      if (!free.length) return;
      const i = one(free), r = Math.random(), qmax = .55 - phase * .06;
      const kind = r < .06 ? "gold" : r < .15 ? "trap" : r < qmax ? "quiet" : "loud";
      const item = kind === "quiet" ? quiet() : kind === "gold" ? [gold(), "gold"] : kind === "trap" ? [trap(), ""] : [loud(), ""];
      const b = document.createElement("button");
      b.className = `bub ${kind === "trap" ? "quiet" : kind}`;
      b.textContent = (kind === "gold" ? "✨ " : "") + item[0];
      b.style.left = (i % 2 ? 51 : 2) + "%";
      b.style.top = (Math.floor(i / 2) * 18.2 + 8) + "%";
      press(b, () => {
        if (!slots[i] || slots[i].b !== b) return;
        const r = rect(b);
        clear(i);
        if (kind === "quiet" || kind === "gold") {
          streak++;
          const pts = (10 + Math.min(streak, 5) * 2) * (kind === "gold" ? 3 : 1);
          score += pts; nerves += kind === "gold" ? -6 : 3; seen.push(item);
          fx(st, r, "+" + pts, kind === "gold" ? "#FFD23F" : "#7CF0A8");
          if (kind === "gold") great(); else good();
        } else if (kind === "trap") {
          streak = 0; nerves += 8; fooled++; bad(); fx(st, r, "#ad", "#FF8FB1");
          say.textContent = `‘${item[0]}’ was an advert dressed up as everyday life.`;
        } else { streak = 0; nerves += 10; bad(); shake(f); fx(st, r, "stress!", "#FF5A4A"); }
      });
      f.append(b);
      slots[i] = {b, q: kind === "quiet" || kind === "gold", life: (kind === "gold" ? 1.6 : 2.2) + 1.2 * time / g.seconds};
    };
    st.querySelector(".full").onclick = () => {
      slots.forEach((s, i) => { if (s) { if (s.q) missed++; clear(i); } });
      outs++; streak = 0; nerves = Math.max(0, nerves - 40); wait = .7; beep(220, 160);
      say.textContent = "You tune out. Calmer, but whatever was there is gone.";
    };
    const showPhase = p => {
      const [, name, c1, c2] = g.phases[p];
      ph.textContent = name;
      f.style.background = `linear-gradient(${c1},${c2})`;
      if (p) { say.textContent = `${name.split("·")[1].trim()}. The city gets louder.`; beep(180, 200, "square"); }
    };
    showPhase(0);
    loop(f, dt => {
      time -= dt; wait -= dt;
      const p = g.phases.filter(x => g.seconds - time >= x[0]).length - 1;
      if (p !== phase && p >= 0) { phase = p; showPhase(p); }
      if (wait <= 0) { spawn(); wait = .45 + .55 * Math.max(0, time) / g.seconds; }
      slots.forEach((s, i) => { if (s && (s.life -= dt) <= 0) { if (s.q) missed++; clear(i); } });
      nerves = Math.max(0, nerves + dt * (slots.filter(Boolean).length - 1));
      bar.style.width = Math.min(100, nerves) + "%";
      bar.classList.toggle("hot", nerves > 70);
      set(st, "Time", Math.max(0, Math.ceil(time))); set(st, "Score", score); set(st, "Streak", streak);
      if (nerves < 100 && time > 0) return;
      const burst = nerves >= 100, groups = {};
      seen.forEach(([t, k]) => (groups[k] = groups[k] || []).push(t));
      const notes = Object.keys(groups).map(k => `<p><strong>${g.tags[k]} · ${groups[k].length}</strong><br>${[...new Set(groups[k])].slice(-2).map(x => `‘${x}’`).join(" ")}</p>`).join("");
      end(st, n, {score, extra:`<div class="notebook"><p class="nbh">📓 Your notebook</p>${notes || "<p>Empty. The city got to you first.</p>"}</div>`,
        title: burst ? "Overloaded" : seen.length >= 18 ? "You kept your eyes open" : "You got through the day",
        text: `You noticed ${seen.length} quiet moments, missed ${missed}, tuned out ${outs} ${outs === 1 ? "time" : "times"} and fell for ${fooled} ${fooled === 1 ? "advert" : "adverts"} posing as everyday life. ${burst ? "You let in too much. " : ""}Tuning out protects you, and it costs you. The city also sells ‘authentic’ moments back to us, so noticing needs a critical eye.`});
    });
  },

  /* Week 2 */
  wander(st, g, n){
    const W = 7, goal = W - 1, start = W * (W - 1), [who, mins, slow, line, walls] = one(g.walkers), find = deal(g.finds), meet = deal(g.meets);
    const edge = i => near(start, W).includes(i) || near(goal, W).includes(i);
    const spots = mix([...Array(W * W).keys()].filter(i => i !== goal && i !== start)), kind = {}, found = [], met = [];
    spots.slice(0, 9).forEach(i => kind[i] = "find");
    spots.slice(9, 15).forEach(i => kind[i] = "meet");
    spots.slice(15, 23).forEach(i => kind[i] = "crowd");
    const blocked = spots.slice(23).filter(i => !edge(i)).slice(0, walls);
    blocked.forEach(i => kind[i] = "wall");
    const dist = () => {
      const d = {[start]:0}, q = [start];
      while (q.length) { const a = q.shift(); near(a, W).forEach(z => { if (!(z in d) && kind[z] !== "wall") { d[z] = d[a] + 1; q.push(z); } }); }
      return d[goal];
    };
    while (dist() === undefined && blocked.length) delete kind[blocked.pop()];
    const shortest = dist(), seen = new Set(), been = new Set([start]), icon = {find:"✨", meet:"💬", crowd:"👥", wall:"🚫"};
    let at = start, left = mins, over = false, steps = 0;
    st.innerHTML = `${hud(["Minutes left", mins], ["Found", 0], ["Met", 0])}${tiles(W, W * W, "i", "calm")}<p class="say" aria-live="polite">You are <strong>${who}</strong>. ${line}</p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say");
    const draw = () => {
      cells.forEach((c, i) => {
        if (Math.abs(i % W - at % W) + Math.abs(Math.floor(i / W) - Math.floor(at / W)) <= 2) seen.add(i);
        const vis = seen.has(i);
        c.textContent = i === at ? "🚶" : i === goal ? "🚩" : !vis ? "" : icon[kind[i]] || (been.has(i) ? "·" : "");
        c.style.background = i === at ? "#F7B24A" : vis && kind[i] === "wall" ? "#5B3A2E" : been.has(i) ? "#7FB2D9" : vis ? "#2F6490" : "";
        c.classList.toggle("fog", !vis && i !== goal);
      });
      set(st, "Minutes left", Math.max(0, left)); set(st, "Found", found.length); set(st, "Met", met.length);
    };
    const finish = () => {
      const ok = at === goal && left >= 0, k = found.length, m = met.length, raw = k * 10 + m * 5;
      const mini = `<div class="minimap" style="grid-template-columns:repeat(${W},1fr)">${cells.map((c, i) => `<i style="background:${i === goal ? "#E0312F" : been.has(i) ? "#F7B24A" : kind[i] === "wall" ? "#5B3A2E" : "#1D4263"}"></i>`).join("")}</div>
        <p class="small" style="text-align:center;margin-bottom:12px">Your route took ${steps} steps. The planner’s shortest route takes ${shortest}.</p>`;
      end(st, n, {score: ok ? raw : Math.round(raw / 2), extra: mini,
        title: !ok ? "You ran out of time" : k >= 5 ? "You are a flâneur" : k <= 2 ? "You are a commuter" : "You are a bit of both",
        text: `As ${who}, you found ${k ? found.slice(-3).join(", ") + (k > 3 ? ` and ${k - 3} more` : "") : "nothing at all"}, and had ${m} brief ${m === 1 ? "encounter" : "encounters"} with strangers. ${walls ? "Part of the city was closed to you, and not by your choice. " : ""}The flâneur strolls and watches, but strolling takes time, and the freedom to wander has never been shared equally. Play again and you may be someone else.`});
    };
    const go = i => {
      if (over || !near(at, W).includes(i)) return;
      if (kind[i] === "wall") { say.textContent = "That area is closed to you. Not every walker meets this wall."; beep(120, 140, "square"); shake(b); seen.add(i); draw(); return; }
      at = i; been.add(i); steps++;
      left -= kind[i] === "crowd" ? slow : 1;
      if (kind[i] === "find") { const x = find(); found.push(x); say.textContent = `You find ${x}.`; delete kind[i]; good(); fx(st, rect(cells[i]), "+10", "#FFD23F"); }
      else if (kind[i] === "meet") { const x = meet(); met.push(x); say.textContent = `A brief encounter: ${x}.`; delete kind[i]; good(); fx(st, rect(cells[i]), "+5", "#9EE6FF"); }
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
    const W = 4, L = g.levels, c = Array(W * W).fill(0), ev = g.events.slice();
    let fresh = new Set(), score = 0, top = 1, over = false, p = null, moves = 0;
    const yearNow = () => Math.min(2025, 1965 + Math.floor(moves * .6));
    st.innerHTML = `${hud(["Year", 1965], ["Score", 0], ["Biggest", L[0][1]])}${tiles(W, W * W, "i", "m")}
      <div class="mixbar" aria-hidden="true">${["#F7B24A","#E58FBF","#5FB6E5","#7CCB92"].map(x => `<span style="background:${x}"></span>`).join("")}</div>
      <p class="mixkey"><i style="background:#F7B24A"></i>Making<i style="background:#E58FBF"></i>Selling<i style="background:#5FB6E5"></i>Managing<i style="background:#7CCB92"></i>Showing</p>
      <p class="say" aria-live="polite">1965. Workshops hum in every back lane. Swipe, or use the arrow keys.</p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say"), bars = [...st.querySelectorAll(".mixbar span")];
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
        x.classList.remove("popin");
        if (fresh.has(i)) { void x.offsetWidth; x.classList.add("popin"); }
      });
      const full = c.filter(Boolean), share = [[1,3],[4,4],[5,6],[7,8]].map(([a, z]) => full.filter(v => v >= a && v <= z).length);
      bars.forEach((s, k) => s.style.width = (full.length ? 100 * share[k] / full.length : 0) + "%");
      set(st, "Year", yearNow()); set(st, "Score", score); set(st, "Biggest", L[top - 1][1]);
    };
    const news = () => {
      while (ev.length && yearNow() >= ev[0][0]) {
        const [y, head, text, act] = ev.shift(), pickAt = test => mix([...c.keys()].filter(i => test(c[i])));
        let note = "";
        if (act === "leave") { const k = pickAt(v => v === 1).slice(0, 2); k.forEach(i => c[i] = 0); if (!k.length) note = " There were no workshops left to go."; }
        else if (act === "crash") { const k = pickAt(v => v === 4 || v === 5)[0]; if (k !== undefined) { c[k]--; fresh.add(k); } else note = " You had nothing big enough to lose."; }
        else if (act === "tour") { const k = c.filter(v => v === 4).length; score += k * 64; note = ` You had ${k} ${k === 1 ? "mall" : "malls"}.`; }
        else if (act === "fin") { const k = pickAt(v => v === 6)[0]; if (k !== undefined) { c[k] = 5; fresh.add(k); } else note = " You had no finance centre to lose."; }
        say.innerHTML = `<strong>${y} · ${head}.</strong> ${text}${note}`;
        b.classList.remove("flashb"); void b.offsetWidth; b.classList.add("flashb");
        beep(240, 260, "square");
      }
    };
    const stuck = () => c.every((v, i) => v && near(i, W).every(j => c[j] !== v));
    const finish = () => {
      const small = c.filter(v => v >= 1 && v <= 3).length;
      end(st, n, {score, stars: top >= 8 ? 3 : top === 7 ? 2 : top >= 5 ? 1 : 0,
        title: top >= 8 ? "You built a global city" : `You stopped at: ${L[top - 1][1].toLowerCase()}`,
        text: `Your city reached ${yearNow()}. ${small} ${small === 1 ? "workshop or factory was" : "workshops and factories were"} still on the board at the end, squeezed into the gaps. The shift from making things to selling, managing and showing things is never complete, and events far away keep reshaping it. Many cities are modern and postmodern at once.`});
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
      moves++;
      top = Math.max(top, made);
      if (made) beep(280 + made * 80);
      if (top > before) say.textContent = L[top - 1][3];
      if (top < 8) spawn();
      news();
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
    const W = 6, gates = [0, 5, 30, 35], c = Array(W * W).fill(null), U = g.uses, PIC = 4;
    gates.forEach(i => c[i] = "x");
    const pick = () => Math.random() < .17 ? 3 : Math.floor(Math.random() * 3);
    const used = i => typeof c[i] === "number";
    const safe = i => used(i) && near(i, W).filter(j => used(j) && c[j] !== c[i]).length > 1;
    const targets = () => [...c.keys()].filter(i => c[i] !== "x" && !safe(i) && near(i, W).some(j => c[j] === "x"));
    let now = pick(), then = pick(), round = 0, over = false, sundays = 0, moved = 0;
    const sunday = () => (round + 1) % 6 === 0;
    st.innerHTML = `${hud(["Place", ""], ["Next", ""], ["Sunday", ""], ["Kept", 0])}${tiles(W, W * W, "button", "plaza calm")}<p class="say" aria-live="polite">Start anywhere. Mix different uses, so they protect each other.</p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say");
    const draw = () => {
      cells.forEach((x, i) => {
        const v = c[i], s = safe(i);
        x.textContent = v === "x" ? "🚧" : v === null ? "" : U[v][0];
        x.style.background = v === "x" || v === null ? "" : U[v][2];
        x.classList.toggle("fence", v === "x");
        x.classList.toggle("safe", s);
        x.setAttribute("aria-label", `Row ${Math.floor(i / W) + 1}, column ${i % W + 1}: ${v === "x" ? "fence" : v === null ? "empty" : U[v][1] + (s ? ", safe" : "")}`);
      });
      const p = sunday() ? PIC : now, k = 6 - round % 6;
      set(st, "Place", `${U[p][0]} ${U[p][1]}`); set(st, "Next", sunday() ? U[now][0] : U[then][0]);
      set(st, "Sunday", k === 1 ? "now" : `in ${k}`); set(st, "Kept", c.filter((v, i) => used(i)).length);
    };
    b.onclick = e => {
      const i = cellAt(cells, e);
      if (over || i < 0 || c[i] !== null) return;
      const isSun = sunday();
      let text = "", sealed = false, lost = 0;
      c[i] = isSun ? PIC : now; round++;
      if (c[i] === 3) {
        const f = near(i, W).filter(j => c[j] === "x" && !gates.includes(j));
        if (f.length) { c[one(f)] = null; text = "The rally pulled a fence down. "; great(); }
      }
      if (isSun) {
        sundays++;
        near(i, W).forEach(j => { if (c[j] === null && Math.random() < .5) c[j] = PIC; });
        text += "Sunday. Domestic workers spread out mats for picnics, card games and haircuts. The fences rest for the day.";
        great(); fx(st, rect(cells[i]), "Sunday!", "#FFD23F");
      } else {
        now = then; then = pick();
        const steps = round % 3 ? 1 : 2;
        for (let k = 0; k < steps; k++) {
          const t = targets();
          if (!t.length) { sealed = true; break; }
          const j = one(t);
          if (used(j)) lost++;
          c[j] = "x";
        }
        if (!sealed && round % 5 === 0) {
          const lone = [...c.keys()].filter(j => used(j) && !safe(j));
          if (lone.length) { c[one(lone)] = null; moved++; text += "A security guard moved on a use that stood alone. "; }
        }
        if (lost) { bad(); shake(b); } else good();
        text += sealed ? "The fences have nowhere left to go." : lost ? "A fence took a space that stood alone." : steps === 2 ? "The fences took two squares." : "The fences took one square.";
      }
      say.textContent = text;
      draw();
      if (!sealed && c.includes(null)) return;
      over = true;
      later(b, 1200, () => {
        const score = c.filter(v => v !== "x").length;
        end(st, n, {score,
          title: sealed ? "You shut the fences out" : score >= 14 ? "The square is still public" : "Mostly fenced off",
          text: `You held ${sundays} ${sundays === 1 ? "Sunday" : "Sundays"}, and guards moved on ${moved} lone ${moved === 1 ? "use" : "uses"}. No single use could hold the square. Benches, stalls, dancers, rallies and picnics lasted when they stood next to each other. A commons stays open because different people keep using it and defend it together.`});
      });
    };
    draw();
  },

  /* Week 6 */
  stack(st, g, n){
    const W = 360, H = 440, fh = 28, K = g.kinds, bag = deal([0, 0, 0, 0, 1, 1, 2, 2, 3, 4, 5, 6]);
    st.innerHTML = `${hud(["Floors", 0], ["Perfect", 0], ["Links", 0])}<canvas class="board" role="img" aria-label="A tower. Press space to drop the next floor."></canvas><p class="say" aria-live="polite"></p>`;
    const cv = st.querySelector("canvas"), c = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), say = st.querySelector(".say");
    cv.width = W * dpr; cv.height = H * dpr; c.scale(dpr, dpr);
    const t = [{x:80, w:200, k:-1}], bits = [], links = new Set(), back = [], stars = [];
    for (let x = -10; x < W;) { const w = 34 + Math.random() * 40; back.push({x, w, h:110 + Math.random() * 250, s:Math.floor(Math.random() * 999)}); x += w + 6; }
    for (let i = 0; i < 40; i++) stars.push([Math.random() * W, Math.random() * H * .7, Math.random() * 1.4 + .6]);
    let cur = null, cam = 0, perfect = 0, over = false, clock = 0;
    const Y = i => H - 30 - (i + 1) * fh + cam;
    const bridge = i => i >= 5 && (i - 5) % 6 === 0;
    const side = i => ((i - 5) / 6) % 2 ? 1 : -1;
    const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
    const lerp = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
    const pop = (x, y, text, col) => { const r = rect(cv); fx(st, {left: r.left + x / W * r.width, top: r.top + y / H * r.height, width:0, height:0}, text, col); };
    const fresh = msg => {
      const w = t[t.length - 1].w, fromLeft = t.length % 2 === 1, k = bag();
      cur = {x: fromLeft ? 0 : W - w, w, k, dir: fromLeft ? 1 : -1};
      say.textContent = msg || (bridge(t.length) ? "A footbridge reaches this level. A perfect drop links the towers."
        : K[k][2] ? `${K[k][3]} ${K[k][0]}: a shared floor. Line it up exactly and the tower gets wider.` : `${K[k][3]} ${K[k][0]}. Tap to drop.`);
    };
    const finish = () => {
      const up = t.slice(1), shared = up.filter(f => K[f.k][2]).length, homes = up.filter(f => f.k === 0).length;
      end(st, n, {score: up.length,
        title: up.length >= 28 ? "A true vertical city" : up.length >= 10 ? "A typical Hong Kong mix" : "It fell early",
        text: `You stacked ${homes} floors of flats, ${shared} shared floors and ${links.size} footbridge ${links.size === 1 ? "link" : "links"} on one small plot. Every careless drop left less room for everyone above, and only shared floors and links gave space back. In a volumetric city, life happens on podiums, bridges and rooftops, not just at street level.`});
    };
    const drop = () => {
      if (over || !cur) return;
      const p = t[t.length - 1], a = Math.max(cur.x, p.x), z = Math.min(cur.x + cur.w, p.x + p.w), y = Y(t.length), lvl = t.length;
      if (z - a < 8) { over = true; bits.push({x:cur.x, w:cur.w, k:cur.k, y, v:0}); cur = null; bad(); shake(cv); later(cv, 900, finish); return; }
      if (Math.abs(cur.x - p.x) <= 7) {
        let grow = K[cur.k][2] ? Math.max(0, Math.min(20, 220 - p.w)) : 0;
        if (bridge(lvl)) { grow = Math.max(grow, Math.max(0, Math.min(30, 240 - p.w))); links.add(lvl); }
        t.push({x: clamp(p.x - grow / 2, 0, W - p.w - grow), w: p.w + grow, k: cur.k});
        perfect++; great();
        pop(p.x + p.w / 2, y, bridge(lvl) ? "Linked!" : grow ? "Wider!" : "Perfect!", "#FFD23F");
      } else {
        t.push({x:a, w:z - a, k:cur.k});
        bits.push({x: cur.x < p.x ? cur.x : z, w: cur.w - (z - a), k: cur.k, y, v:0});
        good();
        if (bridge(lvl)) pop(W / 2, y, "Missed the link", "#FF8F80");
      }
      set(st, "Floors", t.length - 1); set(st, "Perfect", perfect); set(st, "Links", links.size);
      fresh(g.milestones[t.length - 1]);
    };
    const block = (f, y) => {
      const [name, col, shared, ic] = f.k < 0 ? ["Podium", "#8E949C", 0, "🚶"] : K[f.k];
      c.fillStyle = col; c.fillRect(f.x, y, f.w, fh - 2);
      c.fillStyle = "rgba(0,0,0,.16)"; c.fillRect(f.x, y + fh - 6, f.w, 4);
      c.fillStyle = shared ? "rgba(255,255,255,.45)" : "rgba(16,42,67,.3)";
      for (let wx = f.x + 5; wx < f.x + f.w - 9; wx += 13) c.fillRect(wx, y + 6, 7, 10);
      if (shared) { c.fillStyle = "#2E8F62"; c.fillRect(f.x, y, f.w, 3); }
      const text = `${ic} ${name}`, tw = c.measureText(text).width;
      if (tw + 14 < f.w) {
        c.fillStyle = "rgba(255,255,255,.88)"; c.fillRect(f.x + f.w / 2 - tw / 2 - 6, y + 5, tw + 12, fh - 12);
        c.fillStyle = "#1C1C1E"; c.fillText(text, f.x + f.w / 2, y + fh / 2 - 1);
      }
    };
    cv.onpointerdown = drop;
    arrows(cv, () => {}, drop);
    fresh();
    loop(cv, dt => {
      clock += dt;
      cam += (Math.max(0, t.length - 8) * fh - cam) * Math.min(1, dt * 6);
      if (cur) {
        cur.x += cur.dir * Math.min(300, 115 + 5 * t.length) * dt;
        if (cur.x < 0) { cur.x = 0; cur.dir = 1; }
        if (cur.x > W - cur.w) { cur.x = W - cur.w; cur.dir = -1; }
      }
      const k = clamp(cam / (fh * 26), 0, 1), sky = c.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, lerp("#3E8ED0", "#070D2B", k)); sky.addColorStop(1, lerp("#FFD6A5", "#2C3C78", k));
      c.fillStyle = sky; c.fillRect(0, 0, W, H);
      if (k > .35) { c.fillStyle = `rgba(255,255,255,${Math.min(1, (k - .35) * 1.6)})`; stars.forEach(([x, y, r]) => c.fillRect(x, y, r, r)); }
      const by = H - 30 + cam * .35;
      back.forEach(q => {
        if (by - q.h > H) return;
        c.fillStyle = lerp("#7FA7C4", "#1B2A52", k); c.fillRect(q.x, by - q.h, q.w, q.h);
        c.fillStyle = k > .3 ? "rgba(255,233,168,.8)" : "rgba(255,255,255,.35)";
        for (let wy = Math.max(by - q.h + 8, -10), r = 0; wy < Math.min(by - 6, H); wy += 14, r++)
          for (let wx = q.x + 5, s = 0; wx < q.x + q.w - 7; wx += 10, s++) if ((q.s + r * 7 + s * 13) % 5 < 2) c.fillRect(wx, wy, 4, 6);
      });
      [10, 17, 24, 32, 41].forEach((fl, j) => {
        const y = Y(fl) - 10;
        if (y < -40 || y > H + 30) return;
        const x = (j * 97 + clock * 8) % (W + 120) - 60;
        c.fillStyle = "rgba(255,255,255,.72)";
        [[0, 0, 24], [22, -8, 19], [40, 2, 21]].forEach(([dx, dy, r]) => { c.beginPath(); c.arc(x + dx, y + dy, r, 0, 7); c.fill(); });
      });
      const gy = H - 30 + cam;
      if (gy < H) {
        c.fillStyle = "#3A4A57"; c.fillRect(0, gy, W, 30);
        c.fillStyle = "#F4D35E"; for (let x = (clock * 40) % 30 - 30; x < W; x += 30) c.fillRect(x, gy + 15, 14, 2);
        const tx = (clock * 70) % (W + 60) - 50;
        c.fillStyle = "#D7263D"; c.fillRect(tx, gy + 3, 34, 10);
        c.fillStyle = "#1C1C1E"; c.fillRect(tx + 5, gy + 12, 6, 4); c.fillRect(tx + 23, gy + 12, 6, 4);
      }
      for (let i = 5; i <= t.length; i += 6) {
        const y = Y(i);
        if (y < -fh * 3 || y > H) continue;
        const s = side(i), done = links.has(i), f = t[i];
        c.fillStyle = lerp("#4C6C86", "#22365E", k); c.fillRect(s < 0 ? 0 : W - 26, y - fh, 26, fh * 3);
        const from = s < 0 ? 26 : (done && f ? f.x + f.w : W - 70), to = s < 0 ? (done && f ? f.x : 70) : W - 26;
        c.fillStyle = done ? "#7CCB92" : i === t.length ? (Math.sin(clock * 8) > 0 ? "#FFD23F" : "#C9D3DC") : "#9AA7B3";
        c.fillRect(from, y + 8, to - from, 9);
        c.fillStyle = "rgba(255,255,255,.6)"; c.fillRect(from, y + 5, to - from, 2);
      }
      c.font = "600 12px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      t.forEach((f, i) => { const y = Y(i); if (y < H && y > -fh) block(f, y); });
      bits.forEach(f => { f.v += 900 * dt; f.y += f.v * dt; if (f.y < H) block(f, f.y); });
      if (cur) block(cur, Y(t.length));
    });
  },

  /* Week 7 */
  shoot(st, g, n){
    const W = 230, H = 180, jobs = mix(g.jobs).slice(0, g.pick || g.jobs.length), list = STREET_A.map(t => t.slice()), roll = [];
    let x = 185, y = 90, film = g.film, score = 0, j = 0, t = 0, shown = "", down = false, over = false;
    st.innerHTML = `${hud(["Film", film], ["Score", 0], ["Job", ""])}<p class="brief"></p>
      <svg class="scene cam" viewBox="0 0 600 340" role="group" aria-label="A street with a camera frame. Use the arrow keys to move it and Enter to take a photo.">${street(list, 5)}<path class="dim" fill-rule="evenodd" fill="#000" opacity=".45"/>
      <g class="vf"><rect width="${W}" height="${H}" fill="none" stroke="#fff" stroke-width="5"/><path d="M${W / 3} 0v${H}M${2 * W / 3} 0v${H}M0 ${H / 3}h${W}M0 ${2 * H / 3}h${W}" stroke="#fff" stroke-width="1.5" opacity=".5"/><circle cx="${W - 16}" cy="16" r="6" fill="#E0312F"/></g>
      <rect class="flash" width="600" height="340" fill="#fff" opacity="0" pointer-events="none"/></svg>
      <p class="want"></p><button class="btn main full">📸 Take photo</button><p class="say" aria-live="polite"></p>`;
    const svg = st.querySelector("svg"), dim = svg.querySelector(".dim"), vf = svg.querySelector(".vf"), flash = svg.querySelector(".flash"), want = st.querySelector(".want"), say = st.querySelector(".say");
    const movers = [["tourist", 32], ["trolley", -26], ["child", 58]].map(([k, v]) => ({p:list.find(q => q[0] === k), e:svg.querySelector(`[data-k="${k}"]`), v}));
    const inside = k => {
      const [, tx, ty] = list.find(q => q[0] === k), [w, h] = THINGS[k].size, cx = tx + w / 2, cy = ty + h / 2;
      return cx >= x && cx <= x + W && cy >= y && cy <= y + H;
    };
    const move = (nx, ny) => {
      x = clamp(nx, 0, 600 - W); y = clamp(ny, 0, 340 - H);
      dim.setAttribute("d", `M0 0H600V340H0zM${x} ${y}h${W}v${H}h-${W}z`);
      vf.setAttribute("transform", `translate(${x} ${y})`);
    };
    const brief = () => { t = 0; set(st, "Job", `${j + 1} of ${jobs.length}`); st.querySelector(".brief").innerHTML = `<strong>${jobs[j].who}:</strong> ${jobs[j].text}`; };
    const finish = () => end(st, n, {score,
      extra: `<div class="roll">${roll.map(r => `<figure><svg viewBox="${r.x} ${r.y} ${W} ${H}" role="img" aria-label="Photo for ${r.job.who}">${r.s}</svg><figcaption><strong>${r.job.who}</strong>${r.job.cap}</figcaption></figure>`).join("")}</div>`,
      title: roll.length === jobs.length ? `${jobs.length} clients, one street` : `${roll.length} of ${jobs.length} photos accepted`,
      text: "Every photo is real, and each one tells a different story about the same street. What you leave out is a decision too. Remember that when you frame your photo essay."});
    const shot = () => {
      if (over) return;
      const job = jobs[j], lack = job.must.filter(k => !inside(k)), extra = job.not.filter(inside);
      film--;
      flash.style.transition = "none"; flash.style.opacity = .85; void flash.getBoundingClientRect();
      flash.style.transition = "opacity .45s"; flash.style.opacity = 0;
      if (!lack.length && !extra.length) {
        const pts = 100 + Math.max(0, Math.round(50 - t * 3));
        score += pts; j++; great();
        roll.push({x, y, job, s:street(list, 5)});
        say.textContent = `${job.who}: ‘Perfect.’ +${pts}`;
        const r = rect(svg);
        fx(st, {left: r.left + (x + W / 2) / 600 * r.width, top: r.top + (y + H / 2) / 340 * r.height, width:0, height:0}, "+" + pts, "#FFD23F");
        if (j < jobs.length && film) brief();
      } else {
        bad();
        say.textContent = `${job.who}: ‘${lack.length ? `Where is ${THINGS[lack[0]].name}?` : `Why can I see ${THINGS[extra[0]].name}?`}’`;
      }
      set(st, "Film", film); set(st, "Score", score);
      if (j === jobs.length || !film) { over = true; later(svg, 1000, finish); }
    };
    const at = e => { const r = rect(svg); move((e.clientX - r.left) * 600 / r.width - W / 2, (e.clientY - r.top) * 340 / r.height - H / 2); };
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
    const all = mix(g.changes), journal = [];
    let items = g.start.map(t => t.slice()), lamps = 4, lives = 3, i = 0, hits = 0, notes = 0, score = 0, t0 = 0, open = false, ax = 300, ay = 170;
    const pic = () => street(items, lamps), first = pic();
    const apply = ([k, act, x, y]) => {
      if (act === "lamps") lamps = 2;
      else if (act === "swap") items = items.map(t => t[1] === x && t[2] === y ? [k, x, y] : t);
      else if (act === "remove") items = items.filter(t => !(t[0] === k && t[1] === x && t[2] === y));
      else if (k === "crane") items.unshift([k, x, y]);
      else items.push([k, x, y]);
    };
    st.innerHTML = `${hud(["Round", ""], ["Score", 0], ["Mistakes left", 3])}<div class="gauge"><b></b></div><svg class="scene" viewBox="0 0 600 340" role="group" aria-label="A street. Use the arrow keys to move the marker and Enter to choose."></svg><p class="say" aria-live="polite"></p><div class="notes"></div>`;
    const svg = st.querySelector("svg"), bar = st.querySelector(".gauge b"), say = st.querySelector(".say"), box = st.querySelector(".notes");
    const finish = () => {
      all.slice(i).forEach(apply);
      const view = (s, text) => `<svg class="scene" viewBox="0 0 600 340" role="img" aria-label="${text}">${s}</svg>`;
      const book = journal.length ? `<div class="notebook" style="margin-top:12px"><p class="nbh">📓 Your field notes</p>${journal.map(x => `<p>${x}</p>`).join("")}</div>` : "<br>";
      end(st, n, {score, extra: `${view(first, "The street before")}${view(pic(), "The street after the changes")}${book}`,
        title: `You caught ${hits} of ${all.length} changes`,
        text: `You picked the useful field note ${notes} ${notes === 1 ? "time" : "times"}. Above are the first street and the last one. No single change looked important, but together they show a street being gentrified. Good field notes record what, where and when without judging, because nobody remembers the cat.`});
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
      const [k, , x, y, text, note] = all[i], [w, h] = THINGS[k].size, pad = 22;
      const ok = px > x - pad && px < x + w + pad && py > y - pad && py < y + h + pad;
      const r = rect(svg), spot = {left: r.left + (x + w / 2) / 600 * r.width, top: r.top + (y + h / 2) / 340 * r.height, width:0, height:0};
      if (ok) { hits++; const pts = 60 + Math.max(0, Math.round(40 - (performance.now() - t0) / 1000 * 8)); score += pts; great(); fx(st, spot, "+" + pts, "#7CF0A8"); }
      else { lives--; bad(); shake(svg); }
      svg.insertAdjacentHTML("beforeend", `<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" rx="12" fill="none" stroke="${ok ? "#0B8A4B" : "#E0312F"}" stroke-width="7"/>`);
      say.innerHTML = `<strong>${ok ? "Yes." : "It was here."}</strong> ${text}`;
      set(st, "Score", score); set(st, "Mistakes left", lives);
      const right = `Visit ${i + 1}, ${g.times[i % g.times.length]}: ${note}`;
      const opts = mix([[right, 1], [one(g.vague), 0], [one(g.judge), 0]]);
      box.innerHTML = `<p class="count">Which field note would you write down?</p>${opts.map(([s, v]) => `<button class="opt" data-ok="${v}">${s}</button>`).join("")}`;
      let picked = false;
      box.onclick = e => {
        const b = e.target.closest("[data-ok]");
        if (!b || picked) return;
        picked = true;
        const well = b.dataset.ok === "1";
        box.querySelectorAll(".opt").forEach(o => { o.disabled = true; if (o.dataset.ok === "1") o.classList.add("good"); else if (o === b) o.classList.add("bad"); });
        if (well) { notes++; score += 30; good(); fx(st, rect(b), "+30", "#0B8A4B"); } else beep(200, 120);
        journal.push(right);
        set(st, "Score", score);
        i++;
        later(svg, well ? 900 : 1800, () => { box.innerHTML = ""; focus(svg); round(); });
      };
      box.querySelector(".opt").focus({preventScroll:true});
    };
    svg.onpointerdown = e => { const r = rect(svg); choose((e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 340 / r.height); };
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
    const W = 3, B = mix(g.people).map(([icon, who, quote]) => ({icon, who, quote, s:"old", rent:0, wear:0, frozen:false})), gone = [], voices = [];
    let year = 1, acts = 2, money = 6, homes = 0, sel = -1, over = false, joinCost = 4;
    st.innerHTML = `${hud(["Year", ""], ["Money", ""], ["Homes", ""], ["Neighbours", ""])}${tiles(W, 9, "button", "big calm")}<p class="say" aria-live="polite">Choose a block. You can act on two blocks each year.</p><div class="acts"></div>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say"), panel = st.querySelector(".acts");
    const stay = () => B.filter(x => x.s === "old" || x.s === "kept").length;
    const rise = j => { if (B[j].s === "old" && !B[j].frozen) B[j].rent++; };
    const leave = x => { gone.push(x.who); voices.push(`${x.icon} <strong>${x.who}:</strong> ‘${x.quote}’`); };
    const dots = (k, max) => "●".repeat(Math.min(k, max)) + "○".repeat(Math.max(0, max - k));
    const look = {new:["🏢","New flats","#AFC3D6"], chain:["🏬","Chain store","#C9C2D8"], shut:["⛔","Closed, unsafe","#B9B4AE"]};
    const draw = () => {
      cells.forEach((c, i) => {
        const x = B[i], l = look[x.s];
        c.innerHTML = l ? `${l[0]}<small>${l[1]}</small>` : x.s === "kept" ? `${x.icon}🏠<small>${x.who}</small><small>Here to stay</small>`
          : `${x.icon}<small>${x.who}</small><small>${x.frozen ? "🏛️ Graded" : `Rent ${dots(x.rent, 2)}`}</small><small>Cracks ${dots(x.wear, 3)}</small>`;
        c.style.background = l ? l[2] : x.s === "kept" ? "#9BDCAE" : x.rent >= 2 || x.wear >= 2 ? "#FFB27A" : "#F7DE9A";
        c.classList.toggle("sel", i === sel);
      });
      set(st, "Year", `${Math.min(year, g.years)} of ${g.years}`); set(st, "Money", `$${money}`); set(st, "Homes", `${homes}/${g.homes}`); set(st, "Neighbours", `${stay()}/9`);
      const x = B[sel], o = (a, name, text, cost = 0) => `<button class="opt" data-a="${a}" ${money < cost ? "disabled style='opacity:.45'" : ""}>${name}<small>${text}</small></button>`;
      panel.innerHTML = over ? "" : (!x ? "" : x.s !== "old" ? "<p>This block is finished.</p>"
        : o("sell", "Sell to a developer", "+$4, +40 homes. The neighbours leave, and rents rise next door.")
          + o("fix", "Repair it", "−$2. Rent marks and cracks go back to zero.", 2)
          + o("join", "Rebuild it with the residents", `−$${joinCost}, +30 homes. They stay for good.`, joinCost))
        + `<button class="opt" data-a="skip">End the year now</button>`;
    };
    const finish = () => {
      const k = stay(), okHomes = homes >= g.homes, okPeople = k >= g.keep;
      end(st, n, {score: homes + k * 20, stars: okHomes && okPeople ? 3 : okHomes || okPeople ? 1 : 0,
        extra: voices.length ? `<div class="notebook"><p class="nbh">🗣️ Voices from the street</p>${voices.map(v => `<p>${v}</p>`).join("")}</div>` : "",
        title: okHomes && okPeople ? "New homes, same neighbours" : okHomes ? "The neighbours paid the price" : okPeople ? "The people waiting for homes paid" : "Everyone paid the price",
        text: `You built ${homes} homes and kept ${k} of 9 neighbours. ${gone.length ? `Gone: ${gone.join(", ").toLowerCase()}.` : "Nobody had to leave."} Some left without any decision from you, because rent spread from the block next door. That is how displacement often works.`});
    };
    const endYear = () => {
      const news = [], out = [];
      B.forEach((x, i) => { if (x.s === "old" && x.rent >= 2) { x.s = "chain"; leave(x); out.push(i); news.push(`${x.icon} ${x.who}: pushed out by the rent.`); } });
      out.forEach(i => near(i, W).forEach(rise));
      B.forEach(x => { if (x.s === "old" && Math.random() < .35 && ++x.wear >= 3) { x.s = "shut"; leave(x); news.push(`${x.icon} ${x.who}: closed, the building is unsafe.`); } });
      if (news.length) { bad(); shake(b); } else good();
      let html = `<strong>End of year ${year}.</strong> ${news.length ? news.join(" ") : "Nobody had to leave this year."}`;
      year++; acts = 2; sel = -1; joinCost = 4;
      if (year > g.years) { over = true; say.innerHTML = html; draw(); later(b, 1800, finish); return; }
      const [head, text, act] = one(g.events);
      if (act === "storm") mix(B.filter(x => x.s === "old")).slice(0, 2).forEach(x => x.wear = Math.min(2, x.wear + 1));
      else if (act === "grade") { const x = one(B.filter(x => x.s === "old" && !x.frozen) || []); if (x) { x.frozen = true; x.rent = 0; } }
      else if (act === "cash") money += 2;
      else if (act === "boom") B.forEach((x, i) => { if (x.s === "new") near(i, W).forEach(rise); });
      else if (act === "meet") joinCost = 3;
      say.innerHTML = `${html}<br><strong>Year ${year}: ${head}.</strong> ${text}`;
      draw();
    };
    b.onclick = e => { const i = cellAt(cells, e); if (over || i < 0) return; sel = i; draw(); };
    panel.onclick = e => {
      const a = e.target.closest("[data-a]");
      if (!a || a.disabled || over) return;
      const act = a.dataset.a, x = B[sel];
      if (act === "skip") return endYear();
      if (act === "sell") {
        leave(x);
        x.s = "new"; money += 4; homes += 40;
        near(sel, W).forEach(rise);
        say.textContent = `Sold. ${x.who} leaves. The neighbouring blocks feel it first.`;
        fx(st, rect(cells[sel]), "+40 homes", "#5FB6E5");
      } else if (act === "fix") { x.rent = 0; x.wear = 0; money -= 2; say.textContent = `${x.who}: repaired, and the rent is settled for now.`; }
      else { x.s = "kept"; money -= joinCost; homes += 30; say.textContent = `${x.who}: staying for good.`; fx(st, rect(cells[sel]), "+30 homes", "#7CCB92"); }
      good(); sel = -1; acts--;
      if (acts) { say.textContent += " One more action this year."; draw(); } else endYear();
    };
    draw();
  },

  /* Week 10 */
  stall(st, g, n){
    const W = 7, H = 6, N = W * H, wall = Array(N).fill(0), warn = Array(N).fill(0), cust = Array(N).fill(0), who = Array(N).fill(0), tally = {}, C = g.customers;
    const HOARD = "repeating-linear-gradient(45deg,#5B3A2E 0 6px,#7A5440 6px 12px)";
    let at = 17, to = -1, step = 0, t = 0, lives = 3, score = 0, served = 0, wait = 1.5, call = .5, said = 0, flyover = false, over = false;
    st.innerHTML = `${hud(["Year", 1998], ["Score", 0], ["Stalls", "🍢🍢🍢"])}<div class="gauge" role="img" aria-label="Time until the mall opens"><b></b></div>${tiles(W, N)}<p class="say" aria-live="polite"></p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say"), bar = st.querySelector(".gauge b");
    const bottom = i => i >= W * (H - 1);
    const kindFor = (i, year) => {
      if (flyover && bottom(i) && Math.random() < .6) return 3;
      const office = year < 2011 ? .08 : .55, older = Math.max(.08, .4 - (year - 1998) * .014), r = Math.random();
      return r < office ? 2 : r < office + older ? 1 : 0;
    };
    const serve = () => {
      if (cust[at] <= 0) return;
      const ty = C[who[at]], pts = ty[2] * (flyover && bottom(at) ? 2 : 1);
      cust[at] = 0; served++; tally[who[at]] = (tally[who[at]] || 0) + 1; score += pts; good();
      fx(st, rect(cells[at]), "+" + pts, "#FFD23F");
    };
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
      const s = i === at ? "🍢" : wall[i] > 0 ? "🚧" : cust[i] > 0 ? C[who[i]][0] : "";
      const bg = warn[i] > 0 ? (warn[i] % .4 < .2 ? "#E8742A" : "#C25A1C") : wall[i] > 0 ? HOARD : i === at ? "#F7B24A" : flyover && bottom(i) ? "#2E8F62" : "#1D4263";
      if (c.textContent !== s) c.textContent = s;
      if (c.dataset.bg !== bg) { c.dataset.bg = bg; c.style.background = bg; }
    });
    const finish = year => {
      const won = lives > 0;
      if (won) score += lives * 20;
      const mixLine = Object.keys(tally).sort((a, z) => tally[z] - tally[a]).map(k => `${tally[k]} ${C[k][1]} ${C[k][0]}`).join(", ");
      end(st, n, {score, title: won ? "Still trading in 2021" : `Your last stall closed in ${year}`,
        text: `You served ${served} customers${mixLine ? `: ${mixLine}` : ""}. Look at who your customers became. ${won ? "Now the Yue Man Square mall has opened, and you have to find a new corner." : "The Yue Man Square mall opened in 2021."} From announcement to mall took 23 years, and people lived and worked inside that wait. The flyover space shows how a leftover corner can become a commons, at least for a while.`});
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
          if (i === at) { lives--; bad(); shake(b); say.textContent = "A hoarding came down on your stall."; }
          else { wall[i] = 6 + 6 * t / g.seconds; cust[i] = 0; }
        }
      }
      /* New customers */
      call -= dt;
      if (call <= 0) {
        const free = [...cust.keys()].filter(i => i !== at && wall[i] <= 0 && warn[i] <= 0 && cust[i] <= 0);
        if (cust.filter(v => v > 0).length < 3 && free.length) { const i = one(free); cust[i] = 6; who[i] = kindFor(i, year); }
        call = .7;
      }
      /* Walking */
      step -= dt;
      if (to >= 0 && step <= 0) {
        const z = nextStep(to);
        if (z < 0) to = -1; else { at = z; step = .12; serve(); }
      }
      bar.style.width = Math.min(100, 100 * t / g.seconds) + "%";
      set(st, "Year", year); set(st, "Score", score); set(st, "Stalls", "🍢".repeat(Math.max(0, lives)) || "none");
      draw();
      if (!lives || t >= g.seconds) { over = true; later(b, 700, () => finish(year)); }
    });
  },

  /* Week 11 */
  retell(st, g, n){
    const H = 400, CARD = 96, pool = mix(g.memories), up = [], lost = [], archive = [];
    let t = 0, due = 0, points = 0, tapes = g.tapes, rec = false;
    st.innerHTML = `${hud(["Time", g.seconds], ["Remembered", 0], ["Score", 0])}<div class="board field mem"><div class="backdrop">${cityline(400, 200, 11)}</div></div>
      <div class="two"><button class="btn" data-rec>📼 Record (${tapes} left)</button><span class="small" style="align-self:center">A recording keeps a memory exactly as it is now.</span></div>
      <div class="shelf" aria-live="polite"></div>`;
    const f = st.querySelector(".field"), recBtn = st.querySelector("[data-rec]"), shelf = st.querySelector(".shelf");
    const words = m => m.v[Math.min(m.v.length - 1, Math.floor(m.told / 2))];
    const record = m => {
      const r = rect(m.b), w = words(m), orig = w === m.v[0];
      m.gone = true; tapes--; rec = false; f.classList.remove("recmode");
      up.splice(up.indexOf(m), 1); m.b.remove();
      archive.push({icon:m.icon, w, orig});
      points += orig ? 40 : 15;
      fx(st, r, orig ? "+40 original" : "+15", "#FFD23F"); great();
      recBtn.textContent = tapes ? `📼 Record (${tapes} left)` : "📼 No tapes left";
      recBtn.classList.remove("main"); recBtn.disabled = !tapes;
      shelf.innerHTML = archive.map(a => `<span>${a.icon} ${a.w}</span>`).join("");
    };
    recBtn.onclick = () => {
      if (!tapes) return;
      rec = !rec;
      recBtn.classList.toggle("main", rec);
      f.classList.toggle("recmode", rec);
      recBtn.textContent = rec ? "📼 Tap a memory to record" : `📼 Record (${tapes} left)`;
    };
    const launch = () => {
      const [icon, ...v] = pool.pop(), b = document.createElement("button");
      const lane = [0, 1, 2].sort((p, q) => up.filter(m => m.lane === p).length - up.filter(m => m.lane === q).length)[0];
      const m = {icon, v, b, lane, y:0, vy:0, told:0, gone:false};
      b.className = "memo"; b.innerHTML = `<span class="mi">${icon}</span><span class="mt">${v[0]}</span>`; b.style.left = (1.5 + lane * 33) + "%";
      const mt = b.querySelector(".mt");
      press(b, () => {
        if (m.gone) return;
        if (rec && tapes) return record(m);
        m.told++; m.vy = -125; mt.textContent = words(m); beep(380 + m.told * 25);
      });
      f.append(b); up.push(m);
    };
    launch();
    loop(f, dt => {
      t += dt;
      if (t >= due && pool.length) { launch(); due += 5.5; }
      const pull = 24 + 44 * t / g.seconds;
      up.slice().forEach(m => {
        m.vy += pull * dt; m.y += m.vy * dt;
        if (m.y < 0) { m.y = 0; m.vy = 0; }
        m.b.style.transform = `translateY(${m.y.toFixed(1)}px)`;
        m.b.style.zIndex = Math.round(m.y);
        m.b.classList.toggle("low", m.y > H * .52);
        if (m.y > H - CARD) { m.gone = true; m.b.remove(); up.splice(up.indexOf(m), 1); lost.push(m); bad(); shake(f); }
      });
      points += up.length * dt * 2;
      set(st, "Time", Math.max(0, Math.ceil(g.seconds - t))); set(st, "Remembered", up.length + archive.length); set(st, "Score", Math.round(points));
      const allGone = !up.length && !pool.length;
      if (t < g.seconds && !allGone) return;
      const total = up.length + lost.length + archive.length, changed = up.filter(m => words(m) !== m.v[0]);
      end(st, n, {score: Math.round(points) + up.length * 25,
        extra: `<div class="notebook"><p class="nbh">📼 Your archive</p>${archive.map(a => `<p>${a.icon} ‘${a.w}’ ${a.orig ? "(the original)" : "(already retold)"}</p>`).join("") || "<p>You recorded nothing. Everything lived only in retelling.</p>"}</div>`,
        title: `You kept ${up.length + archive.length} of ${total} memories`,
        text: `${changed.slice(0, 3).map(m => `‘${m.v[0]}’ became ‘${words(m)}’.`).join(" ")} ${lost.length ? `Forgotten: ${lost.slice(0, 3).map(m => `‘${m.v[0]}’`).join(", ")}.` : "Nothing was forgotten."} A memory survives because people retell it, and retelling changes it. Recording fixes one version, which protects it, and also decides which version becomes official.`});
    });
  },

  /* Week 12 */
  fund(st, g, n){
    const list = mix(g.bids), mood = Array(list.length).fill("🙂");
    let i = 0, left = g.budget, right = 0, wrong = 0;
    const show = () => {
      if (i === list.length || wrong === 3) {
        return end(st, n, {score: right * 100 + (wrong < 3 ? left * 10 : 0),
          extra: `<p class="faces" role="img" aria-label="How the neighbourhood feels">${mood.join("")}</p>`,
          title: wrong === 3 ? "You have been replaced" : right === list.length ? "Nobody fooled you" : "The fund is spent",
          text: `You judged ${right} of ${i} bids well. The useful question was often not who paid, or how good it looked, but who got to decide.`});
      }
      const [name, pitch, facts, ok, after, icon] = list[i];
      st.innerHTML = `${hud(["Bid", `${i + 1} of ${list.length}`], ["Questions left", left], ["Mistakes", `${wrong} of 3`])}
        <p class="faces" role="img" aria-label="How the neighbourhood feels">${mood.join("")}</p>
        <div class="bid"><div class="bidtop"><span class="bidicon">${icon}</span><p class="askq">${name}</p></div><p class="pitch">“${pitch}”</p><div class="facts"></div></div>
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
        if (well) { right++; great(); } else { wrong++; bad(); shake(st.querySelector(".bid")); }
        mood[i] = well ? (yes ? "😀" : "😌") : (yes ? "😟" : "😞");
        st.querySelector(".faces").textContent = mood.join("");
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
    const names = g.thinkers.map(t => t[0]), LIMIT = 125, review = [];
    const clues = mix(g.thinkers.flatMap(([who, list]) => list.map(text => ({who, text})))).slice(0, g.rounds);
    const miss = q => { if (!review.includes(q)) review.push(q); };
    let i = 0, y = 0, speed = 0, towers = 4, score = 0, streak = 0, hits = 0, busy = true;
    st.innerHTML = `${hud(["Score", 0], ["Streak", 0], ["Clue", ""])}<div class="board field low"><p class="drop"></p><div class="city">${[[64,"#5FB6E5"],[92,"#F2836B"],[54,"#7CCB92"],[80,"#8F9CF0"]].map(([h, c]) => `<i style="height:${h}px;--tc:${c}"></i>`).join("")}</div></div><div class="two"></div><p class="say" aria-live="polite"></p>`;
    const f = st.querySelector(".field"), drop = st.querySelector(".drop"), city = st.querySelector(".city"), two = st.querySelector(".two"), say = st.querySelector(".say");
    const next = () => {
      if (i === clues.length || !towers) {
        return end(st, n, {score,
          extra: review.length ? `<div class="notebook"><p class="nbh">🔁 Review these</p>${review.map(r => `<p>‘${r.text}’ → <strong>${r.who}</strong></p>`).join("")}</div>` : "",
          title: towers === 4 ? "Not a brick out of place" : towers ? "The skyline still stands" : "The skyline is gone",
          text: `You matched ${hits} of ${clues.length} clues and saved ${towers} of 4 towers. These ten thinkers are tools for your presentation and essays. Pick the one who helps you see something new.`});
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
        const pts = 10 + Math.round(10 * (1 - y / LIMIT)) + Math.min(streak, 5) * 2;
        score += pts;
        b.classList.add("good"); drop.classList.add("hit"); say.textContent = ""; good();
        fx(st, rect(b), "+" + pts, "#0B8A4B");
        i++; later(f, 380, next);
      } else { b.disabled = true; b.classList.add("bad"); streak = 0; speed *= 1.8; bad(); miss(clues[i]); }
      set(st, "Score", score); set(st, "Streak", streak);
    };
    next();
    loop(f, dt => {
      if (busy) return;
      y += speed * dt;
      drop.style.transform = `translateY(${Math.min(y, LIMIT).toFixed(1)}px)`;
      if (y < LIMIT) return;
      busy = true; towers--; streak = 0; bad(); shake(f); miss(clues[i]);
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
      if (hit === list.length) confetti(st);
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
  const pic = isGame ? `<span class="pic emo" aria-hidden="true">${g.icon}</span>`
    : '<span class="pic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7"/></svg></span>';
  const start = isGame
    ? `<div class="banner" aria-hidden="true">${cityline(320, 96, n)}<span>${g.icon}</span></div>${g.theory ? `<p class="thinker">Thinker of the week: <strong>${g.theory[0]}</strong></p>` : ""}<p>${g.how}</p><div class="btns"><button class="btn main" data-play="game">Play</button><button class="btn" data-sound>${soundWord()}</button></div>`
    : '<button class="btn main" data-play="quiz">Start quiz</button>';
  return `<section class="play ${kind}" data-n="${n}" style="--c:${color(w)}"><div class="phead">${pic}<div><h3>${title}</h3><p>${desc}</p></div></div>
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
