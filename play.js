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

  2: { type:"wander", title:"The Long Way", unit:"points", stars:[10,20,30],
    desc:"Cross the city before your time runs out. Hurrying is safe. Strolling is where the city happens.",
    how:"<strong>Hold</strong> the street to stroll and look around. <strong>Let go</strong> to hurry. You only notice things while you stroll, and rare things take longer to see. Crowds slow everyone down. Arrive late and you keep half your points. You are someone different each time.",
    /* badge, who, minutes (1 minute = 1 second of play), strolling speed, speed in a crowd, opening line. Hurrying is always 160. */
    walkers:[
      ["💼","an office worker with a relaxed boss",34,52,45,"Nobody is counting your minutes."],
      ["📦","a delivery rider",23,52,40,"A late order costs you money."],
      ["👶","a parent with a pushchair",30,44,22,"Crowds are hard work with a pushchair."],
      ["📷","a tourist",32,52,40,"Everyone expects you to stare."],
      ["🧹","a cleaner after a night shift",26,40,38,"You are tired, and the bus will not wait."]],
    /* icon, what you notice, rarity from 1 to 3 */
    finds:[["🕯️","a shrine behind a drainpipe",3],["🧵","a tailor working under the stairs",2],["🌳","a tree growing out of a wall",3],["🪧","a painted sign for a shop that closed",2],["🎵","music from an upstairs dance class",1],["🐈","a cat asleep on a pile of newspapers",1],["🪨","a stone step worn down in the middle",2],["🐟","a lane that smells of dried fish",1],["☂️","a man repairing one umbrella",2],["🪴","a window with forty plants",1],["📚","a doorway that became a bookshelf",3],["🀄","the click of mahjong tiles from a window",1]],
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

  4: { type:"square", title:"Share the Street", unit:"people", stars:[100,180,260], seconds:75,
    desc:"A street is closed to cars and opened to everyone. Can everyone share it?",
    how:"Tap a group, then tap a free spot. Tapping a spot on its own seats the first group in line. Groups leave if they wait too long. Loud groups by the flats fill the <strong>complaints</strong> bar, and if it fills, the street is closed. A spot left empty too long gets a planter, and it is gone for good.",
    /* icon, name, people, loudness 0–3, seconds they stay, when they come (0 morning, 1 afternoon, 2 evening, 3 Sunday) */
    groups:[
      ["🧘","Tai chi",6,0,9,[0,3]],
      ["♟️","Chess",3,0,10,[0,1]],
      ["🛍️","Shoppers",4,0,6,[1,2,3]],
      ["🍢","Snack cart",5,1,8,[1,2,3]],
      ["⚽","Kids’ football",4,2,7,[1,3]],
      ["🎤","Busker",12,3,8,[2,3]],
      ["💃","Line dancers",10,2,9,[2,3]],
      ["🧺","Sunday picnic",14,1,12,[3]],
      ["✍️","Petition table",3,1,8,[0,1,2]],
      ["🎨","Painter",5,0,9,[1,2]]],
    ask:"Who should decide how a public street is shared: the government, the shops, the residents or the people who use it?" },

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

  9: { type:"renew", title:"Renewal", unit:"points", stars:[30,60,90], years:6,
    desc:"You run the city’s renewal office for six years. Everyone wants something from you.",
    how:"Swipe each card left or right, or tap a choice. Keep all four bars between empty and full. Dots show which bars a choice will move, and big dots mean big changes. If any bar empties or overflows, you lose your job.",
    bars:[["🏠","Homes"],["🤝","Neighbours"],["🏮","Heritage"],["💰","Money"]],
    /* what ends your job: [bar empty, bar full], in the same order as the bars */
    ends:[
      ["Families wait years in subdivided flats. You are replaced.","The district is a wall of identical towers, and nobody recognises it. You are moved on."],
      ["The old residents are all gone. The district is new, and nobody knows anyone.","The residents now run renewal themselves. They thank you and take your desk."],
      ["Every old building is gone. The district has no past left to remember.","Everything is preserved, leaking roofs included. Nothing can change, and nothing gets built."],
      ["The office is broke. The district is handed to a private developer.","Your office is rich and the district is not. Auditors ask why the money sits unspent."]],
    /* icon, who, colour, what they say, [left choice, changes to Homes, Neighbours, Heritage, Money, what happens], [right choice, …] */
    cards:[
      ["🏗️","A developer","#5FB6E5","Sell me the old tong lau block. I’ll build 300 flats and pay you well.",["Not for sale",[-10,5,5,0],"The block stays. The waiting list grows."],["Sell it",[20,-15,-10,15],"The tenants take compensation and scatter across the city."]],
      ["👵","Mrs Leung, a tenant for 40 years","#E58FBF","If you rebuild my street, can I come back to it?",["No promises",[5,-15,0,5],"She is rehoused in a new estate an hour away."],["Yes, a flat nearby",[0,15,0,-15],"Rehousing people nearby is slow and expensive."]],
      ["🏚️","A heritage group","#7CCB92","The Blue House in Wan Chai is almost a century old. Restore it, and let the residents stay.",["Clear it",[10,-10,-20,10],"Another old corner becomes a tower."],["Restore it with them",[-5,15,15,-15],"In real life, this project won a UNESCO heritage award in 2017."]],
      ["💌","Wedding card printers","#F2836B","Our street prints the city’s wedding cards. Here is our own plan to keep the shops.",["Use your own plan",[15,-20,-15,15],"The street becomes a luxury mall, as Lee Tung Street in Wan Chai did."],["Adopt their plan",[-5,15,10,-10],"The printers stay. The design takes longer and costs more."]],
      ["📰","A reporter","#8F9CF0","The housing waiting list just hit a record. What do you say?",["‘We will build faster’",[15,-10,-5,-5],"Bulldozers arrive before the consultation ends."],["‘We will build with residents’",[5,10,0,-10],"Progress is slower, and the papers call you soft."]],
      ["🐟","Wet market stallholders","#F7B24A","The new mall wants a supermarket where our market stands.",["Let the mall decide",[0,-15,-5,15],"The stalls close. Prices on the street go up."],["Keep the market",[0,10,5,-5],"The market stays loud, wet and busy."]],
      ["⛴️","Pier campaigners","#5FB6E5","Queen’s Pier is part of our memory. Don’t remove it for a road.",["Remove it",[5,-10,-20,10],"Campaigners sit on the pier for weeks. It is removed anyway, as it really was in 2007."],["Keep it",[-5,10,15,-10],"The road is redesigned at great cost."]],
      ["🧮","The finance office","#C9C2D8","Your budget is too high. Find some money.",["Cut repair grants",[0,-10,-10,20],"Old buildings start to leak."],["Sell a car park site",[10,-5,0,15],"Another tower goes up."]],
      ["👷","A building surveyor","#F7DE9A","Block 7 has deep cracks. Repair it, or clear it and rebuild?",["Repair it",[0,10,5,-15],"The residents stay, behind new scaffolding."],["Clear and rebuild",[15,-15,-5,0],"Everyone moves out. Three years later, it is new flats."]],
      ["🎨","Young artists","#E58FBF","Give us the empty shops as studios. We’ll bring the street back to life.",["Keep them empty",[0,-5,0,5],"The shutters stay down."],["Hand them over",[0,-5,10,-5],"The street gets busy and photogenic. Then rents start to rise next door."]],
      ["🏨","A hotel group","#AFC3D6","Let us turn the old police station into a boutique hotel.",["Make it public",[0,10,10,-15],"It becomes a library and a community hall."],["Hotel it is",[0,-10,5,15],"The building is saved, but only guests get in."]],
      ["📣","A tenants’ concern group","#F2836B","We want a vote on the planning committee, not just a hearing.",["Hearing only",[0,-10,0,5],"They walk out of the meeting."],["Give them a vote",[-5,15,5,-5],"Decisions take longer, and people trust them more."]],
      ["👨‍👩‍👧‍👦","A family in a subdivided flat","#F7B24A","Six of us share one small room. Build anything, as long as it’s fast.",["Wait for the plan",[-15,-5,0,5],"Another winter in one room."],["Fast-track towers",[20,-10,-10,-10],"The towers rise quickly. The old street goes with them."]],
      ["🏮","The last paper-craft master","#FFB27A","Market rent will close my shop. Nobody else makes these any more.",["Market rent",[0,-10,-10,10],"The shop closes. A phone shop opens."],["Cap her rent",[0,10,10,-10],"The craft survives, for now."]],
      ["🌳","A tree group","#7CCB92","The new road would cut the old banyans growing out of the stone wall.",["Cut them",[5,-5,-10,5],"The road opens. The wall is bare."],["Curve the road",[0,5,10,-10],"The trees stay, and so does the shade."]],
      ["💼","An investor","#8F9CF0","Rezone the old factory district for offices and malls.",["Keep space for workshops",[0,10,5,-10],"Small makers stay on the upper floors."],["Rezone all of it",[0,-10,-5,20],"Workshops close. Rents across the district follow."]],
      ["🏫","A school principal","#AFCDB9","Half my pupils moved away after the last clearance.",["That is progress",[0,-10,0,5],"Two classes close next year."],["Rehouse families nearby",[-5,15,0,-10],"The classrooms stay full."]],
      ["📸","The tourism board","#5FB6E5","Paint the old shutters in bright colours and make the street a photo spot.",["Leave it alone",[0,5,0,-5],"Nothing changes. That was the point."],["Paint it",[0,-5,5,10],"Crowds arrive. The grocer can’t unload deliveries any more."]],
      ["🥁","Festival organisers","#E58FBF","The new estate plan has no space for our temple festival.",["No space",[10,-10,-10,0],"The festival moves to a car park, and fewer people come."],["Keep the festival ground",[-10,10,10,0],"Fewer flats, and a lion dance every spring."]],
      ["🏗️","The developer again","#5FB6E5","I’ll keep the old facade if you let me build higher behind it.",["No deal",[-5,0,5,-5],"The site stays empty for another year."],["Deal",[15,-10,5,10],"A heritage front on a 40-storey tower. Critics call it ‘facadism’."]],
      ["🗳️","A district councillor","#C9C2D8","Elections are coming. Promise something big.",["Promise flats",[10,-5,0,-10],"Voters like it. Residents read the small print."],["Promise a new market",[0,10,5,-10],"The old stallholders get first choice of pitches."]],
      ["☂️","An umbrella repairman","#F7DE9A","My stall is in the way of your new pavement. Where do I go?",["Move him on",[0,-10,-5,5],"The pavement is wide, clean and empty."],["Keep a corner for stalls",[-5,10,5,0],"The corner becomes the busiest spot on the street."]],
      ["🧱","A contractor","#B9B4AE","Costs are up. The project will cost a third more.",["Pay it",[0,0,0,-20],"The project goes on as planned."],["Cut the community hall",[0,-15,0,5],"The flats open. There is nowhere to meet."]],
      ["📋","Your legal team","#AFC3D6","Owners get flat-for-flat. Tenants get cash. Use the standard deal?",["Tenants get flats too",[0,10,0,-15],"It costs more, and fewer people have to leave."],["Standard deal",[10,-10,0,5],"Owners stay. Tenants go."]],
      ["🐈","The hardware shop’s cat","#FFD54F","Meow. (The cat has 20,000 followers, and they want its shop saved.)",["It’s a cat",[0,-5,-5,5],"The internet is very upset."],["Save the shop",[0,5,10,-10],"The cat keeps its window seat."]],
      ["🏦","A bank","#8F9CF0","We’ll pay for a mural yard, if our logo goes on the wall.",["No logo",[0,5,0,-5],"The residents raise the money themselves, slowly."],["Deal",[0,-5,5,10],"A bright wall with a bank’s name on it. Is this artwashing?"]]],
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
      ["Rainbow Stairs","A bright staircase that will be all over social media.",["A neighbourhood committee, chaired by the mall.","A design agency that has not visited yet.","The tea stall at the bottom has been told to leave."],0,"It would look lovely in photos, with the tea stall just out of frame. That is artwashing."],
      ["The Long Table","The plan is a drawing on a napkin. There is no budget sheet.",["Nobody, really. Twelve stallholders talk it over on Mondays.","Anyone who brings a dish.","They eat together once a month."],1,"The paperwork was poor and the project was good. The relationships are the artwork."],
      ["Voices of the Old Street","A moving tribute to a vanishing community.",["A heritage committee.","Actors, reading lines written by the developer’s copywriter.","They were moved out last spring."],0,"The voices were not theirs, and the people were already gone."],
      ["The Bank Wall","A mural yard, paid for entirely by a bank.",["Residents hold every seat on the panel.","Local teenagers and two painters.","Their rents are fixed in writing for five years."],1,"The money came from above. The decisions didn’t."],
      ["The People’s Garden","‘Grassroots, organic and bottom-up’, says the leaflet.",["The residents’ group.","A contractor hired by a property agent, who set up the ‘residents’ group’ last month.","The garden closes when the flats go on sale."],0,"It used all the right words. Asking who makes it exposed it."],
      ["Factory Wall Cinema","Films on a factory wall. The organisers admit it may be noisy.",["The factory owner lends the wall, and has no say.","Workers and tenants, who vote on each film.","Some will complain. They are invited to the planning meetings."],1,"Sharing a space includes arguing about it."],
      ["The Golden Wave","A giant sculpture by a world-famous artist, free for everyone.",["A public vote between three designs, all from the same studio.","The artist’s studio overseas.","The benches will be removed to make room."],0,"It is free to look at, but there is nowhere left to sit."],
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
.pic{flex:none;width:44px;height:44px;border-radius:13px;background:var(--c);display:grid;place-items:center;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
.pic svg{width:24px;height:24px;fill:none;stroke:#1C1C1E;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.stage{margin-top:16px;outline:0}
.stage p+p{margin-top:8px}
.stage>.btn{margin-top:14px}
.stage .btn:disabled{opacity:.45;cursor:default}
.play .btn.main{box-shadow:0 4px 0 rgba(0,0,0,.18)}
.play .btn.main:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(0,0,0,.18)}
.count{font-size:15px;color:var(--ink2)}
.askq{font:600 19px/1.35 var(--round);margin:4px 0 12px}
.opt{display:block;width:100%;padding:13px 16px;margin-top:8px;border-radius:14px;background:var(--fill);font-size:16px;line-height:1.35;font-weight:500;box-shadow:inset 0 -3px 0 rgba(0,0,0,.06)}
.opt small{display:block;font-size:14px;font-weight:400;color:var(--ink2)}
.opt:disabled{cursor:default;color:inherit}
.opt.good{background:#BFE8CC;color:#0B3B1E}
.opt.bad{background:#FFD0CB;color:#5A120B}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.two>*{text-align:center;margin:0!important}
.fb{margin-top:14px}
.res{font:700 25px/1.2 var(--round)}
.stars{font-size:40px;line-height:1.1;color:#F2A900;letter-spacing:4px;text-shadow:0 3px 0 rgba(160,100,0,.25)}
.stars b{display:inline-block;font-weight:inherit}
.stars span{color:var(--ink2);opacity:.3;text-shadow:none}
.bring{margin-top:14px!important;padding:13px 15px;border-radius:14px;background:var(--fill)}
.full{display:block;width:100%;text-align:center;padding:15px}
.hud{display:flex;flex-wrap:wrap;gap:6px 8px;font-size:14px;color:var(--ink2);margin-bottom:10px}
.hud>span{display:inline-flex;align-items:baseline;gap:6px;padding:5px 12px;border-radius:999px;background:var(--fill)}
.hud b{font:700 17px var(--round);color:var(--ink);font-variant-numeric:tabular-nums}
.gauge{height:14px;border-radius:7px;background:var(--fill);overflow:hidden;margin-bottom:10px;box-shadow:inset 0 2px 3px rgba(0,0,0,.15)}
.gauge b{display:block;height:100%;width:0;border-radius:7px;background:linear-gradient(#6DDB9C,#2FAE6A)}
.gauge b.hot{background:linear-gradient(#FF8A7A,#E0412F)}
.say{min-height:3em;margin-top:10px!important;font-size:16px}
.board{position:relative;overflow:hidden;border-radius:18px;background:radial-gradient(120% 90% at 50% 0%,#1E4C74,#102A43 55%,#0B1D30);color:#fff;margin:0 auto;cursor:pointer;touch-action:none;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.06),0 6px 18px rgba(0,0,0,.18);
  user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.board.calm{touch-action:manipulation}
.tiles{display:grid;gap:4px;padding:6px;max-width:420px}
.tiles>*{aspect-ratio:1;min-width:0;min-height:0;overflow:hidden;border-radius:9px;display:grid;place-content:center;justify-items:center;text-align:center;
  background:#1D4263;color:#fff;font-size:22px;line-height:1.15;font-style:normal;box-shadow:inset 0 -3px 0 rgba(0,0,0,.25),inset 0 2px 0 rgba(255,255,255,.1)}
.tiles small{font:600 11px/1.2 var(--sans)}
.tiles.big>*{aspect-ratio:auto;min-height:104px;padding:6px 3px;color:#1C1C1E}
.tiles .safe{box-shadow:inset 0 0 0 3px #fff}
.tiles .sel{box-shadow:inset 0 0 0 4px #0A84FF}
.field{height:380px}
.field.low{height:250px;background:linear-gradient(#0B1530,#2B2F66 70%,#4A3F7E)}
.bub,.memo{position:absolute;display:grid;place-items:center;text-align:center;color:#1C1C1E;touch-action:none}
.bub{width:47%;height:17.500%;padding:4px 8px;border-radius:14px;font-size:14px;line-height:1.2}
.bub.quiet{background:#F4EFE6;color:#2B2320;box-shadow:0 3px 0 #CDBFA8,0 6px 12px rgba(0,0,0,.25);font-style:italic}
.bub.loud{background:#FFE14D;font-weight:800;letter-spacing:.3px;box-shadow:0 0 0 3px #FF4F8B,0 0 18px rgba(255,79,139,.6)}
.memo{top:0;width:31%;height:86px;padding:8px 5px 5px;border-radius:4px 4px 14px 4px;background:#FFF6DC;font-size:13px;line-height:1.2;font-weight:600;box-shadow:0 6px 14px rgba(0,0,0,.35)}
.memo::before{content:"";position:absolute;top:-6px;left:50%;width:40px;height:12px;margin-left:-20px;background:rgba(255,255,255,.6);transform:rotate(-4deg)}
.memo.low{background:#FFB4A8}
canvas.board{display:block;width:100%;max-width:360px;height:auto}
.scene{display:block;width:100%;height:auto;border-radius:16px;touch-action:none;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.scene+.scene{margin-top:8px}
.scene.cam{cursor:move}
.brief{min-height:4.400em}
.want{display:flex;flex-wrap:wrap;gap:6px;min-height:32px;margin-top:10px!important;font-size:14px}
.want span{padding:4px 10px;border-radius:12px;background:var(--fill)}
.want .yes{background:#BFE8CC;color:#0B3B1E}
.want .no{background:#FFD0CB;color:#5A120B}
.roll{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-bottom:16px}
.roll figure{margin:0;background:#fff;color:#1C1C1E;padding:6px 6px 9px;box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:13px;line-height:1.3}
.roll figure:nth-child(odd){transform:rotate(-1.5deg)}
.roll figure:nth-child(even){transform:rotate(1.5deg)}
.roll svg{display:block;width:100%;margin-bottom:6px}
.roll strong{display:block}
.bid{padding:15px;border-radius:16px;background:#FFF9EA;color:#1C1C1E;border:1px solid #EADFC2;box-shadow:0 6px 16px rgba(0,0,0,.15)}
.stamp{display:inline-block;padding:4px 12px;border:3px solid currentColor;border-radius:8px;font:800 18px var(--round);transform:rotate(-4deg);margin-top:12px}
.drop{position:absolute;left:6%;right:6%;top:0;margin:0;padding:11px 12px;border-radius:14px;background:#fff;color:#1C1C1E;font:600 16px/1.3 var(--round);text-align:center;box-shadow:0 0 0 3px rgba(255,217,120,.5),0 8px 18px rgba(0,0,0,.35)}
.drop.hit{background:#BFE8CC}
.city{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;gap:10px;padding:0 16px}
.city i{flex:1;border-radius:5px 5px 0 0;transform-origin:bottom;transition:transform .5s;
  background:repeating-linear-gradient(90deg,#33456F 0 7px,transparent 7px 15px),repeating-linear-gradient(#33456F 0 7px,#FFD978 7px 14px);box-shadow:0 0 18px rgba(255,217,120,.25)}
.city i.gone{transform:scaleY(.07)}
.fx{position:fixed;z-index:9999;pointer-events:none;font:800 22px var(--round);color:#fff;white-space:nowrap;transform:translate(-50%,-50%);text-shadow:0 2px 0 rgba(0,0,0,.4),0 0 12px rgba(0,0,0,.35)}
.fx.bad{color:#FF8A80}
.fx.gold{color:#FFD54F}
.m2048{max-width:420px;aspect-ratio:1;padding:8px}
.m2048 .cells{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:8px;height:100%}
.m2048 .cells i{border-radius:12px;background:rgba(255,255,255,.07);box-shadow:inset 0 2px 5px rgba(0,0,0,.3)}
.m2048 .layer{position:absolute;inset:8px}
.tile{position:absolute;left:0;top:0;width:calc((100% - 24px) / 4);height:calc((100% - 24px) / 4);transition:transform .12s ease-in-out}
.tile .face{width:100%;height:100%;border-radius:12px;display:grid;place-content:center;justify-items:center;text-align:center;background:var(--t);color:#1C1C1E;
  box-shadow:inset 0 -5px 0 rgba(0,0,0,.18),inset 0 3px 0 rgba(255,255,255,.35),0 4px 8px rgba(0,0,0,.3)}
.tile span{font-size:30px;line-height:1}
.tile small{font:700 11px/1.15 var(--sans);margin-top:4px}
.street{max-width:440px;margin:0 auto;border-radius:18px;overflow:hidden;background:#3A3F4B;user-select:none;-webkit-user-select:none;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.flats{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;padding:12px 10px 10px;background:linear-gradient(#E8B9A4,#D59C86)}
.flats i{height:20px;border-radius:3px;background:#5E7487;display:grid;place-items:center;font-size:12px;font-style:normal;transition:background .3s;box-shadow:inset 0 -2px 0 rgba(0,0,0,.2)}
.flats i.on{background:#FFE08A}
.flats i.mad{background:#FF6B5B}
.lanes{display:grid;grid-template-columns:repeat(5,1fr);gap:10px 6px;padding:10px 8px;background:linear-gradient(#CDD0D6 50%,#BEC2CA 50%)}
.spot{position:relative;min-height:66px;padding:4px 2px 10px;border-radius:12px;border:2px dashed rgba(0,0,0,.25);background:rgba(255,255,255,.4);display:grid;place-content:center;justify-items:center;font:24px/1 var(--sans);color:#1C1C1E;cursor:pointer}
.spot small{font:600 10px/1.15 var(--sans);margin-top:3px;color:#3A3A3C}
.spot.busy{border:2px solid transparent;background:#fff;box-shadow:0 3px 0 rgba(0,0,0,.2)}
.spot.gone{border:2px solid transparent;background:#6E8A5E;cursor:default;box-shadow:inset 0 -3px 0 rgba(0,0,0,.2)}
.spot.gone small{color:#fff}
.spot.warn{border-color:#F7A21B}
.spot .bar,.grp .pat{position:absolute;left:8px;right:8px;bottom:5px;height:4px;border-radius:2px;background:rgba(0,0,0,.12);overflow:hidden}
.spot .bar b,.grp .pat b{display:block;height:100%;background:#5FB6E5}
.grp .pat b{background:#34C27B}
.grp .pat b.hot{background:#FF5A4A}
.spot.loud::after{content:"";position:absolute;inset:-3px;border-radius:14px;border:3px solid #FF4F8B;opacity:.7}
.shops{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:10px;background:#2F4A43}
.shops i{padding:5px 0;border-radius:5px;background:#16261F;color:#FFD54F;font:700 13px var(--sans);font-style:normal;text-align:center;text-shadow:0 0 8px rgba(255,213,79,.6)}
.queue{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;min-height:84px;margin-top:12px}
.grp{position:relative;padding:8px 3px 13px;border-radius:14px;background:var(--fill);font:26px/1 var(--sans);color:var(--ink);text-align:center;cursor:pointer;box-shadow:inset 0 -3px 0 rgba(0,0,0,.08)}
.grp small{display:block;margin-top:4px;font:600 11px/1.15 var(--sans)}
.grp .vol{display:block;margin-top:3px;font-size:10px;letter-spacing:1px;color:#FF4F8B}
.grp .vol span{color:var(--ink2);opacity:.35}
.grp.sel{box-shadow:0 0 0 3px #0A84FF;background:var(--card)}
.meters{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:320px;margin:0 auto}
.m{text-align:center}
.m small{display:block;margin-top:4px;font-size:12px;color:var(--ink2)}
.m .dot{display:block;width:8px;height:8px;margin:0 auto 5px;border-radius:50%;background:var(--ink);opacity:0;transition:opacity .15s}
.m .dot.big{width:13px;height:13px;margin-top:-5px}
.m .dot.on{opacity:.75}
.tube{position:relative;height:58px;border-radius:14px;background:var(--fill);overflow:hidden;box-shadow:inset 0 2px 4px rgba(0,0,0,.15)}
.tube b{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#6DDB9C,#2FAE6A);transition:height .5s}
.tube b.edge{background:linear-gradient(#FF8A7A,#E0412F)}
.tube .ic{position:absolute;inset:0;display:grid;place-items:center;font-size:26px}
.reign{position:relative;height:320px;margin-top:14px;display:grid;place-items:center;outline:0}
.reign::before{content:"";position:absolute;width:min(300px,86%);height:290px;border-radius:22px;background:var(--fill);transform:translateY(10px) scale(.95)}
.rcard{position:absolute;width:min(300px,86%);height:290px;border-radius:22px;overflow:hidden;background:#FFF9EA;color:#1C1C1E;box-shadow:0 12px 26px rgba(0,0,0,.25);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;transition:transform .35s,opacity .35s}
.rcard .face{height:120px;display:grid;place-items:center;font-size:64px;background:var(--c);box-shadow:inset 0 -4px 0 rgba(0,0,0,.08)}
.rcard .who{padding:12px 16px 0;font:700 14px var(--round);color:#6B6B70}
.rcard .line{padding:4px 16px;font:600 17px/1.35 var(--round)}
.rcard .pick{position:absolute;top:12px;left:12px;right:12px;padding:9px 12px;border-radius:12px;background:rgba(20,20,24,.8);color:#fff;font:700 15px/1.25 var(--round);text-align:center;opacity:0}
.rcard .pick:empty{display:none}
@media (prefers-reduced-motion:no-preference){
  .pop{animation:pop .18s ease-out}
  .bub{animation:pop .16s ease-out}
  .bub.loud{animation:shake .35s infinite alternate}
  .stamp{animation:stamp .22s ease-in}
  @keyframes pop{from{transform:scale(.6)}}
  @keyframes shake{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg) scale(1.02)}}
  @keyframes stamp{from{transform:scale(2.4) rotate(8deg);opacity:0}}
  .stars b{animation:star .5s cubic-bezier(.2,1.6,.4,1) backwards;animation-delay:var(--d)}
  @keyframes star{from{transform:scale(0) rotate(-40deg);opacity:0}}
  .fx{animation:fx .8s ease-out forwards}
  @keyframes fx{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}15%{opacity:1;transform:translate(-50%,-70%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-170%)}}
  .shake{animation:shake2 .32s}
  @keyframes shake2{20%{transform:translateX(-6px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
  .confetti{position:fixed;top:-14px;width:8px;height:13px;border-radius:2px;z-index:9999;pointer-events:none;animation:confetti 1.7s ease-in forwards}
  @keyframes confetti{to{transform:translate(var(--dx),105vh) rotate(var(--r))}}
  .tile .face.new{animation:tnew .2s ease-out}
  .tile .face.up{animation:tup .22s ease-out}
  @keyframes tnew{from{transform:scale(0)}}
  @keyframes tup{50%{transform:scale(1.2)}}
  .spot.loud::after{animation:ripple 1s infinite}
  @keyframes ripple{from{opacity:.8;transform:scale(.92)}to{opacity:0;transform:scale(1.18)}}
  .spot.warn{animation:warn .5s infinite alternate}
  @keyframes warn{to{border-color:#F7A21B;background:rgba(247,178,74,.45)}}
  .m.gain .tube{animation:gain .7s}
  .m.loss .tube{animation:loss .7s}
  @keyframes gain{30%{box-shadow:0 0 0 4px #34C27B}}
  @keyframes loss{30%{box-shadow:0 0 0 4px #FF5A4A}}
}
`}));

/* Progress, saved on the student's own device */
const KEY = "cus3322-play";
let S = {g:{}, q:{}, best:{}, stars:{}, sound:false};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
/* The games in weeks 2, 4 and 9 now score differently, so clear their old bests once */
if (!S.v2) { [2, 4, 9].forEach(k => { delete S.best[k]; delete S.stars[k]; }); S.v2 = 1; }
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

/* Game feel: floating points, a shake and confetti */
function fxAt(x, y, text, kind = ""){
  const d = document.createElement("div");
  d.className = `fx ${kind}`; d.textContent = text;
  d.style.left = x + "px"; d.style.top = y + "px";
  document.body.append(d);
  setTimeout(() => d.remove(), 850);
}
function fx(el, text, kind){ const r = el.getBoundingClientRect(); if (r.width) fxAt(r.left + r.width / 2, r.top + r.height / 2, text, kind); }
function shake(el){ el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
function confetti(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cols = ["#F7B24A", "#E58FBF", "#5FB6E5", "#7CCB92", "#F2836B", "#8F9CF0"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("i");
    c.className = "confetti";
    c.style.cssText = `left:${Math.random() * 100}vw;background:${one(cols)};--dx:${Math.random() * 160 - 80}px;--r:${Math.random() * 900 - 450}deg;animation-delay:${Math.random() * .4}s`;
    document.body.append(c);
    setTimeout(() => c.remove(), 2300);
  }
}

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
  if (stars === 3) confetti();
  const best = old === undefined ? "" : r.score > old ? "That is your new best." : `Your best is ${old}.`;
  st.innerHTML = `${r.extra || ""}<p class="stars" role="img" aria-label="${stars} of 3 stars">${[0, 1, 2].map(k => k < stars ? `<b style="--d:${.15 + k * .18}s">★</b>` : "<span>★</span>").join("")}</p>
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

/* A street drawn for weeks 7 and 8. Every detail is fixed, so nothing changes by accident. */
const person = (x, f, h, c) => `<rect x="${x - 9}" y="${f - h + 15}" width="18" height="${h - 15}" rx="8" fill="${c}"/><circle cx="${x}" cy="${f - h + 8}" r="8" fill="#B98563"/><path d="M${x - 8} ${f - h + 7}a8 8 0 0116 0z" fill="#2B2320"/>`;
const label = (x, y, s, t, c) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;
const THINGS = {
  cafe:{size:[130,110], name:"the new cafe", draw:() => `<rect width="130" height="110" fill="#F6F1E6"/><rect width="130" height="26" fill="#2F4A43"/>${label(65,19,16,"COFFEE","#fff")}<rect x="10" y="38" width="66" height="48" fill="#8FB7C4"/><path d="M10 38l30 48M40 38l30 48" stroke="#fff" stroke-width="4" opacity=".35"/><rect x="88" y="38" width="32" height="72" fill="#2F4A43"/>`},
  shop:{size:[120,110], name:"the hardware shop", draw:() => `<rect width="120" height="110" fill="#6C7A86"/><rect width="120" height="26" fill="#B3312C"/>${label(60,20,17,"五金","#fff")}<path d="M8 38h104M8 50h104M8 62h104M8 74h104M8 86h104M8 98h104" stroke="#94A1AC" stroke-width="4"/>`},
  stall:{size:[150,95], name:"the fruit stall", draw:k => {
    let s = `<path d="M6 12v80M144 12v80" stroke="#555" stroke-width="4"/><path d="M0 0h150l-6 24H6z" fill="#2E7D5B"/><path d="M30 0h30l-2 24H32zM90 0h30l-4 24H92z" fill="#fff"/>`;
    for (let i = 0; i < k; i++) { const x = 150 * (i + .5) / k; s += `<path d="M${x} 24v9" stroke="#333" stroke-width="2"/><path d="M${x - 10} 45l5-12h10l5 12z" fill="#E0312F"/><ellipse cx="${x}" cy="49" rx="9" ry="4" fill="#FFD978" opacity=".7"/>`; }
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
  let s = `<rect width="600" height="340" fill="#BFE0F0"/><rect y="90" width="600" height="185" fill="#D3EBF5"/><rect y="170" width="600" height="105" fill="#E3F2F8"/>
    <g fill="#fff" opacity=".9"><ellipse cx="90" cy="26" rx="34" ry="10"/><ellipse cx="116" cy="19" rx="22" ry="11"/><ellipse cx="300" cy="40" rx="30" ry="9"/><ellipse cx="470" cy="56" rx="40" ry="11"/><ellipse cx="500" cy="47" rx="22" ry="11"/></g>`;
  [[0,40,200,"#E8B9A4"],[200,66,212,"#AFCDB9"],[412,112,188,"#EBD796"]].forEach(([x, y, w, c]) => {
    if (list[0][0] === "crane" && x === 412) s += `<g transform="translate(${list[0][1]} ${list[0][2]})">${THINGS.crane.draw()}</g>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${275 - y}" fill="${c}"/><rect x="${x}" y="${y - 6}" width="${w}" height="8" fill="#000" opacity=".16"/><rect x="${x + w - 7}" y="${y}" width="7" height="${275 - y}" fill="#000" opacity=".07"/>`;
    for (let wy = y + 14; wy < 146; wy += 34) for (let wx = x + 14; wx < x + w - 20; wx += 35) {
      s += `<rect x="${wx}" y="${wy}" width="20" height="18" fill="#6E8796" opacity=".65"/><rect x="${wx + 2}" y="${wy + 2}" width="6" height="14" fill="#fff" opacity=".25"/><rect x="${wx - 2}" y="${wy + 18}" width="24" height="3" fill="#fff" opacity=".55"/>`;
      if ((wx + wy) % 3 === 0) s += `<rect x="${wx + 3}" y="${wy + 22}" width="14" height="8" rx="1" fill="#EFEFEF" stroke="#9A9A9A"/>`;
    }
  });
  s += `<rect y="275" width="600" height="65" fill="#C3C6CC"/><rect y="275" width="600" height="5" fill="#9EA2AA"/><path d="M0 334H600" stroke="#AEB2B9" stroke-width="3" stroke-dasharray="40 30"/>`;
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
        if (q) { streak++; const pts = 10 + Math.min(streak, 5) * 2; score += pts; nerves += 3; seen.push(text); good(); fx(b, `+${pts}`); }
        else { streak = 0; nerves += 10; bad(); fx(b, "Ugh!", "bad"); shake(f); }
        clear(i);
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
    const W = 360, H = 300, X0 = 90, D = 2400, HURRY = 160, STREET = 232, FOOT = 268;
    const [badge, who, total, stroll, crowdV, line] = one(g.walkers);
    const SIGNS = ["茶餐廳","押","五金","藥房","麻雀","士多","洗衣","理髮","粥麵"], NEON = ["#FF4F8B","#4FE3FF","#FFD54F","#7CFF9B","#FF7A45"];
    const COLS = ["#E8B9A4","#AFCDB9","#EBD796","#C9B8E0","#9FC5D9","#E6A9A0"], CC = ["#4C6FA8","#8C5E9E","#3F7D6B","#B3612C","#6B6B6B"];
    const sec = (D - 600) / 6, crowds = mix([0, 1, 2, 3, 4, 5]).slice(0, 3).map(s => { const a = 320 + s * sec + Math.random() * (sec - 100); return [a, a + 80]; });
    const finds = mix(g.finds).slice(0, 10).map(([e, text, v], k) => ({e, text, v, x: 260 + k * (D - 420) / 10 + Math.random() * 80, y: 110 + Math.random() * 70, p: 0, got: false}));
    const bld = [], got = [];
    for (let x = -120; x < D + 400;) { const w = 110 + Math.floor(Math.random() * 60); bld.push({x, w, h: 150 + Math.floor(Math.random() * 60), col: one(COLS), sign: Math.random() < .6 ? [one(SIGNS), one(NEON), 8 + Math.floor(Math.random() * (w - 40))] : null}); x += w + 4; }
    const far = Array.from({length: 24}, (_, k) => ({x: k * 50, w: 30 + Math.floor(Math.random() * 24), h: 60 + Math.floor(Math.random() * 90)}));
    let pos = 0, speed = 0, left = total, hold = false, intro = 2.4, t = 0, phase = 0, over = false, inCrowd = false;
    st.innerHTML = `${hud(["Minutes left", total], ["Noticed", 0])}<canvas class="board" role="img" aria-label="A street. Hold the space bar to stroll, let go to hurry."></canvas><p class="say" aria-live="polite">You are <strong>${who}</strong>. ${line}</p>`;
    const cv = st.querySelector("canvas"), c = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), say = st.querySelector(".say");
    cv.width = W * dpr; cv.height = H * dpr; c.scale(dpr, dpr);
    const sky1 = c.createLinearGradient(0, 0, 0, STREET), sky2 = c.createLinearGradient(0, 0, 0, STREET);
    sky1.addColorStop(0, "#F5A66E"); sky1.addColorStop(1, "#9C86C9");
    sky2.addColorStop(0, "#0B1530"); sky2.addColorStop(1, "#2B2F66");
    const body = (x, f, h, col, sw) => {
      c.strokeStyle = "#2B2320"; c.lineWidth = 4; c.lineCap = "round";
      c.beginPath(); c.moveTo(x, f - h * .42); c.lineTo(x + sw * 7, f); c.moveTo(x, f - h * .42); c.lineTo(x - sw * 7, f); c.stroke();
      c.fillStyle = col; c.fillRect(x - 8, f - h * .86, 16, h * .48);
      c.fillStyle = "#C99270"; c.beginPath(); c.arc(x, f - h + 6, 7, 0, 7); c.fill();
      c.fillStyle = "#2B2320"; c.beginPath(); c.arc(x, f - h + 4, 7, Math.PI, 0); c.fill();
    };
    const wrap = (text, y, size) => {
      c.font = `700 ${size}px system-ui, sans-serif`;
      const rows = []; let row = "";
      text.split(" ").forEach(w => { const s = row ? row + " " + w : w; if (c.measureText(s).width > 300 && row) { rows.push(row); row = w; } else row = s; });
      rows.push(row);
      rows.forEach((r, k) => c.fillText(r, W / 2, y + k * size * 1.3));
      return y + rows.length * size * 1.3;
    };
    const draw = () => {
      const night = clamp(1 - left / total, 0, 1);
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillStyle = sky1; c.fillRect(0, 0, W, STREET);
      c.globalAlpha = night; c.fillStyle = sky2; c.fillRect(0, 0, W, STREET); c.globalAlpha = 1;
      c.fillStyle = "rgba(36,40,80,.7)";
      far.forEach(b => { const sx = ((b.x - pos * .25) % 1200 + 1200) % 1200 - 60; if (sx < W) c.fillRect(sx, STREET - b.h - 60, b.w, b.h + 60); });
      bld.forEach(b => {
        const sx = X0 + b.x - pos, top = STREET - b.h;
        if (sx > W || sx + b.w < 0) return;
        c.fillStyle = b.col; c.fillRect(sx, top, b.w, b.h);
        c.fillStyle = "rgba(0,0,0,.15)"; c.fillRect(sx, top, b.w, 6);
        for (let ly = 14; ly < b.h - 56; ly += 30) for (let lx = 12; lx < b.w - 22; lx += 30) {
          c.fillStyle = night > .2 + Math.abs(lx * 13 + ly * 7 + b.x) % 10 / 13 ? "#FFE08A" : "rgba(40,60,80,.45)";
          c.fillRect(sx + lx, top + ly, 18, 16);
          c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(sx + lx - 2, top + ly + 16, 22, 3);
        }
        c.fillStyle = "rgba(0,0,0,.28)"; c.fillRect(sx, STREET - 40, b.w, 40);
        c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(sx, STREET - 46, b.w, 6);
        if (b.sign) {
          const [txt, col, off] = b.sign, x = sx + off, y = top + 14;
          c.fillStyle = "#1B1B2F"; c.fillRect(x, y, 26, txt.length * 22 + 8);
          c.shadowColor = col; c.shadowBlur = 16 * night; c.fillStyle = col; c.font = "700 17px system-ui, sans-serif";
          [...txt].forEach((ch, k) => c.fillText(ch, x + 13, y + 15 + k * 22));
          c.shadowBlur = 0;
        }
      });
      if (hold && intro <= 0) {
        const gr = c.createRadialGradient(X0, 150, 10, X0, 150, 95);
        gr.addColorStop(0, "rgba(255,240,190,.4)"); gr.addColorStop(1, "rgba(255,240,190,0)");
        c.fillStyle = gr; c.fillRect(X0 - 100, 40, 200, 200);
      }
      finds.forEach(f => {
        const sx = X0 + f.x - pos, col = ["#FFFFFF", "#7FE3FF", "#FFD54F"][f.v - 1];
        if (sx < -30 || sx > W + 30) return;
        c.globalAlpha = f.got ? .5 : speed > stroll + 30 && !f.p ? .45 : 1;
        c.fillStyle = col + "66"; c.beginPath(); c.arc(sx, f.y, 15 + f.v * 3 + Math.sin(t * 4 + f.x) * 2, 0, 7); c.fill();
        c.font = "22px system-ui, sans-serif"; c.fillText(f.e, sx, f.y + 1);
        if (f.p > 0 && !f.got) { c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(sx, f.y, 25, -Math.PI / 2, -Math.PI / 2 + f.p * Math.PI * 2); c.stroke(); }
        if (f.got) { c.fillStyle = "#34C27B"; c.beginPath(); c.arc(sx + 15, f.y - 15, 8, 0, 7); c.fill(); c.fillStyle = "#fff"; c.font = "700 11px system-ui, sans-serif"; c.fillText("✓", sx + 15, f.y - 14); }
        c.globalAlpha = 1;
      });
      c.fillStyle = "#8E929A"; c.fillRect(0, STREET, W, H - STREET);
      c.fillStyle = "#6F737B"; c.fillRect(0, STREET, W, 5);
      c.fillStyle = "#5B5F67"; c.fillRect(0, H - 14, W, 14);
      c.strokeStyle = "rgba(255,255,255,.13)"; c.lineWidth = 2;
      for (let k = -(pos % 40); k < W + 20; k += 40) { c.beginPath(); c.moveTo(k, STREET + 5); c.lineTo(k - 14, H - 14); c.stroke(); }
      if (speed > stroll + 40) {
        c.strokeStyle = "rgba(255,255,255,.35)";
        for (let k = 0; k < 4; k++) { const y = 200 + k * 20, x = W - (t * 900 + k * 97) % (W + 80); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40, y); c.stroke(); }
      }
      const fl = X0 + D - pos;
      if (fl < W + 40) { c.fillStyle = "#333"; c.fillRect(fl - 2, FOOT - 80, 4, 80); c.font = "30px system-ui, sans-serif"; c.fillText("🚩", fl + 14, FOOT - 74); }
      crowds.forEach(([a, b]) => { for (let k = 0; k < 8; k++) { const sx = X0 + a + k * (b - a) / 7 - pos; if (sx > -20 && sx < W + 20) body(sx, FOOT + k % 2 * 6, 46 + k * 7 % 12, CC[k % 5], Math.sin(t * 4 + k) * .6); } });
      c.fillStyle = "rgba(0,0,0,.2)"; c.beginPath(); c.ellipse(X0, FOOT + 4, 14, 4, 0, 0, 7); c.fill();
      body(X0, FOOT + 3, 54, "#F7B24A", Math.sin(phase));
      c.font = "20px system-ui, sans-serif"; c.fillText(badge, X0 + 18, FOOT - 58);
      if (hold && intro <= 0) c.fillText("👀", X0, FOOT - 74);
      c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(16, 10, W - 52, 8);
      c.fillStyle = "#fff"; c.fillRect(16, 10, (W - 52) * clamp(pos / D, 0, 1), 8);
      c.fillStyle = "rgba(255,90,74,.85)"; crowds.forEach(([a, b]) => c.fillRect(16 + (W - 52) * a / D, 10, Math.max(3, (W - 52) * (b - a) / D), 8));
      c.fillStyle = "#FFD54F"; got.forEach(f => { c.beginPath(); c.arc(16 + (W - 52) * f.x / D, 14, 4, 0, 7); c.fill(); });
      c.font = "16px system-ui, sans-serif"; c.fillText("🏁", W - 22, 14);
      if (intro > 0) {
        c.fillStyle = "rgba(10,20,40,.8)"; c.fillRect(0, 0, W, H);
        c.font = "44px system-ui, sans-serif"; c.fillText(badge, W / 2, 62);
        c.fillStyle = "#fff"; let y = wrap(`You are ${who}.`, 112, 19);
        c.fillStyle = "#FFE08A"; y = wrap(`${total} minutes. ${line}`, y + 6, 15);
        c.fillStyle = "#BFD3E6"; wrap("Hold to stroll and look. Let go to hurry.", y + 14, 15);
      }
    };
    const screen = (x, y) => { const r = cv.getBoundingClientRect(); return [r.left + x * r.width / W, r.top + y * r.height / H]; };
    const finish = arrived => {
      const pts = got.reduce((s, f) => s + f.v * 2, 0), k = got.length, missed = finds.filter(f => !f.got && f.x < pos).length;
      const names = got.slice(-3).map(f => f.text).join(", ") + (k > 3 ? ` and ${k - 3} more` : "");
      end(st, n, {score: arrived ? pts : Math.floor(pts / 2),
        title: !arrived ? "You ran out of time" : k >= 6 ? "You are a flâneur" : k <= 2 ? "You are a commuter" : "Half flâneur, half commuter",
        text: `As ${who}, you noticed ${k ? names : "nothing at all"}${missed ? `, and walked straight past ${missed} other ${missed === 1 ? "thing" : "things"}` : ""}. ${arrived ? "" : "Arriving late cost you half your points. "}Benjamin’s flâneur strolls and watches, but strolling takes time, and some people have far less of it than others. Play again and you may be someone else.`});
    };
    const down = () => { if (intro > .3) { intro = .3; return; } if (!over) hold = true; };
    const up = () => { hold = false; };
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); down(); };
    cv.onpointerup = cv.onpointercancel = up;
    cv.oncontextmenu = e => e.preventDefault();
    cv.tabIndex = 0;
    cv.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) down(); } };
    cv.onkeyup = e => { if (e.key === " " || e.key === "Enter") up(); };
    cv.onblur = up;
    focus(cv);
    loop(cv, dt => {
      t += dt;
      if (intro > 0) { intro -= dt; draw(); return; }
      if (!over) {
        left -= dt;
        const crowd = crowds.some(([a, b]) => pos >= a - 10 && pos <= b + 10);
        if (crowd && !inCrowd) { say.textContent = "A slow crowd. Everyone moves at its pace."; beep(200); }
        inCrowd = crowd;
        const aim = Math.min(hold ? stroll : HURRY, crowd ? crowdV : HURRY);
        speed += (aim - speed) * Math.min(1, dt * 5);
        pos += speed * dt; phase += speed * dt * .09;
        finds.forEach(f => {
          if (f.got) return;
          if (hold && Math.abs(f.x - pos) < 80) {
            f.p += dt / (.3 + .2 * f.v);
            if (f.p >= 1) {
              f.got = true; got.push(f); good();
              const [x, y] = screen(X0 + f.x - pos, f.y);
              fxAt(x, y, `+${f.v * 2}`, f.v === 3 ? "gold" : "");
              say.textContent = `You notice ${f.text}.`;
            }
          } else f.p = Math.max(0, f.p - dt);
        });
        set(st, "Minutes left", Math.max(0, Math.ceil(left))); set(st, "Noticed", got.length);
        if (pos >= D || left <= 0) { over = true; hold = false; const ok = pos >= D; if (ok) great(); else bad(); later(cv, 900, () => finish(ok)); }
      }
      draw();
    });
  },

  /* Week 3 */
  merge(st, g, n){
    const W = 4, L = g.levels;
    let list = [], uid = 0, score = 0, top = 1, over = false, busy = false, p = null;
    st.innerHTML = `${hud(["Score", 0], ["Biggest", L[0][1]])}<div class="board m2048" role="img" aria-label="A 4 by 4 board. Use the arrow keys to slide the blocks."><div class="cells">${"<i></i>".repeat(W * W)}</div><div class="layer"></div></div><p class="say" aria-live="polite">Swipe, or use the arrow keys.</p>`;
    const b = st.querySelector(".board"), layer = b.querySelector(".layer"), say = st.querySelector(".say");
    const at = i => list.find(t => t.i === i && !t.dead);
    const spawn = () => {
      const e = [...Array(W * W).keys()].filter(i => !at(i));
      if (!e.length) return;
      const v = Math.random() < .88 ? 1 : 2;
      list.push({id: uid++, v, i: one(e), pop: "new"});
      top = Math.max(top, v);
    };
    const draw = () => {
      list.forEach(t => {
        if (!t.el) { t.el = document.createElement("div"); t.el.className = "tile"; t.el.innerHTML = '<div class="face"></div>'; layer.append(t.el); }
        const face = t.el.firstChild, l = L[t.v - 1];
        if (t.el.dataset.v !== String(t.v)) { t.el.dataset.v = t.v; face.innerHTML = `<span>${l[0]}</span><small>${l[1]}</small>`; face.style.setProperty("--t", l[2]); }
        t.el.style.transform = `translate(calc(${t.i % W} * (100% + 8px)), calc(${Math.floor(t.i / W)} * (100% + 8px)))`;
        t.el.style.zIndex = t.dead ? 1 : 2;
        if (t.pop) { face.classList.remove("new", "up"); void face.offsetWidth; face.classList.add(t.pop); t.pop = ""; }
      });
      set(st, "Score", score); set(st, "Biggest", L[top - 1][1]);
    };
    const stuck = () => {
      const c = Array(W * W).fill(0);
      list.forEach(t => c[t.i] = t.v);
      return c.every((v, i) => v && near(i, W).every(j => c[j] !== v));
    };
    const finish = () => {
      const small = list.filter(t => t.v <= 3).length;
      end(st, n, {score, stars: top >= 8 ? 3 : top === 7 ? 2 : top >= 5 ? 1 : 0,
        title: top >= 8 ? "You built a global city" : `You stopped at: ${L[top - 1][1].toLowerCase()}`,
        text: `${small} ${small === 1 ? "workshop or factory was" : "workshops and factories were"} still on the board at the end, squeezed into the gaps. The shift from making things to selling, managing and showing things is never complete. Many cities are modern and postmodern at once.`});
    };
    const move = (dx, dy) => {
      if (over || busy) return;
      const before = top;
      let moved = false;
      for (let k = 0; k < W; k++) {
        const idx = [0, 1, 2, 3].map(j => dx ? k * W + (dx < 0 ? j : W - 1 - j) : (dy < 0 ? j : W - 1 - j) * W + k);
        const line = idx.map(at).filter(Boolean);
        let o = 0;
        for (let j = 0; j < line.length; j++) {
          const a = line[j], z = line[j + 1], to = idx[o++];
          if (a.i !== to) moved = true;
          a.i = to;
          if (z && z.v === a.v) { z.i = to; z.dead = true; a.up = true; moved = true; j++; }
        }
      }
      if (!moved) return;
      busy = true;
      draw();
      later(b, 130, () => {
        let made = 0;
        list.filter(t => t.dead).forEach(t => t.el.remove());
        list = list.filter(t => !t.dead);
        list.forEach(t => {
          if (!t.up) return;
          t.up = false; t.v++; t.pop = "up";
          score += 2 ** t.v; made = Math.max(made, t.v);
          fx(t.el, `+${2 ** t.v}`, t.v >= 5 ? "gold" : "");
        });
        top = Math.max(top, made);
        if (made) beep(280 + made * 80);
        if (top > before) { say.textContent = L[top - 1][3]; great(); }
        if (top < 8) spawn();
        draw();
        busy = false;
        if (top >= 8 || stuck()) { over = true; if (top < 8) { say.textContent = "No space left."; bad(); shake(b); } else confetti(); later(b, 1100, finish); }
      });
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
    const IDLE = 12, PATIENCE = 7, PHASES = ["Morning", "Afternoon", "Evening", "Sunday"];
    const NEWS = ["", "Shoppers and kids arrive.", "Evening. Performers set up, and the flats want to sleep.", "Sunday. Domestic workers on their day off fill the street."];
    const spots = Array.from({length: 10}, () => ({g: null, left: 0, total: 1, idle: -6 - Math.random() * 6, gone: false}));
    const order = mix([...Array(10).keys()]);
    let queue = [], sel = -1, uid = 0, t = 0, wait = .3, noise = 0, served = 0, turned = 0, phase = -1, over = false, qsig = "", warned = false;
    st.innerHTML = `${hud(["Time", ""], ["People", 0], ["Turned away", 0])}<p class="count" style="margin-bottom:4px">😠 Complaints from the flats</p><div class="gauge" role="img" aria-label="Complaints"><b></b></div>
      <div class="street"><div class="flats">${"<i></i>".repeat(10)}</div><div class="lanes">${"<button class='spot'></button>".repeat(10)}</div><div class="shops">${["藥房","金舖","手機","茶餐廳","鞋"].map(s => `<i>${s}</i>`).join("")}</div></div>
      <div class="queue"></div><p class="say" aria-live="polite">Groups are arriving. Tap a group, then a spot.</p>`;
    const box = st.querySelector(".street"), lanes = st.querySelector(".lanes"), els = [...lanes.children], wins = [...st.querySelector(".flats").children];
    const qbox = st.querySelector(".queue"), bar = st.querySelector(".gauge b"), say = st.querySelector(".say");
    const nb = i => { const r = []; if (i % 5) r.push(i - 1); if (i % 5 < 4) r.push(i + 1); r.push(i < 5 ? i + 5 : i - 5); return r; };
    const vol = l => `<span class="vol">${"▮".repeat(l)}<span>${"▮".repeat(3 - l)}</span></span>`;
    const side = i => i < 5 ? "by the flats" : "by the shops";
    const arrive = () => {
      const [icon, name, people, loud, stay] = one(g.groups.filter(x => x[5].includes(phase)));
      queue.push({id: uid++, icon, name, people, loud, stay, pat: PATIENCE});
    };
    const drawQueue = () => {
      const sig = queue.map(q => q.id).join() + "|" + sel;
      if (sig !== qsig) {
        qsig = sig;
        qbox.innerHTML = queue.map(q => `<button class="grp${q.id === sel ? " sel" : ""}" data-id="${q.id}" aria-label="${q.name}, ${q.people} people, loudness ${q.loud} of 3">${q.icon}<small>${q.name}</small>${vol(q.loud)}<i class="pat"><b></b></i></button>`).join("") || '<p class="count" style="grid-column:1/-1">Nobody is waiting.</p>';
      }
      queue.forEach((q, k) => { const b = qbox.children[k] && qbox.children[k].querySelector(".pat b"); if (b) { b.style.width = 100 * q.pat / PATIENCE + "%"; b.classList.toggle("hot", q.pat < 2.5); } });
    };
    const draw = () => {
      spots.forEach((s, i) => {
        const el = els[i], sig = s.gone ? "x" : s.g ? "g" + s.g.id : "o";
        if (el.dataset.sig !== sig) {
          el.dataset.sig = sig;
          el.className = "spot" + (s.gone ? " gone" : s.g ? " busy" + (s.g.loud >= 2 ? " loud" : "") : "");
          el.innerHTML = s.gone ? "🪴<small>Planter</small>" : s.g ? `${s.g.icon}<small>${s.g.name}</small><i class="bar"><b></b></i>` : `<small>${i < 5 ? "By the flats" : "By the shops"}</small>`;
          el.setAttribute("aria-label", s.gone ? "Planter, closed" : s.g ? `${s.g.name}, ${side(i)}` : `Free spot ${side(i)}`);
        }
        if (s.g) el.querySelector(".bar b").style.width = 100 * s.left / s.total + "%";
        el.classList.toggle("warn", !s.g && !s.gone && s.idle > IDLE - 4);
      });
      const mad = Math.round(noise / 10);
      wins.forEach((w, k) => {
        const m = order.indexOf(k) < mad, cls = m ? "mad" : phase >= 2 || k % 3 === 0 ? "on" : "";
        if (w.className !== cls) { w.className = cls; w.textContent = m ? "😠" : ""; }
      });
      bar.style.width = noise + "%"; bar.classList.toggle("hot", noise > 70);
      set(st, "People", served); set(st, "Turned away", turned);
      drawQueue();
    };
    const place = (i, q) => {
      const s = spots[i];
      s.g = q; s.left = s.total = q.stay; s.idle = 0;
      queue = queue.filter(x => x !== q);
      if (sel === q.id) sel = -1;
      served += q.people; fx(els[i], `+${q.people}`); good();
      say.textContent = q.loud >= 2 && i < 5 ? `${q.icon} ${q.name} by the flats. Windows are opening…` : `${q.icon} ${q.name} found a spot ${side(i)}.`;
    };
    const finish = closed => {
      const lost = spots.filter(s => s.gone).length;
      end(st, n, {score: served,
        title: closed ? "The street has been closed" : lost >= 6 ? "Open, but shrinking" : "The street is still shared",
        text: `${closed ? "The complaints won, and the street is now closed to everyone. This really happened: Mong Kok’s pedestrian zone on Sai Yeung Choi Street South was scrapped in 2018 after years of noise complaints. " : ""}You hosted ${served} people and turned away ${turned}. Planters took ${lost} of 10 spots, because unused space is the easiest to enclose. And notice who decided who could use the street: you did. Lefebvre’s right to the city asks what changes when the people who use a space decide together.`});
    };
    qbox.onclick = e => { const b = e.target.closest("[data-id]"); if (!b || over) return; sel = +b.dataset.id; beep(520, 40); drawQueue(); };
    lanes.onclick = e => {
      const i = els.indexOf(e.target.closest(".spot"));
      if (i < 0 || over) return;
      const s = spots[i];
      if (s.gone) { say.textContent = "A planter stands here now. This spot is gone."; return; }
      if (s.g) { say.textContent = "Someone is already using this spot."; return; }
      const q = queue.find(x => x.id === sel) || queue[0];
      if (!q) { say.textContent = "Nobody is waiting yet."; return; }
      place(i, q); draw();
    };
    loop(box, dt => {
      if (over) return;
      t += dt;
      const ph = Math.min(3, Math.floor(t / (g.seconds / 4)));
      if (ph !== phase) { phase = ph; set(st, "Time", PHASES[ph]); if (ph) { say.innerHTML = `<strong>${PHASES[ph]}.</strong> ${NEWS[ph]}`; beep(440, 120); } }
      wait -= dt;
      if (wait <= 0) { if (queue.length < 4) arrive(); wait = Math.max(1, 1.7 - t / 140); }
      queue.forEach(q => q.pat -= dt);
      const left = queue.filter(q => q.pat <= 0);
      if (left.length) {
        left.forEach(q => { turned += q.people; if (sel === q.id) sel = -1; });
        queue = queue.filter(q => q.pat > 0);
        bad(); say.textContent = `${left[0].icon} ${left[0].name} gave up and left.`;
      }
      let more = 0;
      spots.forEach((s, i) => {
        if (s.g) { more += s.g.loud * (i < 5 ? 1.6 : .7); if ((s.left -= dt) <= 0) { s.g = null; s.idle = 0; } }
        else if (!s.gone && (s.idle += dt) >= IDLE) { s.gone = true; bad(); shake(box); say.textContent = "Nobody used that spot, so management put a planter on it."; }
      });
      spots.forEach((s, i) => nb(i).forEach(j => { if (j > i && s.g && spots[j].g && s.g.loud >= 2 && spots[j].g.loud >= 2) more += 1.5; }));
      noise = clamp(noise + (more * (phase === 2 ? 1.3 : 1) - 2.5) * dt, 0, 100);
      if (noise > 70 && !warned) { warned = true; say.textContent = "The flats are furious. Move loud groups to the shops’ side."; }
      if (noise < 40) warned = false;
      draw();
      if (noise >= 100 || t >= g.seconds || spots.every(s => s.gone)) { over = true; if (noise >= 100) { bad(); shake(box); } later(box, 900, () => finish(noise >= 100)); }
    });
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
    const day = c.createLinearGradient(0, 0, 0, H), night = c.createLinearGradient(0, 0, 0, H);
    day.addColorStop(0, "#6EC3F0"); day.addColorStop(1, "#D8F0FA");
    night.addColorStop(0, "#08142B"); night.addColorStop(1, "#2A3F7A");
    const STARS = Array.from({length: 30}, () => [Math.random() * W, Math.random() * H]);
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
      if (z - a < 8) { over = true; bits.push({x:cur.x, w:cur.w, k:cur.k, y, v:0}); cur = null; bad(); shake(cv); later(cv, 900, finish); return; }
      if (Math.abs(cur.x - p.x) <= 7) {
        const grow = K[cur.k][2] ? Math.max(0, Math.min(20, 220 - p.w)) : 0;
        t.push({x: clamp(p.x - grow / 2, 0, W - p.w - grow), w: p.w + grow, k: cur.k});
        perfect++; great();
        const r = cv.getBoundingClientRect();
        fxAt(r.left + (p.x + p.w / 2) * r.width / W, r.top + y * r.height / H, K[cur.k][2] ? "Wider!" : "Perfect!", "gold");
      } else {
        t.push({x:a, w:z - a, k:cur.k});
        bits.push({x: cur.x < p.x ? cur.x : z, w: cur.w - (z - a), k: cur.k, y, v:0});
        good();
      }
      set(st, "Floors", t.length - 1); set(st, "Perfect", perfect);
      fresh();
    };
    const block = (f, y) => {
      const [name, col, shared] = K[f.k];
      c.fillStyle = col; c.fillRect(f.x, y, f.w, fh - 2);
      c.fillStyle = "rgba(255,255,255,.3)"; c.fillRect(f.x, y, f.w, 3);
      c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(f.x, y + fh - 6, f.w, 4);
      c.fillStyle = shared ? "rgba(255,255,255,.35)" : "rgba(16,42,67,.3)";
      for (let wx = f.x + 5; wx < f.x + f.w - 10; wx += 15) c.fillRect(wx, y + 7, 8, 10);
      const tw = c.measureText(name).width;
      if (tw + 16 < f.w) {
        c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(f.x + f.w / 2 - tw / 2 - 6, y + 5, tw + 12, fh - 12);
        c.fillStyle = "#1C1C1E"; c.fillText(name, f.x + f.w / 2, y + fh / 2 - 1);
      }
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
      const dark = Math.min(1, (t.length - 1) / 26);
      c.fillStyle = day; c.fillRect(0, 0, W, H);
      c.globalAlpha = dark; c.fillStyle = night; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
      if (dark > .5) { c.fillStyle = "rgba(255,255,255,.8)"; STARS.forEach(([x, y]) => c.fillRect(x, (y + cam * .2) % H, 2, 2)); }
      c.fillStyle = "rgba(40,60,90,.35)";
      [[0, 90], [40, 140], [90, 70], [260, 120], [300, 170], [330, 80]].forEach(([x, h]) => c.fillRect(x, H - 30 + cam - h, 34, h));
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
        score += pts; j++; great(); fx(vf, `+${pts}`, "gold");
        roll.push({x, y, job, s:street(list, 5)});
        say.textContent = `${job.who}: ‘Perfect.’ +${pts}`;
        if (j < jobs.length && film) brief();
      } else {
        bad(); shake(svg);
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
      if (ok) { hits++; const pts = 60 + Math.max(0, Math.round(40 - (performance.now() - t0) / 1000 * 8)); score += pts; great(); const r = svg.getBoundingClientRect(); fxAt(r.left + (x + w / 2) * r.width / 600, r.top + (y + h / 2) * r.height / 340, `+${pts}`, "gold"); }
      else { lives--; bad(); shake(svg); }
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
    const deck = mix(g.cards).slice(0, g.years * 4), v = [50, 50, 50, 50];
    let i = 0, busy = true, drag = null, dx = 0, card = null;
    st.innerHTML = `${hud(["Year", `1 of ${g.years}`], ["Decisions", 0])}
      <div class="meters">${g.bars.map(([ic, name]) => `<div class="m"><i class="dot"></i><div class="tube"><b></b><span class="ic">${ic}</span></div><small>${name}</small></div>`).join("")}</div>
      <div class="reign"></div>
      <div class="two"><button class="btn" data-s="0"></button><button class="btn" data-s="1"></button></div>
      <p class="say" aria-live="polite">Swipe the card, or tap a choice.</p>`;
    const ms = [...st.querySelectorAll(".m")], table = st.querySelector(".reign"), btns = [...st.querySelectorAll("[data-s]")], say = st.querySelector(".say");
    const meters = () => ms.forEach((m, k) => { const b = m.querySelector("b"); b.style.height = clamp(v[k], 0, 100) + "%"; b.classList.toggle("edge", v[k] < 20 || v[k] > 80); });
    const preview = s => ms.forEach((m, k) => {
      const d = s < 0 || !deck[i] ? 0 : deck[i][4 + s][1][k];
      m.querySelector(".dot").className = "dot" + (d ? " on" : "") + (Math.abs(d) >= 15 ? " big" : "");
    });
    const tilt = x => {
      if (!card || !deck[i]) return;
      card.style.transform = x ? `translateX(${x}px) rotate(${x / 16}deg)` : "";
      const s = x < -30 ? 0 : x > 30 ? 1 : -1, pick = card.querySelector(".pick");
      pick.textContent = s < 0 ? "" : deck[i][4 + s][0];
      pick.style.opacity = s < 0 ? 0 : Math.min(1, (Math.abs(x) - 30) / 50);
      preview(s);
    };
    const finish = k => {
      const won = k < 0, year = Math.min(g.years, Math.floor(Math.max(0, i - 1) / 4) + 1);
      end(st, n, {score: i * 3 + (won ? 20 : 0),
        title: won ? `${g.years} years, and you kept the job` : `Out of office in year ${year}`,
        text: `${won ? "You kept all four bars in balance to the end." : g.ends[k][v[k] <= 0 ? 0 : 1]} You made ${i} decisions. Most of them looked reasonable on their own. Displacement usually happens like this: one trade-off at a time, with a different group paying each time.`});
    };
    const choose = s => {
      if (busy || !card) return;
      busy = true;
      const [, eff, out] = deck[i][4 + s], old = card;
      old.style.transition = "transform .4s ease-in, opacity .4s";
      old.style.transform = `translateX(${s ? 140 : -140}%) rotate(${s ? 24 : -24}deg)`;
      old.style.opacity = 0;
      later(old, 420, () => old.remove());
      eff.forEach((d, k) => {
        v[k] += d;
        if (d) { const m = ms[k]; m.classList.remove("gain", "loss"); void m.offsetWidth; m.classList.add(d > 0 ? "gain" : "loss"); }
      });
      meters(); preview(-1);
      say.innerHTML = out;
      beep(s ? 520 : 380, 80);
      i++;
      const dead = v.findIndex(x => x <= 0 || x >= 100);
      if (dead >= 0) { bad(); shake(table); later(table, 1300, () => finish(dead)); return; }
      if (i % 4 === 0 && i < deck.length) { say.innerHTML = `<strong>Year ${i / 4 + 1} begins.</strong> ${out}`; great(); }
      later(table, 380, show);
    };
    const show = () => {
      if (i === deck.length) return finish(-1);
      const [icon, who, col, text, L, R] = deck[i];
      card = document.createElement("div");
      card.className = "rcard pop";
      card.style.setProperty("--c", col);
      card.innerHTML = `<div class="face">${icon}</div><p class="who">${who}</p><p class="line">${text}</p><p class="pick"></p>`;
      table.append(card);
      btns[0].textContent = "← " + L[0]; btns[1].textContent = R[0] + " →";
      set(st, "Year", `${Math.floor(i / 4) + 1} of ${g.years}`); set(st, "Decisions", i);
      busy = false;
      card.onpointerdown = e => { if (busy) return; drag = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.style.transition = "none"; };
      card.onpointermove = e => { if (drag === null || busy) return; dx = e.clientX - drag; tilt(dx); };
      card.onpointerup = card.onpointercancel = () => {
        if (drag === null) return;
        drag = null; card.style.transition = "";
        if (Math.abs(dx) > 80) choose(dx < 0 ? 0 : 1); else tilt(0);
      };
    };
    btns.forEach(b => {
      b.onclick = () => { if (!busy) choose(+b.dataset.s); };
      b.onmouseenter = b.onfocus = () => { if (!busy) preview(+b.dataset.s); };
      b.onmouseleave = b.onblur = () => preview(-1);
    });
    arrows(table, x => { if (x) choose(x < 0 ? 0 : 1); });
    meters(); show();
  },

  /* Week 10 */
  stall(st, g, n){
    const W = 7, H = 6, N = W * H, wall = Array(N).fill(0), warn = Array(N).fill(0), cust = Array(N).fill(0);
    let at = 17, to = -1, step = 0, t = 0, lives = 3, score = 0, served = 0, wait = 1.5, call = .5, said = 0, flyover = false, over = false;
    st.innerHTML = `${hud(["Year", 1998], ["Score", 0], ["Stalls left", 3])}${tiles(W, N)}<p class="say" aria-live="polite"></p>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say");
    const bottom = i => i >= W * (H - 1);
    const serve = () => { if (cust[at] > 0) { cust[at] = 0; served++; const pts = flyover && bottom(at) ? 20 : 10; score += pts; good(); fx(cells[at], `+${pts}`, pts > 10 ? "gold" : ""); } };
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
          if (i === at) { lives--; bad(); shake(b); say.textContent = "A hoarding came down on your stall."; }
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
        if (m.y > H - CARD) { fx(m.b, "Forgotten", "bad"); m.b.remove(); up.splice(up.indexOf(m), 1); lost.push(m); bad(); shake(f); }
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
        <div class="bid pop"><p class="askq">${name}</p><p>${pitch}</p><div class="facts"></div></div>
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
        const pts = 10 + Math.round(10 * (1 - y / LIMIT)) + Math.min(streak, 5) * 2;
        score += pts;
        b.classList.add("good"); drop.classList.add("hit"); say.textContent = ""; good();
        fx(drop, streak >= 3 ? `+${pts} ×${streak}` : `+${pts}`, streak >= 3 ? "gold" : "");
        i++; later(f, 380, next);
      } else { b.disabled = true; b.classList.add("bad"); streak = 0; speed *= 1.8; bad(); shake(f); }
      set(st, "Score", score); set(st, "Streak", streak);
    };
    next();
    loop(f, dt => {
      if (busy) return;
      y += speed * dt;
      drop.style.transform = `translateY(${Math.min(y, LIMIT).toFixed(1)}px)`;
      if (y < LIMIT) return;
      busy = true; towers--; streak = 0; bad(); shake(f);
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
      if (hit === list.length) confetti();
      st.innerHTML = `<p class="res">${hit} of ${list.length}</p><p>${hit === list.length ? "All correct. You’re ready for next week." : "Look at the key ideas above, then try again."}</p><button class="btn" data-play="quiz">Try again</button>`;
      return focus(st);
    }
    const [q, o, why] = list[i];
    st.innerHTML = `<p class="count">${i + 1} of ${list.length}</p><p class="askq">${q}</p>${mix(o).map(x => `<button class="opt">${x}</button>`).join("")}`;
    focus(st);
    const all = [...st.querySelectorAll(".opt")];
    all.forEach(b => b.onclick = () => {
      const right = b.textContent === o[0];
      if (right) { hit++; good(); } else bad();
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
