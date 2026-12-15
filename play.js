/* =====================================================================
   CUS3322 City Cultures: pre-class games and post-class quizzes
   Edit the words in GAMES and QUIZ. In every quiz question, the FIRST
   answer is the correct one; the site shuffles them for students.
   ===================================================================== */
(() => {

/* Change false to true to keep each quiz closed until its lecture day. */
const QUIZ_OPENS_ON_LECTURE_DAY = false;

const GAMES = {
  1: { type:"sort", open:true, title:"Culture, or not?", desc:"Six things from the city. Go with your gut.",
    bins:["Culture","Not culture"],
    cards:[
      ["An opera house",0,"Most people say yes to this one. Why is it so easy?"],
      ["A passenger shouting for the minibus to stop",0,"It is a shared habit that people learn by living here."],
      ["A planning map with coloured zones",0,"A plan carries ideas about how people should live."],
      ["Queueing for milk tea",0,"Taste, routine and manners all meet in a queue."],
      ["A ‘no ball games’ sign in a housing estate",0,"It shows who a space is meant for, and who decided."],
      ["An empty luxury mall at midnight",0,"Even when empty, it says something about what a city values."]],
    end:(k,t)=>[`You called ${k} of ${t} culture`,"This course takes all six seriously. Cities are products of culture, and places where culture gets made."],
    ask:"Which one did you hesitate over, and why?" },

  2: { type:"walk", title:"Flâneur or commuter?", desc:"Take a short walk through Central and find out how you move through a city.",
    meters:["Wandering"],
    steps:[
      ["You come out of the MTR with ten minutes to spare.",[
        ["Take the shortest route",[-14],"Efficient. You arrive early and remember nothing."],
        ["Follow the most interesting noise",[14],"It leads you down a lane you have never noticed."]]],
      ["A small crowd has gathered on the pavement.",[
        ["Walk around it",[-14],"You never find out what they were looking at."],
        ["Stop and watch the watchers",[14],"The crowd turns out to be more interesting than the event."]]],
      ["You pass a building you have passed a hundred times.",[
        ["Keep walking",[-14],"One hundred and one."],
        ["Look up above the shop signs",[14],"Plants, laundry, a shrine, someone looking back at you."]]],
      ["Your phone offers a faster way.",[
        ["Take it",[-14],"Two minutes saved."],
        ["Put the phone away",[14],"You are slightly lost. That may be the point."]]]],
    end:m=>m[0]>=65?["You are a flâneur","You wander, watch and treat the street as something to read."]
      :m[0]<=35?["You are a commuter","You filter the city out to get through it. Simmel thought city life trains us to do exactly that."]
      :["You are a bit of both","You switch between watching the city and getting through it, as most of us do."],
    ask:"Who can wander a city freely, and who can’t?" },

  3: { type:"sort", title:"Modern or postmodern?", desc:"Swipe each card left or right, or tap a button.",
    bins:["Modern","Postmodern"],
    cards:[
      ["Thousands of workers leaving a factory at the same hour",0,"Mass industrial work shaped the modern city."],
      ["A mall designed to feel like an old harbour town",1,"A themed space sells an experience as well as goods."],
      ["A skyline used to sell the city to tourists",1,"Here the image of the city becomes a product."],
      ["Strangers pouring into a fast-growing industrial city",0,"Rapid growth and crowds of strangers defined the modern metropolis."],
      ["An economy that runs on finance, shopping and tourism",1,"This is the shift from manufacturing to services."],
      ["One master plan with separate zones for work, home and leisure",0,"Order and efficiency are ideals of modern planning."]],
    end:(k,t)=>[`${k} of ${t}`,"The line is not always clean. Many cities, including Hong Kong, are both at once."],
    ask:"Name one place in Hong Kong that feels modern and postmodern at the same time." },

  4: { type:"pick", title:"One square, nine requests", desc:"You run a small public square. There is room for five uses. Choose.", limit:5,
    items:[
      ["Benches in the shade","older people who need to rest"],
      ["Space for ball games","children with nowhere else to play"],
      ["Street vendors’ stalls","people who earn a living on the street"],
      ["A spot for buskers and dancers","performers without a venue"],
      ["Room for domestic workers on Sundays","workers spending their only day off outdoors"],
      ["Outdoor cafe tables","customers and the cafe owner"],
      ["A place to hold a rally","people who want to be heard"],
      ["Parking for delivery vans","shops that depend on deliveries"],
      ["A flower display for photos","visitors looking for a picture"]],
    ask:"You decided alone. Who should have been in the room?" },

  6: { type:"tower", title:"Stack a city block", desc:"You have one small plot and ten floors. Build from the ground up.", floors:10,
    kinds:[["Homes","#F2836B"],["Wet market","#F7B24A"],["Garden","#7CCB92"],["Community room","#E58FBF"],["Shops","#8F9CF0"],["Offices","#5FB6E5"],["Car park","#A7ADB8"]],
    ask:"Where in your tower would two neighbours meet by accident?" },

  7: { type:"frame", title:"Three photos", desc:"You have three shots to show this street. Drag the frame, then take each photo.",
    ask:"If someone saw only your three photos, what would they get wrong about this street?" },

  8: { type:"recall", title:"Fifteen seconds on the street", desc:"Look closely. Then the street disappears and we ask what you saw.", seconds:15,
    questions:[
      ["How many red lamps hung over the fruit stall?",["Four","Two","Six"]],
      ["What were the two seated people doing?",["Playing a board game","Eating noodles","Reading newspapers"]],
      ["What did the notice announce?",["Redevelopment","Road works","A street festival"]],
      ["What was on the trolley?",["Cardboard boxes","Vegetables","Gas canisters"]]],
    ask:"What did you notice first, and what did you miss completely?" },

  9: { type:"walk", title:"You run the renewal project", desc:"Four decisions, three things to balance. You can’t please everyone.",
    meters:["New homes","Community","Budget"],
    steps:[
      ["The old blocks are in poor repair. What do you do?",[
        ["Knock them down and rebuild",[22,-20,5],"More homes are coming, but neighbours are scattered across the city."],
        ["Repair them and keep them",[-5,16,-14],"People stay. The bill is high and there are few new homes."],
        ["Rebuild half, keep half",[9,2,-6],"Nobody is delighted, and nobody is furious."]]],
      ["A family shop can’t afford the new rent.",[
        ["Pay compensation so they can move",[0,-8,-10],"They accept, and close for good."],
        ["Reserve low-rent units for old shops",[0,16,-14],"The shop stays, and so do its regulars."],
        ["Let the market decide",[0,-18,12],"A chain store moves in within a month."]]],
      ["Residents want a say in the design.",[
        ["Hold monthly planning workshops",[-6,16,-6],"It is slow and noisy, and the plan gets better."],
        ["Show an exhibition and collect comments",[0,3,-2],"You receive hundreds of comments and change the paving."],
        ["Announce the finished plan",[8,-14,4],"You save a year. Banners go up on the old blocks."]]],
      ["One plot is left.",[
        ["A shopping mall",[0,-10,22],"The accounts look healthy again."],
        ["Public housing",[22,6,-16],"Hundreds of families get a home."],
        ["A community and heritage centre",[0,20,-14],"The district keeps a place to remember itself."]]]],
    end:m=>{const l=m.indexOf(Math.min(...m));return [
      ["Homes paid the price","You protected other things, but few people gained a home."],
      ["Community paid the price","The district is newer, but the networks that held it together are weaker."],
      ["The budget paid the price","You protected people and places. Now someone has to find the money."]][l];},
    ask:"Which decision would the residents have made differently?" },

  10: { type:"order", title:"Rebuild the timeline", desc:"Tap these Kwun Tong events in order, earliest first.",
    items:[
      ["The town centre is built for a growing industrial district","1960s"],
      ["Redevelopment of the town centre is announced","1998"],
      ["The Urban Renewal Authority starts the project","2007"],
      ["Fly the Flyover 01 opens under the Kwun Tong Bypass","2013"],
      ["The Yue Man Square mall opens","2021"]],
    ask:"What would you do if your home was under redevelopment for this long?" },

  11: { type:"reels", title:"Memory machine", desc:"Spin for an object, a place and a storyteller. Then write one or two sentences in their voice.",
    reels:[
      ["An old ferry ticket","A mooncake tin","A school badge","A handwritten shop sign","A plastic stool","A photo with no date"],
      ["a public housing corridor","the Star Ferry Pier","a wet market at closing time","a rooftop","a park on a Sunday","a street about to be redeveloped"],
      ["a grandparent","a night-shift worker","a newcomer to Hong Kong","a shopkeeper","a domestic worker on her day off","a child"]],
    ask:"Whose voice did you have to imagine? How could you find out what they would really say?" },

  12: { type:"sort", title:"Who is the art for?", desc:"Is each project bottom-up or top-down? Swipe or tap.",
    bins:["Bottom-up","Top-down"],
    cards:[
      ["Artists and neighbours make work against the demolition of their street",0,"Residents are part of it and shape what it says."],
      ["A developer buys a giant sculpture for its mall entrance",1,"It is made for shoppers, and locals had no part in it."],
      ["Activists turn a back street into a temporary football pitch",0,"People made the public space they were missing."],
      ["A property company pays for murals in an area where rents are rising",1,"This could be artwashing: art that makes change look friendly."],
      ["Artists and villagers make art together in a disused school",0,"The making is shared, not only the result."],
      ["A public arts body provides a shopfront for a community art group",2,"Woofer Ten worked this way. The money came from above and the work came from the neighbourhood."]],
    end:(k,t)=>[`${k} of ${t}`,"The useful question is often not who paid, but who got to decide."],
    ask:"Think of one artwork you pass often. Who decided it should be there?" },

  14: { type:"match", title:"Who said what?", desc:"The whole course in six pairs. Tap a name, then an idea.",
    pairs:[
      ["Henri Lefebvre","The right to the city"],
      ["Saskia Sassen","The global city"],
      ["Michel de Certeau","Walking in the city"],
      ["M. Christine Boyer","The city of collective memory"],
      ["Barrie Shelton","The volumetric city"],
      ["Louis Wirth","Urbanism as a way of life"]],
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
.count{font-size:15px;color:var(--ink2)}
.askq{font:600 19px/1.35 var(--round);margin:4px 0 12px}
.opt{display:block;width:100%;padding:13px 16px;margin-top:8px;border-radius:14px;background:var(--fill);font-size:16px;line-height:1.35;font-weight:500}
.opt:disabled{cursor:default;color:inherit}
.opt.picked{background:var(--tint);color:var(--on-tint)}
.opt.good{background:#BFE8CC;color:#0B3B1E}
.opt.bad{background:#FFD0CB;color:#5A120B}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.two .opt{text-align:center;margin:0;font-weight:600}
.flip{display:grid;place-items:center;min-height:170px;margin-top:8px;padding:24px;border-radius:20px;background:var(--c);color:#1C1C1E;
  font:600 21px/1.3 var(--round);text-align:center;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.fb{margin-top:14px}
.res{font:700 25px/1.2 var(--round)}
.bring{margin-top:14px!important;padding:13px 15px;border-radius:14px;background:var(--fill)}
.meter{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:center;font-size:15px;margin-bottom:7px}
.meter i{height:10px;border-radius:5px;background:var(--fill);overflow:hidden}
.meter b{display:block;height:100%;background:var(--tint);border-radius:5px;transition:width .4s}
.scene{display:block;width:100%;height:auto;border-radius:14px}
.scene.cam{touch-action:none;cursor:move}
.roll{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.roll svg{display:block;width:100%;background:#fff;padding:5px 5px 14px;box-shadow:0 1px 5px rgba(0,0,0,.25)}
.clock{height:8px;border-radius:4px;background:var(--fill);overflow:hidden;margin-bottom:10px}
.clock b{display:block;height:100%;background:var(--tint)}
.build{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:end}
.stack10{display:flex;flex-direction:column-reverse;gap:2px;min-height:298px;border-bottom:6px solid var(--ink2)}
.stack10 span{height:27px;display:grid;place-items:center;border-radius:4px;color:#1C1C1E;font-size:13px;font-weight:600}
.kinds .opt{display:flex;align-items:center;gap:9px;padding:9px 11px;margin-top:6px;font-size:15px}
.kinds i{flex:none;width:16px;height:16px;border-radius:4px}
.pairs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pairs .opt{padding:11px;font-size:15px;margin:0 0 8px;min-height:58px}
.reel{padding:12px 15px;border-radius:12px;background:var(--c);color:#1C1C1E;font:600 18px/1.3 var(--round);margin-bottom:6px}
.stage textarea{display:block;width:100%;min-height:110px;margin-top:12px;padding:12px;border-radius:14px;border:1px solid var(--sep);background:var(--card);color:var(--ink);font:inherit}
`}));

/* Progress, saved on the student's own device */
const KEY = "cus3322-play";
let S = {g:{}, q:{}, s:""};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} marks(); };

const week = n => WEEKS.find(w => w.n === n);
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const one = a => a[Math.floor(Math.random() * a.length)];
const focus = st => st.focus({preventScroll:true});

function add(st, label, fn){
  const b = document.createElement("button");
  b.className = "btn main"; b.textContent = label; b.onclick = fn;
  st.append(b); b.focus({preventScroll:true});
}
function end(st, n, [title, text], extra = ""){
  S.g[n] = 1; save();
  st.innerHTML = `${extra}<p class="res">${title}</p><p>${text}</p><p class="bring"><strong>Bring to class:</strong> ${GAMES[n].ask}</p><button class="btn" data-play="game">Play again</button>`;
  focus(st);
}

/* A street drawn for the photo and memory games */
const person = (x, f, h, c) => `<rect x="${x - 9}" y="${f - h + 15}" width="18" height="${h - 15}" rx="8" fill="${c}"/><circle cx="${x}" cy="${f - h + 8}" r="8" fill="#B98563"/><path d="M${x - 8} ${f - h + 7}a8 8 0 0116 0z" fill="#2B2320"/>`;
const label = (x, y, s, t, c) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;
const THINGS = {
  cafe:{size:[130,110], name:"the new cafe", draw:() => `<rect width="130" height="110" fill="#F6F1E6"/><rect width="130" height="26" fill="#2F4A43"/>${label(65,19,16,"COFFEE","#fff")}<rect x="10" y="38" width="66" height="48" fill="#8FB7C4"/><rect x="88" y="38" width="32" height="72" fill="#2F4A43"/>`},
  shop:{size:[120,110], name:"the old hardware shop", draw:() => `<rect width="120" height="110" fill="#6C7A86"/><rect width="120" height="26" fill="#B3312C"/>${label(60,20,17,"五金","#fff")}<path d="M8 38h104M8 50h104M8 62h104M8 74h104M8 86h104M8 98h104" stroke="#94A1AC" stroke-width="4"/>`},
  stall:{size:[150,95], name:"the fruit stall", draw:k => {
    let s = `<path d="M6 12v80M144 12v80" stroke="#555" stroke-width="4"/><path d="M0 0h150l-6 24H6z" fill="#2E7D5B"/><path d="M30 0h30l-2 24H32zM90 0h30l-4 24H92z" fill="#fff"/>`;
    for (let i = 0; i < k; i++) { const x = 150 * (i + .5) / k; s += `<path d="M${x} 24v9" stroke="#333" stroke-width="2"/><path d="M${x - 10} 45l5-12h10l5 12z" fill="#E0312F"/>`; }
    s += `<rect y="68" width="150" height="27" fill="#8A5A3B"/>`;
    for (let i = 0; i < 9; i++) s += `<circle cx="${11 + i * 16}" cy="63" r="7" fill="${["#E58A00","#D6452F","#7BA63B"][i % 3]}"/>`;
    return s; }},
  notice:{size:[102,62], name:"the redevelopment notice", draw:() => `<rect x="1" y="1" width="100" height="60" fill="#fff" stroke="#C0392B" stroke-width="4"/>${label(51,26,17,"NOTICE","#C0392B")}${label(51,47,12,"Redevelopment","#222")}`},
  crane:{size:[90,110], name:"the crane", draw:() => `<path d="M20 110V10M2 24h86M20 10l52 14M78 24v28" stroke="#D9822B" stroke-width="5" fill="none"/>`},
  laundry:{size:[90,34], name:"the laundry", draw:() => `<path d="M0 3h90" stroke="#444" stroke-width="2"/><path d="M6 3h20v26H6z" fill="#5FB6E5"/><path d="M34 3h22v20H34z" fill="#fff"/><path d="M64 3h18v30H64z" fill="#E58FBF"/>`},
  chess:{size:[90,62], name:"the two people playing a board game", draw:() => `${person(12,62,48,"#4C6FA8")}${person(78,62,48,"#8C5E9E")}<path d="M36 42v20M54 42v20" stroke="#5E3F2A" stroke-width="4"/><rect x="25" y="36" width="40" height="7" fill="#D9B07A"/><circle cx="33" cy="33" r="3.500" fill="#C0392B"/><circle cx="45" cy="33" r="3.500" fill="#222"/><circle cx="57" cy="33" r="3.500" fill="#C0392B"/>`},
  trolley:{size:[88,66], name:"the person with the trolley", draw:() => `${person(12,66,62,"#3F7D6B")}<path d="M22 32h10v26h52" stroke="#444" stroke-width="4" fill="none"/><path d="M37 38h44v18H37zM42 22h34v15H42zM46 8h26v13H46z" fill="#BC8A55" stroke="#8B6138" stroke-width="2"/><circle cx="42" cy="61" r="5" fill="#222"/><circle cx="76" cy="61" r="5" fill="#222"/>`},
  tourist:{size:[36,72], name:"the person taking a photo", draw:() => `${person(13,72,70,"#D9822B")}<rect x="18" y="12" width="16" height="11" rx="2" fill="#222"/><circle cx="28" cy="17.500" r="3.500" fill="#8FB7C4"/>`},
  child:{size:[50,50], name:"the child with a ball", draw:() => `${person(12,50,44,"#D8407C")}<circle cx="39" cy="42" r="8" fill="#fff" stroke="#222" stroke-width="2"/>`},
  cat:{size:[34,22], name:"the cat", draw:() => `<path d="M4 16q-6-9 0-13" stroke="#333" stroke-width="3" fill="none"/><ellipse cx="14" cy="15" rx="11" ry="6" fill="#333"/><path d="M21 11V2l4 3h4l3-3v9a5.500 5.500 0 01-11 0z" fill="#333"/>`}
};
const STREET_A = [["crane",496,4],["laundry",28,116],["cafe",14,165],["notice",149,192],["stall",256,180],["shop",412,165],["cat",424,254],["chess",506,262],["tourist",70,258],["trolley",150,268],["child",300,284]];
const STREET_B = [["laundry",330,108],["stall",16,180],["shop",186,165],["notice",322,192],["cafe",440,165],["cat",270,254],["child",128,284],["chess",222,270],["trolley",428,268]];
function street(list, lamps){
  let s = `<rect width="600" height="340" fill="#CFE6F2"/>`;
  [[0,40,200,"#E8B9A4"],[200,66,212,"#AFCDB9"],[412,112,188,"#EBD796"]].forEach(([x, y, w, c]) => {
    if (list[0][0] === "crane" && x === 412) s += `<g transform="translate(${list[0][1]} ${list[0][2]})">${THINGS.crane.draw()}</g>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${275 - y}" fill="${c}"/>`;
    for (let wy = y + 14; wy < 146; wy += 34) for (let wx = x + 14; wx < x + w - 20; wx += 35) s += `<rect x="${wx}" y="${wy}" width="20" height="18" fill="#6E8796" opacity=".65"/>`;
  });
  s += `<rect y="275" width="600" height="65" fill="#C3C6CC"/>`;
  return s + list.filter(t => t[0] !== "crane").map(([k, x, y]) => `<g transform="translate(${x} ${y})">${THINGS[k].draw(lamps)}</g>`).join("");
}

/* Games */
const PLAY = {
  sort(st, g, n){
    let i = 0, hit = 0;
    const show = () => {
      if (i === g.cards.length) return end(st, n, g.end(hit, g.cards.length));
      const c = g.cards[i];
      st.innerHTML = `<p class="count">${i + 1} of ${g.cards.length}</p><div class="flip">${c[0]}</div><div class="two"><button class="opt" data-b="0">${g.bins[0]}</button><button class="opt" data-b="1">${g.bins[1]}</button></div>`;
      const card = st.querySelector(".flip"), two = st.querySelector(".two");
      let x0 = null, dx = 0, over = false;
      const choose = b => {
        if (over) return;
        over = true;
        const right = c[1] === 2 || c[1] === b;
        if (g.open ? b === 0 : right) hit++;
        const word = g.open ? `You said: ${g.bins[b].toLowerCase()}.` : c[1] === 2 ? "It could be either." : right ? "Yes." : `Not quite. This one is ${g.bins[c[1]].toLowerCase()}.`;
        card.style.transform = "";
        two.remove();
        st.insertAdjacentHTML("beforeend", `<p class="fb"><strong>${word}</strong> ${c[2]}</p>`);
        i++;
        add(st, i === g.cards.length ? "See result" : "Next", show);
      };
      two.onclick = e => { const b = e.target.closest("button"); if (b) choose(+b.dataset.b); };
      card.onpointerdown = e => { if (!over) { x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); } };
      card.onpointermove = e => { if (x0 === null || over) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; };
      card.onpointerup = card.onpointercancel = e => {
        if (x0 === null) return;
        x0 = null;
        if (e.type === "pointerup" && Math.abs(dx) > 70) choose(dx < 0 ? 0 : 1); else card.style.transform = "";
      };
    };
    show();
  },

  walk(st, g, n){
    const m = g.meters.map(() => 50);
    let i = 0;
    const bars = () => g.meters.map((x, k) => `<div class="meter"><span>${x}</span><i><b style="width:${m[k]}%"></b></i></div>`).join("");
    const show = () => {
      if (i === g.steps.length) return end(st, n, g.end(m), bars());
      const [text, opts] = g.steps[i];
      st.innerHTML = `${bars()}<p class="count">${i + 1} of ${g.steps.length}</p><p class="askq">${text}</p>${opts.map((o, k) => `<button class="opt" data-k="${k}">${o[0]}</button>`).join("")}`;
      st.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const o = opts[+b.dataset.k];
        o[1].forEach((d, k) => m[k] = Math.max(4, Math.min(100, m[k] + d)));
        st.querySelectorAll(".opt").forEach(x => x.disabled = true);
        b.classList.add("picked");
        st.querySelectorAll(".meter b").forEach((x, k) => x.style.width = m[k] + "%");
        st.insertAdjacentHTML("beforeend", `<p class="fb">${o[2]}</p>`);
        i++;
        add(st, i === g.steps.length ? "See result" : "Next", show);
      });
    };
    show();
  },

  pick(st, g, n){
    const on = new Set();
    st.innerHTML = `<p class="count"></p>${g.items.map((x, k) => `<button class="opt" aria-pressed="false" data-k="${k}">${x[0]}</button>`).join("")}<button class="btn main" disabled>Open the square</button>`;
    const go = st.querySelector(".btn"), count = st.querySelector(".count");
    const draw = () => { count.textContent = `${on.size} of ${g.limit} chosen`; go.disabled = on.size !== g.limit; go.style.opacity = go.disabled ? .45 : 1; };
    st.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const k = +b.dataset.k;
      if (on.has(k)) on.delete(k);
      else if (on.size < g.limit) on.add(k);
      else { count.textContent = "The square is full. Tap a choice to remove it."; return; }
      b.classList.toggle("picked", on.has(k)); b.setAttribute("aria-pressed", on.has(k)); draw();
    });
    go.onclick = () => end(st, n, ["Your square is open", `There was no room for ${g.items.filter((x, k) => !on.has(k)).map(x => x[1]).join("; ")}.`]);
    draw();
  },

  tower(st, g, n){
    const t = [];
    const floors = () => t.map(k => `<span style="background:${g.kinds[k][1]}">${g.kinds[k][0]}</span>`).join("");
    st.innerHTML = `<p class="count"></p><div class="build"><div class="stack10"></div><div class="kinds">${g.kinds.map((x, k) => `<button class="opt" data-k="${k}"><i style="background:${x[1]}"></i>${x[0]}</button>`).join("")}<button class="opt" data-k="undo">Undo</button></div></div>`;
    const draw = () => { st.querySelector(".stack10").innerHTML = floors(); st.querySelector(".count").textContent = `${t.length} of ${g.floors} floors`; };
    st.querySelector(".kinds").onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.k === "undo") t.pop(); else if (t.length < g.floors) t.push(+b.dataset.k);
      draw();
      if (t.length < g.floors) { const x = st.querySelector(":scope>.btn"); if (x) x.remove(); }
      else if (!st.querySelector(":scope>.btn")) add(st, "Open the building", () => {
        const homes = t.filter(k => k === 0).length, shared = t.filter(k => k >= 1 && k <= 3).length;
        const r = homes >= 8 ? ["A tower of front doors", "You housed the most people. The lift may be the only place they meet."]
          : homes === 0 ? ["A block that empties at night", "It is busy by day, but nobody lives here."]
          : shared >= 4 ? ["A village in the air", "You gave up homes for shared floors. Some people would call that a waste of space."]
          : shared === 0 ? ["Everything has a price", "Every floor is a home, a business or a parking space. Nothing is shared."]
          : ["A typical Hong Kong mix", "Homes, work and shared life sit on top of each other, as they do across the city."];
        end(st, n, r, `<div class="stack10" style="max-width:220px;margin-bottom:16px">${floors()}</div>`);
      });
    };
    draw();
  },

  frame(st, g, n){
    const W = 210, H = 150, scene = street(STREET_A, 5), shots = [];
    let x = 195, y = 95;
    st.innerHTML = `<svg class="scene cam" viewBox="0 0 600 340" tabindex="0" role="group" aria-label="Street scene with a camera frame. Drag the frame or use the arrow keys to move it.">${scene}<path class="dim" fill-rule="evenodd" fill="#000" opacity=".45"/><rect class="vf" width="${W}" height="${H}" fill="none" stroke="#fff" stroke-width="5"/></svg><div class="roll"></div><button class="btn main">Take photo 1 of 3</button>`;
    const svg = st.querySelector("svg"), roll = st.querySelector(".roll"), btn = st.querySelector(".btn");
    const move = (nx, ny) => {
      x = Math.max(0, Math.min(600 - W, nx)); y = Math.max(0, Math.min(340 - H, ny));
      svg.querySelector(".dim").setAttribute("d", `M0 0H600V340H0zM${x} ${y}h${W}v${H}h-${W}z`);
      svg.querySelector(".vf").setAttribute("x", x); svg.querySelector(".vf").setAttribute("y", y);
    };
    const at = e => { const r = svg.getBoundingClientRect(); move((e.clientX - r.left) * 600 / r.width - W / 2, (e.clientY - r.top) * 340 / r.height - H / 2); };
    let down = false;
    svg.onpointerdown = e => { down = true; svg.setPointerCapture(e.pointerId); at(e); };
    svg.onpointermove = e => { if (down) at(e); };
    svg.onpointerup = svg.onpointercancel = () => { down = false; };
    svg.onkeydown = e => {
      const d = {ArrowLeft:[-20,0], ArrowRight:[20,0], ArrowUp:[0,-20], ArrowDown:[0,20]}[e.key];
      if (d) { e.preventDefault(); move(x + d[0], y + d[1]); }
    };
    btn.onclick = () => {
      shots.push([x, y]);
      roll.insertAdjacentHTML("beforeend", `<svg viewBox="${x} ${y} ${W} ${H}" role="img" aria-label="Your photo ${shots.length}">${scene}</svg>`);
      if (shots.length < 3) { btn.textContent = `Take photo ${shots.length + 1} of 3`; return; }
      const missed = STREET_A.filter(([k, tx, ty]) => {
        const cx = tx + THINGS[k].size[0] / 2, cy = ty + THINGS[k].size[1] / 2;
        return !shots.some(s => cx >= s[0] && cx <= s[0] + W && cy >= s[1] && cy <= s[1] + H);
      }).map(t => THINGS[t[0]].name);
      end(st, n, missed.length ? ["Your street, in three photos", `You left out ${missed.join(", ")}.`] : ["You fitted everything in", "All eleven details made it into your photos. But does each photo still have a point?"], `<div class="roll">${roll.innerHTML}</div>`);
    };
    move(x, y);
  },

  recall(st, g, n){
    const pic = `<svg class="scene" viewBox="0 0 600 340" role="img" aria-label="A busy street with shops, a fruit stall, a notice and several people">${street(STREET_B, 4)}</svg>`;
    st.innerHTML = `<div class="clock"><b style="width:100%"></b></div>${pic}`;
    const t0 = Date.now(), bar = st.querySelector(".clock b");
    let i = 0, hit = 0, timer = 0;
    const ask = () => {
      clearInterval(timer);
      if (i === g.questions.length) return end(st, n, [`You remembered ${hit} of ${g.questions.length}`, "Here is the street again. In the field, you can look twice. Take notes as you go."], pic + "<br>");
      const [q, o] = g.questions[i];
      st.innerHTML = `<p class="count">${i + 1} of ${g.questions.length}</p><p class="askq">${q}</p>${mix(o).map(x => `<button class="opt">${x}</button>`).join("")}`;
      focus(st);
      st.querySelectorAll(".opt").forEach(b => b.onclick = () => { if (b.textContent === o[0]) hit++; i++; ask(); });
    };
    timer = setInterval(() => {
      if (!bar.isConnected) return clearInterval(timer);
      const left = 1 - (Date.now() - t0) / (g.seconds * 1000);
      bar.style.width = Math.max(0, left * 100) + "%";
      if (left <= 0) ask();
    }, 100);
  },

  order(st, g, n){
    let k = 0, miss = 0;
    st.innerHTML = `<p class="count">Which came first?</p><div class="tl"></div><div class="left">${mix(g.items.map((x, i) => i)).map(i => `<button class="opt" data-i="${i}">${g.items[i][0]}</button>`).join("")}</div>`;
    const msg = st.querySelector(".count"), line = st.querySelector(".tl");
    st.querySelector(".left").onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (+b.dataset.i !== k) { miss++; msg.textContent = "Something else came before that. Try another."; return; }
      b.disabled = true; b.classList.add("good");
      b.innerHTML = `<strong>${g.items[k][1]}</strong> ${g.items[k][0]}`;
      line.append(b); k++;
      msg.textContent = "Right. What came next?";
      if (k === g.items.length) {
        const extra = line.innerHTML + "<br>";
        end(st, n, [miss ? `Done, with ${miss} wrong ${miss === 1 ? "turn" : "turns"}` : "A perfect timeline", "The town centre took decades to change. People lived, traded and waited there the whole time."], extra);
      }
    };
  },

  reels(st, g, n){
    let r = [];
    st.innerHTML = `<div class="spin" aria-live="polite"></div><button class="btn" data-x="spin">Spin again</button><textarea maxlength="400" aria-label="Your story" placeholder="‘I kept it because…’"></textarea><button class="btn main" data-x="keep">Save my story</button>`;
    const box = st.querySelector("textarea");
    box.value = S.s || "";
    const spin = () => { r = g.reels.map(one); st.querySelector(".spin").innerHTML = `<div class="reel">${r[0]}</div><div class="reel">found in ${r[1]}</div><div class="reel">remembered by ${r[2]}</div>`; };
    st.querySelector("[data-x=spin]").onclick = spin;
    st.querySelector("[data-x=keep]").onclick = () => {
      const text = box.value.trim();
      if (!text) { box.placeholder = "Write one sentence first, then save."; box.focus(); return; }
      S.s = text;
      end(st, n, ["Your story is saved", ""]);
      const p = st.querySelector(".res").nextElementSibling;
      p.textContent = `‘${text}’ It is saved on this device only.`;
    };
    spin();
  },

  match(st, g, n){
    let pick = {}, left = g.pairs.length, miss = 0;
    const col = s => `<div>${mix(g.pairs.map((p, i) => i)).map(i => `<button class="opt" data-s="${s}" data-i="${i}">${g.pairs[i][s]}</button>`).join("")}</div>`;
    st.innerHTML = `<p class="count">Tap one on each side</p><div class="pairs">${col(0)}${col(1)}</div>`;
    const msg = st.querySelector(".count");
    st.querySelector(".pairs").onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      const s = b.dataset.s;
      if (pick[s]) pick[s].classList.remove("picked");
      pick[s] = b; b.classList.add("picked");
      if (!pick[0] || !pick[1]) return;
      const ok = pick[0].dataset.i === pick[1].dataset.i;
      [pick[0], pick[1]].forEach(x => { x.classList.remove("picked"); if (ok) { x.disabled = true; x.classList.add("good"); } });
      pick = {};
      if (ok) left--; else miss++;
      msg.textContent = ok ? "That’s a pair." : "Those don’t go together. Try again.";
      if (!left) end(st, n, [miss ? `All matched, with ${miss} wrong ${miss === 1 ? "try" : "tries"}` : "All matched, first time", "These six ideas are useful tools for your presentation."]);
    };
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
  const best = S.q[n] === undefined ? "" : ` Your best score is ${S.q[n]} of ${QUIZ[n].length}.`;
  const desc = isGame ? g.desc : `${QUIZ[n].length} questions, just for practice.${best}`;
  const icon = isGame ? '<path d="M8 5l11 7-11 7z"/>' : '<path d="M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7"/>';
  return `<section class="play ${kind}" data-n="${n}" style="--c:${color(w)}"><div class="phead"><span class="pic"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></span><div><h3>${title}</h3><p>${desc}</p></div></div>
    <div class="stage" tabindex="-1">${closed ? "<p>Opens on the day of the lecture.</p>" : `<button class="btn main" data-play="${kind}">${isGame ? "Play" : "Start quiz"}</button>`}</div></section>`;
}
const plainWeek = weekHTML;
weekHTML = n => {
  let h = plainWeek(n);
  if (GAMES[n]) h = h.replace("</ul>", x => x + card(n, "game"));
  if (QUIZ[n]) h = h.replace('<div class="pager">', x => card(n, "quiz") + x);
  return h;
};

document.addEventListener("click", e => {
  const b = e.target.closest("[data-play]");
  if (!b) return;
  const box = b.closest(".play"), st = box.querySelector(".stage"), n = +box.dataset.n;
  if (!st.dataset.on) {
    st.dataset.on = "1";
    /* Dragging inside a game should not close the week sheet on phones */
    ["touchstart", "touchend"].forEach(t => st.addEventListener(t, x => x.stopPropagation(), {passive:true}));
  }
  if (b.dataset.play === "game") PLAY[GAMES[n].type](st, GAMES[n], n); else quiz(st, n);
});

/* Show progress in the list of weeks */
function marks(){
  document.querySelectorAll("#weeklist a").forEach(a => {
    const s = a.querySelector("small"), n = +a.dataset.n;
    if (!s.dataset.base) s.dataset.base = s.textContent;
    s.textContent = s.dataset.base + (S.g[n] ? ", game played" : "") + (S.q[n] !== undefined ? `, quiz ${S.q[n]}/${QUIZ[n].length}` : "");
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
