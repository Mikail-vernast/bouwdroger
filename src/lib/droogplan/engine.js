/**
 * GEGENEREERD BESTAND — niet met de hand aanpassen.
 *
 * De rekenkern van "Vernast · Droogplan" versie 35.51, overgenomen door
 * `scripts/droogplan-sync.mjs`. Het gereedschap is de bron; een rekenregel
 * wijzigen doe je daar en haal je hier binnen met:
 *
 *   node scripts/droogplan-sync.mjs <pad naar het HTML-bestand>
 *
 * `node scripts/droogplan-sync.mjs --check` faalt wanneer dit bestand afwijkt
 * van de vingerafdruk in `engine-versie.json`.
 */
/* eslint-disable */
const MATERIALS = {
  cement:{name:'Traditionele cementchape', water:1, ref:5, days:27, exponent:1.30},
  gips:{name:'Gipspleister', water:3.5, ref:1, days:21, exponent:1}
};
// Historische hypothesen. Uitsluitend voor het interne bronnenoverzicht.
const UNFINISHED = {
  anhydriet:{name:'Anhydrietchape', former:.8},
  snel:{name:'Sneldrogende chape', former:.6},
  kalk:{name:'Kalkcementpleister', former:2.4}
};
const FACTORS={rij:.76,half:.88,open:1,app:.72,bungalow:1};
const PRESETS={
 single:{phases:[2.944],three:false},single20:{phases:[3.68],three:false},two:{phases:[2.944,2.944],three:false},tri16:{phases:[2.944,2.944,2.944],three:true},
 tri25:{phases:[4.6,4.6,4.6],three:true},tri32:{phases:[5.888,5.888,5.888],three:true},tri63:{phases:[11.592,11.592,11.592],three:true},unknown:null,none:null
};
const SOURCES={

 gypsumBE:'https://www.buildwise.be/nl/help-center/faq/wachttijd-aanbrengen-afwerking-op-binnenbepleistering/',

 eco170Climate:'https://de.trotec.com/shop/luftentfeuchter-ttk-170-eco.html',
 eco380Climate:'https://en.trotec.com/shop/ttk-380-eco-commercial-dehumidifier.html',
 ibfMix:'https://www.ibf-troisdorf.de/files/Ausgleichsfeuchte_Zementestriche.pdf#page=3',


 gypsumWater:'https://www.buildwise.be/media/df5lf0ya/contact_nl_04_2010.pdf#page=14',







 bwResin:'https://www.buildwise.be/media/zlmpzubs/contact_nl_03_2017.pdf#page=21',






 ttvOld:'https://it.trotec.com/fileadmin/downloads/Broschueren/TRT-MAKAT-WM-IT.pdf#page=95',
 daylightVL:'https://codex.vlaanderen.be/PrintDocument.ashx?id=1038765',
 daylightAnt:'https://www.antwerpen.be/docs/Stad/Stadsvernieuwing/Bestemmingsplannen/SVO_11002_233_10007_00005/SVO_11002_233_10007_00005_0016Daglichttoetr_sv.html',
 airStudy:'https://doi.org/10.1007/s10853-014-8807-x',
 heatStudy:'https://repositum.tuwien.at/handle/20.500.12708/136035',
 vapourTable:'https://www.fao.org/4/X0490e/x0490e0j.htm',
 ttvShop:'https://nl.trotec.com/shop/ventilator-ttv-4500.html',
 ttv008:'https://www.baushop-express.com/amfile/file/download/file/2906/product/33433/#page=9',
 ttvNew:'https://se.trotec.com/fileadmin/downloads/Ventilation/TTV4500_4500HP_7000/TRT-BA-TTV4500-TTV4500HP-TTV7000-TC-010-NL.pdf#page=9',

 systemHeat:'https://www.buildwise.be/nl/help-center/faq/opstartprotocol-voor-het-betegelen-bij-verwarmde-vloeren/',
 artifact:'https://claude.ai/artifact/XvgTeexMxAGLEdhJJ6B8x4',
 trotec:'https://danthermpublicfiles.blob.core.windows.net/en-trotec-guides/DG-TTK-S-series-Product-Guide-EN.pdf',



 gips:'https://www.buildwise.be/media/dquawfnv/contact_nl_02_2011.pdf#page=16',

 tegel:'https://www.buildwise.be/media/10pjebo3/contact_nl_04_2011.pdf#page=16',

};
// Sleutels en standaarden voor de gedeelde rekentabellen.
// De keuze geldt voor de pakketzoeker, de huur, het rekenblad en de voorraad.
// De tweede berekening behoudt de toestellen en de voeding van het advies.
const DEFAULT_CAPACITY_MODE='commercial';
const USAGE_PROFILES={
 heated:['Eigen verwarming','useHeated',95],
 limited:['Beperkte verwarming','useLimited',90],
 unheated:['Geen eigen verwarming','useUnheated',80]
};
function planMode(s){return s.capacityMode??DEFAULT_CAPACITY_MODE;}
// Eén startwaarde vóór huurwarmte. De koudeproef gebruikt dezelfde keuze op het koudere scenario.
function floorAtStart(s){
 return s.under==='ja'&&s.floorHeatMode==='vrij'&&(s.floorHeatDay??0)===0;
}
function startTemperature(s){
 return floorAtStart(s)?s.floorHeatTemp:s.baseTemp;
}
function utilizationRule(s){
 if(planMode(s)!=='commercial')return null;
 return {profile:s.capacityProfile??'auto',own:s.heat==='ja'&&!s.siteHeatingPending,limited:s.heat==='ja'&&s.limitedHeating===true,
  floorDay:s.under==='ja'&&s.floorHeatMode==='vrij'?(s.floorHeatDay??0):null,
  rates:Object.fromEntries(Object.entries(USAGE_PROFILES).map(([id,[,key]])=>[id,driver(s,key)]))};
}
function activeProfile(rule,elapsed){
 if(rule.profile!=='auto')return rule.profile;
 // Huurkachels zijn geen eigen verwarming. Een vrijgegeven vloer die later
 // inschakelt, wijzigt de inzet pas vanaf de ingevoerde startdag.
 if(rule.floorDay!=null&&elapsed>=rule.floorDay-1e-9&&(!rule.limited||rule.floorDay>0))return 'heated';
 if(rule.own)return rule.limited?'limited':'heated';
 return 'unheated';
}
function commercialMax(d){
 if(d.kind!=='droger')return 0;
 const known=fixedCapacity(d)??d.trialTtkMax;
 if(positive(known))return known;
 // Voor een eigen model zonder vast maximum gebruiken we het hoogste fichepunt.
 const points=Array.isArray(d.points)?d.points.map(p=>p?.[2]):[];
 const matrix=Array.isArray(d.curve?.l)?d.curve.l.flat():[];
 return Math.max(0,...[d.nom,d.cap20,...points,...matrix].filter(positive));
}
function maximumYield(d,t){
 const [min,max]=tempBounds(d),[lo,hi]=rhBounds(d);
 const maxRate=commercialMax(d);
 if(!Number.isFinite(t)||t<min||t>max||d.airflow===0)return ()=>0;
 return rh=>Number.isFinite(rh)&&rh>=lo&&rh<=hi?maxRate:0;
}
const DRIVERS={
 heatAreaOne:['Richtlijn voor één elektrische huurkachel tot en met','m² vloer',80,1,2999,'Interne planningsgrens per verbonden droogzone. Bij 2,6 m hoogte, 1,5 W/m³/K warmteverlies en 12 vollasturen per dag geeft 2,5 kW op 80 m² ongeveer 4 °C berekende stijging vóór thermostaatbegrenzing.'],
 heatAreaTwo:['Richtlijn voor twee elektrische huurkachels tot en met','m² vloer',160,2,3000,'Boven deze vloeroppervlakte gebruiken we drie elektrische huurkachels bij een onverwarmde start. Het maximum blijft drie per droogzone.'],
 cementWater:['Waterlast cementchape','L/m²/cm',MATERIALS.cement.water,.01,15,'Interne raming tot de referentie van 2,0 CM-%. De waterlast hangt af van recept en einddoel.'],
 gipsWater:['Waterlast gipspleister','L/m²/cm',MATERIALS.gips.water,.01,15,'Buildwise, 500 L aanmaakwater waarvan 350 L verdampt per 100 m² bij 1 cm.'],
 cementDays:['Referentieduur cementchape bij 5 cm','dagen',MATERIALS.cement.days,.1,365,'Interne referentie bij 20 °C en 50% RV. IJking op uitgevoerde werven ontbreekt. In de IBF-proef duurde droging tot 2 CM-% circa 5, 30 en 105 dagen voor cement en zand in de verhoudingen 1:8, 1:6 en 1:4.'],
 cementEquilibrium:['Evenwichtsvocht cementchape','CM-%',1,.3,1.4,'Interne modelwaarde voor de logaritmische droogcurve rond 2 CM-%.'],
 cementTail:['Duur tweede helft chape t.o.v. eerste helft','×',2,1,6,'Interne aanname voor verse cementchape. Bij 2 krijgt de laatste helft van de vochtlast twee derde van de referentieduur. Een hogere waarde legt meer tijd in de eindfase. De totale referentieduur blijft gelijk.'],
 useHeated:['Eigen verwarming','%',USAGE_PROFILES.heated[2],1,100,'Commercieel percentage bij eigen verwarming of vrijgegeven, actieve vloerverwarming.'],
 useLimited:['Beperkte verwarming','%',USAGE_PROFILES.limited[2],1,100,'Bij beperkte eigen verwarming. De temperatuur voor de technische raming is afzonderlijk instelbaar op het rekenblad.'],
 useUnheated:['Geen eigen verwarming · huurkachels','%',USAGE_PROFILES.unheated[2],1,100,'Zonder eigen verwarming, ook wanneer Vernast huurkachels voorziet. De stroomcontrole bepaalt welke opstelling past.'],
 yieldPct:['Technische benutting na klimaatcorrectie','%',100,1,100,'100% gebruikt de klimaatraming binnen de toestelgrenzen. Bij 80% telt 80% van die afvoer mee, bijvoorbeeld als de gemeten opbrengst structureel lager ligt. Dit is geen korting op elektriciteit of huur.'],
 gipsTail:['Duur tweede helft t.o.v. eerste helft','×',2,1,6,'Interne aanname voor vers gips. Bij 2 duurt de afgifte van de laatste helft van de vochtlast minstens tweemaal de referentietijd van de eerste helft. De totale referentieduur blijft gelijk.'],
 gipsDays:['Referentieduur gips bij 1 cm','dagen',MATERIALS.gips.days,.1,365,'Interne afgifteduur bij 20 °C en 50% RV. Startwaarde 21 dagen voor 10 mm. Buildwise noemt bij gunstige omstandigheden 3 à 4 weken tot mogelijke afwerking. Geen gemeten huurduur. Een eindmeting blijft nodig.'],
 cementExponent:['Dikte-exponent cementchape','',MATERIALS.cement.exponent,.1,4,'Interne modelaanname voor de relatie tussen laagdikte en duur.'],
 gipsExponent:['Dikte-exponent gipspleister','',MATERIALS.gips.exponent,.1,4,'Interne modelaanname voor de relatie tussen laagdikte en duur.'],
 wallOpening:['Aftrek ramen, deuren en doorgangen','%',17,0,100,'Zonder eigen waarde volgt de aftrek de raam- en deurraming van het woningtype, voor de volledige woning en voor geselecteerde ruimtes. Een expliciet ingesteld percentage vervangt die raming.'],
 roomShape:['Omtrekfactor ruimte zonder maten','',1.06,1,1.5,'Voor een ruimte waarvan alleen de m² vloer bekend is. Een vierkant heeft de kleinste omtrek van alle rechthoeken. 1,06 hoort bij een rechthoek 2 op 1 en laat een kamer voor kamer ingevoerde woning aansluiten op de geijkte raming voor de volledige woning.'],
 rowGlazing:['Ramen bij onbekende raammaat in een rijwoning','% van netto vloer',13,0,100,'Planningswaarde voor de volledige woning. Vergelijking met maatstaten staat onder Stresstest.'],
 insideDoor:['Binnenopening per bepleisterde zijde','m²',1.785,0,12,'Referentiemaat 0,85 × 2,10 m. Elke geraamde binnendeur telt aan twee zijden.'],
 entranceArea:['Buitendeur van de woning','m²',1.9,0,20,'Eén inkom per woning als raming. Een gekende totale deuroppervlakte krijgt voorrang.'],
 ceilingOpening:['Netto plafondaftrek woning','%',0,0,100,'Bij netto vloer over alle betrokken niveaus valt een gemeenschappelijk trapgat in beide totalen weg. Controleer plafonds aan de grens van de droogzone.'],
 apartmentOpening:['Netto plafondaftrek appartement op één niveau','%',0,0,100,'Uitgangspunt zonder interne trap.'],
 tempStep:['Historische temperatuurstap (inactief)','°C',7,1,25,'Alleen historisch. De pakketduur gebruikt geen versnellingsfactor door verwarming.'],
 fanArea:['Vloeroppervlakte per referentieventilator','m²',80,1,500,'Interne plaatsingsregel. Oppervlakte, kamers en niveaus worden apart getoetst.'],
 fanRooms:['Ruimtes per referentieventilator','',1.5,.1,20,'Interne plaatsingsregel. De indeling en open verbindingen bepalen de werkelijke verdeling.'],
 fanRoomsLimited:['Ruimtes per ventilator bij weinig bruikbare doorgangen','',1.25,1,20,'Interne scenariovergelijking bij vaste plaatsing. Alleen na beoordeling van de luchtweg op het plan.'],
 fanRoomsOpen:['Ruimtes per ventilator bij veel bruikbare doorgangen','',2,1,20,'Interne scenariovergelijking bij vaste plaatsing. Enkel voor open, bruikbare heen- en retourwegen tussen kamers.'],
 fanFlow:['Luchtdebiet per referentieventilator','m³/u',5300,1,50000,'Automatisch het maximale fichedebiet van de Highflow. Een eigen ingestelde norm heeft voorrang. Deze eenheid beschrijft plaatsing.']
};
// Calibrated on development plans. New sites and the partition simulator are holdouts.
const SURFACE_PROFILES={
 rij:{glazing:'rowGlazing',shape:1,slope:0,window:13,exponent:1,doors:1},
 half:{glazing:'halfGlazing',shape:1.02,slope:.04,window:18,exponent:.5,doors:1.05},
 open:{glazing:'openGlazing',shape:1,slope:.04,window:22,exponent:.75,doors:1.10},
 bungalow:{glazing:'bungalowGlazing',shape:1,slope:.04,window:22,exponent:.75,doors:1.10},
 app:{glazing:'appGlazing',shape:1,slope:.02,window:14,exponent:.5,doors:1.10}
};
for(const [type,p] of Object.entries(SURFACE_PROFILES)){
 DRIVERS[p.glazing]=['Raamaandeel bij 80 m² per niveau','% van vloer',p.window,0,100,'Raamopening inclusief kader. De grootte van het niveau bepaalt de schaalcorrectie.'];
 DRIVERS[type+'Shape']=['Basisfactor bruto muur','',p.shape,.7,1.5,'Factor bij gemiddeld 14 m² per ruimte.'];
 DRIVERS[type+'Slope']=['Correctie voor gemiddelde kamergrootte','',p.slope,0,.2,'Toevoeging per verdubbeling ten opzichte van 14 m². Begrensd op één stap naar boven of beneden.'];
 DRIVERS[type+'Exponent']=['Exponent voor raamoppervlakte','',p.exponent,.5,1,'0,5 schaalt met de gevelmaat. 1 schaalt evenredig met de vloer.'];
 DRIVERS[type+'Doors']=['Factor voor binnendeuren','',p.doors,.5,1.5,'Vermenigvuldigt het geraamde aantal binnenopeningen. Eén inkom telt apart.'];
}
function projectShape(s){
 if(s.roomAspect!=null&&positive(s.roomAspect)){
  const root=Math.sqrt(s.roomAspect);
  return (root+1/root)/2;
 }
 if((s.wallMethod??(s.wallFactor!=null?'artifact':'plan'))!=='plan')return 1;
 const n=s.levels.reduce((sum,f)=>sum+f.rooms,0);
 if(!positive(s.area)||!positive(n))return 1;
 return driver(s,s.type+'Shape')+driver(s,s.type+'Slope')*clamp(Math.log2(s.area/n/14),-1,1);
}
function driver(s,k){return s.factorOverrides?.[k]??DRIVERS[k][2];}
function floorFanMinimum(s,level){
 const entry=(s.fixedFanPlaces??[]).find(x=>x.scope===(s.scope==='partial'?'partial':'whole')&&x.level===level);
 return Number.isInteger(entry?.count)&&entry.count>0?entry.count:null;
}
function fixedFanMinimum(s,g){return g.distribution.reduce((n,level)=>n+(floorFanMinimum(s,level.name)??1),0);}
function fanRoomFactor(s){
 const key=s.fanPaths==='limited'?'fanRoomsLimited':s.fanPaths==='open'?'fanRoomsOpen':'fanRooms';
 return driver(s,key);
}
function fanLevelTargets(s,g){
 return g.distribution.map(level=>Math.max(floorFanMinimum(s,level.name)??1,
  Math.ceil(level.area/(s.layout41?driver(s,'fanArea'):(s.factorOverrides?.fanArea??50))-1e-10),Math.ceil(level.rooms/fanRoomFactor(s)-1e-10)));
}
function fanCount(s,g){return fanLevelTargets(s,g).reduce((a,b)=>a+b,0);}
function referenceFlow(s,g){return s.factorOverrides?.fanFlow??g.referenceFanFlow??DRIVERS.fanFlow[2];}
function fleetReferenceFlow(fleet){
 const high=fleet.find(d=>d.id==='high'&&d.kind==='ventilator');
 return (high&&operatingFan(high).flow)||DRIVERS.fanFlow[2];
}
function fanPerLevel(s,g,flow){
 const credit=Math.min(1,flow/referenceFlow(s,g));
 return fanLevelTargets(s,g).map(n=>Math.ceil(n/credit-1e-10));
}
// Allocate fixed seats. Excess flow at one seat cannot supply an inaccessible floor.
function fanCoverage(s,g,fans){
 const target=fanLevelTargets(s,g),filled=target.map(()=>0);
 const total=target.reduce((a,b)=>a+b,0),ref=referenceFlow(s,g);
 for(const {d,n} of fans.slice().sort((a,b)=>b.d.flow-a.d.flow)){
  const credit=Math.min(1,d.flow/ref);
  for(let j=0;j<n;j++){
   let best=-1,gain=0;
   for(let i=0;i<target.length;i++){
    const step=Math.min(credit,target[i]-filled[i]);
    if(step>gain+1e-10||(step>1e-10&&Math.abs(step-gain)<1e-10&&filled[i]/target[i]<filled[best]/target[best])){
     best=i;gain=step;
    }
   }
   if(best<0)break;
   filled[best]+=gain;
  }
 }
 return total?filled.reduce((a,b)=>a+b,0)/total:0;
}
const CASE={type:'rij',area:100,height:2.6,levels:[{name:'Gelijkvloers',rooms:3},{name:'+1',rooms:3}],work:'both',surface:'both',wall:null,ceiling:null,chape:'cement',plaster:'gips',cd:6,pd:1,floorGoal:'tegel',wallGoal:'verf',under:'nee',floorHeatMode:'uit',floorHeatDay:0,floorHeatTemp:20,hireHeat:'nee',weather:'ja',heat:'ja',baseTemp:20,maxTemp:25,powerType:'stop',net:'single',access:'trap',place:'',energyPrice:.35,startOK:'ja',wallFactor:null};
const FLEET=[
 {id:'boost',name:'Boost · TTK 170 S',kind:'droger',airflow:580,stock:14,kw:.6,nom:35.5,volume:225,cost:9,plug:'230',active:true},
 {id:'perf',name:'Performance · TTK 350 S',kind:'droger',airflow:490,stock:9,kw:1.4,nom:63.5,volume:450,cost:12,plug:'230',active:true},
 {id:'ult',name:'Ultimate · TTK 650 S',kind:'droger',airflow:925,stock:4,kw:2.1,nom:88,volume:735,cost:16,plug:'230',active:true,origin:'Trotec S-serie rev. 013 · 88 L/24 u bij 30 °C / 80% RV. Vernast · dagprijs van 14 december 2026.'},
 // Alleen een rekenlimiet zolang de eigen ECO-voorraad niet bevestigd is.
 // nom is het fichepunt bij 30 °C en 80% RV. fixedCapacity leest het aparte maximum.
 {id:'eco170',name:'TTK 170 ECO',kind:'droger',airflow:350,stock:1,kw:.82,runA:3.7,nom:50,volume:230,cost:9,plug:'230',active:true,ecoPending:true,origin:'Trotec ECO TC-015-NL p. 4–5 en 20 · 50 L bij 30 °C en 80% RV · maximaal 52 L/24 u · bereik Trotec België.'},
 {id:'eco380',name:'TTK 380 ECO',kind:'droger',airflow:950,stock:1,kw:.945,runA:4.2,nom:79,volume:500,cost:12,plug:'230',active:true,ecoPending:true,origin:'Trotec ECO TC-015-NL p. 4–5 en 20 · 79 L bij 30 °C en 80% RV · maximaal 80 L/24 u · bereik Trotec België.'},
 {id:'high',name:'Highflow · TTV 4500',kind:'ventilator',setting:'Stand 3',stock:14,kw:.25,flow:5300,cost:4,plug:'230',active:true},
 {id:'turbo',name:'Turboflow · radiaal',kind:'ventilator',article:'1510003031',setting:'Stand 3',stock:8,kw:1.05,runA:5.2,flow:2250,exitSpeed:10,cost:5,plug:'230',active:true,origin:'Trotec TFV 30 S · handleiding 010. Vermogen en bedrijfsstroom op maximale stand.'},
 {id:'heat33',name:'Trotec TEH 30 T · 3,3 kW',article:'1410000205',kind:'kachel',energy:'electric',planBySupply:true,stock:null,kw:3.3,thermal:3.3,runA:15,cost:4,plug:'230',active:true,origin:'Trotec TEH 30 T · art. 1410000205 · fabrieksfiche 3,3 kW en 15 A. Vernast · dagprijs van 14 december 2026.'},
 {id:'heat25',name:'Trotec TEH 20 T · 2,5 kW',article:'1410000203',kind:'kachel',energy:'electric',planBySupply:true,stock:null,kw:2.5,thermal:2.5,runA:11.4,cost:3,plug:'230',active:true,origin:'Trotec TEH 20 T · art. 1410000203 · fabrieksfiche 2,5 kW en 11,4 A. Vernast · dagprijs van 14 december 2026.'},
 {id:'hp30',name:'Heatpower 30',kind:'kachel',stock:0,kw:30,thermal:30,cost:12,plug:'400',active:false},
 {id:'hb20',name:'Heatboost 20',kind:'kachel',stock:0,kw:20,thermal:20,cost:9,plug:'400',active:false},
 {id:'rev',name:'Revolution',kind:'specialist',stock:1,kw:null,cost:25,plug:'230',active:false},
 {id:'diesel-invullen',name:'Dieselheater · fiche invullen',kind:'kachel',energy:'diesel',stock:0,kw:null,cost:null,thermal:null,exhaust:'',fuelRate:null,plug:'230',active:false}
].map(d=>({...d,origin:d.origin??(d.id==='diesel-invullen'?'':d.id==='high'?'TTV 4500 art. 1.510.000.010 · Belgische productpagina · stand 3. Controleer de revisie op de werf.':['boost','perf','ult'].includes(d.id)?'Portaal v94 en Trotec S-serie, controleer toestelrevisie':'Portaal v94'),tmin:5,tmax:32,...(d.kind==='droger'?{rhmin:30,rhmax:90}:{}),curve:null}));
const fmt=(n,d=1)=>(Math.abs(n)<0.5/10**d?0:Number(n)).toLocaleString('nl-BE',{maximumFractionDigits:d});
const money=n=>Number.isFinite(n)?new Intl.NumberFormat('nl-BE',{style:'currency',currency:'EUR'}).format(n):'Tarief te bevestigen';
const positive=n=>Number.isFinite(n)&&n>0;
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const LIGHT_RULES={vl:'Vlaanderen · woningkwaliteitsreferentie',ant:'Stad Antwerpen · Bouwcode 2024, art. 10'};
function listedOpenings(raw){
 if(!String(raw??'').trim())return {area:null};
 let area=0;
 for(const [i,line] of String(raw).trim().split(/\r?\n/).entries()){
  if(!line.trim())continue;
  const [name,n,w,h,faces,...extra]=line.split(';').map(v=>v.trim().replace(',','.'));
  if(!name||extra.length||!Number.isInteger(+n)||+n<1||!Number.isFinite(+w)||+w<=0||!Number.isFinite(+h)||+h<=0||![1,2].includes(+faces))return {error:'Controleer regel '+(i+1)+' van de openingenstaat (naam; aantal; breedte; hoogte; bepleisterde zijden).'};
  area+=Number(n)*w*h*faces;
 }
 return {area};
}
function lightOpening(rule,floors){
 return floors.reduce((sum,a)=>sum+(rule==='ant'?Math.max(1,.1*a):a/12),0);
}
function wallDeduction(gross,pct,measured,light,other){
 if(measured!=null)return {cut:measured,method:'opmeting'};
 if(light>0&&other!=null)return {cut:light+other,method:'daglichtscenario plus overige openingen'};
 if(light>0)return {cut:Math.max(light,gross*pct/100),method:'planraming met daglichtreferentie'};
 return {cut:gross*pct/100,method:'planraming'};
}
function projectOpenings(s,gross,pct,measured,light,method){
 const automatic=s.factorOverrides?.wallOpening==null;
 if(method!=='plan'||measured!=null||(s.windowArea==null&&(!automatic||light>0&&s.lightOther!=null))){
  return wallDeduction(gross,pct,measured,light,s.lightOther);
 }
 const perFloor=clamp(s.area/s.levels.length,15,350);
 const rate=driver(s,SURFACE_PROFILES[s.type].glazing)/100;
 const windowEstimate=s.area*rate*Math.pow(perFloor/80,driver(s,s.type+'Exponent')-1);
 const windows=s.windowArea??Math.max(light,windowEstimate);
 const inside=s.levels.reduce((sum,f)=>sum+Math.max(0,f.rooms-1),0);
 const doorFactor=driver(s,s.type+'Doors');
 const doors=s.doorArea??(inside*doorFactor*2*driver(s,'insideDoor')+driver(s,'entranceArea'));
 return {cut:windows+doors,windows,doors,inside,doorFactor,method:(s.windowArea==null?'ramen geraamd':'ramen opgemeten')+' en '+(s.doorArea==null?'deuren geraamd':'deuren opgemeten')};
}
function ceilingArea(s,pct){
 const simple=s.area*(1-pct/100);
 if(s.ceiling!=null||s.ceilingMode!=='detail'||s.work==='chape'||s.surface==='wall')return {area:simple};
 const extra=s.ceilingExtra??0,missing=s.ceilingMissing??0,slope=s.ceilingSlope??0,angle=s.ceilingAngle??0;
 const flat=s.area+extra-missing;
 if(![extra,missing,slope,angle].every(v=>Number.isFinite(v)&&v>=0)||flat<0||slope>flat+1e-8||angle>80||slope>0&&angle===0){
  return {area:simple,issue:'Controleer het plafond. De aftrek en de horizontale projectie moeten binnen de beschreven oppervlakte vallen. Vul bij een helling een hoek van meer dan 0 tot 80° in.'};
 }
 return {area:flat+slope*(1/Math.cos(angle*Math.PI/180)-1)};
}
function lightRoomAreas(raw){
 if(!String(raw??'').trim())return [];
 return String(raw).split(';').map(v=>Number(v.trim().replace(',','.')));
}
// A single rectilinear room encloses its floor with at least the perimeter of a square.
// For several unknown rooms the unequal floor areas can lower the combined estimate.
function estimatedRoomRun(area,rooms,shape){
 return 4*(rooms===1?Math.max(1,shape):shape)*Math.sqrt(area*rooms);
}
function floorRoomRuns(raw,floor,shape){
 const rows=String(raw).trim().split(/\r?\n/).filter(line=>line.trim()).map(line=>line.split(';').map(v=>Number(v.trim().replace(',','.'))));
 const error='Controleer de kamermaten voor '+floor.name+' (netto m² en omtrek in m, één kamer per regel).';
 if(rows.length>floor.rooms||rows.some(r=>r.length!==2||!r.every(positive)))return {error};
 const knownArea=rows.reduce((v,r)=>v+r[0],0),remaining=floor.area-knownArea,left=floor.rooms-rows.length;
 if(remaining<-.001||(left===0?Math.abs(remaining)>.001:remaining<=0))return {error};
 // Allow curved rooms too. No closed outline can enclose more area than a circle of the same perimeter.
 if(rows.some(([area,run])=>run+.025<2*Math.sqrt(Math.PI*area)))return {error};
 const parts=rows.map(([area,run])=>({area,run}));
 if(left)for(let i=0;i<left;i++)parts.push({area:remaining/left,run:estimatedRoomRun(remaining,left,shape)/left});
 return {parts};
}
function geometry(s){
  if(s.scope==='partial')return roomGeometry(s);
  const floors=s.levels, areaPerFloor=s.area/floors.length;
  const explicit=floors.filter(f=>f.area!=null),remaining=s.area-explicit.reduce((sum,f)=>sum+f.area,0);
  const missing=floors.length-explicit.length;
  const floorIssue=explicit.some(f=>!positive(f.area))||(missing?remaining<=0:Math.abs(remaining)>.001)?'De vloeren per niveau moeten samen de totale netto vloer vormen. Controleer de opgegeven m².':'';
  const weights=floors.filter(f=>f.area==null).reduce((a,f)=>a+weight41(s,f),0);
  const distribution=floors.map((f,i)=>({...f,name:f.name||'Niveau '+(i+1),area:f.area??Math.max(0,remaining)*weight41(s,f)/(weights||1)}));
  estimateRooms45(s,distribution);
  const factor=s.wallFactor??FACTORS[s.type];
  const exterior=distribution.reduce((v,f)=>v+4.1*Math.sqrt(f.area)*factor*s.height,0);
  const partitions=distribution.reduce((v,f)=>v+2*1.15*(f.rooms-1)*Math.sqrt(f.area/f.rooms)*s.height,0);
  const shape=projectShape(s);
  const knownWall=s.wallInput==='known'||(s.wallInput!=='unknown'&&s.wall!=null);
  // Een ontbrekende opmeting mag bij een droge vloer nooit als nul te drogen muur gelden.
  const issue=floorIssue||(s.work!=='chape'&&s.surface!=='ceiling'&&knownWall&&s.wall==null?'Vul de gekende muuroppervlakte in of kies Ik weet het niet.':'');
  const allowHints=!knownWall&&s.work!=='chape'&&s.surface!=='ceiling'&&s.wallRun==null&&(s.wallMethod??(s.wallFactor!=null?'artifact':'plan'))==='plan';
  let roomHintError='';
  for(const f of distribution){
   if(!allowHints||!String(f.knownRoomRuns??'').trim())continue;
   const detail=floorRoomRuns(f.knownRoomRuns,f,shape);
   if(detail.error)roomHintError=detail.error;else f.roomParts=detail.parts;
  }
  const grossByRooms=distribution.reduce((sum,f)=>sum+plasterShare42(s,f)*s.height*(f.roomParts?f.roomParts.reduce((v,r)=>v+r.run,0):estimatedRoomRun(f.area,f.rooms,shape)),0);
  const eligibleFraction=distribution.reduce((n,f)=>n+f.area*plasterShare42(s,f),0)/(s.area||1);
  const grossTraditional=(exterior+partitions)*eligibleFraction;
  const method=s.wallMethod??(s.wallFactor!=null?'artifact':'plan');
  const openingPct=method==='plan'?driver(s,'wallOpening'):12;
  const gross=s.wallRun!=null?s.wallRun*s.height:method==='artifact'?grossTraditional:grossByRooms;
  const eligible=Object.hasOwn(LIGHT_RULES,s.lightRule)?lightRoomAreas(s.lightAreas):[];
  const invalid=eligible.some(a=>!positive(a))||eligible.length>floors.reduce((v,f)=>v+f.rooms,0)||eligible.reduce((v,a)=>v+a,0)>s.area+1e-8;
  const light=invalid?0:lightOpening(s.lightRule,eligible);
  const listed=listedOpenings(s.openingsList);
  const measured=s.openArea??listed.area;
  const deduction=projectOpenings(s,gross,openingPct,measured,light,method);
  if(s.openArea==null&&listed.area!=null)deduction.method='openingenstaat per wandzijde';
  const estimated=Math.max(0,gross-deduction.cut);
  // Internal stair holes reduce both net floor and ceiling when both storeys are in scope.
  const ceilingDeduction=s.ceilingDeduction??(s.type==='app'&&floors.length===1?driver(s,'apartmentOpening'):driver(s,'ceilingOpening'));
  const top=ceilingArea(s,ceilingDeduction),ceilingEstimate=top.area*eligibleFraction;
  const wall=knownWall?(s.wall??0):estimated,ceiling=s.ceiling??ceilingEstimate;
  const plaster=s.work==='chape'?0:(s.surface==='ceiling'?0:wall)+(s.surface==='wall'?0:ceiling);
  const needsEstimate=!knownWall&&s.work!=='chape'&&s.surface!=='ceiling';
  const lightIssue=needsEstimate&&measured==null&&s.windowArea==null&&invalid?'Controleer de lijst met kameroppervlaktes. Aantal en som mogen de ingevoerde droogzone niet overschrijden.':'';
  const grossLimit=3*Math.max(grossByRooms,grossTraditional);
  const caution=s.work!=='chape'&&s.surface!=='wall'&&s.ceiling!=null&&s.ceiling>2*s.area?'Het ingevoerde plafond ('+fmt(s.ceiling)+' m²) is meer dan het dubbele van de vloeroppervlakte ('+fmt(s.area)+' m²). Controleer de invoer.':
   s.work!=='chape'&&s.surface!=='ceiling'&&knownWall&&s.wall>grossLimit?'De ingevoerde muuroppervlakte ('+fmt(s.wall)+' m²) is meer dan drie keer de bruto muurraming voor deze woning ('+fmt(grossLimit/3)+' m²). Controleer de invoer.':'';
  return {caution,issue:issue||top.issue||roomHintError||(needsEstimate&&s.openArea==null&&listed.error)||lightIssue||(needsEstimate&&deduction.cut>gross?'De oppervlakte van de openingen is groter dan de bruto muur.':''),deduction,light,area:s.area,levelCount:floors.length,distribution,method,openingPct,knownWall,areaPerFloor,exterior,partitions,grossByRooms,grossTraditional,estimated,wall,ceiling,ceilingDeduction,ceilingEstimate,plaster,chape:s.work==='pleister'?0:s.area,
    volume:s.area*s.height,rooms:floors.reduce((a,f)=>a+f.rooms,0),wallFactor:factor,ratio:plaster/s.area};
}
// Een letter benoemt alleen een luchtverbinding op dezelfde verdieping.
// De werkelijke bouwlaag blijft apart bekend voor de verdeling en de rapportering.
function groupedAir(s){return s.scope==='partial'&&s.zoneAir==='grouped';}
function dryingGroup(s,r){
 const base=r.level||'Gelijkvloers';
 return groupedAir(s)?base+' · zone '+(/^[A-Z]$/.test(r.dryGroup)?r.dryGroup:'?'):base;
}
function groupAreas(s){
 const totals=new Map();
 for(const r of s.zones??[]){
  const name=dryingGroup(s,r);
  const a=positive(r.length)&&positive(r.width)?r.length*r.width:r.area;
  totals.set(name,(totals.get(name)??0)+(positive(a)?a:0));
 }
 return [...totals.values()];
}
// De letter wordt in de interne invoer gekozen en blijft bij de kamer bewaard.
function separateDryZones(s,g){
 return g.rooms>1&&(s.scope==='partial'?s.zoneAir:s.wholeAir)==='separate';
}
function roomGeometry(s){
 const levels=new Map();
 const keys=['area','length','width','height','run','openings','wall','ceiling','slab','lightOther'];
 let invalid=0;
 const rows=(s.zones??[]).map((raw,i)=>{
  if(raw&&keys.every(k=>raw[k]==null||(Number.isFinite(raw[k])&&raw[k]>=0)))return raw;
  invalid||=i+1;
  return {...raw,...Object.fromEntries(keys.map(k=>[k,Number.isFinite(raw?.[k])&&raw[k]>=0?raw[k]:null]))};
 });
 let area=0,volume=0,wall=0,ceiling=0,slab=0,grossTotal=0,estimatedWall=0;
 let issue=rows.length?'':'Voeg minstens één ruimte van de droogzone toe.';
 if(invalid)issue='Controleer ruimte '+invalid+'. Een maat of oppervlakte is negatief of ongeldig.';
 const floorOf=r=>positive(r.length)&&positive(r.width)?r.length*r.width:r.area??0;
 const roomShape=driver(s,'roomShape');
 const perimeterOf=room=>positive(room.length)&&positive(room.width)?2*(room.length+room.width):4*Math.sqrt(floorOf(room))*roomShape;
 // Zonder eigen percentage volgt de aftrek dezelfde raam- en deurraming als bij de volledige woning.
 const surfaceProfile=SURFACE_PROFILES[s.type];
 let openingPct=driver(s,'wallOpening');
 if(s.factorOverrides?.wallOpening==null&&surfaceProfile&&rows.length){
  const counts=new Map();let floorSum=0,grossSum=0;
  for(const room of rows){
   const floor=floorOf(room),h=room.height??s.height;
   if(!positive(floor)||!positive(h))continue;
   const level=room.level||'Gelijkvloers';
   counts.set(level,(counts.get(level)??0)+1);floorSum+=floor;grossSum+=(room.run??perimeterOf(room))*h;
  }
  if(positive(floorSum)&&positive(grossSum)){
   const perFloor=clamp(floorSum/counts.size,15,350);
   const windows=floorSum*driver(s,surfaceProfile.glazing)/100*Math.pow(perFloor/80,driver(s,s.type+'Exponent')-1);
   const inside=[...counts.values()].reduce((sum,n)=>sum+Math.max(0,n-1),0);
   // Elke gekozen ruimte heeft minstens één deurzijde, ook als ze alleen op haar niveau staat.
   const rooms=[...counts.values()].reduce((sum,n)=>sum+n,0);
   const doors=Math.max(inside*driver(s,s.type+'Doors')*2*driver(s,'insideDoor')+driver(s,'entranceArea'),rooms*driver(s,'insideDoor'));
   openingPct=clamp(100*(windows+doors)/grossSum,0,50);
  }
 }
 let caution='';
 const details=rows.map((room,i)=>{
  const floor=floorOf(room),h=room.height??s.height,level=dryingGroup(s,room);
  const perimeter=perimeterOf(room);
  const gross=(room.run??perimeter)*h;
  const applicable=['living','sleep'].includes(room.dayRoom)||room.dayRoom==='otherAnt'&&s.lightRule==='ant';
  const light=Object.hasOwn(LIGHT_RULES,s.lightRule)&&applicable&&room.lightWall==='yes'&&positive(floor)?lightOpening(s.lightRule,[floor]):0;
  const deduction=wallDeduction(gross,openingPct,room.openings,light,room.lightOther);
  const estimate=Math.max(0,gross-deduction.cut);
  const dry=room.airOnly===true;
  const garage=s.layout41&&garage42(room);
  const net=dry?0:room.wall??(garage?0:estimate),top=dry?0:room.ceiling??(garage?0:floor),base=dry?0:room.slab??floor;
  if(!issue&&(room.length!=null||room.width!=null)&&!(positive(room.length)&&positive(room.width)))issue='Vul voor ruimte '+(i+1)+' zowel een positieve lengte als breedte in.';
  if(!issue&&(!positive(h)||floor>3000))issue='Controleer de hoogte en vloeroppervlakte van ruimte '+(i+1)+'.';
  if(!issue&&!positive(floor))issue='Vul de netto vloeroppervlakte van ruimte '+(i+1)+' in.';
  if(!issue&&s.work!=='pleister'&&base>floor+.00001)issue='De verse chape in ruimte '+(i+1)+' is groter dan haar vloer.';
  if(!issue&&s.work!=='chape'&&s.surface!=='ceiling'&&room.wall==null&&deduction.cut>gross)issue='De openingen in ruimte '+(i+1)+' zijn groter dan de bruto muur.';
  if(!caution&&s.work!=='chape'&&s.surface!=='wall'&&room.ceiling!=null&&positive(floor)&&room.ceiling>2*floor)caution='Het plafond van '+(room.name||'ruimte '+(i+1))+' ('+fmt(room.ceiling)+' m²) is meer dan het dubbele van haar vloer ('+fmt(floor)+' m²). Controleer de invoer.';
  if(!caution&&s.work!=='chape'&&s.surface!=='ceiling'&&room.wall!=null&&gross>0&&room.wall>3*gross)caution='De muuroppervlakte van '+(room.name||'ruimte '+(i+1))+' ('+fmt(room.wall)+' m²) is meer dan drie keer haar bruto wand ('+fmt(gross)+' m²). Controleer de invoer.';
  const group=levels.get(level)??{name:level,siteLevel:room.level||'Gelijkvloers',rooms:0,area:0};
  group.rooms++;group.area+=floor;levels.set(level,group);
  area+=floor;volume+=floor*h;wall+=net;ceiling+=top;slab+=base;grossTotal+=gross;estimatedWall+=estimate;
  return {name:room.name||'Ruimte '+(i+1),level,floor,h,gross,estimate,net,top,base,light,deduction,measuredWall:room.wall!=null};
 });
 const plaster=s.work==='chape'?0:(s.surface==='ceiling'?0:wall)+(s.surface==='wall'?0:ceiling);
 if(groupedAir(s)&&!issue&&rows.some(r=>typeof r.dryGroup!=='string'||!/^[A-Z]$/.test(r.dryGroup)))issue='Kies intern voor elke ruimte een droogzone of zet de indeling uit.';
 const siteLevels=new Set([...levels.values()].map(l=>l.siteLevel)).size;
 return {issue,caution,area,volume,siteLevels,grouped:groupedAir(s),levelCount:levels.size,distribution:[...levels.values()],details,rooms:rows.length,
  method:'zones',roomShape,knownWall:rows.length>0&&rows.every(r=>r.wall!=null),areaPerFloor:levels.size?area/levels.size:0,
  grossByRooms:grossTotal,estimated:estimatedWall,wall,ceiling,ceilingEstimate:area,ceilingDeduction:0,openingPct,plaster,
  chape:s.work==='pleister'?0:slab,ratio:area?plaster/area:0};
}




















function measurementZone(s){
 // Toestelposities verwijzen naar de volgorde van de kamers. Een intern meetnummer verandert die niet.
 if(s.scope==='partial')return JSON.stringify(['partial',s.height,(s.zones??[]).map(({roomId,...room})=>room)]);
 return JSON.stringify(['whole',s.type,s.area,s.levels,s.height,s.wall,s.ceiling]);
}
function profileKey(s,k){
 const floor=k==='floor',goal=floor?s.floorGoal:s.wallGoal;
 const parts=floor?[s.chape,goal,s.under]:[s.plaster,goal];
 if(goal==='ander')parts.push(String(s[floor?'floorSystem':'wallSystem']??'').trim().toLowerCase());
 return parts.join('|');
}
function startReadingKey(s,side,area,goal){
 // Start en opvolging hebben dezelfde fysieke context. Een naam of lijstpositie is geen meetkenmerk.
 const floor=side==='floor',partial=s.scope==='partial';
 const parts=partial?(s.zones??[]).map(r=>JSON.stringify([
  r.roomId,dryingGroup(s,r),r.area,r.length,r.width,r.height??s.height,r.airOnly===true,
  floor?r.slab:[r.wall,r.ceiling,r.run,r.openings,r.lightOther,r.dayRoom||'unknown',r.lightWall||'unknown']
 ])):s.levels.map(f=>JSON.stringify([f.name,f.rooms,f.area,f.knownRoomRuns||'']));
 // Verschillende optelvolgordes geven minieme afrondingsverschillen in de totale oppervlakte.
 return JSON.stringify(['vocht-2',s.measurementProjectId,s.place??'',s.jobType,s.type,partial,partial?null:s.area,s.height,parts.sort(),
  side,profileKey(s,side),floor?s.cd:s.pd,floor?null:s.surface,Math.round(area*1e8)/1e8,
  goal?.value,goal?.unit,goal?.operator,goal?.name]);
}
function validStartCurve(p){
 return !!p&&typeof p.startSource==='string'&&!!p.startSource.trim()&&
  [p.startMin,p.startMax,p.startWater,p.startDays,p.startRef].every(positive)&&
  p.startMin>=p.value&&p.startMax>=p.startMin&&p.startMax<=100;
}
// IBF BEB 02/2013-A, p. 1–4. Verhoudingen in massadelen, verse dichtheid in kg/m³.
function ibfRecipe(mix){
 const {aggregate,waterRatio,density}=mix;
 if(![aggregate,waterRatio,density].every(positive)||aggregate<4||aggregate>8||waterRatio<.4||waterRatio>.7)
  return {issue:'Vul 4 tot 8 massadelen toeslag, een water-cementfactor van 0,40 tot 0,70 en de verse dichtheid in kg/m³ in.'};
 const cement=density/(1+aggregate+waterRatio);
 const paste=cement*(1+waterRatio);
 const equilibrium=.00225*paste;
 const [, , ,minimum,maximum]=DRIVERS.cementEquilibrium;
 if(equilibrium<minimum||equilibrium>maximum)
  return {issue:'Dit recept valt buiten het instelbereik van de eindfase. Controleer vooral de eenheid van de verse dichtheid.'};
 return {paste,equilibrium,mixWater:cement*waterRatio/100};
}
function layerRecipe(s){
 const mix=s.cementMix;
 if(!mix)return null;
 if(mix.projectId!==s.measurementProjectId||mix.place!==(s.place??'')||mix.jobType!==s.jobType)
  return {issue:'Het bewaarde recept hoort bij een andere werf. De gewone materiaalfactor geldt.'};
 const estimate=ibfRecipe(mix);
 if(estimate.issue)return estimate;
 if(s.under!=='nee'||!positive(s.cd)||s.cd<4||s.cd>8)
  return {...estimate,issue:'De IBF-schatting geldt voor cementchape zonder vloerverwarming, binnen 4 tot 8 cm. De gewone materiaalfactor geldt.'};
 return estimate;
}




function layers(s,profiles){
 const g=geometry(s),list=[];
 if((g.chape>0&&s.chape!=='cement')||(g.plaster>0&&s.plaster!=='gips'))return list;
 for(const side of ['floor','wall']){
  const isFloor=side==='floor',a=isFloor?g.chape:g.plaster;
  if(!a)continue;
  const material=MATERIALS[isFloor?s.chape:s.plaster],thick=isFloor?s.cd:s.pd,spec=profiles[profileKey(s,side)],freshProfile=spec&&positive(spec.days)&&positive(spec.ref)&&positive(spec.water)?spec:null;
  const goal=spec?{value:spec.value,unit:spec.unit,operator:spec.operator,name:spec.source}:target(s,side);
  const savedMeasurement=s.measurements?.[side];
  const startKey=startReadingKey(s,side,a,goal);
  const measurement=savedMeasurement?.startKey===startKey&&savedMeasurement.key===profileKey(s,side)?savedMeasurement:null;
  const comparable=!!(measurement&&['start','check'].includes(measurement.role)&&Number.isFinite(measurement.value)
   &&measurement.value>=0&&measurement.value<=100&&measurement.applies===true&&goal&&measurement.unit===goal.unit);
  const readingWithin=comparable&&(goal.operator==='<'?measurement.value<goal.value:measurement.value<=goal.value);
  const standardGoal=target(s,side);
  // Een opvolgmeting toetst het afwerkcriterium. De planning blijft vanaf de bevestigde start.
  const baseline=measurement?.role==='check'?measurement.baseline:measurement;
  const start=!!(baseline&&baseline.role==='start'&&baseline.applies===true&&baseline.startKey===startKey&&
   baseline.key===profileKey(s,side)&&goal&&baseline.unit===goal.unit&&Number.isFinite(baseline.value)&&baseline.value>=0&&baseline.value<=100);
  const atGoal=start&&(goal.operator==='<'?baseline.value<goal.value:baseline.value<=goal.value);
  const calibrated=start&&!atGoal&&validStartCurve(spec)&&thick===spec.startRef&&baseline.value>=spec.startMin&&baseline.value<=spec.startMax;
  const profile=calibrated?{water:spec.startWater,ref:spec.startRef,days:spec.startDays}:freshProfile;
  const stem=isFloor?'cement':'gips',coefficient=profile?.water??driver(s,stem+'Water');
  const basis=s.finishBasis??'planning';
  const cmMargin=isFloor&&!atGoal&&!s[oldCalculation46]&&s.floorGoal!=='hars'&&goal?.unit==='CM-%'?driver(s,'endMargin461'):0;
  // Houd de controlegrens, meetcontext en het planningsdoel onafhankelijk.
  const modelGoal=cmMargin?{...goal,value:Number((goal.value+cmMargin).toFixed(10))}:profile?goal:standardGoal;
  const adjustToGoal=s.floorGoal!=='hars'&&basis!=='reference'&&modelGoal?.value!==2&&(!s[oldCalculation46]||modelGoal?.value<2);
  const finishScenario=!!cmMargin||isFloor&&!profile&&!atGoal&&modelGoal?.unit==='CM-%'&&adjustToGoal;
  // Differential wet-basis mass balance for the single reference mix, anchored at 2 CM-%.
  const dryMass=21.53*.935;
  // Een volledig profiel is al geijkt op zijn eigen eindpunt.
  const anchor=profile&&cmMargin?goal.value:2;
  const delta=finishScenario?dryMass*(1/(1-anchor/100)-1/(1-modelGoal.value/100)):0;
  const factor=Math.max(0,coefficient+delta);
  const water=atGoal?0:thick?a*thick*factor:null;
  const recipe=isFloor?layerRecipe(s):null;
  const useRecipe=!!(recipe&&!recipe.issue&&finishScenario);
  const equilibrium=useRecipe?recipe.equilibrium:driver(s,'cementEquilibrium');
  let timeFactor=factor/coefficient,cmIssue='';
  if(finishScenario){
   const startMoisture=(21.53-dryMass)/21.53*100; // 6,5 CM-%
   const logTime=value=>Math.log((startMoisture-equilibrium)/(value-equilibrium));
   if(Math.min(modelGoal.value,anchor)<=equilibrium||Math.max(modelGoal.value,anchor)>=startMoisture||!Number.isFinite(factor)){
    cmIssue='De planningswaarde valt buiten de droogcurve. Controleer het eindvocht, de marge en het evenwichtsvocht.';
    timeFactor=0;
   }else if(anchor===2&&modelGoal.value<2){
    timeFactor=Math.max(1+delta,logTime(modelGoal.value)/logTime(2));
   }else if(s[ref50]&&anchor!==2&&Math.min(anchor,modelGoal.value)<2){
    const base=coefficient+dryMass*(1/(1-anchor/100)-1/.98);
    const relative=v=>v<2?logTime(v)/logTime(2):1+dryMass*(1/.98-1/(1-v/100))/base;
    timeFactor=relative(modelGoal.value)/relative(anchor);
    if(!(base>0&&timeFactor>0&&Number.isFinite(timeFactor))){cmIssue='Deze marge past niet bij het geijkte droogprofiel.';timeFactor=0;}
   }else if(!s[ref50]){
    // De massabalans bepaalt de liters. Ook boven 2 CM-% volgt de
    // materiaalduur de logcurve, bij een eigen profiel vanaf diens ijkpunt.
    timeFactor=logTime(modelGoal.value)/logTime(anchor);
    if(!(timeFactor>0&&Number.isFinite(timeFactor))){cmIssue='Deze marge past niet bij het geijkte droogprofiel.';timeFactor=0;}
   }
  }
  let minWeeks=null,guideWeeks=null,calendarName='';
  if(isFloor&&positive(thick)&&['tegel','xl'].includes(s.floorGoal)){
   minWeeks=Math.ceil(Math.max(driver(s,'tileMin46'),thick*driver(s,'tileDay46')))/7;
   calendarName=(driver(s,'tileMin46')!==28||driver(s,'tileDay46')!==7?'Eigen instelling · ':'')+BW46.age[0]+' en '+BW46.tiles[0];
  }














  const customAgeDays=positive(spec?.minAgeDays)?spec.minAgeDays:null;
  const restrictions=[];
  if(spec?.conditions)restrictions.push(spec.conditions);
  if(spec&&!profile&&!atGoal&&!cmMargin&&standardGoal&&(spec.unit!==standardGoal.unit||spec.value!==standardGoal.value||spec.operator!==standardGoal.operator)){
   restrictions.push('De vochtcontrole volgt het eigen criterium. De huur gebruikt de materiaalraming voor de standaardafwerking met planningsgrens '+standardGoal.operator+' '+fmt(standardGoal.value,2)+' '+standardGoal.unit+'.');
  }
  if(spec&&standardGoal&&(spec.unit!==standardGoal.unit||spec.value>standardGoal.value||spec.value===standardGoal.value&&spec.operator!=='<'&&standardGoal.operator==='<')){
   restrictions.push('Het standaardprofiel voor deze afwerking vraagt '+standardGoal.operator+' '+fmt(standardGoal.value,2)+' '+standardGoal.unit+'. Controleer het afwijkende eigen criterium bij het gekozen product.');
  }
  const publicTime=false,days=profile?.days??driver(s,stem+'Days');
  const ref=profile?.ref??material.ref,exponent=isFloor&&s[oldCalculation46]&&s.factorOverrides?.cementExponent==null?2:driver(s,stem+'Exponent');







  list.push({side,[isFloor?'cement':'gypsum']:calibrated?'rest':'fresh',tailRatio:driver(s,stem+'Tail'),yieldPct:driver(s,'yieldPct'),utilization:utilizationRule(s),name:material.name,minWeeks,guideWeeks,calendarName,customAgeDays,restrictions,area:a,thick,goal,spec,profile,measurement,comparable,readingWithin,water,publicTime,
    startKey,start,baseline,atGoal,calibrated,modelGoal,cmMargin,cmIssue,refDays:atGoal?0:thick?days*Math.pow(thick/ref,exponent)*timeFactor:null,
    coefficient:factor,baseCoefficient:coefficient,timeFactor,finishScenario,ref,days,exponent,
    ...(isFloor?{recipe,useRecipe,equilibrium}:{})});
 }
 return list;
}
function readableGrid(g){
 if(!g||!Array.isArray(g.t)||!Array.isArray(g.rh)||!Array.isArray(g.l)||g.t.length<2||g.rh.length<2||g.t.length>15||g.rh.length>15||g.l.length!==g.t.length)return false;
 const ascending=a=>a.every((x,i)=>Number.isFinite(x)&&(!i||x>a[i-1]));
 return ascending(g.t)&&ascending(g.rh)&&g.rh[0]>=0&&g.rh.at(-1)<=100&&
  g.l.every(r=>Array.isArray(r)&&r.length===g.rh.length&&r.every((v,i)=>Number.isFinite(v)&&v>=0&&(!i||v>=r[i-1])));
}
function validGrid(g){
 // Een oudere leesbare matrix kan in de bewaarde fiche blijven terwijl ze op correctie wacht.
 return readableGrid(g)&&g.t[0]>=-30&&g.t.at(-1)<=80&&g.l.every(r=>r.at(-1)<=10000)&&g.l.some(r=>r.at(-1)>0);
}
const HEAT_ENERGY={electric:'Elektriciteit',diesel:'Diesel',petroleum:'Petroleum',other:'Andere vloeibare brandstof'};
function energyOf(d){return d.energy??(d.heatType==='kabel'?'review':'electric');}
function combustion(d){return d.kind==='kachel'&&['diesel','petroleum','other'].includes(energyOf(d));}
function heatHours(d){return d.hours??24;}
const SEASONS={
 winter:{name:'Winter',t:4.1,rh:84,months:'dec–feb',report:1},
 lente:{name:'Lente',t:10.5,rh:71,months:'mrt–mei',report:2},
 zomer:{name:'Zomer',t:17.9,rh:72,months:'jun–aug',report:3},
 herfst:{name:'Herfst',t:11.2,rh:81,months:'sep–nov',report:4}
};
function outdoorClimate(s){
 const ref=SEASONS[s.season];
 return {t:s.outdoorTemp??ref?.t,rh:s.outdoorRH??ref?.rh};
}
function outdoorIssue(s){
 const {t,rh}=outdoorClimate(s);
 if(!Number.isFinite(t)||t< -30||t>45||!Number.isFinite(rh)||rh<0||rh>100)return 'Vul de buitentemperatuur en buiten-RV in op Werf of kies een seizoensreferentie.';
 return '';
}
function coldBound(s){
 if(s.riskBaseTemp!=null)return s.riskBaseTemp;
 if(s.seasonRisk==='ja'&&s.heat!=='ja'&&SEASONS[s.season])return outdoorClimate(s).t;
 return null;
}
function heatFit(d,s){
 if(!combustion(d))return '';
 if(d.exhaust==='outside'&&s.flueOK!=='ja')return 'Bevestig op Werf dat de rookgassen buiten de droogzone worden afgevoerd.';
 if(d.exhaust==='inside'&&s.directOK!=='ja')return 'Bevestig op Werf dat direct gestookte verwarming hier volgens de fabrikant mag werken en de ventilatie is beoordeeld.';
 if(d.exhaust==='inside'&&!(s.outdoorFlow>0&&s.outdoorFlow<=100000))return 'Vul op Werf het bevestigde extra buitenluchtdebiet in.';
 if(d.exhaust==='inside'||d.intake==='fresh')return outdoorIssue(s);
 return '';
}
function supplyPlanned(d){
 return d.planBySupply===true&&d.kind==='kachel'&&d.plug==='230'&&energyOf(d)==='electric'&&d.stock==null;
}
function supplyQuantity(d,net){
 if(!supplyPlanned(d))return d;
 const amps=runningAmps(d);
 let count=0;
 if(positive(amps)&&Number.isFinite(amps))for(const b of net.circuits){
  if(b.cee||amps>b.socket)continue;
  const branch=Math.floor((b.limit+1e-8)/amps);
  const contacts=b.points*Math.floor((b.socket+1e-8)/amps);
  count+=Math.min(branch,contacts);
 }
 return {...d,stock:count};
}
const WEEK_DAYS=7;
const TARGET_DAYS=28;
const MAX_OFFER_DAYS=38;
const STANDARD_FLOOR_LIMIT=300;
function offerFloorLimit(s){return s.layout41&&Object.hasOwn(MAX41,s.type)?driver(s,'limit_'+s.type):s.maxAutoArea??STANDARD_FLOOR_LIMIT;}
function offerLimit(s){return s.maxOfferWeeks===4?28:s.maxOfferWeeks===5?35:MAX_OFFER_DAYS;}
function targetLimit(s){return Math.min([2,3,4].includes(s.targetWeeks)?s.targetWeeks*WEEK_DAYS:TARGET_DAYS,offerLimit(s));}
const HEAT_WEEK_FACTORS=[0.62,1,1.35,1.62,1.89];
function bookedDays(days){
 if(!(days>0))return 0;
 const actual=Math.ceil(days);
 if(actual<=WEEK_DAYS)return WEEK_DAYS;
 const rest=actual%WEEK_DAYS;
 return rest<=3?actual:actual+WEEK_DAYS-rest;
}
function weekPrice(d,week){
 const override=d.weekRates?.[week-1];
 if(Number.isFinite(override)&&override>=0)return override;
 if(!d.packageHeatRate)return d.cost*week*WEEK_DAYS;
 if(week<=HEAT_WEEK_FACTORS.length)return d.cost*14*HEAT_WEEK_FACTORS[week-1];
 return null;
}
function rentalUnit(d,days){
 if(!(days>0))return 0;
 const bill=bookedDays(days),weeks=Math.floor(bill/WEEK_DAYS),extra=bill%WEEK_DAYS;
 const base=weekPrice(d,weeks);
 if(!extra||base==null)return base;
 if(!Number.isFinite(d.cost)||d.cost<0)return null;
 const next=weekPrice(d,weeks+1);
 // Een oude pakketfiche zonder vervolgtarief blijft een offerte op maat.
 if(next==null&&d.packageHeatRate)return null;
 return Math.round(100*Math.min(base+extra*d.cost,next??Infinity))/100;
}
// De verkoopprijs per toestel is al de actuele dagprijs. Op de huur voor de
// hele werf passen we hoogstens één schijf toe, na weekprijzen en afronding.
const DEFAULT_TIERS=[[2,5],[4,15],[5,20],[6,25],[8,30]];
const DEFAULT_KINDS=['droger','ventilator'];
function tariffIssue(s){
 const inRange=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
 if(s.discountCapPct!=null&&!inRange(s.discountCapPct,0,100))return 'Kies een maximale korting tussen 0 en 100%.';
 if(s.packageDayWeightPct!=null&&!inRange(s.packageDayWeightPct,0,500))return 'Kies een dagwaarde tussen 0 en 500%.';
 if(s.discountKinds!=null&&(!Array.isArray(s.discountKinds)||s.discountKinds.some(x=>!['droger','ventilator','kachel'].includes(x))))return 'Controleer de toestelgroepen van de pakketkorting.';
 const tiers=s.discountTiers??DEFAULT_TIERS;
 if(!Array.isArray(tiers)||tiers.length>30)return 'Gebruik maximaal 30 kortingsschijven.';
 for(let i=0;i<tiers.length;i++){
  const t=tiers[i];
  if(!Array.isArray(t)||t.length!==2||!inRange(t[0],1,1000)||!inRange(t[1],0,100))return 'Vul per schijf een geheel aantal vanaf 1 en een korting van 0 tot 100% in.';
  if(i&&t[0]<=tiers[i-1][0])return 'Laat het aantal toestellen per schijf stijgen. Elke ondergrens mag maar één keer voorkomen.';
  if(i&&t[1]<tiers[i-1][1])return 'Een grotere schijf mag geen lagere korting geven.';
 }
 return '';
}
function tierDiscount(s,count){
 const tiers=s.discountTiers??DEFAULT_TIERS;
 for(let i=tiers.length-1;i>=0;i--)if(count>=tiers[i][0])return Math.min(tiers[i][1],s.discountCapPct??30);
 return 0;
}
function packageRent(s,items,days){
 const kinds=s.discountKinds??DEFAULT_KINDS;
 let count=0,base=0,other=0,priced=true;
 for(const {d,n} of items){
  if(!n)continue;
  const unit=rentalUnit(d,days);
  if(!Number.isFinite(unit)||unit<0||(!Number.isFinite(d.cost)&&!Number.isFinite(d.weekRates?.[Math.floor(bookedDays(days)/7)-1])))priced=false;
  if(kinds.includes(d.kind)){count+=n;base+=unit*n;}
  else other+=unit*n;
 }
 const discountPct=tierDiscount(s,count);
 if(!priced)return {discountCount:count,discountPct,discountBase:null,rentGross:null,rentDiscount:null,rent:null};
 // Kortingsbedrag eenmaal commercieel afronden op hele eurocenten.
 const eligible=Math.round(base*100+1e-7),gross=eligible+Math.round(other*100+1e-7);
 const saving=Math.round(eligible*discountPct/100);
 return {discountCount:count,discountPct,discountBase:eligible/100,rentGross:gross/100,rentDiscount:saving/100,rent:(gross-saving)/100};
}
function reserveDays(s,baseDays){
 return baseDays*(1+(s.reservePct??10)/100);
}
// Voor bestaande projecten geldt de proef vanaf de verwachte aanhoudende temperatuur.
function planningCase(s){
 if(s.climateRisk==='open'||s.probeReady)return s;
 const explicit=s.climateRisk==='range';
 const drop=s.coldDrop??1;
 const base=explicit?coldBound(s):null;
 const floor=explicit?s.riskFloorTemp:null;
 return {...s,probeReady:true,climateRisk:'range',autoColdAir:base==null,autoColdFloor:floor==null,riskBaseTemp:Math.min(s.baseTemp,base??s.baseTemp-drop),
  riskFloorTemp:Math.min(s.floorHeatTemp??20,floor??(s.floorHeatTemp??20)-drop),riskWater:explicit?s.riskWater??0:0};
}
function deviceIssue(d){
 if(!d.active)return 'Uitgeschakeld';
 if(Object.hasOwn(d,'ecoPending')){
  const model=d.id==='eco170'?52:d.id==='eco380'?80:null;
  if(!model||(fixedCapacity(d)??d.trialTtkMax)!==model)return 'Behoud het ECO-model in de naam of maak een nieuwe toestelfiche';
  if(!positive(d.volume)||d.volume>(model===52?230:500))return 'Controleer het ECO-bereik in m³';
  if(!(d.tmin>=5&&d.tmax<=32&&d.rhmin>=30&&d.rhmax<=90))return 'Controleer het ECO-werkgebied van 5 tot 32 °C en 30 tot 90% RV';
  if(d.plug!=='230'||!positive(d.runA)||d.runA<(model===52?3.7:4.2))return 'Controleer de ECO-aansluiting en de maximale bedrijfsstroom';
 }
 if(!supplyPlanned(d)&&(!Number.isInteger(d.stock)||d.stock<1))return 'Geen vrije voorraad';
 if((!positive(d.kw)&&!(combustion(d)&&d.kw===0&&d.plug==='geen'))||d.cost==null||!Number.isFinite(d.cost)||d.cost<0)return 'Vermogen of tarief ontbreekt';
 if(d.kind==='specialist')return 'Specialistische plaatsing vereist';
 if(d.kind==='droger'&&((d.volume!=null&&!positive(d.volume))||!(d.curve?validGrid(d.curve):(positive(d.nom)||positive(d.cap20)||d.points?.length))||!(d.tmax>d.tmin)||!((d.rhmax??95)>(d.rhmin??35))))return 'Drogerfiche onvolledig';
 if(d.kind==='droger'&&!d.curve&&positive(d.cap20)&&positive(d.nom)&&d.cap20>d.nom)return 'Controleer de twee meetpunten';
 if(d.kind==='droger'&&d.curve){
  const [minT,maxT]=tempBounds(d),[minRh,maxRh]=rhBounds(d);
  if(minT>maxT||Math.max(35,minRh)>Math.min(95,maxRh))return 'De matrix overlapt het bruikbare werkgebied niet';
 }
 if(d.kind==='droger'&&!d.curve&&d.points?.length&&!validPoints(d))return 'Controleer de fichepunten en het werkgebied';
 if(d.kind==='ventilator'&&!positive(d.flow))return 'Luchtdebiet ontbreekt';
 if(d.kind==='kachel'){
  if(!Object.hasOwn(HEAT_ENERGY,energyOf(d)))return 'Kies de energiebron in de toestelfiche';
  if(!positive(heatHours(d))||heatHours(d)>24)return 'Vul de vollasturen per dag in';
  if(d.plug==='geen'&&d.kw!==0)return 'Controleer netopname en aansluiting';
  if(combustion(d)&&(!positive(d.fuelRate)||!['inside','outside'].includes(d.exhaust)))return 'Verbruik of rookgasroute ontbreekt';
  if(combustion(d)&&d.exhaust==='outside'&&(!['return','fresh'].includes(d.intake)||d.intake==='fresh'&&!positive(d.supplyFlow)))return 'Vul de herkomst en het debiet van de verwarmde lucht in';
  if(combustion(d)&&d.exhaust==='inside'&&!positive(d.vapour))return 'Vochtproductie van de brandstof ontbreekt';
 }
 if(d.kind==='kachel'&&!positive(d.thermal))return 'Warmtevermogen ontbreekt';
 return '';
}
function interp(xs,ys,x){
 if(x<=xs[0])return ys[0];for(let i=1;i<xs.length;i++)if(x<=xs[i])return ys[i-1]+(ys[i]-ys[i-1])*(x-xs[i-1])/(xs[i]-xs[i-1]);return ys.at(-1);
}
// Technische bijlage, p. 18. Beide revisies specificeren één ontvochtigingspunt
// per toestel bij 30 °C en 80% RV. Maxima zijn geen tweede meetconditie.
const TTK_REVISIONS={
 '013':{nom:{boost:35.5,perf:63.5,ult:88},rhmin:30,source:'https://de.trotec.com/fileadmin/downloads/Entfeuchtung/TTK140S-170S-350S-650S/TRT-BA-TTK140S-170S-350S-650S-TC-013-EN.pdf#page=18'},
 '010':{nom:{boost:40,perf:55,ult:91},rhmin:50,source:'https://uk.trotec.com/fileadmin/downloads/Entfeuchtung/TTK140S-170S-350S-650S/TRT-BA-TTK140S-170S-350S-650S-TC-010-EN.pdf#page=18'}
};
function ttkModel(d){
 if(d.kind!=='droger')return null;
 const match=/\bTTK\s*(170|350|650)\s*S\b/i.exec(d.name);
 return match?({'170':'boost','350':'perf','650':'ult'})[match[1]]:null;
}
function ttkReference(d,revision){
 const model=ttkModel(d);
 if(!model||!Object.hasOwn(TTK_REVISIONS,revision))return null;
 const spec=TTK_REVISIONS[revision],base=FLEET.find(device=>device.id===model);
 return {nom:spec.nom[model],airflow:base.airflow,kw:base.kw,runA:RUN_REFERENCE[model],plug:'230',
  tmin:5,tmax:32,rhmin:spec.rhmin,rhmax:90,origin:'Trotec S-serie rev. '+revision+' · p. 18 · 30 °C / 80% RV'};
}
function ttkRevision(d){
 const model=ttkModel(d);
 if(!model)return null;
 return Object.keys(TTK_REVISIONS).find(key=>{
  const spec=TTK_REVISIONS[key];
  return d.nom===spec.nom[model]&&d.tmin===5&&d.tmax===32&&d.rhmin===spec.rhmin&&d.rhmax===90;
 })??null;
}
// Losse fichepunten kunnen verschillende temperaturen en RV-waarden hebben.
function pointsFor(d){
 const points=[...(d.points??[])];
 if(positive(d.nom))points.push([30,80,d.nom]);
 if(positive(d.cap20))points.push([20,60,d.cap20]);
 return points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
}
function validPoints(d){
 if(!Array.isArray(d.points)||d.points.length>100||d.points.some(p=>!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite)))return false;
 const a=pointsFor(d);
 return a.some(p=>p[2]>0)&&a.every(([t,h,q],i)=>t>=d.tmin&&t<=d.tmax&&h>=(d.rhmin??35)&&h<=(d.rhmax??95)&&q>=0&&q<=10000&&(!i||a[i-1][0]!==t||(h>a[i-1][1]&&q>=a[i-1][2])));
}
const tempIndex=t=>interp([5,10,15,20,25,30,35],[.17,.30,.45,.62,.80,1,1.08],t);
const humidIndex=rh=>interp([35,40,50,60,70,80,90],[.27,.34,.48,.65,.82,1,1.15],rh);
function rowsAt(d){
 const rows=[];
 for(const [t,h,q] of pointsFor(d)){
  if(!rows.length||rows.at(-1).t!==t)rows.push({t,h:[],q:[]});
  rows.at(-1).h.push(h);rows.at(-1).q.push(q);
 }
 return rows;
}
function rhBounds(d){return [Math.max(d.rhmin??35,d.curve?.rh[0]??0),Math.min(d.rhmax??95,d.curve?.rh.at(-1)??100)];}
function tempBounds(d){return [Math.max(d.tmin,d.curve?.t[0]??-Infinity),Math.min(d.tmax,d.curve?.t.at(-1)??Infinity)];}
// Het referentiepunt is een interne planningskeuze, geen gemeten minimum.
const FIXED_TTK=Object.freeze({'TTK 170 S':35.5,'TTK 350 S':63.5,'TTK 650 S':88,'TTK 170 ECO':52,'TTK 380 ECO':80});
const fixedModels=new WeakMap();
function fixedCapacity(d){
 if(d.kind!=='droger')return null;
 const old=fixedModels.get(d);
 if(old&&old.name===d.name)return old.litres;
 const m=/\bTTK[\s-]*(170|350|380|650)[\s-]*(S|ECO)\b/i.exec(d.name)??/\b(170|380)[\s-]*(ECO)\b/i.exec(d.name);
 const litres=m?FIXED_TTK['TTK '+m[1]+' '+m[2].toUpperCase()]??null:null;
 fixedModels.set(d,{name:d.name,litres});
 return litres;
}
function capacity(d,t,rh){
 const fixed=fixedCapacity(d);
 if(fixed==null)return climateCapacity(d,t,rh);
 const [lo,hi]=rhBounds(d),[min,max]=tempBounds(d);
 return Number.isFinite(t)&&Number.isFinite(rh)&&t>=min&&t<=max&&rh>=lo&&rh<=hi?fixed:0;
}
// Bij chape en pleisterwerk blijft de vaste waarde de bovengrens. De lucht door het
// toestel begrenst de absolute aanvoer. Een aparte ventilator levert geen condens.
// Dampdichtheid bij 100% RV in kg/m³, vermenigvuldigd met 24 uur en m³/u.
function inletCeiling(d,t){
 return Number.isFinite(d.airflow)?Math.max(0,d.airflow)*24*1000*vapourPressure(t,100)/(461.5*(t+273.15)):Infinity;
}
function dryerYield(d,t){
 const max=fixedCapacity(d);
 const air=inletCeiling(d,t);
 const [minT,maxT]=tempBounds(d),[lo,hi]=rhBounds(d);
 if(!Number.isFinite(t)||t<minT||t>maxT)return ()=>0;
 // Eigen meetpunten en matrices gaan voor de ingeschatte curve.
 let output;
 if(max==null||d.curve||d.points?.length||positive(d.cap20)){
  output=rh=>climateCapacity(d,t,rh);
 }else{
  // De ECO-fiches geven ook een punt bij 20 °C en 60% RV. De RV-index
  // verbindt de punten net als bij de andere losse fichewaarden.
  const ref20=max===80?30:max===52?20:null;
  const ref30=positive(d.nom)?d.nom:max===80?79:max===52?50:max;
  const scaled=ref20==null?ref30*tempIndex(t):
   t<=20?ref20*tempIndex(t)/(.62*.65):
   t>=30?ref30*tempIndex(t):(ref20/.65+(t-20)/10*(ref30-ref20/.65));
  output=rh=>scaled*humidIndex(rh);
 }
 const limit=max??Infinity,factor=d.climateTrial??1;
 return rh=>!Number.isFinite(rh)||rh<lo||rh>hi?0:Math.min(limit,air*rh/100,output(rh)*factor);
}
function phaseCapacity(d,t,rh,climateRated,yieldPct=100,mode){
 if(mode==='commercial')return maximumYield(d,t)(rh)*(yieldPct/100);
 return climateRated?dryerYield(d,t)(rh)*(yieldPct/100):capacity(d,t,rh);
}
function phaseBasis(d,t,rh,climateRated,yieldPct=100,mode){
 if(mode==='commercial')return maximumYield(d,t)(rh)>0?(fixedCapacity(d)!=null?'Toestelmaximum':'Hoogste fichepunt')+' × '+fmt(yieldPct,2)+'%':'Buiten werkgebied';
 if(!climateRated)return capacityBasis(d,t,rh);
 if(!positive(phaseCapacity(d,t,rh,true)))return 'Buiten bereik of geen aanvoer';
 if(d.curve||d.points?.length||positive(d.cap20))return 'Klimaatraming met eigen fiche';
 return 'Raming bij faseklimaat';
}
function climateCapacity(d,t,rh){
 const [lo,hi]=rhBounds(d);
 if(!Number.isFinite(t)||!Number.isFinite(rh)||t<d.tmin||t>d.tmax||rh<lo||rh>hi)return 0;
 if(d.curve){const g=d.curve;if(t<g.t[0]||t>g.t.at(-1))return 0;
  return interp(g.t,g.l.map(row=>interp(g.rh,row,rh)),t);}
 if(!d.points?.length&&!positive(d.cap20))return positive(d.nom)?d.nom*tempIndex(t)*humidIndex(rh):0;
 const rows=rowsAt(d);
 if(!rows.length)return 0;
 const value=row=>{
  const edge=clamp(rh,row.h[0],row.h.at(-1));
  return interp(row.h,row.q,edge)*humidIndex(rh)/humidIndex(edge);
 };
 const edge=clamp(t,rows[0].t,rows.at(-1).t);
 return interp(rows.map(r=>r.t),rows.map(value),edge)*tempIndex(t)/tempIndex(edge);
}
function capacityBasis(d,t,rh){
 if(fixedCapacity(d)==null)return climateCapacityBasis(d,t,rh);
 if(!Number.isFinite(t)||!Number.isFinite(rh))return 'Onbekend inlaatklimaat';
 return capacity(d,t,rh)>0?'Vaste maximale capaciteit':'Buiten werkgebied';
}
function climateCapacityBasis(d,t,rh){
 const [minT,maxT]=tempBounds(d),[minRh,maxRh]=rhBounds(d);
 if(!Number.isFinite(t)||!Number.isFinite(rh))return 'Onbekend inlaatklimaat';
 if(t<minT||t>maxT||rh<minRh||rh>maxRh)return 'Buiten werkgebied';
 if(d.curve)return d.curve.t.includes(t)&&d.curve.rh.includes(rh)?'Eigen matrixpunt':'Interpolatie in eigen matrix';
 const rows=rowsAt(d),row=rows.find(r=>r.t===t);
 if(!rows.length)return 'Geen fichepunt';
 const revision=ttkRevision(d);
 if(row&&row.h.includes(rh))return revision&&t===30&&rh===80?'Trotec · rev. '+revision+' · fichepunt':'Ingevoerd meetpunt';
 const covered=r=>r&&r.h[0]<=rh&&r.h.at(-1)>=rh;
 if(row?covered(row):covered(rows.filter(r=>r.t<t).at(-1))&&covered(rows.find(r=>r.t>t)))return 'Interpolatie tussen fichepunten';
 return 'Raming met Vernast-curve'+(revision?' · basis rev. '+revision:'')+(revision&&t<11?' · ontdooiduur kan variëren':'');
}
const POWER_RESERVE=.8;
const RUN_REFERENCE={boost:2.8,perf:6.1,ult:9.5,eco170:3.7,eco380:4.2};
function referenceAmps(d){
 const model=FLEET.find(m=>m.id===d.id&&m.name===d.name&&m.kind===d.kind&&m.plug===d.plug);
 return model?RUN_REFERENCE[d.id]:null;
}
function runningAmps(d){
 if(d.plug==='geen'&&d.kw===0)return 0;
 const electricMin=d.kw*1000/(d.plug==='400'?400*Math.sqrt(3):230);
 const fromSheet=d.runA??(d.runA===undefined?referenceAmps(d):null);
 if(positive(fromSheet))return Math.max(fromSheet,electricMin);
 if(positive(d.planA))return Math.max(d.planA,electricMin);
 if(d.planA===undefined&&d.id==='high'&&d.name==='Highflow · TTV 4500'&&d.plug==='230')return Math.max(1.2,electricMin);
 return Infinity;
}
function powerSurvey(s){
 // Optioneel lagere marge voor proefnetten, nooit ruimer dan de interne limiet.
 const planRatio=positive(s.planningLimit44)?Math.min(s.planningLimit44,POWER_RESERVE):POWER_RESERVE;
 const fail=(why,field,row)=>({why,field,row});
 if(s.powerType==='geen')return fail('Er is nog geen actieve stroomvoorziening. Zodra er stroom is, kunnen we de toestellen en de huurduur berekenen.');
 if(!['stop','werf','verdeler'].includes(s.powerType))return fail('Kies welke elektrische voorziening op de werf in gebruik is.','powerType');
 if(!['single','single20','two','details'].includes(s.net))return fail('De vrije stroom is nog onbekend. Bezorg een foto van de opschriften op de gesloten kast en laat de vrije kringen en het gelijktijdige verbruik bevestigen.','net');
 const details=s.net==='details';
 const shared=s.feedStatus==='shared';
 if(!details&&!shared&&s.feedStatus!=='free')return fail('Bevestig of de gekozen kringen en hun voeding gelijktijdig vrij zijn.','feedStatus');
 const system=details?s.gridKind:'mono';
 if(!['mono','delta','star'].includes(system))return fail('Vul de bevestigde netspanning en het aantal fasen in.','gridKind');
 const lines=system==='mono'?1:3;
 const paths=system==='mono'?[[0]]:system==='star'?[[0],[1],[2]]:[[0,1],[1,2],[2,0]];
 const nonnegative=x=>Number.isFinite(x)&&x>=0;
 let circuits=[];
 const subfeeds=[],branchOther=Array(lines).fill(0);
 if(details){
  if(!Array.isArray(s.powerCircuits)||!s.powerCircuits.length)return fail('Voeg de werkelijk beschikbare, onafhankelijk beveiligde uitgangen toe.','addPower');
  for(const [index,row] of s.powerCircuits.entries()){
   const cee=row.path==='cee',route=cee?[0,1,2]:paths[Number(row.path)];
   if(!route||(!cee&&!['0','1','2'].includes(String(row.path)))||cee&&(system!=='star'||s.powerType==='stop'))return fail('Controleer de faseverdeling en de spanning van uitgang '+(index+1)+'.','path',index);
   const points=cee?1:Number(row.points);
   const badField=!(cee?[16,32,63]:[10,16,20]).includes(row.rating)?'rating':!nonnegative(row.other)?'other':!Number.isInteger(points)||points<1||points>8?'points':null;
   if(badField)return fail('Vul bij elke uitgang de beveiliging, het aantal aparte contactpunten en de andere belasting in.',badField,index);
   if(cee&&![16,32,63].includes(row.socket))return fail('Bevestig de stekkermaat van de 400 V-uitgang.','socket',index);
   const usage=row.usage??'direct';
   if(!['direct','split','occupied'].includes(usage)||!cee&&usage!=='direct')return fail('Controleer het gebruik van uitgang '+(index+1)+'.','usage',index);
   for(const j of route)branchOther[j]+=row.other;
   if(usage==='split'){
    const counts=row.groupLayout==='perPhase'?[row.groupsL1,row.groupsL2,row.groupsL3]:Array(3).fill(row.groupsPerPhase??1);
    const redCounts=[row.red16??0,row.red32??0],ordinary=counts.some(n=>n>0);
    if(!redCounts.every(n=>Number.isInteger(n)&&n>=0&&n<=4))return fail('Controleer de vrije rode uitgangen op de verdeelkast.','usage',index);
    if(!['equal','perPhase'].includes(row.groupLayout??'equal')||!counts.every(n=>[0,1,2].includes(n))||
     !ordinary&&!redCounts.some(n=>n>0)||ordinary&&(![10,16,20].includes(row.outRating)||!Number.isInteger(row.outPoints)||row.outPoints<1||row.outPoints>8))
     return fail('Bevestig de verdeling, automaten en vrije contactpunten van de verdeelkast.','outRating',index);
    const inputLimit=Math.max(0,planRatio*Math.min(row.socket,row.rating)-row.other);
    const feederLines=[0,1,2].map(phase=>lines+subfeeds.length+phase);
    for(let phase=0;phase<3;phase++){
     // Alle eindkringen op deze fase van dezelfde verdeelkast delen één aanvoer.
     const feederLine=lines+subfeeds.length;
     subfeeds.push(inputLimit);
     for(let group=0;group<counts[phase];group++)circuits.push({lines:[phase],cee:false,rating:row.outRating,points:row.outPoints,socket:16,
      other:0,limit:Math.min(inputLimit,planRatio*row.outRating),splitFrom:row.socket,group:group+1,sourceIndex:index,feederLine});
    }
    for(const [kind,count] of redCounts.entries()){
     const socket=kind===0?16:32;
     for(let group=1;group<=count;group++)circuits.push({lines:route,cee:true,rating:socket,points:1,socket,other:0,
      limit:Math.min(inputLimit,planRatio*socket),splitFrom:row.socket,group,sourceIndex:index,feederLines});
    }
   }else{
    circuits.push({lines:route,cee,rating:row.rating,other:row.other,points,socket:cee?row.socket:16,
     occupied:usage==='occupied',sourceIndex:index});
   }
  }
 }else{
  const rating=s.net==='single20'?20:16;
  const points=s.net==='single20'&&s.moreSockets==='ja'?2:1;
  circuits=Array.from({length:s.net==='two'?2:1},()=>({lines:[0],cee:false,rating,other:0,points,socket:16}));
 }
 let upstream;
 if(details||shared){
  if(!positive(s.feedA)||s.feedA>250)return fail('Vul de kleinste bevestigde voedingsbeveiliging in tussen de aansluiting en deze uitgangen.','feedA');
  const other=Array.from({length:lines},(_,i)=>s['lineUse'+i]);
  const missingLine=other.findIndex(x=>!nonnegative(x));
  if(missingLine>=0)return fail('Vul de andere gelijktijdige belasting per geleider in. Vul 0 in wanneer deze vrij is.','lineUse'+missingLine);
  upstream=other.map((use,i)=>Math.max(0,planRatio*s.feedA-Math.max(use,branchOther[i])));
 }else{
  // Simplified case requires explicit confirmation that the upstream supply can support all selected circuits at once.
  upstream=[circuits.reduce((n,c)=>n+c.rating*planRatio,0)];
 }
 circuits=circuits.map(c=>({...c,limit:c.occupied?0:c.limit??Math.max(0,planRatio*c.rating-c.other)}));
 // kW bounds for pruning only. Exact eligibility is determined in ampères on each path.
 const branchUpper=circuits.reduce((n,c)=>n+c.limit*(c.cee?Math.sqrt(3)*.4:.230),0);
 const upper=system==='star'?Math.min(branchUpper,upstream.reduce((sum,a)=>sum+a*.4/Math.sqrt(3),0)):branchUpper;
 return {site:true,system,upstream,subfeeds,circuits,three:system==='star'&&circuits.some(c=>c.cee&&c.limit>0),phases:[upper],why:''};
}
function netFor(s){
 const net=powerSurvey(s);return net.why?null:net;
}
// The caller only supplies circuits validated by powerSurvey. Net and caches belong to one solve.
const ELECTRIC_REVIEW='De stroomverdeling is nog niet volledig bevestigd. Laat Vernast de verdeling per kring nakijken.';
const DEFAULT_ELECTRIC_BUDGET={left:1000000,perPackage:60000};
const COMPARISON_ELECTRIC_BUDGET={left:12000000,perPackage:240000};
const ELECTRIC_PARTIAL='Voor dit pakket is de stroomverdeling bevestigd. Andere toestelcombinaties vragen nog controle.';
const electricalKey=(d,amps)=>(d.plug==='400'?'T'+d.connectorA+':':'S:')+amps;
// Een driefasig toestel op een onderverdeler deelt ook de drie aanvoergeleiders
// van die verdeler met zijn 230 V-uitgangen. Probeer alternatieve plaatsingen.
function searchMixedOutlets(types,net,search){
 const sockets=net.circuits.map((b,index)=>({...b,index})).filter(b=>b.cee&&b.limit>0);
 const triples=types.filter(t=>t.three),ordinary=types.filter(t=>!t.three);
 if(triples.reduce((sum,t)=>sum+t.n,0)>sockets.length)return false;
 const units=triples.flatMap(t=>Array(t.n).fill(t));
 const lines=net.upstream.concat(net.subfeeds),used=new Set();
 const maximum=Math.min(search.left,search.perPackage),budget={left:maximum,perPackage:maximum};
 function place(i){
  if(budget.left<=0)return null;
  budget.left--;
  if(i===units.length)return searchElectric(ordinary,{...net,upstream:lines.slice(0,3),subfeeds:lines.slice(3)},budget);
  const t=units[i],seen=new Set();
  for(const b of sockets){
   if(b.socket!==t.d.connectorA||used.has(b.index)||t.amps>b.limit+1e-8||t.amps>b.socket+1e-8)continue;
   const resources=b.lines.concat(b.feederLines??[]),key=resources.join(',')+'|'+b.limit;
   if(seen.has(key)||resources.some(j=>t.amps>lines[j]+1e-8))continue;
   seen.add(key);used.add(b.index);
   const before=resources.map(j=>lines[j]);
   for(const j of resources)lines[j]-=t.amps;
   const result=place(i+1);
   if(result===null)return null;
   if(result!==false)return [{key:t.key,branch:b.index,point:0},...result];
   resources.forEach((j,k)=>lines[j]=before[k]);used.delete(b.index);
  }
  return false;
 }
 const result=place(0);
 search.left-=maximum-budget.left;
 return result;
}
function searchElectric(types,net,search){
 if(types.some(t=>t.three)&&net.circuits.some(b=>b.feederLines))return searchMixedOutlets(types,net,search);
 const lines=net.upstream.concat(net.subfeeds??[]),eps=1e-8;
 const branches=net.circuits.map((c,index)=>({...c,index,free:c.limit,resources:c.feederLine==null?c.lines:[...c.lines,c.feederLine]}));
 const tri=types.filter(t=>t.three);
 types=types.filter(t=>!t.three);
 const order=branches.filter(b=>!b.cee),counts=new Map();
 for(const b of order)counts.set(b.lines[0],(counts.get(b.lines[0])??0)+1);
 order.sort((a,b)=>counts.get(a.lines[0])-counts.get(b.lines[0])||a.lines[0]-b.lines[0]||a.free-b.free);
 const activeLines=Array(order.length),suffixLines=new Set();
 for(let k=order.length-1;k>=0;k--){
  for(const j of order[k].resources)suffixLines.add(j);
  activeLines[k]=[...suffixLines];
 }
 const remaining=types.map(t=>t.n),choice=order.map(()=>null);
 // Every compatible CEE consumes the same three feed lines. The smallest suitable
 // single-use outlet leaves all larger outlets available for the remaining items.
 const witness=[];
 for(const t of tri){
  const sockets=branches.filter(b=>b.cee&&b.socket===t.d.connectorA&&b.free+eps>=t.amps&&b.socket+eps>=t.amps&&!b.used)
    .sort((a,b)=>a.free-b.free);
  if(sockets.length<t.n||net.upstream.some((_,j)=>lines[j]+eps<t.n*t.amps))return false;
  for(let i=0;i<t.n;i++){
   sockets[i].used=true;
   witness.push({key:t.key,branch:sockets[i].index,point:0});
  }
  for(let j=0;j<net.upstream.length;j++)lines[j]-=t.n*t.amps;
 }
 if(!types.length)return witness;
 const demand=types.reduce((sum,t)=>sum+t.n*t.amps,0);
 // Verdeling van een typekeuze over de contactpunten van één kring. Eén toestel per contactpunt mag tot de stekkerstroom,
 // meerdere toestellen samen blijven binnen de reserve van dat contactpunt.
 const arranged=new Map();
 function arrange(counts,points,socket){
  const key=points+'|'+socket+'|'+counts.join(',');
  if(arranged.has(key))return arranged.get(key);
  const list=[];counts.forEach((n,t)=>{for(let i=0;i<n;i++)list.push(t);});
  const load=Array(points).fill(0),result=[];
  // Validated 230 V branches supply at most 16 A, with 16 A points. With two
  // or more points, put each next (smaller) unit on the least-loaded point.
  // Once all points are occupied, the new point load is at most 2/3 of the
  // total circuit load (previous units are >= the next), below the shared limit.
  // One point is checked directly against the shared or individual limit.
  for(const t of list){
   const point=load.indexOf(Math.min(...load));
   const amps=types[t].amps,cap=load[point]>0?POWER_RESERVE*socket:socket;
   if(load[point]+amps>cap+eps){arranged.set(key,null);return null;}
   load[point]+=amps;result.push({t,point});
  }
  arranged.set(key,result);return result;
 }
 // Bovengrens voor wat de kringen vanaf positie k nog kunnen dragen, begrensd per geleider.
 function room(k){
  const cap=new Map();
  for(let i=k;i<order.length;i++){const b=order[i],key=b.lines.join('');cap.set(key,(cap.get(key)??0)+Math.max(0,Math.min(b.free,b.points*b.socket)));}
  const L=lines.map(x=>Math.max(0,x));
  if(net.system!=='delta')return [...cap].reduce((n,[key,c])=>n+Math.min(c,L[Number(key)]),0);
  const a=cap.get('01')??0,b=cap.get('12')??0,c=cap.get('20')??0;
  return Math.min(a+b+c,(L[0]+L[1]+L[2])/2,L[0]+b,L[1]+c,L[2]+a,L[0]+L[1],L[1]+L[2],L[0]+L[2]);
 }
 // Snelle eerste poging: grootste toestellen eerst, telkens op de kring die volgens de gekozen voorkeur het best past.
 // Lukt dat, dan is de plaatsing gevonden. Lukt het niet, dan beslist de volledige zoektocht hieronder.
 function quick(prefer){
  const L=lines.slice(),st=order.map(b=>({b,free:b.free,load:Array(b.points).fill(0),count:Array(b.points).fill(0),put:[]}));
  for(let t=0;t<types.length;t++)for(let i=0;i<types[t].n;i++){
   const amps=types[t].amps;let best=null;
   for(const x of st){
    if(x.free+eps<amps||x.b.resources.some(j=>L[j]+eps<amps))continue;
    let p=-1;
    for(let q=0;q<x.b.points;q++)if(x.count[q]&&x.load[q]+amps<=POWER_RESERVE*x.b.socket+eps&&(p<0||x.load[q]>x.load[p]))p=q;
    if(p<0&&amps<=x.b.socket+eps)p=x.count.indexOf(0);
    if(p<0)continue;
    const score=prefer(x,L);
    if(!best||score<best.score)best={x,p,score};
   }
   if(!best)return null;
   const {x,p}=best;x.free-=amps;x.load[p]+=amps;x.count[p]++;x.put.push({t,point:p});for(const j of x.b.resources)L[j]-=amps;
  }
  return st.map(x=>x.put);
 }
 function enoughOutlets(k){
  let required=0;
  for(let t=0;t<types.length;t++){
   const amps=types[t].amps;required+=remaining[t];
   if(!remaining[t])continue;
   let available=0;const perLine=lines.map(()=>0);
   for(let j=k;j<order.length;j++){
    const b=order[j];
    const byPoint=amps<=b.socket+eps?Math.max(1,Math.floor((POWER_RESERVE*b.socket+eps)/amps)):0;
    const capacity=Math.min(byPoint*b.points,Math.floor((b.free+eps)/amps));
    if(net.system==='delta')available+=capacity;
    else perLine[b.lines[0]]+=capacity;
   }
   if(net.system!=='delta')available=perLine.reduce((v,n,j)=>v+Math.min(n,Math.floor((lines[j]+eps)/amps)),0);
   if(available<required)return false;
  }
  return true;
 }
 if(demand>room(0)+eps||!enoughOutlets(0))return false;
 let plan=null;
 for(const prefer of [(x,L)=>-Math.min(...x.b.lines.map(j=>L[j]))*1000+x.free,x=>x.free,x=>-x.free,()=>0]){
  plan=quick(prefer);if(plan)break;
 }
 // Limits count both branch states and partial type combinations. A budget exit
 // propagates separately from an exhaustive refusal and never enters a negative cache.
 let steps=Math.min(search.left,search.perPackage);
 const initial=steps;
 const exhausted=()=>steps--<=0;
 const dead=new Set();
 function fill(k){
  if(exhausted())return null;
  const rest=remaining.reduce((n,c,t)=>n+c*types[t].amps,0);
  if(remaining.every(n=>n===0))return true;
  if(k===order.length||rest>room(k)+eps||!enoughOutlets(k))return false;
  if(k===order.length-1){
   const b=order[k];
   if(rest>b.free+eps||b.resources.some(j=>rest>lines[j]+eps))return false;
   const layout=arrange(remaining,b.points,b.socket);
   if(!layout)return false;
   choice[k]=layout;
   return true;
  }
  const state=k+'|'+remaining.join(',')+'|'+activeLines[k].map(j=>lines[j]).join(',');
  if(dead.has(state))return false;
  const b=order[k],cap=Math.min(b.free,...b.resources.map(j=>lines[j]));
  // Alle typekeuzes die binnen deze kring en haar geleiders passen. De grootste toestellen komen eerst aan bod.
  const pick=types.map(()=>0),tail=Array(types.length+1).fill(0);
  for(let i=types.length-1;i>=0;i--)tail[i]=tail[i+1]+types[i].amps*remaining[i];
  const minimumHere=rest-room(k+1);
  function tryCounts(t,total){
   if(exhausted())return null;
   if(total+tail[t]+eps<minimumHere)return false;
   if(t<types.length){
    const max=Math.min(remaining[t],Math.floor((cap-total+eps)/types[t].amps));
    for(let n=max;n>=0;n--){
     pick[t]=n;
     const status=tryCounts(t+1,total+n*types[t].amps);
     if(status!==false)return status;
    }
    return false;
   }
   const layout=arrange(pick,b.points,b.socket);if(!layout)return false;
   const before=b.resources.map(j=>lines[j]);
   for(const j of b.resources)lines[j]-=total;
   for(let j=0;j<pick.length;j++)remaining[j]-=pick[j];
   choice[k]=layout;
   const status=fill(k+1);
   if(status!==true){
    for(let j=0;j<pick.length;j++)remaining[j]+=pick[j];
    b.resources.forEach((v,j)=>lines[v]=before[j]);choice[k]=null;
   }
   return status;
  }
  const found=tryCounts(0,0);
  if(found===false)dead.add(state);
  return found;
 }
 if(!plan){
  const found=fill(0);
  search.left-=initial-Math.max(0,steps);
  if(found!==true)return found;
  plan=choice.map(layout=>layout??[]);
 }
 order.forEach((b,k)=>{for(const {t,point} of plan[k])witness.push({key:types[t].key,branch:b.index,point});});
 return witness;
}

function electricReport(items,net,slots){
 const branches=net.circuits.map(c=>({...c,free:c.limit,paths:Array(c.points).fill(c.socket),alloc:[]}));
 const lines=net.upstream.concat(net.subfeeds??[]),assigned=new Map();
 for(const slot of slots){
  if(!assigned.has(slot.key))assigned.set(slot.key,[]);
  assigned.get(slot.key).push(slot);
 }
 for(const {d,n} of items){
  const amps=runningAmps(d);if(!amps)continue;
  const pool=assigned.get(electricalKey(d,amps));
  for(let i=0;i<n;i++){
   const slot=pool?.pop();if(!slot)return false;
   const b=branches[slot.branch],point=slot.point,three=d.plug==='400',eps=1e-8;
   if(!b||!Number.isInteger(point)||point<0||point>=b.points||three!==b.cee||
    three&&(b.alloc.length||d.connectorA!==b.socket))return false;
   const used=b.socket-b.paths[point],shared=b.feederLines??(b.feederLine==null?[]:[b.feederLine]);
   if(amps>b.free+eps||used+amps>(used>0?POWER_RESERVE:1)*b.socket+eps||
    b.lines.some(j=>amps>lines[j]+eps)||shared.some(j=>amps>lines[j]+eps))return false;
   b.free-=amps;b.paths[point]-=amps;
   for(const j of b.lines)lines[j]-=amps;
   for(const j of shared)lines[j]-=amps;
   b.alloc.push({id:d.id,name:d.name,amps,point:point+1});
  }
 }
 return {branches,lines:lines.slice(0,net.upstream.length),subfeeds:lines.slice(net.upstream.length)};
}
function placeElectric(items,net,report=false){
 if(!net?.site)return false;
 if(net.electricSearch)net.electricSearch.last='impossible';
 const types=new Map();
 for(const {d,n} of items){
  if(!Number.isSafeInteger(n)||n<0)return false;
  if(!n)continue;
  const amps=runningAmps(d);if(!amps)continue;
  if(!Number.isFinite(amps)||(d.plug!=='230'&&!(net.three&&d.plug==='400')))return false;
  const key=electricalKey(d,amps);
  if(types.has(key))types.get(key).n+=n;
  else types.set(key,{key,d,n,amps,three:d.plug==='400'});
 }
 const sig=new Map(Array.from(types,([key,t])=>[key,t.n]));
 const search=net.electricSearch??={...(net.compareSupply?COMPARISON_ELECTRIC_BUDGET:DEFAULT_ELECTRIC_BUDGET),yes:[],no:[],unresolved:new Set()};
 const within=(a,b)=>{for(const [key,n] of a)if(n>(b.get(key)??0))return false;return true;};
 const stamp=JSON.stringify([...sig].sort(([a],[b])=>a.localeCompare(b)));
 function confirmed(witness){
  search.last='placed';search.unresolved.delete(stamp);
  net.exactAllocations?.set(stamp,witness);
  return report?electricReport(items,net,witness):true;
 }
 // Het voorraadoverzicht vraagt ook alle gedomineerde pakketten en hun
 // stroomrapport op. Zoek die rechtstreeks op, zonder telkens de volledige
 // lijst met eerder bevestigde deelverzamelingen te doorlopen.
 if(net.exactAllocations?.has(stamp)){
  const witness=net.exactAllocations.get(stamp);
  return witness?confirmed(witness):false;
 }
 for(const v of search.no)if(within(v,sig)){search.last='impossible';search.unresolved.delete(stamp);return false;}
 for(const v of search.yes)if(within(sig,v.sig))return confirmed(v.witness);
 if(search.unresolved.has(stamp)){search.last='unknown';return false;}
 const list=[...types.values()].sort((a,b)=>b.amps-a.amps||a.key.localeCompare(b.key));
 const witness=searchElectric(list,net,search);
 if(witness===null){search.interrupted=true;search.last='unknown';search.unresolved.add(stamp);return false;}
 if(witness===false){
  if(net.exactAllocations){net.exactAllocations.set(stamp,false);return false;}
  search.no=search.no.filter(v=>!within(sig,v));search.no.push(sig);search.last='impossible';return false;
 }
 if(net.exactAllocations)return confirmed(witness);
 search.yes=search.yes.filter(v=>!within(v.sig,sig));
 search.yes.push({sig,witness});
 return confirmed(witness);
}
function fits(items,net){
 if(!net)return false;
 if(net.site)return placeElectric(items,net);
 if(items.reduce((v,e)=>v+e.n*e.d.kw,0)>net.phases.reduce((v,k)=>v+k,0)+1e-8)return false;
 const phases=[...net.phases],single=[];
 for(const {d,n} of items){if(d.plug==='400'){if(!net.three)return false;for(let i=0;i<3;i++)phases[i]-=d.kw*n/3;}else {if(net.three&&d.kw>2.944+1e-8)return false;for(let i=0;i<n;i++)single.push(d.kw);}}
 if(phases.some(x=>x< -1e-8))return false;
 single.sort((a,b)=>b-a);
 // Een verworpen tussenstand (toestelindex + resterende fasebelasting) wordt maar één keer onderzocht.
 const dead=new Set();
 function distribute(i){if(i===single.length)return true;
 const state=i+'|'+phases.map(v=>Math.round(v*1e6)).sort((a,b)=>a-b).join(',');
 if(dead.has(state))return false;
 const seen=new Set();
 for(let j=0;j<phases.length;j++){const v=phases[j],key=Math.round(v*1e6);if(v+1e-8<single[i]||seen.has(key))continue;seen.add(key);
 phases[j]-=single[i];if(distribute(i+1))return true;phases[j]=v;}
 dead.add(state);return false;}
 return distribute(0);
}
// Vochtverhouding in kg/kg droge lucht bij 101,325 kPa; debiet in m³/h aan de buiteninlaat.
function vapourPressure(t,rh){
 // RV t.o.v. vloeibaar water. ASHRAE Fundamentals, hoofdstuk 1 (SI), vergelijking 6.
 // Voor koude buitenlucht onder het tripelpunt blijft de referentie water (Buck 1996).
 if(t<.01)return .61121*Math.exp((18.678-t/234.5)*t/(257.14+t))*rh/100;
 const k=t+273.15;
 const logPa=-5800.2206/k+1.3914993-.048640239*k+4.1764768e-5*k*k-1.4452093e-8*k*k*k+6.5459673*Math.log(k);
 return Math.exp(logPa)*rh/100000;
}
function moistureRatio(p){return .62198*p/(101.325-p);}
// De verliescoëfficiënt hoort bij de hele verbonden droogzone. De meetgegevens
// mogen niet automatisch gelden voor een andere werf of een afzonderlijke kamer.
function heatZoneKey(s){
 const partial=s.scope==='partial';
 const parts=partial?(s.zones??[]).map(r=>[r.roomId,groupedAir(s)?dryingGroup(s,r):r.level,r.area,r.length,r.width,r.height??s.height]):
  (s.levels??[]).map(l=>[l.name,l.area,l.rooms]);
 return JSON.stringify([s.measurementProjectId??null,s.place??'',s.jobType,s.type,partial,partial?null:s.area,s.height,parts.map(p=>JSON.stringify(p)).sort()]);
}
// Projecttype is een planningsscenario, geen meting van de isolatie.
// Een opgeslagen volumefactor (ook 1,5 in oudere werkkopieën) blijft expliciet.
const HEAT_VOLUME={
 new:{factor:1.39,label:'nieuwbouw · goede isolatie verondersteld'},
 renov:{factor:2.55,label:'renovatie · gemiddelde isolatie verondersteld'},
 existing:{factor:3.48,label:'bestaande woning · zwakke isolatie als voorzichtig scenario'},
 unknown:{factor:1.5,label:'projecttype onbekend · algemene Vernast-raming'}
};
function heatVolumeProfile(s){
 return Object.hasOwn(HEAT_VOLUME,s.jobType)?HEAT_VOLUME[s.jobType]:HEAT_VOLUME.unknown;
}
function heatVolumeEstimate(s){return heatVolumeProfile(s).factor;}
function heatVolumeFactor(s){return s.heatLoss===undefined?heatVolumeEstimate(s):s.heatLoss;}
function heatLossWPerK(s,g){
 if(s.heatMethod==='known')return s.heatWPerK;
 if(s.heatMethod==='envelope'){
  // Effectieve ventilatie en infiltratie bij de basistemperatuur, exclusief de
  // extra lucht die een specifieke huurkachel aanvoert. 0,34 Wh/(m³·K).
  return s.heatEnvelopeArea*s.heatEnvelopeU+s.heatBridges+0.34*s.heatAirChanges*g.volume;
 }
 return heatVolumeFactor(s)*g.volume;
}
function heatLossIssue(s){
 if(!s.heatMethod||s.heatMethod==='volume'){
  const factor=heatVolumeFactor(s);
  return positive(factor)&&factor>=.1&&factor<=10?'':'Controleer het warmteverlies van de droogzone. Vul een waarde van 0,1 tot 10 W/m³/K in.';
 }
 if(s.heatZoneKey!=null&&s.heatZoneKey!==heatZoneKey(s))
  return 'De warmteverliesgegevens horen bij een andere werf of droogzone. Controleer de zonegegevens of kies de raming op basis van het volume.';
 if(s.heatMethod==='known')
  return positive(s.heatWPerK)&&s.heatWPerK<=1000000?'':'Vul het totale warmteverlies van de droogzone in W/K in.';
 if(s.heatMethod!=='envelope')return 'Kies hoe het warmteverlies van de droogzone wordt bepaald.';
 if(!positive(s.heatEnvelopeArea)||s.heatEnvelopeArea>100000||!positive(s.heatEnvelopeU)||s.heatEnvelopeU>50)
  return 'Controleer de verliesoppervlakte van de gebouwschil en de gemiddelde U-waarde.';
 if(!Number.isFinite(s.heatBridges)||s.heatBridges<0||s.heatBridges>100000||!Number.isFinite(s.heatAirChanges)||s.heatAirChanges<0||s.heatAirChanges>100)
  return 'Vul de extra verliezen van de bouwknopen en de effectieve luchtwisseling van deze droogzone in.';
 return '';
}
function heatLossSummary(s,g){
 if(heatLossIssue(s)||!positive(g.volume))return 'Warmteverlies te controleren';
 const source=s.heatLoss===undefined?heatVolumeProfile(s).label:'vastgelegde volumefactor';
 const outsideRange=s.heatLoss===undefined&&g.volume>1000&&heatVolumeProfile(s)!==HEAT_VOLUME.unknown;
 const basis=s.heatMethod==='known'?'opgegeven voor de zone':s.heatMethod==='envelope'?'gebouwschil en luchtwisseling':
  'raming bij '+fmt(heatVolumeFactor(s),3)+' W/m³/K · '+source+(outsideRange?' · boven 1.000 m³ is dit een extrapolatie':'');
 return fmt(heatLossWPerK(s,g),2)+' W/K · '+basis;
}
function heatingPhase(base,s,g,heat){
 const sum=fn=>heat.reduce((a,{d,n})=>a+n*fn(d)*plannedHeatHours(d,s)/24,0);
 const thermal=sum(d=>d.thermal),direct=heat.some(({d})=>combustion(d)&&d.exhaust==='inside');
 const supplyFlow=heat.reduce((a,{d,n})=>a+(combustion(d)&&d.exhaust==='outside'&&d.intake==='fresh'?n*d.supplyFlow:0),0);
 const heaterFlow=(direct?s.outdoorFlow:0)+supplyFlow;
 const flow=heaterFlow+(s.zoneOutdoorFlow??0);
 const outsideAir=outdoorClimate(s),outside=flow?outsideAir.t:base;
 const vapOut=flow?vapourPressure(outside,outsideAir.rh):0;
 const dryMassFlow=flow*(101.325-vapOut)*1000/(287.05*(outside+273.15));
 // De opgegeven basistemperatuur en warmteverliesfactor omvatten de bestaande zoneventilatie.
 const ventLoss=flow?dryMassFlow*(heaterFlow/flow)*1005/3600:0;
 const loss=heatLossWPerK(s,g),roomBase=(base*loss+outside*ventLoss)/(loss+ventLoss);
 const rise=1000*thermal/(loss+ventLoss);
 const load=rise>0?clamp((s.maxTemp-roomBase)/rise,0,1):0;
 const temp=load>0?Math.min(s.maxTemp,roomBase+rise*load):roomBase;
 const fuelBySource={};
 for(const {d,n} of heat){
  if(!combustion(d))continue;
  const source=energyOf(d);
  fuelBySource[source]=(fuelBySource[source]??0)+n*d.fuelRate*plannedHeatHours(d,s)*load;
 }
 return {temp,balanceTemp:heat.some(e=>electricHeater(e.d))?base:temp,fuelBySource,dryMassFlow,outRatio:moistureRatio(vapOut),load,kwHeat:thermal*load,
  fuel:Object.values(fuelBySource).reduce((a,b)=>a+b,0),
  water:24*load*sum(d=>combustion(d)&&d.exhaust==='inside'?d.fuelRate*d.vapour:0),
  electricHeatKwhDay:24*load*sum(d=>electricHeater(d)?d.kw:0),
  electricity:24*load*sum(d=>d.kw)};
}
function materialRate(refDays,rh,temperatureFactor){
 return (100-rh)/(50*refDays*temperatureFactor);
}
function drying(ls,dryers,initialTemp,heatChange,tempStep=7,firstHeat=null,extraWater=0,earlyGipsFactor=1,levelPlan=null){
 ls=ls.filter(l=>!l.atGoal);
 const layer=ls.map(l=>({l,left:1,done:0})),phases=[];
 const climateRated=ls.some(l=>l.gypsum||l.cement);
 const rule=ls.find(l=>l.utilization)?.utilization;
 const technicalPct=ls.find(l=>l.yieldPct!=null)?.yieldPct??100;
 const capacityMode=rule?'commercial':'technical';
 // Elke verse laag wisselt onafhankelijk van regime bij de helft van haar eigen waterlast.
 const split=l=>l.cement==='fresh'||l.gypsum==='fresh'||(l.side==='wall'&&!l.calibrated&&earlyGipsFactor>1+1e-8);
 const changes=ls.filter(split).length;
 const early=x=>split(x.l)&&x.left>.5+1e-9;
 let elapsed=0;
 for(let stage=0;stage<ls.length+(heatChange?1:0)+changes;stage++){
  const wet=layer.filter(x=>x.left>1e-8);if(!wet.length)break;
  const beforeChange=heatChange&&elapsed<heatChange.day-1e-9;
  const temp=heatChange&&!beforeChange?heatChange.temp:initialTemp;
  const tf=clamp(2**((20-temp)/tempStep),.45,2.5);
  const heater=heatChange&&!beforeChange?heatChange.heat:firstHeat;
  const profile=rule?activeProfile(rule,elapsed):null;
  const yieldPct=rule?rule.rates[profile]:technicalPct;
  if(!positive(yieldPct)||yieldPct>100)return null;
  const water=heater?.water??0;
  const balanceTemp=heater?.balanceTemp??temp;
  const exchange=rh=>heater?.dryMassFlow?24*heater.dryMassFlow*(moistureRatio(vapourPressure(balanceTemp,rh))-heater.outRatio):0;
  // De referentieduur bevat de dikte- en doelcorrecties al. Verdeel die tijd
  // over twee gelijke vochtmassa’s. Een gemeten resttraject heeft één eigen duur.
  // Bepaal de toestand vóór de tijdstap, ook bij gelijktijdige fasewissels.
  for(const x of wet){
   const profile=x.l.cement??x.l.gypsum;
   const first=early(x),r=x.l.tailRatio??2;
   x.stage=profile==='rest'?'rest':first?'start':'eind';
   x.boost=first&&x.l.side==='wall'?earlyGipsFactor:1;
   x.maxRate=profile?(profile==='rest'?1:(1+r)/(2*(first?1:r)))/x.l.refDays:null;
  }
  const rate=(x,rh)=>x.maxRate==null?x.boost*materialRate(x.l.refDays,rh,tf):
    x.maxRate*Math.min(1,x.boost*(100-rh)/50);
  const release=rh=>wet.reduce((a,x)=>a+rate(x,rh)*x.l.water,0);
  const local=climateRated?siteSupply(levelPlan,dryers,wet,temp,rate,yieldPct,capacityMode):floorCapacity(levelPlan,dryers,wet,early,earlyGipsFactor,temp);
  const supply=rh=>local?local(rh,exchange(rh)-water-extraWater):dryers.reduce((a,{d,n})=>a+n*capacity(d,temp,rh),0)+exchange(rh)-water-extraWater;
  const bands=dryers.map(e=>rhBounds(e.d));
  let lo=Math.max(35,...bands.map(b=>b[0])),hi=Math.min(95,...bands.map(b=>b[1]));
  if(lo>hi||dryers.some(e=>!positive(phaseCapacity(e.d,temp,hi,climateRated,yieldPct,capacityMode))))return null;
  if(hi<95&&supply(hi)<release(hi))return null;
  
  if(supply(lo)>=release(lo))hi=lo;
  else if(supply(hi)>=release(hi)){
   // Interpoleer het nulpunt binnen het laatste interval. Dat is exact op de
   // lineaire fichetrajecten. Verfijn bij een knik of niet-lineaire buitenlucht.
   for(let i=0;i<42;i++){
    if(i===14||i===26){
     const left=supply(lo)-release(lo),right=supply(hi)-release(hi);
     const estimate=lo+(hi-lo)*(-left)/(right-left);
     if(Number.isFinite(estimate)&&Math.abs(supply(estimate)-release(estimate))<=1e-12*Math.max(1,release(estimate))){hi=estimate;break;}
    }
    const mid=(lo+hi)/2;
    if(supply(mid)>=release(mid))hi=mid;else lo=mid;
   }
  }
  const rh=hi,scale=Math.min(1,supply(rh)/release(rh));
  if(!positive(scale))return null;
  const duration=Math.min(beforeChange?heatChange.day-elapsed:Infinity,...wet.map(x=>(early(x)?x.left-.5:x.left)/(rate(x,rh)*scale)));
  if(!Number.isFinite(duration))return null;
  const rates=wet.map(x=>({side:x.l.side,litres:rate(x,rh)*scale*x.l.water}));
  const cement=wet.find(x=>x.l.cement);
  const slabInfo=cement?{cementStage:cement.stage,cementLimit:cement.maxRate*cement.l.water,cementArea:cement.l.area,cementRef:cement.l.refDays,cementRatio:cement.l.tailRatio??2}:{};
  const gypsum=wet.find(x=>x.l.gypsum);
  const stageInfo=gypsum?{plasterStage:gypsum.stage,plasterLimit:rate(gypsum,0)*gypsum.l.water,plasterArea:gypsum.l.area,plasterRef:gypsum.l.refDays,plasterRatio:gypsum.l.tailRatio??2}:{};
  elapsed+=duration;
  wet.forEach(x=>{x.left=Math.max(0,x.left-duration*rate(x,rh)*scale);if(x.left<=1e-8)x.done=elapsed;});
  const rateTotal=rates.reduce((a,x)=>a+x.litres,0);
  const totalVapour=rateTotal+water+extraWater;
  const ventNet=Math.min(totalVapour,exchange(rh));
  phases.push({duration,temp,balanceTemp,rh,...(climateRated?{climateRated:!rule,capacityMode,profile,yieldPct,...slabInfo,...stageInfo}:{}),effectiveCapacity:supply(rh)-exchange(rh)+water+extraWater,rates,rate:rateTotal,heaterWater:water,extraWater,ventNet,condensate:Math.max(0,totalVapour-ventNet),fuel:heater?.fuel??0,fuelBySource:heater?.fuelBySource??{},heatElectricity:heater?.electricity??0,electricHeatKwhDay:heater?.electricHeatKwhDay??0,kwHeat:heater?.kwHeat??0});
 }
 if(!phases.length||elapsed<=0||layer.some(x=>x.left>1e-8))return null;
 return {exact:elapsed,days:Math.max(1,Math.ceil(elapsed-1e-8)),phases,byLayer:layer.map(x=>[x.l.side,x.done])};
}
function wallTemperatureIssue(s,ls){
 if(s.fanWallMode!=='entered'||!ls.some(l=>l.side==='wall'&&!l.atGoal))return '';
 if(!Number.isFinite(s.fanWallTemp)||s.fanWallTemp< -30||s.fanWallTemp>60)
  return 'Vul de gemeten temperatuur van het natte gips in. De invoer moet tussen −30 en 60 °C liggen.';
 if(s.fanWallTemp<=0)return 'Het natte gips ligt op of onder het vriespunt. Meet de oppervlaktetemperatuur opnieuw zodra het gips is ontdooid.';
 return '';
}
// Ventilatorcapaciteit beschrijft de plaatsing. De materiaalreferentie veronderstelt luchtcirculatie.
function evaluate(s,g,ls,items,net,extraWater=0,earlyGipsFactor=1,balanceMemo=null,diagnostics=null){
 const of=k=>items.filter(x=>x.d.kind===k),sum=(a,fn)=>a.reduce((v,e)=>v+fn(e),0);
 const dry=of('droger'),fan=of('ventilator'),heat=of('kachel');
 if(g.issue||dry.length&&placementConflict(s,g,heat.length>0))return null;
 if(g.grouped&&heat.length&&(heaterCount(heat)!==heaterGuideline(s,g.area)||heat.some(e=>!electricHeater(e.d))))return null;
 if((s.heatMethod&&s.heatMethod!=='volume')&&heatLossIssue(s))return null;
 // Een vaste indeling wordt hieronder per nat niveau op volume en bereik getoetst.
 if(!dry.length||!dry[0]?.layout41&&(sum(dry,e=>e.n)<(g.dryingLevels??1)||!g.details&&sum(dry,e=>e.n*(e.d.volume??0))+1e-8<g.volume))return null;
 if(heat.some(({d})=>heatFit(d,s))||(s.zoneOutdoorFlow>0&&outdoorIssue(s)))return null;
 const floorHeat=s.under==='ja'&&s.floorHeatMode==='vrij';
 const day=s.floorHeatDay??0;
 // Huurwarmte stuurt niet boven het werkgebied van de bouwdrogers in dit pakket.
 const dryLimit=Math.min(...dry.map(e=>tempBounds(e.d)[1]));
 const rentalClimate=heat.length&&s.maxTemp>dryLimit?{...s,maxTemp:dryLimit}:s;
 const firstHeat=heatingPhase(startTemperature(s),rentalClimate,g,heat);
 const temp=firstHeat.temp;
 const next=floorHeat&&day>0?heatingPhase(s.floorHeatTemp,rentalClimate,g,heat):null;
 const heatChange=next?{day,temp:next.temp,heat:next}:null;
 const nF=sum(fan,e=>e.n),flow=sum(fan,e=>e.n*e.d.flow);
 const design=dry[0]?.layout41;
 const coverage=design?1:fanCoverage(s,g,fan);
 const kw=sum(items,e=>e.d.kw*e.n);
 if(!fits(items,net))return null;
 const floorKey=balanceMemo&&JSON.stringify(['floor',dry.map(e=>[e.d.id,e.n]),design]);
 let levelPlan;
 if(balanceMemo?.has(floorKey))levelPlan=balanceMemo.get(floorKey);
 else{
  levelPlan=design?fixedFloors41(levelDemands(s,g,ls),dry,design):allocateDryers(levelDemands(s,g,ls),dry);
  if(balanceMemo&&balanceMemo.size<4096)balanceMemo.set(floorKey,levelPlan);
 }
 if(!levelPlan)return null;
 const key=balanceMemo&&JSON.stringify([planMode(s),s.baseTemp,s.floorHeatTemp,extraWater,earlyGipsFactor,design?.map(f=>f.seats.map(t=>t.id)),[...dry,...heat].map(e=>[e.d.id,e.n])]);
 let result;
 if(balanceMemo?.has(key))result=balanceMemo.get(key);
 else{
  result=drying(ls,dry,temp,heatChange,Infinity,firstHeat,extraWater,earlyGipsFactor,levelPlan);
  if(balanceMemo&&balanceMemo.size<4096)balanceMemo.set(key,result);
 }
 if(!result)return null;
 // De ingevoerde wandtemperatuur is een startmeting. Ook gemengde opstellingen
 // en vaste vergelijkingen moeten bij de start vocht kunnen laten verdampen.
 const first=result.phases[0];
 if(s.fanWallMode==='entered'&&first.rates.some(rate=>rate.side==='wall')){
  if(wallTemperatureIssue(s,ls))return null;
  if(vapourPressure(s.fanWallTemp,100)-vapourPressure(first.temp,first.rh)<=1e-9){
   if(diagnostics)diagnostics.wallClimateIssue='Bij de ingevoerde gipstemperatuur van '+fmt(s.fanWallTemp,1)+' °C kan het vocht in het berekende startklimaat onvoldoende verdampen. Controleer de wandtemperatuur en de werfcondities.';
   return null;
  }
 }
 const fuelBySource={};
 for(const phase of result.phases)for(const [source,litres] of Object.entries(phase.fuelBySource))fuelBySource[source]=(fuelBySource[source]??0)+litres*phase.duration;
 const billDays=bookedDays(result.days);
 const invoice=packageRent(s,items,result.days);
 const dayPrice=invoice.rent==null?null:invoice.rent/billDays;
 const largest=Math.max(...dry.map(e=>dryerMinimumArea(e.d)));
 const placementReview=largest===4?(heat.length?HEATED_REVIEW:DRYER_REVIEW):'Controleer de afzonderlijke kamer per droger. '+[...new Set(dry.map(e=>e.d.name+' groter dan '+dryerMinimumArea(e.d)+' m²'))].join(' · ')+'. Geen ontstekingsbronnen in de drogerkamer. Kachels altijd gescheiden plaatsen. Controleer de luchtweg.';
 return {...result,levelPlan,placementReview,usedElectricHeat:result.phases.some(p=>p.electricHeatKwhDay>1e-8),heatLimit:rentalClimate!==s?dryLimit:null,fuelBySource,items:items.map(x=>({...x})),kw,temp,coverage,flow,nF,dayPrice,...invoice,billDays,
 fuelLitres:result.phases.reduce((v,p)=>v+p.fuel*p.duration,0),heaterWater:result.phases.reduce((v,p)=>v+p.heaterWater*p.duration,0),
 kwh:24*result.exact*sum([...dry,...fan],e=>e.d.watts41??e.n*e.d.kw)+result.phases.reduce((v,p)=>v+p.heatElectricity*p.duration,0)};
}
function climateRiskIssue(s){
 if(s.climateRisk==='open')return 'De vochttoevoer of het werfklimaat is nog onbeheerst. Voor deze werf is de huurtermijn open. Herbereken zodra de oorzaak en de omstandigheden gekend zijn.';
 if(s.climateRisk!=='range')return '';
 const floorHeat=s.under==='ja'&&s.floorHeatMode==='vrij';
 const temperatures=[coldBound(s),...(floorHeat?[s.riskFloorTemp]:[])];
 if(temperatures.some(t=>t!=null&&(!Number.isFinite(t)||t< -20||t>30))||
    s.riskWater!=null&&(!Number.isFinite(s.riskWater)||s.riskWater<0||s.riskWater>10000))return 'Controleer de ondergrenzen in °C en de bijkomende vochtlast in L/d.';
 if(!temperatures.some(Number.isFinite)&&!positive(s.riskWater))return 'Vul voor het werfrisico een aanhoudende lagere ruimtetemperatuur of een geraamde bijkomende vochtlast in. Bij onbekende invloed kies je een open termijn.';
 return '';
}
function adverseClimate(s){
 const lower=(base,value)=>value==null?base:Math.min(base,value);
 return {...s,baseTemp:lower(s.baseTemp,coldBound(s)),floorHeatTemp:lower(s.floorHeatTemp,s.riskFloorTemp)};
}
// De selectie behoudt de vergelijkingsbedragen van 35.47. Een kortere eerste
// huur mag de voorkeur voor een droger, ventilator, kachel of voeding niet wijzigen.
function rankPlan48(p){
 return p?.selection48?{...p,...p.selection48}:p;
}
function invoice48(p){
 const {billDays,rent,rentGross,rentDiscount,discountCount,discountPct,discountBase,dayPrice}=p;
 return {billDays,rent,rentGross,rentDiscount,discountCount,discountPct,discountBase,dayPrice};
}
function reservedDays48(p){
 return Math.max(p.billDays??0,p.technicalDays462??0,p.reserveDays48??0);
}
function evaluatePlan(s,g,ls,items,net,balanceMemo=null,diagnostics=null){
 if(ls.some(l=>l.cmIssue))return null;
 const plan=climatePlan462(s,g,ls,items,net,balanceMemo,diagnostics);
 const mode=plan?.phases[0]?.capacityMode;
 if(!mode||s[oldCalculation46]||!ls.some(l=>!l.atGoal&&l.side==='floor')||
    !ls.some(l=>!l.atGoal&&l.side==='wall')||(!s.layout41&&mode!=='commercial'))return plan;
 const commercialCfg={...s,capacityMode:'commercial'};
 const commercial=mode==='commercial'?plan:climatePlan462(commercialCfg,g,
   ls.map(l=>({...l,utilization:utilizationRule(commercialCfg)})),items,net,balanceMemo);
 const technical=mode==='technical'?plan:climatePlan462({...s,capacityMode:'technical'},g,
   ls.map(l=>({...l,utilization:null})),items,net,balanceMemo);
 if(!technical)return {...plan,technicalMissing462:true,firstDays48:commercial.days};
 if(!commercial)return {...plan,commercialMissing48:true,technicalDays462:technical.days};
 // Alleen de klanttermijn krijgt de huurafronding. De interne kalender dekt
 // minstens de hele eerste huur, ook als de weekafronding verder reikt.
 return {...plan,...invoice48(commercial),firstDays48:commercial.days,
   technicalDays462:technical.days,reserveDays48:Math.max(commercial.billDays,technical.days),
   selection48:invoice48(technical)};
}
function climatePlan462(s,g,ls,items,net,balanceMemo=null,diagnostics=null){
 s=planningCase(s);
 const base=evaluate(s,g,ls,items,net,0,1,balanceMemo,diagnostics);
 if(!base||s.climateRisk!=='range')return base;
 const adverse=evaluate(adverseClimate(s),g,ls,items,net,s.riskWater??0,1,balanceMemo,diagnostics);
 if(!adverse)return null;
 const riskGoverns=adverse.exact>=base.exact;
 return {...(riskGoverns?adverse:base),baseDays:base.days,riskDays:adverse.days,usedElectricHeat:base.usedElectricHeat||adverse.usedElectricHeat,riskGoverns};
}
// Bij een marge-eis kan alleen de duurdere variant rendabel zijn.
function groupDryers(models,marginFloor){
 const groups=new Map();
 for(const d of models){
  const key=JSON.stringify([marginFloor==null?null:d.cost,d.packageHeatRate??false,d.weekRates??null,d.ownCost??null,d.airflow??null,d.kw,d.plug,runningAmps(d),d.connectorA,d.volume,fixedCapacity(d),dryerMinimumArea(d),d.nom,d.cap20,d.points,d.curve,d.tmin,d.tmax,d.rhmin??35,d.rhmax??95]);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(d);
 }
 return [...groups.values()].map(group=>{
  if(group.length===1)return group[0];
  group.sort((a,b)=>a.cost-b.cost||a.id.localeCompare(b.id));
  return {...group[0],stock:group.reduce((v,d)=>v+d.stock,0),group};
 }).sort((a,b)=>a.id.localeCompare(b.id));
}
function realDryers(mix){
 return mix.flatMap(({d,n})=>{
  if(!d.group)return [{d,n}];
  const units=[];
  for(const model of d.group){
   const count=Math.min(n,model.stock);
   if(count)units.push({d:model,n:count});
   n-=count;if(!n)break;
  }
  return units;
 });
}
const TTV_REVISIONS={
 '008':{flow:[2300,3450,5300],kw:.25},
 '010':{flow:[2000,3700,5100],kw:.246}
};
function fanOutletIssue(p){
 return ['exitSpeed','outletArea'].some(k=>p[k]!=null&&(!positive(p[k])||p[k]>(k==='exitSpeed'?200:100)))?'Controleer de uitblaassnelheid en de effectieve vrije uitblaasdoorsnede.':'';
}
function fanOutlet(p){
 if(positive(p.exitSpeed))return {speed:p.exitSpeed,basis:'fiche'};
 if(positive(p.outletArea)&&positive(p.flow))return {speed:p.flow/(3600*p.outletArea),basis:'debiet / vrije doorsnede'};
 return null;
}
function fanContext(d){return JSON.stringify(['ventilator',d.plug,'','','']);}
function fanSettings(d){
 const main={setting:d.setting||'Fichestand',flow:d.flow,kw:d.kw,exitSpeed:d.exitSpeed,outletArea:d.outletArea};
 const points=[main,...(d.otherSettings??[]).filter(p=>p.context===fanContext(d))];
 if(d.id==='turbo'&&d.article==='1510003031'&&main.flow===2250&&d.plug==='230'){
  for(const [setting,flow] of [['Stand 1',1350],['Stand 2',1880]]){
   if(!points.some(p=>p.setting===setting))points.push({setting,flow,kw:main.kw,powerBound:true});
  }
 }
 if(d.id==='high'){
  const high=points.find(p=>p.setting==='Stand 3');
  const spec=Object.values(TTV_REVISIONS).find(r=>r.flow[2]===high?.flow);
  if(spec&&d.plug==='230'&&high.exitSpeed==null&&high.outletArea==null){const i=points.indexOf(high);points[i]={...high,exitSpeed:spec.flow[2]===5100?10:11};}
  if(spec&&d.plug==='230')for(let i=0;i<2;i++){
   const name='Stand '+(i+1);
   if(!points.some(p=>p.setting===name))points.push({setting:name,flow:spec.flow[i],kw:high.kw,powerBound:true});
  }
 }
 return points.filter(p=>positive(p.flow)&&positive(p.kw));
}
function maximumFanSetting(d,points){
 if(d.id==='high')return points.find(p=>p.setting==='Stand 3');
 return points.reduce((best,p)=>!best||p.flow>best.flow?p:best,null);
}
function operatingFan(d,internal){
 if(d.kind!=='ventilator')return d;
 const points=fanSettings(d);
 const p=internal?points.find(p=>p.setting===internal):maximumFanSetting(d,points);
 return p?{...d,setting:p.setting,flow:p.flow,kw:p.kw,exitSpeed:p.exitSpeed??null,outletArea:p.outletArea??null,powerBound:p.powerBound===true}:{...d,flow:null};
}
function directDryerRoom(s,g){
 if(s.layout41)return false;
 return (s.fanSizing??'auto')==='auto'&&s.work==='pleister'&&g.rooms===1&&g.levelCount===1&&!floorFanMinimum(s,g.distribution[0].name)&&g.plaster>0&&(s.fanRoute??s.roomContact?.route)!=='remote'&&(s.fanDryerEta??s.roomContact?.eta??50)>0;
}
function hasLocalDryer(s,items){
 let map={};
 if(s.dryerRoomChoices?.key){
  try{if(JSON.parse(s.dryerRoomChoices.key)[0]===measurementZone(s))map=s.dryerRoomChoices.map??{};}catch{}
 }
 return items.some(e=>e.d.kind==='droger'&&positive(e.d.airflow)&&Array.from({length:e.n},(_,i)=>i).some(i=>map[e.d.id+'-'+i]!==-1));
}
// Eén toeslag per plaatsing, buiten de huurprijs en de pakketkorting.
function accessCharge(s){
 return s.access==='niets'?115:s.access==='ladder'?39:0;
}
function commercialValues(s,plan){
 const fuel=Object.entries(plan.fuelBySource??{}).filter(([,l])=>l>1e-8);
 const priced=fuel.every(([k])=>Number.isFinite(s.fuelPrices?.[k])&&s.fuelPrices[k]>=0);
 const fuelCost=priced?fuel.reduce((a,[k,l])=>a+l*s.fuelPrices[k],0):null;
 const access=accessCharge(s);
 const revenue=plan.rent==null?null:plan.rent+access;
 const energyKnown=Number.isFinite(s.energyPrice)&&s.energyPrice>=0&&Number.isFinite(plan.kwh)&&plan.kwh>=0;
 const total=priced&&energyKnown&&Number.isFinite(revenue)?revenue+plan.kwh*s.energyPrice+fuelCost:null;
 const haveCosts=Number.isFinite(s.setupCost)&&s.setupCost>=0&&plan.items.every(e=>Number.isFinite(e.d.ownCost)&&e.d.ownCost>=0);
 const contribution=haveCosts&&revenue!=null?revenue-s.setupCost-(plan.billDays??bookedDays(plan.days))*plan.items.reduce((v,e)=>v+e.d.ownCost*e.n,0):null;
 const margin=contribution!=null&&revenue>0?100*contribution/revenue:null;
 const eligible=Number.isFinite(total)&&(s.customerMax==null||total<=s.customerMax+.000001)&&(s.marginFloor==null||(margin!=null&&margin+1e-8>=s.marginFloor));
 return {total,revenue,access,fuelCost,contribution,margin,eligible};
}
// Rangschik toegelaten voorstellen op hele huurdagen, daarna op totale klantkosten.
function earlierPackage(a,b){
 if(!a)return false;if(!b)return true;
 if(a.days!==b.days)return a.days<b.days;
 if(Number.isFinite(a.total)!==Number.isFinite(b.total))return Number.isFinite(a.total);
 if(Number.isFinite(a.total)&&Math.abs(a.total-b.total)>.005)return a.total<b.total;
 if(a.units!==b.units)return a.units<b.units;
 if(a.nF!==b.nF)return a.nF<b.nF;
 if(a.contribution!=null&&b.contribution!=null&&Math.abs(a.contribution-b.contribution)>.005)return a.contribution>b.contribution;
 return false;
}

function heaterGuideline(s,area){
 const count=a=>a<=driver(s,'heatAreaOne')?1:a<=driver(s,'heatAreaTwo')?2:3;
 if(groupedAir(s)&&s.zones?.length)return groupAreas(s).reduce((n,a)=>n+count(a),0);
 return count(area);
}
function needsRentalHeat(s){
 return s.heat==='nee'&&!floorAtStart(s)&&!s.compareWithoutHeat;
}
function electricHeaterLimit(s,area){
 const normal=heaterGuideline(s,area);
 return normal;
}
function heatAreaIssue(s){
 const one=driver(s,'heatAreaOne'),two=driver(s,'heatAreaTwo');
 return Number.isFinite(one)&&Number.isFinite(two)&&one>=1&&one<=2999&&two>one&&two<=3000?'':'De tweede oppervlaktegrens voor huurkachels moet hoger zijn dan de eerste. Beide grenzen moeten binnen 1 tot 3.000 m² liggen.';
}

function electricHeater(d){
 return d.kind==='kachel'&&energyOf(d)==='electric';
}
function isHeater33(d){return electricHeater(d)&&Math.abs(d.kw-3.3)<1e-6;}
function matchesHeatComparison(mode,items){
 if(!mode)return true;
 return items.some(e=>isHeater33(e.d)&&e.n>0)===(mode==='with33');
}
function heaterCount(items){
 return items.reduce((count,e)=>count+(electricHeater(e.d)?e.n:0),0);
}
function electricHoursLimit(s){
 return Number.isFinite(s.electricHeatHours)?clamp(s.electricHeatHours,0,24):12;
}
function plannedHeatHours(d,s){
 return electricHeater(d)?Math.min(heatHours(d),electricHoursLimit(s)):heatHours(d);
}
function rentalHeatIssue(s,coldestTemp){
 const floor=s.under==='ja'&&s.floorHeatMode==='vrij';
 const day=s.floorHeatDay??0;
 if(floor&&(!Number.isInteger(day)||day<0||day>365||!Number.isFinite(s.floorHeatTemp)||s.floorHeatTemp<5||s.floorHeatTemp>30))
  return 'Controleer de startdag en de verwachte ruimtetemperatuur met vloerverwarming.';
 if((!floor||day>0)&&!Number.isFinite(s.baseTemp))return 'Vul de verwachte ruimtetemperatuur vóór de huurverwarming in.';
 const lossIssue=heatLossIssue(s);
 if(lossIssue)return lossIssue;
 if(s.hireHeat==='ja'&&(!Number.isFinite(s.maxTemp)||s.maxTemp< -20||s.maxTemp>35))
  return 'Vul een thermostaatgrens voor de huurverwarming in van −20 tot 35 °C.';
 if(s.requiredHeatType!=='electric')return '';
 if(!electricHoursLimit(s))return 'De toegestane verwarmingsuren zijn nul. Controleer de verwarmingsuren voor deze droogzone.';
 if(s.maxTemp<=coldestTemp)return 'De vereiste huurkachel levert bij een thermostaatgrens van '+fmt(s.maxTemp,2)+' °C geen warmte. De laagste geraamde ruimtetemperatuur is '+fmt(coldestTemp,2)+' °C. Controleer de verwarming en de thermostaatgrens vóór de prijsberekening.';
 return '';
}
function idleRentalHeat(plan){
 return !plan.usedElectricHeat&&!(plan.fuelLitres>0)&&plan.items.some(e=>e.d.kind==='kachel');
}
function packagePremium(s){
 return Number.isFinite(s.packagePremiumPct)?clamp(s.packagePremiumPct,0,100):10;
}
// Prijzen worden op eurocenten vergeleken, zoals op het voorstel.
function byRentAndTime(a,b){
 return Math.round(a.rent*100)-Math.round(b.rent*100)||a.days-b.days||
  (a.units-b.units)||Math.round(a.total*100)-Math.round(b.total*100)||0;
}
// Eén prijsbasis over alle actieve termijnen. De beoordelingstermijn bepaalt
// uitsluitend de afhandeling van de winnaar, nooit welke huur als minimum geldt.
function packagePolicy(s,cheapestPlan){
 const cents=Math.round(cheapestPlan.rent*100),pct=packagePremium(s);
 const billDays=cheapestPlan.billDays??bookedDays(cheapestPlan.days),cheapest=cents/100;
 // Een fractie van een cent mag de huurgrens niet verhogen.
 const ceiling=Math.floor(cents*(100+pct)/100+1e-8)/100;
 const weight=s.packageDayWeightPct??100;
 return {cheapest,billDays,dayValue:cheapest/billDays*(weight/100),ceiling,pct,...(weight===100?{}:{weight})};
}
function weightedRent(plan,policy){
 // Kruislings vergelijken in centen. De dagwaarde wordt alleen voor de weergave afgerond.
 return Math.round(plan.rent*100)*policy.billDays*100+Math.round(policy.cheapest*100)*plan.days*(policy.weight??100);
}
function packageScore(plan,policy){
 return weightedRent(plan,policy)/(10000*policy.billDays);
}
function selectCustomerPackage(s,candidates){
 const byDay=new Map();
 for(const c of candidates){
  const k=c.key;
  if(!k.eligible||!Number.isFinite(k.rent)||k.rent<0||!positive(k.days)||!(c.count<=(groupedAir(s)?heaterGuideline(s,0):3)))continue;
  const other=byDay.get(k.days);
  if(!other||byRentAndTime(k,other.key)<0)byDay.set(k.days,c);
 }
 if(!byDay.size)return null;
 const ordered=[...byDay.values()].sort((a,b)=>byRentAndTime(a.key,b.key));
 const frontier=[];
 for(const c of ordered){
  if(!frontier.length||c.key.days<frontier.at(-1).key.days)frontier.push(c);
 }
 const cheapest=frontier[0],policy=packagePolicy(s,cheapest.key);
 let best=cheapest;
 for(const c of frontier){
  if(Math.round(c.key.rent*100)>Math.round(policy.ceiling*100))break;
  const delta=weightedRent(c.key,policy)-weightedRent(best.key,policy);
  if(delta<0||delta===0&&c.key.days<best.key.days)best=c;
 }
 return {cheapest,best,frontier,policy};
}

function record(v){return v!=null&&typeof v==='object'&&!Array.isArray(v);}
function recordList(v){return Array.isArray(v)&&v.every(record);}
function inputIssue(s){
 if(!record(s)||!Object.hasOwn(FACTORS,s.type))return 'Kies een geldig woningtype.';
 if(s.layout41&&rulesIssue41(s))return rulesIssue41(s);
 if(s.limitedHeating!=null&&typeof s.limitedHeating!=='boolean')return 'Controleer de keuze voor beperkte verwarming.';
 if(!['commercial','technical'].includes(planMode(s)))return 'Kies de commerciële of technische berekening bij Factoren.';
 if(s.capacityProfile!=null&&s.capacityProfile!=='auto'&&!Object.hasOwn(USAGE_PROFILES,s.capacityProfile))return 'Kies een geldige werfsituatie bij Factoren.';
 for(const key of ['useHeated','useLimited','useUnheated','yieldPct']){
  const pct=driver(s,key);if(!Number.isFinite(pct)||pct<1||pct>100)return 'Vul voor de benutting een percentage van 1 tot 100 in.';
 }
 if(tariffIssue(s))return tariffIssue(s);
 if(heatAreaIssue(s))return heatAreaIssue(s);
 if(!['chape','pleister','both'].includes(s.work))return 'Kies de te drogen lagen.';
 if(s.work!=='chape'&&!['wall','ceiling','both'].includes(s.surface))return 'Kies de te drogen pleistervlakken.';
 if(!Number.isFinite(s.energyPrice)||s.energyPrice<0)return 'Vul een geldige stroomprijs per kWh in.';
 if([s.customerMax,s.marginFloor,s.setupCost].some(v=>v!=null&&(!Number.isFinite(v)||v<0))||s.marginFloor>100)return 'Controleer het budget, de werfkost en de minimale marge.';
 if(s.scope!=='partial'&&s.work!=='chape'){
  const surfaces=[];
  if(s.surface!=='wall')surfaces.push(s.ceiling);
  if(s.surface!=='ceiling')surfaces.push(s.wallInput==='known'?s.wall:null,s.wallRun,s.openArea,s.windowArea,s.doorArea);
  if(surfaces.some(v=>v!=null&&(!Number.isFinite(v)||v<0)))return 'Vul geldige maten in voor de pleistervlakken en openingen.';
 }
 if(!recordList(s.levels)||!s.levels.length||s.levels.length>32||s.levels.some(f=>!Number.isInteger(f.rooms)||f.rooms<1||f.rooms>40))return 'Vul per niveau 1 tot 40 kamers in.';
 if(!(s.area>0&&Number.isFinite(s.area)&&s.area<=(s.layout41&&s.scope!=='partial'?1000000:3000)&&s.height>=1.5&&s.height<=8&&Number.isFinite(s.height)))return 'Controleer de totale netto vloer en de plafondhoogte.';
 if(s.zones!=null&&(!recordList(s.zones)||s.zones.length>1000||s.zones.some(z=>!positive(z.area)||z.area>3000)))return 'Controleer de vloer per geselecteerde ruimte.';
 if(s.powerCircuits!=null&&!recordList(s.powerCircuits))return 'Controleer de ingevoerde stroomkringen.';
 if(s.fixedFanPlaces!=null&&!recordList(s.fixedFanPlaces))return 'Controleer de vaste ventilatorplaatsen.';
 if(s.maxAutoArea!=null&&(!Number.isFinite(s.maxAutoArea)||s.maxAutoArea<1||s.maxAutoArea>3000))return 'Controleer de grens voor een standaardwerf.';
 if([[s.work!=='pleister',s.cd],[s.work!=='chape',s.pd]].some(([used,v])=>used&&v!=null&&(!Number.isFinite(v)||v<0.1||v>50)))return 'Controleer de laagdikte in centimeter.';
 return '';
}
function zoneSurface(s,room){
 const slab=s.work==='pleister'?0:room.base;
 const gypsum=s.work==='chape'?0:(s.surface==='ceiling'?0:room.net)+(s.surface==='wall'?0:room.top);
 return slab+gypsum;
}
function preferFloorLarge(s,g,items){
 const levels=g.dryingLevels??g.levelCount;
 return levels>0&&(s.fanRoute??s.roomContact?.route)!=='remote'&&!Object.keys(s.dryerRoomChoices?.map??{}).length&&
  items.some(e=>e.d.kind==='droger'&&e.d.id==='ult'&&e.n>=levels);
}
// Trotec TTK S, handleiding TC-013 p. 4 en 9. Dezelfde ondergrens geldt
// uit voorzorg bij onbekende revisie en bij een gewijzigde modelnaam.
// Alleen de vloer van een afzonderlijke kamer telt, nooit de som of het wandvlak.
const TTK_MIN_AREA=4;
const TTK_SAFETY_URL='https://de.trotec.com/fileadmin/downloads/Entfeuchtung/TTK140S-170S-350S-650S/TRT-BA-TTK140S-170S-350S-650S-TC-013-EN.pdf#page=4';
const DRYER_REVIEW='Controleer per bouwdroger de toestelfiche en de werkelijke kamer. Die moet groter zijn dan 4 m² en vrij van ontstekingsbronnen, ook van elektrische kachels. Controleer ook de luchtweg.';
const HEATED_REVIEW='Plaats een bouwdroger nooit samen met een kachel in één kamer. Deze prijs veronderstelt gescheiden opstelling. Vernast moet per droger een kamer groter dan 4 m² zonder ontstekingsbronnen, de toestelrevisie en de luchtweg ter plaatse controleren.';
// Een kamer zonder natte laag blijft deel van het luchtvolume op haar eigen niveau.
// Alleen niveaus met nog te drogen materiaal krijgen een eigen minimumbezetting.
function dryerMinimumArea(d){
 const q=fixedCapacity(d)??d.trialTtkMax;
 if(q===52||/\bTTK[\s-]*165[\s-]*ECO\b/i.test(d.name))return 11;
 return q===80?14:TTK_MIN_AREA;
}
function dryerAreaLimit(d){
 return ({35.5:90,63.5:180,88:295,52:90,80:200})[fixedCapacity(d)??d.trialTtkMax]??(positive(d.volume)?d.volume/2.5:0);
}
// De som van onbekende kamermaten geeft alleen een bovengrens. Ook bij
// gedeeltelijk gemeten niveaus is de grootste gekende kamer een apart gegeven.
function roomBounds(s,f,rooms){
 if(rooms){
  const area=Math.max(0,...rooms.map(r=>r.floor));
  return {maxRoom:area,maxKnownRoom:area};
 }
 const raw=String(f.knownRoomRuns??'').trim();
 const exactLevel=f.area!=null&&(s.levels?.filter(l=>l.area==null).length??0)<2;
 if(!raw)return {maxRoom:f.area,maxKnownRoom:f.rooms===1&&exactLevel?f.area:0};
 const known=floorRoomRuns(raw,f,projectShape(s));
 if(known.error)return {maxRoom:0,maxKnownRoom:0};
 const n=raw.split(/\r?\n/).filter(t=>t.trim()).length;
 const knownMax=Math.max(0,...known.parts.slice(0,n).map(x=>x.area));
 const remainder=known.parts.slice(n).reduce((a,r)=>a+r.area,0);
 return {maxRoom:Math.max(knownMax,remainder),maxKnownRoom:exactLevel&&n+1===f.rooms?Math.max(knownMax,remainder):knownMax};
}
function maximumRoom(s,f,rooms){return roomBounds(s,f,rooms).maxRoom;}
function levelDemands(s,g,ls){
 const levels=g.distribution??[];
 const floor=ls.find(l=>l.side==='floor'&&!l.atGoal),wall=ls.find(l=>l.side==='wall'&&!l.atGoal);
 const rows=levels.map((f,i)=>{
  const details=g.details?.filter(r=>r.level===f.name);
  const sum=fn=>details.reduce((a,r)=>a+fn(r),0);
  const area=f.area,volume=details?sum(r=>r.floor*r.h):area*s.height;
  const slab=details?sum(r=>r.base):area;
  const vertical=details?sum(r=>r.net):plasterShare42(s,f)*(f.roomParts?f.roomParts.reduce((a,r)=>a+r.run,0):estimatedRoomRun(area,f.rooms,projectShape(s)))*s.height;
  const top=details?sum(r=>r.top):area*plasterShare42(s,f);
  const name=f.name||'Niveau '+(i+1);
  // Voor zuivere chape kan de materiaalafgifte beide verdelingen begrenzen.
  // Bij extra vocht, buitenlucht of mogelijke verbranding blijft de gewone toets gelden.
  const plainSlab=!!floor&&!wall&&!(s.riskWater>0||s.zoneOutdoorFlow>0||s.outdoorFlow>0)
   &&s.directOK!=='ja'&&s.flueOK!=='ja';
  return {name,siteLevel:f.siteLevel??name,area,volume,rooms:f.rooms,...roomBounds(s,f,details),slab,vertical,top,plainSlab};
 });
 const total=k=>rows.reduce((n,r)=>n+r[k],0);
 const totalSlab=total('slab'),totalWall=total('vertical'),totalTop=total('top');
 const wallArea=s.surface==='ceiling'?0:g.wall,topArea=s.surface==='wall'?0:g.ceiling;
 const share=(a,b)=>b>0?a/b:0;
 for(const r of rows){
  r.floorShare=floor?share(r.slab,totalSlab):0;
  r.wallShare=wall?share(wallArea*share(r.vertical,totalWall)+topArea*share(r.top,totalTop),wallArea+topArea):0;
  if(s.layout41)Object.assign(r,need42(s,r,floor,wall));
  r.water=(floor?.water??0)*r.floorShare+(wall?.water??0)*r.wallShare;
  r.load=r.floorShare*(floor?.water??0)/(floor?.refDays||1)+r.wallShare*(wall?.water??0)/(wall?.refDays||1);
 }
 const wet=rows.filter(r=>r.wallShare+r.floorShare>0);
 const volume=wet.reduce((a,r)=>a+r.volume,0);
 for(const r of wet)r.airShare=share(r.volume,volume);
 return wet;
}
function allocateDryers(rows,dry){
 const count=dry.reduce((a,e)=>a+e.n,0);
 if(!rows.length||count<rows.length||count>1000)return null;
 const floors=rows.map(r=>({...r,capacity:0,reach:0,reachArea:0,units:[]}));
 const units=dry.flatMap(({d,n})=>Array.from({length:n},(_,i)=>({
  id:d.id+'-'+i,model:d.id,name:d.name+' #'+(i+1),minimum:dryerMinimumArea(d),reach:d.volume??0,area:dryerAreaLimit(d),
  heavy:[80,88].includes(fixedCapacity(d)??d.trialTtkMax),
  capacity:fixedCapacity(d)??d.nom??d.cap20??capacity(d,20,60)
 }))).sort((a,b)=>b.minimum-a.minimum||b.capacity-a.capacity||b.reach-a.reach||a.model.localeCompare(b.model));
 const covered=f=>f.units.length&&f.reach+1e-8>=f.volume&&f.reachArea+1e-8>=f.area;
 const ground=f=>(f.siteLevel??f.name)==='Gelijkvloers';
 // Een decimale rest zoals 18,6 − 4,6 is exact 14 m². Afrondruis is geen marge.
 const fitsRoom=(area,u)=>area>u.minimum+1e-9;
 const needsRoom=(f,u)=>!fitsRoom(f.maxKnownRoom,u);
 const annotate=plan=>{
  for(const f of plan){
   f.roomCheck=f.units.some(u=>needsRoom(f,u));
   f.heavyAway=!ground(f)&&f.units.some(u=>u.heavy);
  }
  return plan;
 };
 function put(f,u,sign){
  f.capacity+=sign*u.capacity;f.reach+=sign*u.reach;f.reachArea+=sign*u.area;
  if(sign===1)f.units.push(u);else f.units.pop();
 }
 if(rows.length===1){
  for(const u of units){if(!fitsRoom(floors[0].maxRoom,u))return null;put(floors[0],u,1);}
  return covered(floors[0])?annotate(floors):null;
 }
 // Eerst de zwaarste last, daarna alternatieve combinaties van afzonderlijke toestellen.
 // Minimiseer de grootste verhouding tussen de vochtvraag en de lokale capaciteit.
 const priority=f=>!f.units.length?1e9+f.load:!covered(f)?1e6+Math.max(f.volume-f.reach,(f.area-f.reachArea)*2.5):f.load/Math.max(.001,f.capacity);
 // Nominale belasting dient alleen voor de plaatsingsvolgorde.
 // De werkelijke opbrengst wordt per fase en per niveau begrensd in siteSupply.
 const transportChoice=units.some(u=>u.heavy)&&(units.length>floors.length||units.some(u=>!u.heavy));
 let best=null,score=Infinity,checks=Infinity,stairs=Infinity,ratio=Infinity,visits=0;
 const budget=units.length>12||rows.length>6?380:1800;
 // Identieke drogers zijn onderling verwisselbaar. Als de vorige droger
 // van dit model al op een eerdere optie is getest, hoeft de volgende
 // diezelfde tak niet opnieuw met de toestelnummers verwisseld te doorlopen.
 const classes=floors.map(f=>[transportChoice&&ground(f),f.maxKnownRoom,f.volume,f.area,f.maxRoom,f.load,f.wallShare,f.floorShare].join('|'));
 const equal=new Set(classes).size<floors.length?new Map(floors.map((f,i)=>[f,classes[i]])):null;
 function assign(i,skip){
  if(++visits>budget)return;
  if(i===units.length){
   if(!floors.every(covered))return;
   const q=Math.max(...floors.map(f=>f.load/Math.max(.001,f.capacity)));
   const time=q;
   if(time>score+1e-9)return;
   // Bij gelijke belasting gaan gekende kamerafmetingen voor. Vermijd dan
   // zware toestellen buiten het gelijkvloers. Een benodigde 650 S blijft mogelijk.
   let review=0,heavy=0;
   for(const f of floors)for(const u of f.units){
    if(needsRoom(f,u))review++;
    if(u.heavy&&!ground(f))heavy++;
   }
   if(time<score-1e-9||review<checks||review===checks&&(heavy<stairs||heavy===stairs&&q<ratio-1e-9)){
    score=time;checks=review;stairs=heavy;ratio=q;
    best=floors.map(f=>({...f,units:f.units.slice()}));
   }
   return;
  }
  const missing=floors.filter(f=>!covered(f)).length;
  if(missing>units.length-i)return;
  const u=units[i],seen=equal?new Set():null;
  const next=units[i+1]?.model===u.model?new Set(skip):null;
  const options=floors.filter(f=>!skip?.has(f)&&fitsRoom(f.maxRoom,u)&&(missing<units.length-i||!covered(f)))
   .sort((a,b)=>priority(b)-priority(a)||Number(needsRoom(a,u))-Number(needsRoom(b,u))||
    (transportChoice?(u.heavy?1:-1)*(Number(ground(b))-Number(ground(a))):0));
  for(const f of options){
   if(seen){
    const key=[equal.get(f),f.reach,f.capacity,f.reachArea].join('|');
    if(seen.has(key))continue;
    seen.add(key);
   }
   put(f,u,1);assign(i+1,next);put(f,u,-1);
   next?.add(f);
   if(visits>budget)break;
  }
 }
 assign(0);
 if(best&&visits>budget)best[0].limited=true;
 return best?annotate(best):null;
}
// Herbereken de vraag per verdieping bij elke getoetste RV. De verhouding
// tussen de afgifte van chape en pleister kan ook binnen een fase veranderen.
function siteSupply(plan,dryers,wet,temp,rate,yieldPct=100,mode){
 const curve=mode==='commercial'?maximumYield:dryerYield;
 const curves=dryers.map(({d,n})=>({id:d.id,n,yieldAt:curve(d,temp)}));
 if(!plan||plan.length<2)return (rh,net)=>{
  for(const d of curves)net+=d.n*d.yieldAt(rh)*(yieldPct/100);
  return net;
 };
 const floor=wet.find(x=>x.l.side==='floor'),wall=wet.find(x=>x.l.side==='wall');
 const groups=plan.map(f=>({...f,devices:curves.map(d=>({...d,n:f.units.reduce((n,u)=>n+Number(u.model===d.id),0)})).filter(d=>d.n)}));
 return (rh,net)=>{
  const slab=floor?rate(floor,rh)*floor.l.water:0;
  const plaster=wall?rate(wall,rh)*wall.l.water:0;
  let cap=Infinity;
  for(const g of groups){
   let available=g.airShare*net;
   for(const d of g.devices)available+=d.n*d.yieldAt(rh)*(yieldPct/100);
   if(available<0)return available;
   const need=slab*g.floorShare+plaster*g.wallShare;
   if(need>0)cap=Math.min(cap,available*(slab+plaster)/need);
  }
  return cap;
 };
}
// Generieke proeflagen zonder materiaalprofiel hebben dezelfde RV-factor. Hun aandelen in de vochtvraag
// liggen daardoor per fase vast. Extra buitenlucht en vocht volgen het volume.
function floorCapacity(plan,dryers,wet,early,earlyFactor,temp){
 if(!plan||plan.length<2)return null;
 const weights=wet.map(x=>({side:x.l.side,rate:x.l.water/x.l.refDays*(early(x)?earlyFactor:1)}));
 const sum=weights.reduce((a,r)=>a+r.rate,0);
 const byId=new Map(dryers.map(e=>[e.d.id,e.d]));
 const groups=plan.map(f=>{
  const share=weights.reduce((v,r)=>v+r.rate*(r.side==='wall'?f.wallShare:f.floorShare),0)/sum;
  const devices=f.units.map(u=>byId.get(u.model));
  return {share,air:f.airShare,devices,nom:devices.every(d=>fixedCapacity(d)!=null)?f.capacity:null};
 });
 return (rh,net)=>{
  let cap=Infinity;
  for(const f of groups){
   const q=(f.nom??f.devices.reduce((a,d)=>a+capacity(d,temp,rh),0))+f.air*net;
   if(q<0)return q;
   if(f.share>0)cap=Math.min(cap,q/f.share);
  }
  return cap;
 };
}

function dryerFloorIssue(s,g){
 if(!g.rooms||!positive(g.area))return '';
 if(g.issue||!g.distribution?.length)return '';
 for(const f of g.distribution){
  const rooms=g.details?.filter(r=>r.level===f.name);
  if(rooms&&!rooms.some(r=>zoneSurface(s,r)>0))continue;
  if(!rooms&&s.work==='pleister'&&!plasterShare42(s,f))continue;
  if(maximumRoom(s,f,rooms)<=TTK_MIN_AREA)return 'Een TTK-bouwdroger vereist een kamer groter dan 4 m². Op '+(f.name||'dit niveau')+' is geen geschikte ruimte bevestigd. Vernast beoordeelt een andere oplossing.';
 }
 return '';
}
function placementConflict(s,g,heated){
 if(!g.rooms)return '';
 const sizeIssue=g.placementFloorIssue??dryerFloorIssue(s,g);
 if(sizeIssue)return sizeIssue;
 if(heated&&g.grouped&&g.distribution.some(f=>f.rooms<2))return 'In elke afgesloten droogzone met huurverwarming moeten droger en kachel in verschillende kamers kunnen staan. Laat Vernast de inrichting controleren.';
 if(heated&&g.rooms>1&&g.rooms<=(g.dryingLevels??g.levelCount))return 'Elk nat niveau heeft een eigen droger nodig. Er blijft geen aparte kamer voor de huurkachel over. Vernast controleert de plaatsing.';
 if(heated&&g.rooms===1)return 'Een bouwdroger en een kachel mogen niet in dezelfde kamer staan. Deze droogzone telt maar één kamer. Vernast controleert een andere oplossing vóór de prijsberekening.';
 return '';
}
function safeDryerSeat(room){return !!room&&(room.floor==null||room.floor>TTK_MIN_AREA);}
function packageGeometry(s,fleet){
 const g=geometry(s);
 g.placementFloorIssue=dryerFloorIssue(s,g);
 g.dryingLevels=g.details?new Set(g.details.filter(r=>zoneSurface(s,r)>0).map(r=>r.level)).size:s.layout41&&s.work==='pleister'?g.distribution.filter(f=>plasterShare42(s,f)>0).length:g.levelCount;
 g.referenceFanFlow=fleetReferenceFlow(fleet);
 return g;
}
// Zoek op één voeding. De werkelijke voorraad hangt af van de huurperiode
// die pas na de technische berekening van een specifieke opstelling bekend is.
function replacementCandidates(s,fleet,profiles={},originalDays,available=()=>true){
 const inventory={available,plans:[]};
 // De offerte is vast. Een vergelijking van vervangingen mag opnieuw alle inzetbare modellen benutten.
 const result=solve({...s,internalDryer:''},fleet,profiles,{},false,false,inventory);
 const limited=!!(result.truncated||result.electricLimited);
 const plans=inventory.plans;
 let why='';
 if(limited)why='De vergelijking van de toestellen of de stroomverdeling is onvolledig. Controleer de alternatieven vóór de reservatie.';
 else if(!plans.length)why=result.why||'Geen geprijsde opstelling beschikbaar voor de volledige huurperiode op deze voeding.';
 return {plans,why,limited,tested:result.tested,onTime:plans.some(p=>(p.technicalDays462??p.days)<=originalDays)};
}
// Alleen het interne kalenderonderzoek begrenst de actieve modellen op aantallen.
// Houd een eindige, ruime rekencapaciteit voor de tellerlogica in rawDesign451.
// De technische fiche, bereikbaarheid en elektrische grenzen blijven gelden.
function proposalFleet47(fleet){
 return fleet.map(d=>!d.active||supplyPlanned(d)?d:{...d,stock:10000});
}
function solveBase50(s,fleet,profiles={},internalFans={},requireLargePerLevel=false,guidelineOnly=false,inventory=null){
 const invalid=inputIssue(s)||(!recordList(fleet)||fleet.some(d=>typeof d.id!=='string'||!d.id.trim())||new Set(fleet.map(d=>d.id)).size!==fleet.length?'Controleer de toestelfiches.':'');
 if(invalid)return {g:{area:0,rooms:0,volume:0,levelCount:0,distribution:[],chape:0,plaster:0,issue:invalid},ls:[],results:[],tested:0,truncated:false,why:invalid};

 if(s.layout41&&!inventory)fleet=proposalFleet47(fleet);
 const g=packageGeometry(s,fleet),ls=layers(s,profiles),out={g,ls,results:[],tested:0,truncated:false,why:''};
 if(over41(s,g))return {...out,largeSite:true,why:'Boven '+fmt(offerFloorLimit(s),2)+' m² vraagt deze woning een droogplan op maat.'};
 if(ls.some(l=>l.cmIssue))return {...out,balanceIssue:ls.find(l=>l.cmIssue).cmIssue,why:ls.find(l=>l.cmIssue).cmIssue};
 if(!g.issue&&ls.some(l=>l.atGoal)){
  if(ls.some(l=>l.atGoal&&l.measurement?.role==='check'&&!l.readingWithin))
   return {...out,moistureHold:true,why:'De nieuwe meting bevestigt de droge starttoestand niet. Controleer de laag en registreer zo nodig een nieuwe representatieve startmeting.'};
  if(s.weather!=='ja'||s.startOK!=='ja'||s.climateRisk==='open'||s.climateRisk==='range'&&positive(s.riskWater))
   return {...out,moistureHold:true,why:'Een startmeting haalt de vochtgrens, maar de droogstart, gebouwsluiting of bijkomende vochttoevoer vraagt controle. Bevestig de actuele meettoestand voor een resterende huur.'};
  const remaining=ls.filter(l=>!l.atGoal);
  if(!remaining.length)return {...out,goalsMet:true,why:'De representatieve startmetingen voldoen voor alle ingevoerde lagen aan het bevestigde vochtcriterium.'};
  const work=remaining[0].side==='floor'?'chape':'pleister';
  const active=solve({...s,work},fleet,profiles,internalFans,requireLargePerLevel,guidelineOnly,inventory);
  return {...active,ls};
 }
 const net=netFor(s);
 // De afzonderlijke voedingsvergelijking rekent doorgaans op een achtergrondthread.
 if(net&&(s.heatComparison||inventory))net.compareSupply=true;
 if(net&&(inventory||fleet.filter(d=>d.active&&d.kind==='droger').length>=4))net.exactAllocations=new Map();
 const originalRiskIssue=climateRiskIssue(s);
 const unknownHeat=s.heat==='onbekend'&&!(s.climateRisk==='range'&&Number.isFinite(coldBound(s)));
 s=planningCase(s);
 if(needsRentalHeat(s)){
  const preferred=s.hireHeat==='ja'?s.preferredHeat:null;
  s={...s,hireHeat:'ja',requiredHeatType:s.requiredHeatType??(preferred&&preferred!=='auto'?preferred:'electric')};
 }
 const floorHeatEnabled=s.under==='ja'&&s.floorHeatMode==='vrij';
 const planningClimate=s.climateRisk==='range'?adverseClimate(s):s;
 const coldestTemp=floorHeatEnabled?((s.floorHeatDay??0)===0?planningClimate.floorHeatTemp:Math.min(planningClimate.floorHeatTemp,planningClimate.baseTemp)):planningClimate.baseTemp;
 const heatIssue=rentalHeatIssue(s,coldestTemp);
 const wallIssue=wallTemperatureIssue(s,ls);
 const placementIssue=placementConflict(s,g,!!s.requiredHeatType);
 if(g.issue)out.why=g.issue;
 else if(placementIssue&&ls.length&&!separateDryZones(s,g))out.placementIssue=out.why=placementIssue;
 else if(g.area-offerFloorLimit(s)>1e-8){
  out.largeSite=true;
  out.why='De te drogen zone is '+fmt(g.area,2)+' m². Boven '+fmt(offerFloorLimit(s),2)+' m² maakt Vernast een droogplan op maat. We beoordelen de indeling, stroomverdeling en plaatsing voor deze werf.';
 }
 else if(separateDryZones(s,g))out.why='Een afgesloten ruimte heeft eigen toestellen nodig. Bekijk het voorstel per droogzone. De literraming telt de ingevoerde materialen samen.';
 else if(!ls.length&&(g.chape>0||g.plaster>0))out.why='Dit project bevat een materiaal met de status Onafgewerkt. Controleer het materiaal bij de invoer. De totale duur wordt afzonderlijk bepaald.';
 else if(!ls.length)out.why='De gekozen vlakken hebben samen nul te drogen oppervlakte.';

 else if(ls.some(l=>(l.side==='floor'?s.floorGoal:s.wallGoal)==='ander'&&!l.goal))out.why='Registreer het product, de grens en de meetmethode voor de eigen afwerking op het rekenblad. De waterlast blijft zichtbaar.';
 else if(ls.some(l=>l.side==='floor'&&!l.atGoal&&!l.profile&&l.recipe?.paste&&!l.recipe.issue&&positive(l.thick)&&l.coefficient>l.recipe.mixWater+1e-8))
  out.balanceIssue=out.why='De geraamde verdamping is groter dan de hoeveelheid aanmaakwater uit het bevestigde recept. Controleer het recept en de waterfactor vóór de offerte.';
 else if(ls.some(l=>!l.atGoal&&l.finishScenario&&l.coefficient===0))out.balanceIssue=out.why='Met deze waterfactor valt het ruimere afwerkdoel buiten de massabalans. Controleer de factor of gebruik een gemeten doelprofiel.';
 else if(ls.some(l=>!positive(l.thick)))out.why='Vul de ontbrekende laagdikte in voor een termijnberekening.';
 else if(wallIssue)out.wallClimateIssue=out.why=wallIssue;
 else if(heatIssue)out.heatIssue=out.why=heatIssue;
 else if(s.weather!=='ja')out.why='Bevestig dat de droogzones wind- en waterdicht zijn bij de start.';
 else if(s.startOK!=='ja')out.why='De werfplanning heeft de droogstart nog niet vrijgegeven. De raming van de waterlast blijft gelden vanaf aanleg.';
 else if(s.zoneOutdoorFlow!=null&&(!Number.isFinite(s.zoneOutdoorFlow)||s.zoneOutdoorFlow<0||s.zoneOutdoorFlow>100000))out.why='Controleer het gemiddelde buitenluchtdebiet van de zone.';
 else if(s.zoneOutdoorFlow>0&&outdoorIssue(s))out.why=outdoorIssue(s);
 else if(originalRiskIssue)out.why=originalRiskIssue;
 else if(unknownHeat)out.why='Bevestig de verwarming of kies een expliciet koud scenario met een ondergrens voor de ruimtetemperatuur.';
 else if(s.layout41&&(out.stockProblem45=supplyBlock45(s,g,ls,fleet,!!inventory)))out.why=out.layoutError=out.stockProblem45;
 else if(!net)out.why=powerSurvey(s).why;
 else if(!net||s.powerType==='geen')out.why='Vul een beschikbare aansluiting met bekende kringen in. Een verdeelkast voegt zelf geen vermogen toe.';
 if(!out.why&&s.requiredHeatType==='review')out.why='Kies opnieuw een warmtebron op deze bewaarde rekenrij.';
 if(out.why)return out;
 for(const [id,setting] of Object.entries(internalFans)){
  const fan=fleet.find(d=>d.id===id&&d.kind==='ventilator');
  if(!fan||!fanSettings(fan).some(p=>p.setting===setting)){
   out.why='De gekozen interne ventilatorstand is gewijzigd. Kies de stand opnieuw in deze rekenrij.';return out;
  }
 }
 const usable=fleet.map(d=>supplyQuantity(operatingFan(d,internalFans[d.id]),net)).filter(d=>!deviceIssue(d)).sort((a,b)=>a.id.localeCompare(b.id));
 // Ook twee technisch identieke modellen kunnen verschillende reserveringen hebben.
 const requested=s.internalDryer??'';
 const dryers=usable.filter(d=>d.kind==='droger'&&(!requested||d.id===requested)),fan=usable.filter(d=>d.kind==='ventilator');
 const dry=inventory||s.layout41?dryers:groupDryers(dryers,s.marginFloor);
 const heaterLimit=guidelineOnly?heaterGuideline(s,g.area):electricHeaterLimit(s,g.area);
 const source=s.requiredHeatType??s.preferredHeat??'auto';
 const matching=usable.filter(d=>d.kind==='kachel'&&s.hireHeat==='ja'&&(source==='auto'||energyOf(d)===source));
 const heaters=g.rooms===1?[]:matching.filter(d=>!heatFit(d,s)&&plannedHeatHours(d,s)>0);
 if(s.requiredHeatType&&!heaters.length){out.why=matching.length?(heatFit(matching[0],s)||'De toegestane verwarmingsuren zijn nul. Kies een andere warmtebron of pas de werfplanning aan.'):'Geen inzetbare verwarming voor '+(HEAT_ENERGY[source]??'de gekozen bron')+' met een volledige fiche.';return out;}
 if(requested&&!dry.length){out.why='Het intern gekozen drogermodel is niet inzetbaar. Kies een ander model of vergelijk alle toestellen.';return out;}
 if(dry.reduce((a,d)=>a+d.stock,0)<g.dryingLevels){
  out.why='Voor '+g.dryingLevels+(g.grouped?' natte droogzones':' natte niveaus')+' zijn minstens '+g.dryingLevels+' bouwdrogers nodig. Controleer de toestelfiches en de indeling per verdieping.';return out;
 }
 const directRoom=directDryerRoom(s,g);
 if(!dry.length||(!fan.length&&!directRoom&&!s.layout41)){out.equipmentIssue452=true;out.why='Er zijn onvoldoende inzetbare drogers of ventilatoren in het assortiment.';return out;}
 const total=net.phases.reduce((a,b)=>a+b),minFans=directRoom?0:fixedFanMinimum(s,g);
 const basics=new Map(),bestByDay=new Map(), limit=45000; let visits=0;
 const singleFit=new Map(),balanceMemo=new Map();
 function mixes(models,remaining,stop,visit,electricLimit=Infinity){
  const items=[];
  function walk(i,kw){
   if(++visits>450000)out.truncated=true;
   if(out.truncated)return;
   if(i===models.length||stop(items)){visit(items,kw);return;}
   const d=models[i];
   if(!singleFit.has(d))singleFit.set(d,net.site?placeElectric([{d,n:1}],net):d.plug==='400'?(net.three&&d.kw/3<=net.phases[0]+1e-8):d.kw<=(net.three?2.944:Math.max(...net.phases))+1e-8);
   const individual=singleFit.get(d);
   const powerMax=d.kw===0?d.stock:Math.min(d.stock,Math.floor((remaining-kw+1e-8)/d.kw));
   const max=individual?Math.min(powerMax,electricHeater(d)?electricLimit-heaterCount(items):Infinity):0;
   walk(i+1,kw);
   for(let n=1;n<=max&&!out.truncated;n++){items.push({d,n});walk(i+1,kw+n*d.kw);const saturated=stop(items);items.pop();if(saturated)break;}
  }
  walk(0,0);
 }
 // Extra circulatie versnelt in het model uitsluitend de vroege gipsfase.
 const fanSaturated=items=>s.fanSizing==='full'?fanCoverage(s,g,items)>=1-1e-8:
  items.reduce((a,e)=>a+e.n,0)>=Math.max(minFans,directRoom?1:0);
 // Bij chape kan een extra droger de referentieduur niet verkorten.
 // Stop enkel een tak waarvan een geldige, kleinere deelopstelling die dag
 // al haalt. De inventarisvergelijking houdt ook alle andere combinaties bij.
 const floorOnly=!inventory&&s.marginFloor==null&&s.customerMax==null&&ls.length===1&&ls[0].side==='floor'&&dry.every(d=>d.cost>=.01&&!d.packageHeatRate&&!(d.weekRates??[]).some(v=>v!=null)&&!d.group);
 const fastestFloor=floorOnly?Math.max(1,Math.ceil(ls[0].refDays-1e-8)):0;
 const secondary45=s.layout41&&s.trialDelta45?netFor({...s,gridKind:'delta',feedA:s.trialDelta45}):null;
 const diagnostics={};
 let idleHeatFound=false;
 const prefilterHeat=s.heatComparison&&heaterLimit===heaterGuideline(s,g.area);
 const requiredWatts=(s.maxTemp-coldestTemp)*heatLossWPerK(s,g);
 const heatSaturated=items=>s.requiredHeatType!=='electric'&&(items.length>0||!s.requiredHeatType)&&!heaters.some(d=>combustion(d)&&(d.exhaust==='inside'||d.intake==='fresh'))&&items.reduce((a,e)=>a+e.n*e.d.thermal*plannedHeatHours(e.d,s)/24,0)*1000>=requiredWatts;
 function keepCandidate(items){
  if(prefilterHeat&&!matchesHeatComparison(s.heatComparison,items))return;
  if(s.requiredHeatType==='electric'&&heaterCount(items)!==heaterLimit)return;
  if(heaterCount(items)>heaterLimit||requireLargePerLevel&&!preferFloorLarge(s,g,items))return;
  if(directRoom&&!items.some(e=>e.d.kind==='ventilator')&&!hasLocalDryer(s,items))return;
  const o=evaluatePlan(s,g,ls,items,net,balanceMemo,diagnostics);
  if(!o||(s.fanSizing==='full'&&o.coverage<1-1e-8))return;
  // Een droger kan de thermostaat begrenzen. Een latere verwarmingsfase kan ook
  // ná het berekende einde vallen. Controleer dus de werkelijk berekende fasen.
  if(idleRentalHeat(o)){idleHeatFound=true;return;}
  if(secondary45&&!placeElectric(o.items,secondary45))return;
  const rank=rankPlan48(o),values=commercialValues(s,rank);
  const key={...values,days:o.days,nF:o.nF,rent:rank.rent,floorLarge:preferFloorLarge(s,g,items),units:o.items.reduce((sum,e)=>sum+e.n,0)};
  // Basisbezetting. Extra ventilatoren worden apart vergeleken op een vaste opstelling.
  const minimum=directRoom&&hasLocalDryer(s,items)?0:fixedFanMinimum(s,g);
  const necessary=s.layout41?true:s.fanSizing==='full'?items.filter(e=>e.d.kind==='ventilator').every(e=>fanCoverage(s,g,items.filter(x=>x.d.kind==='ventilator').map(x=>x===e?{d:x.d,n:x.n-1}:x))<1-1e-8):o.nF===minimum;
  if(necessary){
   const signature=JSON.stringify([o.items.map(e=>[e.d.id,e.n]),items[0]?.layout41?.map(x=>x.seats.map(t=>t.id))]);
   if(!basics.has(signature))basics.set(signature,inventory||s.layout41?{items:o.items,key,plan:o}:{items:o.items,key});
  }
  const prev=bestByDay.get(o.days);
  const rent=rank.rent??Infinity,previousRent=rankPlan48(prev)?.rent??Infinity;
  if(!prev||rent<previousRent-1e-7||((rent===previousRent||Math.abs(rent-previousRent)<1e-7)&&o.kwh<prev.kwh))bestByDay.set(o.days,o);
  return floorOnly&&necessary&&values.eligible&&o.days===fastestFloor;
 }
 mixes(heaters,total,heatSaturated,(h,hkw)=>{
  if(s.requiredHeatType==='electric'&&heaterCount(h)!==heaterLimit)return;
  if(s.requiredHeatType&&!h.length||prefilterHeat&&!matchesHeatComparison(s.heatComparison,h))return;
  if(s.layout41){
   options41(s,g,ls,dryers,fan.find(d=>d.id==='high'),h,internalFans.high,inventory,keepCandidate,out);
   return;
  }
  mixes(fan,total-hkw,fanSaturated,(f,fkw)=>{
   if(f.reduce((a,e)=>a+e.n,0)<minFans)return;
   const saturated=[];
   const dominated=ds=>floorOnly&&saturated.some(t=>t.every(u=>ds.some(e=>e.d===u.d&&e.n>=u.n)));
   mixes(dry,total-hkw-fkw,dominated,(ds)=>{
    if(!ds.length||ds.reduce((v,e)=>v+e.n,0)<g.dryingLevels||dominated(ds))return;
    if(out.tested>=limit){out.truncated=true;return;}out.tested++;
    if(keepCandidate([...realDryers(ds),...f,...h]))saturated.push(ds.slice());
   });
  });
 },heaterLimit);
 // With a large genuinely diverse fleet the budget can expire inside a single branch.
 // Give every dryer a separate candidate even if its mixed branch was never visited.
 if(out.truncated){
  const support=fan.slice().sort((a,b)=>a.cost-b.cost||a.kw-b.kw||a.id.localeCompare(b.id));
  const baseline=[];let needed=minFans;
  for(const d of support){const n=Math.min(needed,d.stock);if(n)baseline.push({d,n});needed-=n;if(!needed)break;}
  if(!needed){
   const heatOptions=s.requiredHeatType?[]:[[]];
   for(const d of heaters)heatOptions.push([{d,n:1}]);
   for(const heat of heatOptions){
    const remaining=total-[...heat,...baseline].reduce((v,e)=>v+e.n*e.d.kw,0);
    for(const d of dry){
     if(!positive(d.volume)||!(remaining>0))continue;
     const min=Math.max(1,g.dryingLevels,Math.ceil(g.volume/d.volume));
     const max=Math.min(d.stock,Math.floor((remaining+1e-8)/d.kw));
     if(max<min)continue;
     for(const count of new Set([min,Math.min(min+1,max),Math.ceil((min+max)/2),max])){
      keepCandidate([...realDryers([{d,n:count}]),...baseline,...heat]);
     }
    }
   }
  }
 }
 // Een referentie boven het klantbudget mag alleen het prijsverschil verklaren.
 function referenceOutsideBudget(){
  if(s.customerMax==null&&s.marginFloor==null)return null;
  const cfg={...s,customerMax:null,marginFloor:null,heatComparison:null};
  const reference=solve(cfg,fleet,profiles,internalFans,requireLargePerLevel,true);
  return reference.packageChoices?.[0]??reference.business??reference.extended;
 }
 chooseFixedPackage(s,fleet,out,internalFans,basics,net,balanceMemo,referenceOutsideBudget,inventory);
 if(inventory){
  out.electricLimited=!!net.electricSearch?.interrupted;
  if(basics.size||out.electricLimited)return out;
 }
 out.results=[...bestByDay.values()].sort((a,b)=>a.days-b.days);
 out.fast=out.results[0];
 out.cheap=out.results.filter(p=>Number.isFinite(rankPlan48(p).rent)).sort((a,b)=>rankPlan48(a).rent-rankPlan48(b).rent||a.days-b.days)[0];
 if(!out.fast&&diagnostics.wallClimateIssue){
  out.wallClimateIssue=out.why=diagnostics.wallClimateIssue;
  return out;
 }
 if(!out.fast&&idleHeatFound&&s.requiredHeatType){
  out.heatIssue=out.why='De vereiste huurkachel levert tijdens de berekende droogtijd geen warmte. Controleer de thermostaatgrens, de opstart van de vloerverwarming en het werkgebied van de bouwdrogers.';
  return out;
 }
 if(!out.business&&out.policyShortest>offerLimit(s))out.why='Geen standaardpakket binnen '+offerLimit(s)+' actieve huurdagen voor deze werf. Individuele beoordeling nodig.';
 const startTemps=out.fast?[]:(s.climateRisk==='range'?[s,planningClimate]:[s]).map(c=>floorHeatEnabled&&(c.floorHeatDay??0)===0?c.floorHeatTemp:c.baseTemp);
 const offRange=startTemps.findIndex(t=>dry.every(d=>{const [lo,hi]=tempBounds(d);return t<lo||t>hi;}));
 if(offRange>=0){
  const t=startTemps[offRange],ranges=dry.map(tempBounds);
  const lo=Math.min(...ranges.map(r=>r[0])),hi=Math.max(...ranges.map(r=>r[1]));
  const autoCold=floorHeatEnabled&&(s.floorHeatDay??0)===0?s.autoColdFloor:s.autoColdAir;
  const source=autoCold?'De automatische koudeproef verlaagt de temperatuur van '+fmt(startTemps[0])+' °C met '+fmt(startTemps[0]-t)+' °C tot '+fmt(t)+' °C. ':'Het ingestelde koudere werfscenario rekent met '+fmt(t)+' °C. ';
  const prefix=(offRange?source:'')+'De inzetbare bouwdrogers werken bij ';
  const advice=t<lo?'Voorzie voldoende verwarming om de ruimte binnen het werkgebied te brengen.':t>hi?'Controleer de verwachte ruimtetemperatuur en het werkgebied van de gekozen toestellen.':'Controleer het werkgebied per toestel.';
  const span=t<lo||t>hi?'Hun werkgebied loopt van '+fmt(lo)+' tot '+fmt(hi)+' °C. ':'Deze temperatuur valt buiten het werkgebied van elk beschikbaar model. ';
  out.why=prefix+fmt(t)+' °C niet. '+span+advice;
 }
 else if(!out.fast&&dry.some(d=>!positive(d.volume)))out.why='Geen passend pakket met voldoende bevestigd ruimtebereik. Vul bij de bouwdrogers het toepasbare bereik in m³ aan.';
 else if(!out.fast&&fan.reduce((v,d)=>v+d.stock,0)<minFans)out.why='De werf vraagt minstens '+minFans+' vaste ventilatoren. De inzetbare voorraad is kleiner.';
 else if(!out.fast&&g.dryingLevels>1)out.why='Geen passende combinatie voor '+g.dryingLevels+' te drogen niveaus. Elk niveau vereist een eigen bouwdroger met voldoende bereik. Controleer vrije kringen en afzonderlijke plaatsing van eventuele kachels.';
 else if(!out.fast&&s.fanSizing==='full')out.why='Geen gevonden pakket voldoet tegelijk aan de volledige interne ventilatordekking en de overige werfvoorwaarden. Controleer opstelling, stroom en klimaat.';
 else if(!out.fast&&s.climateRisk==='range')out.why='Geen pakket gevonden dat in beide werfscenario’s inzetbaar is en voldoende vocht afvoert binnen de ingevoerde toestel-, stroom- en werfgrenzen.';
 else if(!out.fast&&net.site)out.why='Geen passende combinatie voor de vrije kringen, voeding en werfvoorwaarden. Controleer ook de bedrijfsstroom en de stekkermaat van de gewenste huurkachel.';
 else if(!out.fast)out.why=s.requiredHeatType?'Geen inzetbaar pakket mét de vereiste huurverwarming voor dit volume en de opgegeven stroomvoorziening.':'Geen passende combinatie voor dit volume, de beschikbare voorraad en de opgegeven stroomkringen.';
 if(!out.fast&&needsRentalHeat(s)&&source==='electric')out.why+=' Voor deze onverwarmde zone zijn de droogtoestellen en '+heaterGuideline(s,g.area)+' elektrische huurkachel'+(heaterGuideline(s,g.area)===1?'':'s')+' samen vereist.';
 if(!out.business&&!out.extended&&!out.why&&out.technicalFast?.days>offerLimit(s))out.why='Kortste getoetste vaste opstelling: '+out.technicalFast.days+' actieve dagen. Voorbij de automatische grens beoordeelt Vernast de werf individueel.';
 if(out.business){
  const allocation=placeElectric(out.business.items,net,true);
  if(allocation)out.business.powerAllocation=allocation;
  else{
   out.business=null;out.businessBase=null;out.offerPolicy=null;
   out.why=ELECTRIC_REVIEW;out.electricLimited=true;
  }
 }
 if(!out.business){
  const fast=out.technicalFast;
  // Een ontbrekend langetermijntarief vraagt prijscontrole. Geen financieel advies.
  if(!out.extended&&fast?.days>offerLimit(s)&&heaterCount(fast.items)<=heaterGuideline(s,g.area)&&matchesHeatComparison(s.heatComparison,fast.items)&&rankPlan48(fast).rent==null&&s.customerMax==null&&s.marginFloor==null){
   out.extended=fast;
  }
  if(out.extended){
   const allocation=placeElectric(out.extended.items,net,true);
   if(allocation)out.extended.powerAllocation=allocation;
   else{out.extended=null;out.extendedBase=null;out.offerPolicy=null;}
  }
 }
 const advised=out.business??out.extended;
 if(s.layout41&&!out.fast&&out.layoutError&&!out.heatIssue&&!out.electricLimited)out.why=out.layoutError;
 if(s.layout41&&advised)delete out.layoutError;
 if(!advised&&!out.why&&out.fast&&(s.customerMax!=null||s.marginFloor!=null))
  out.why='Geen passend pakket gevonden binnen de ingestelde prijs- en margevoorwaarden. Controleer het budget en de kostprijzen.';
 out.packageChoices=(out.packageChoices??[]).filter(p=>{
  if(!advised)return false;
  p.powerAllocation??=placeElectric(p.items,net,true);
  return !!p.powerAllocation;
 });
 out.speedOptions=out.packageChoices.filter(p=>p.days<advised.days);
 if(advised&&!s.heatComparison&&!out.truncated)out.reviewChoices=out.packageChoices;
 if(net.electricSearch?.interrupted){
  out.electricLimited=true;
  if(!out.business)out.why=ELECTRIC_REVIEW;
 }

 return out;
}

// Vergelijk vaste toestellen met dezelfde ventilatorstand en dezelfde afgifteberekening als het pakket.
function fixedEquipmentPlan(s,g,ls,items,net,fleet,comparison=false){
 if(ls.some(l=>l.atGoal)){
  ls=ls.filter(l=>!l.atGoal);
  if(!ls.length)return null;
  s={...s,work:ls[0].side==='floor'?'chape':'pleister'};
  g=packageGeometry(s,fleet);
 }
 const base=evaluatePlan(s,g,ls,items,net);
 if(!base||s.fanSizing==='full'&&base.coverage<1-1e-8)return null;
 if(items[0]?.layout41||ls.every(l=>l.side==='floor'))return base;
 const fans=items.filter(e=>e.d.kind==='ventilator');
 if(fans.length>1)return comparison&&s.roomContact?.route!=='remote'?base:null;
 const fan=fans[0]?.d??fleet.filter(d=>d.kind==='ventilator').map(d=>operatingFan(d)).find(d=>!deviceIssue(d));
 if(!fan)return comparison?base:null;
 const row=projectFanCases(s,g,ls,base,fan,net).rows.find(r=>r.n===base.nF);
 return row?.plan&&!row.blocked&&(comparison||row.technicalEligible)?row.plan:null;
}
// Interne gevoeligheidsproef. Herbereken dezelfde opstelling, zonder de
// hoofdkeuze, de toestelfiches of de werkelijke werfvoorwaarden te wijzigen.
function compareCapacityPlans(s,chosen,fleet,profiles={}){
 const primary=chosen?.phases?.[0]?.capacityMode??planMode(s);
 const other=primary==='commercial'?'technical':'commercial';
 const cfg={...s,capacityMode:other};
 const net=netFor(cfg),g=packageGeometry(cfg,fleet),ls=layers(cfg,profiles);
 const alt=net&&ls.length&&!ls.some(l=>!l.atGoal&&!positive(l.refDays))?
  fixedEquipmentPlan(cfg,g,ls,chosen.items,net,fleet,true):null;
 return {primary,[primary]:chosen,[other]:alt};
}
function heatScenarioRows(s,g,ls,chosen,fleet){
 if(!chosen?.items?.some(e=>electricHeater(e.d))||!netFor(s)||heatLossIssue(s)||!(g.volume>0))return [];
 const rows=[];
 const add=(name,cfg,p)=>{
  const plan=p??fixedEquipmentPlan(cfg,g,ls,chosen.items,netFor(cfg),fleet,true);
  const energy=plan?.phases.reduce((v,r)=>v+r.duration*r.electricHeatKwhDay,0);
  rows.push({name,loss:heatLossWPerK(cfg,g),hours:electricHoursLimit(cfg),plan,energy});
 };
 add('Huidige raming',s,chosen);
 if(electricHoursLimit(s)<24)add('Tot 24 uur beschikbaar',{...s,electricHeatHours:24});
 if(!s.heatMethod||s.heatMethod==='volume'){
  for(const [key,name] of [['new','Goede isolatie'],['renov','Gemiddelde isolatie'],['existing','Zwakke isolatie']]){
   const factor=HEAT_VOLUME[key].factor;
   if(factor!==heatVolumeFactor(s))add(name,{...s,heatLoss:factor});
  }
 }
 return rows;
}
function heaterComparison(s,g,ls,chosen,fleet){
 const heaters=chosen.items.filter(e=>e.d.kind==='kachel');
 if(!heaters.length)return null;
 const bareItems=chosen.items.filter(e=>e.d.kind!=='kachel');
 const bare=fixedEquipmentPlan(s,g,ls,bareItems,netFor(s),fleet,true);
 return {warm:chosen,bare,heaters,gain:bare?bare.days-chosen.days:null};
}
function wetSurfaceAreas(s,g){
 return {vloer:g.chape,muur:s.work==='chape'||s.surface==='ceiling'?0:g.wall,plafond:s.work==='chape'||s.surface==='wall'?0:g.ceiling};
}
function measuredAir(raw,areas,threshold=0.3){
 const above={vloer:0,muur:0,plafond:0};
 const covered={vloer:0,muur:0,plafond:0};
 let sum=0,area=0,min=Infinity;
 for(const line of String(raw??'').trim().split(/\n/).filter(v=>v.trim())){
  const cols=line.split(';').map(v=>v.trim().toLowerCase());
  const number=v=>v&&/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(v)?Number(v.replace(',','.')):NaN;
  const [kind,size,speed]=[cols[0],number(cols[1]),number(cols[2])];
  if(cols.length!==3||!Object.hasOwn(covered,kind)||!positive(size)||!Number.isFinite(speed)||speed<0)return {error:'Gebruik per regel vloer, muur of plafond, daarna m² en m/s, gescheiden door puntkomma’s.'};
  covered[kind]+=size;
  if(speed>=threshold)above[kind]+=size;
  if(covered[kind]>areas[kind]+1e-8)return {error:'De ingevoerde delen overschrijden het te drogen oppervlak voor '+kind+'.'};
  area+=size;sum+=size*speed;min=Math.min(min,speed);
 }
 return {area,covered,above,mean:area?sum/area:null,min:area?min:null};
}
function sheetOutcome(r){
 const pick=r.business??r.extended;
 const summary=pick?{placementReview:pick.placementReview,days:pick.days,billDays:pick.billDays,heatLimit:pick.heatLimit,coverage:pick.coverage,baseDays:pick.baseDays,riskDays:pick.riskDays,riskGoverns:pick.riskGoverns,kw:pick.kw,rent:pick.rent,rentGross:pick.rentGross,rentDiscount:pick.rentDiscount,discountPct:pick.discountPct,discountCount:pick.discountCount,discountBase:pick.discountBase,fuelLitres:pick.fuelLitres,fuelBySource:pick.fuelBySource,heaterWater:pick.heaterWater,byLayer:pick.byLayer,phases:pick.phases,items:pick.items.map(({d,n})=>({name:d.name,setting:d.setting??'',n}))}:null;
 return {g:r.g,ls:r.ls,why:r.why||(!pick&&r.blockedAir?'De vaste opstellingen bieden geen voldoende bevestigd vochtpad binnen de geraamde termijn en het opgegeven klimaat.':'')||(!pick&&r.fast?'Vul ontbrekende kostprijzen in of controleer budget en minimumrendement.':''),electricLimited:Boolean(r.electricLimited),truncated:r.truncated||r.baseGroups>r.fixedTested,
  pick:r.business?summary:null,...(r.extended&&!r.business?{extended:summary}:{})};
}


function distributeDryers(levels,units,rooms){
 // Allocate larger machines before smaller ones. Only rooms on the assigned floor can receive that machine.
 const floors=levels.map(l=>({name:l.name,volume:0,capacity:0,indices:[]}));
 const roomLoads=rooms.map(()=>0),seats=units.map(()=>-1);
 rooms.forEach((room,i)=>{
  const floor=floors.find(l=>l.name===room.level);
  if(floor){floor.indices.push(i);floor.volume+=room.volume;}
 });
 const usable=floors.filter(l=>l.indices.length);
 for(const {unit,index} of units.map((unit,index)=>({unit,index})).sort((a,b)=>b.unit.capacity-a.unit.capacity||a.index-b.index)){
  if(!usable.length)break;
  const target=usable.reduce((a,b)=>{
   if(!a.capacity&&!b.capacity)return b.volume>a.volume?b:a;
   if(!a.capacity||!b.capacity)return a.capacity?b:a;
   return b.volume/b.capacity>a.volume/a.capacity?b:a;
  });
  const seat=target.indices.reduce((a,b)=>rooms[b].area/(1+roomLoads[b])>rooms[a].area/(1+roomLoads[a])?b:a);
  seats[index]=seat;roomLoads[seat]++;target.capacity+=Math.max(.001,unit.capacity);
 }
 return seats;
}
function floorDryerSeats(s,g,units,rooms){
 if(s.work==='both'&&g.details&&g.plaster>0&&g.levelCount>1){
  let gypsumIndex=0;
  const wet=g.details.map(r=>{
   const plaster=(s.surface==='ceiling'?0:r.net)+(s.surface==='wall'?0:r.top);
   return {level:r.level,floor:r.floor,area:r.base+plaster,volume:r.floor*r.h,contact:plaster>0?gypsumIndex++:-1};
  }).filter(r=>r.area>0&&safeDryerSeat(r));
  return distributeDryers(g.distribution,units,wet).map(i=>({index:wet[i]?.contact??-1,level:wet[i]?.level}));
 }
 // Negeer te kleine kamers ook bij gemengd werk en de handmatige plaatsingsproef.
 const allowed=rooms.map((r,i)=>({r,i})).filter(x=>safeDryerSeat(x.r));
 if(allowed.length<rooms.length){
  const indices=distributeDryers(g.distribution,units,allowed.map(x=>x.r));
  return units.map((_,i)=>({index:allowed[indices[i]]?.i??-1,level:allowed[indices[i]]?.r.level}));
 }
 const seats=g.levelCount>1?distributeDryers(g.distribution,units,rooms):(fanPlacementByLevel(g.distribution,rooms,units.length,1,'spread')?.states??[]).flatMap((states,i)=>Array(states[0].n).fill(i));
 return seats.map(index=>({index,level:rooms[index]?.level}));
}
function chooseFixedPackage(s,fleet,out,internalFans,basics,net,balanceMemo,referenceOutsideBudget,inventory){
 const types=fleet.filter(d=>d.kind==='ventilator').map(d=>operatingFan(d,internalFans[d.id])).filter(d=>!deviceIssue(d));
 const ordered=[...basics.values()].sort((a,b)=>earlierPackage(a.key,b.key)?-1:earlierPackage(b.key,a.key)?1:0);
 out.baseGroups=ordered.length;
 // Bij alleen chape levert extra ventilatorlucht geen tijdswinst in dit model.
 // Alle basisopstellingen zijn hier al volledig getoetst, inclusief het risicoscenario.
 if(s.layout41||out.ls.every(l=>l.side==='floor')){
  const first=ordered[0];
  if(first)out.technicalFast=evaluatePlan(s,out.g,out.ls,first.items,net);
  const entries=ordered.map(c=>({...c,count:heaterCount(c.items)}));
  out.fixedTested=ordered.length;
  for(const c of entries)if(c.key.eligible)out.policyShortest=Math.min(out.policyShortest??Infinity,c.key.days);
  const materialize=c=>c.plan??evaluatePlan(s,out.g,out.ls,c.items,net);
  recordSelection(s,out,entries,materialize,referenceOutsideBudget,inventory,net);
  return;
 }
 out.fixedTested=ordered.length;
 const candidates=[];
 function consider(plan,base,key){
  if(idleRentalHeat(plan))return;
  if(!out.technicalFast||plan.days<out.technicalFast.days||(plan.days===out.technicalFast.days&&(key.total??Infinity)<(commercialValues(s,out.technicalFast).total??Infinity)))out.technicalFast=plan;
  if(key.eligible)out.policyShortest=Math.min(out.policyShortest??Infinity,key.days);
  candidates.push({key,plan,base,count:heaterCount(plan.items)});
 }
 for(const {items,plan:stored} of ordered){
  const plan=stored??evaluatePlan(s,out.g,out.ls,items,net,balanceMemo);
  const original=plan.items.filter(e=>e.d.kind==='ventilator');
  const models=original.length===0?types:original.length===1?[original[0].d]:[];
  let tested=false,blockedModels=0;
  for(const fan of models){
   const compared=projectFanCases(s,out.g,out.ls,plan,fan,net,balanceMemo);
   if(compared.allBlocked)blockedModels++;
   for(const pick of compared.rows.filter(row=>row.technicalEligible)){
    const key={...(pick.plan.selection48?commercialValues(s,rankPlan48(pick.plan)):pick.economy),days:pick.plan.days,nF:pick.n,rent:rankPlan48(pick.plan).rent,floorLarge:preferFloorLarge(s,out.g,pick.plan.items),units:pick.plan.items.reduce((sum,e)=>sum+e.n,0)};
    tested=true;
    consider(pick.plan,plan,{...key,eligible:key.eligible&&!!(inventory||pick.packageEligible)});
   }
  }
  if(models.length&&blockedModels===models.length)out.blockedAir=true;
  if(!tested&&!models.length&&!(original.length>1&&s.roomContact?.route==='remote')){
   const key={...commercialValues(s,rankPlan48(plan)),days:plan.days,nF:plan.nF,rent:rankPlan48(plan).rent,floorLarge:preferFloorLarge(s,out.g,plan.items),units:plan.items.reduce((sum,e)=>sum+e.n,0)};
   consider(plan,plan,key);
  }
 }
 recordSelection(s,out,candidates,c=>c.plan,referenceOutsideBudget,inventory,net);
}
// Een extra toestel mag een schijf niet alleen omwille van de korting bereiken.
// Vergelijk uitsluitend getoetste deelopstellingen op dezelfde voeding. De
// kortere of even snelle deelopstelling blijft bepalend, ook bij een budgetgrens.
function usefulPackages(candidates){
 const seen=[],keep=new Set();
 const sorted=candidates.slice().sort((a,b)=>a.key.days-b.key.days||a.key.units-b.key.units);
 for(const c of sorted){
  const items=c.items??c.plan.items;
  const amounts=new Map(items.map(e=>[e.d.id,e.n]));
  if(seen.some(v=>v.units<c.key.units&&v.items.every(e=>amounts.get(e.d.id)>=e.n)))continue;
  seen.push({items,units:c.key.units});
  if(c.key.eligible)keep.add(c);
 }
 return candidates.filter(c=>keep.has(c));
}
function recordSelection(s,out,candidates,materialize,referenceOutsideBudget,inventory,net){
 const normal=heaterGuideline(s,out.g.area);
 candidates=candidates.filter(c=>c.count<=normal);
 if(s.heatComparison)candidates=candidates.filter(c=>matchesHeatComparison(s.heatComparison,c.items??c.plan.items));
 if(inventory)candidates=candidates.filter(c=>c.key.eligible);
 else if(s.layout41){
  const pool=candidates.filter(c=>c.key.eligible&&Number.isFinite(c.key.rent));
  const preferred=selectLayout45(pool);
  if(preferred!==pool)out.other45=variant45(s,pool,net);
  candidates=usefulPackages(preferred);
 }else candidates=usefulPackages(candidates);
 const build=c=>materialize(c);
 // De vervangingskeuze rangschikt zelf, met de afgesproken prijs en termijn.
 // Bewaar hier ook tragere opties en gelijktijdige alternatieven van andere modellen.
 if(inventory){
  // Toets de kalender pas na de vergelijking met het gebruikelijke aantal
  // kachels. Die referentie kan door haar langere looptijd al bezet zijn.
  const seen=new Set();
  for(const candidate of candidates){
   const plan=build(candidate);
   if(!plan||!Number.isFinite(plan.rent))continue;
   const signature=JSON.stringify(plan.items.map(e=>[e.d.id,e.n]).sort(([a],[b])=>a.localeCompare(b)));
   if(seen.has(signature))continue;
   seen.add(signature);
   plan.powerAllocation=placeElectric(plan.items,net,true);
   if(plan.powerAllocation&&inventory.available(plan))inventory.plans.push(plan);
  }
  return;
 }
 if(s.layout41&&candidates.length){
  // Alleen technisch en commercieel haalbare opstellingen. Rangschik binnen dezelfde termijn
  // eerst volgens de modelkeuze per ruimte. De prijs-/tijdregel vergelijkt de termijnen.
  const fit=new Map();
  for(const c of candidates)fit.set(c.key.days,Math.min(fit.get(c.key.days)??Infinity,c.items[0].changes41));
  candidates=candidates.filter(c=>c.items[0].changes41===fit.get(c.key.days));
 }
 const selected=selectCustomerPackage(s,candidates);
 if(!selected)return;
 out.packageChoices=selected.frontier.map(build);
 const plan=out.packageChoices[selected.frontier.indexOf(selected.best)];
 if(plan.days<=offerLimit(s)){
  out.business=plan;
  out.businessBase=selected.best.base??plan;
 }else{out.extended=plan;out.extendedBase=selected.best.base??plan;}
 out.offerPolicy={...selected.policy,count:selected.best.count};
}

function supplyEntries(s,id,choices,plan){
 return (choices?.length?choices:plan?[plan]:[]).filter(p=>p.powerAllocation).map(p=>({
  id,plan:p,standard:p.days<=offerLimit(s),count:heaterCount(p.items),key:{...commercialValues(s,rankPlan48(p)),rent:rankPlan48(p).rent,days:p.days,units:p.items.reduce((v,e)=>v+e.n,0)}
 }));
}
function selectSupplyPlans(s,entries){
 if(!entries.length)return null;
 const ranked=selectCustomerPackage(s,s.layout41?selectLayout45(entries):entries);
 if(ranked)return ranked;
 const unpriced=entries.filter(c=>rankPlan48(c.plan).rent==null).sort((a,b)=>a.plan.days-b.plan.days);
 return unpriced.length?{best:unpriced[0],cheapest:null,frontier:[unpriced[0]]}:null;
}
function compareSupplyJobs(jobs,fleet,profiles,onBest,previous){
 const result={groups:{...previous?.groups},with33:previous?.with33??null,without33:previous?.without33??null,limited:previous?.limited??false};
 for(const {id,cfg} of jobs){
  const mode=cfg.heatComparison,net=netFor(cfg);
  if(!net||mode==='with33'&&!(cfg.layout41?proposalFleet47(fleet):fleet).some(d=>isHeater33(d)&&!deviceIssue(supplyQuantity(d,net))&&plannedHeatHours(d,cfg)>0&&fits([{d,n:1}],net)))continue;
  const r=solve(cfg,fleet,profiles),plan=r.business??r.extended;
  result.limited=result.limited||r.truncated||!!r.electricLimited;
  if(!plan?.powerAllocation||!matchesHeatComparison(mode,plan.items))continue;
  const entries=supplyEntries(cfg,id,r.packageChoices,plan,!!r.business);
  const ranked=selectSupplyPlans(cfg,[...(result.groups[mode]??[]),...entries]);
  if(!ranked)continue;
  const changed=result[mode]?.plan!==ranked.best.plan||result.groups[mode]?.length!==ranked.frontier.length;
  result.groups[mode]=ranked.frontier;result[mode]=ranked.best;
  if(changed)onBest?.(result);
 }
 return result;
}

// Herbereken uitsluitend de eigen ruimteverwarming, met dezelfde stroomgrenzen.
function ownHeatOption(cfg,temperature,alternate,fleet,profiles){
 const s={...cfg,baseTemp:temperature,hireHeat:'nee',requiredHeatType:null,heatComparison:null};
 const r=solve(s,fleet,profiles);
 if(r.truncated||r.electricLimited||r.reviewLimited)return {temperature,issue:'Zoekronde onvolledig'};
 let p=r.business??r.extended;
 if(alternate&&p){
  const net=netFor(alternate);
  if(!net)return {temperature,issue:'Tweede net te controleren'};
  const eligible=supplyEntries(s,'zelfde',r.packageChoices,p).filter(e=>placeElectric(e.plan.items,net));
  p=selectSupplyPlans(s,eligible)?.best?.plan;
 }
 if(!p?.powerAllocation||!Number.isFinite(p.rent)||p.items.some(e=>e.d.kind==='kachel'))return {temperature,issue:'Geen inzetbaar pakket'};
 return {temperature,days:p.days,billDays:p.billDays,rent:p.rent,kwh:p.kwh,items:p.items};
}

// Eén tabel voor de pagina en de rekenworker. Volgorde zonder en met vloerverwarming.
const BW46={
 table:['WTCB-Contact 2021/5, p. 11','https://www.buildwise.be/media/a1yp0mue/wtcb_contact_5_2021.pdf#page=11'],
 tiles:['Buildwise Magazine 2025/6, p. 8','https://www.buildwise.be/media/nnmanl1u/buildwise_magazine-103-6-25-nl.pdf#page=8'],
 age:['WTCB-Contact 2014/1, p. 7','https://www.buildwise.be/media/t34pez2k/contact_nl_01_2014.pdf#page=7'],
 resin:['WTCB-Contact 2017/3, p. 20–21',SOURCES.bwResin],
 paint:['WTCB-Contact 2011/2, p. 14 (PDF-pagina 16)','https://www.buildwise.be/media/dquawfnv/contact_nl_02_2011.pdf#page=16'],
 wall:['Buildwise Magazine 2023/6, p. 10','https://www.buildwise.be/media/oahhhxir/buildwise_magazine-91-6-23-nl.pdf#page=10'],
 faq:['Buildwise · FAQ binnenbepleistering',SOURCES.gypsumBE]
};
const FINISH46={
 tegel:['Gewone keramische tegels',2,2,'age','Buildwise geeft hier geen afzonderlijke CM-grens voor gewone tegels. Vernast gebruikt 2,0 als planningsdoel. De bron bepaalt de ouderdom.'],
 xl:['Keramische tegels XL en XXL',2.5,2,'tiles','Voor grootformaattegels op cementchape. Met vloerverwarming blijft het risico op scheuren en loskomen verhoogd.'],
 hout:['Parket',2.5,1.8,'table','Houten vloerbedekking.'],
 laminaat:['Laminaat',2,1.8,'table','Geen eigen Buildwise-waarde voor laminaat. Vernast gebruikt de strengste grens per kolom voor cementchape.'],
 vinyl:['Klikvinyl',2,1.8,'table','Vernast volgt de rij voor pvc. Klikvinyl heeft geen afzonderlijke rij.'],
 pvc:['Pvc',2,1.8,'table','Soepele vloerbedekking in pvc.'],
 rubber:['Rubber',2,1.8,'table','Soepele vloerbedekking in rubber.'],
 linoPU:['Linoleum met PU-laag',2,1.8,'table','Linoleum met polyurethaanlaag.'],
 lino:['Linoleum zonder PU-laag',2.5,1.8,'table','Linoleum zonder polyurethaanlaag.'],
 kurk:['Kurk',2.5,1.8,'table','Kurk.'],
 hars:['Harsgietvloer',4,2.5,'table','Alleen voor cementchape met hoge sterkte. Controleer de sterkte en de staalname op minstens halve dikte. De duur en waterlast blijven op de referentie van 2,0 CM-%.']
};
const cmKey46=(code,heated)=>'cm46_'+code+(heated?'_met':'_zonder');
for(const [code,[label,cold,warm,src,why]] of Object.entries(FINISH46)){
 for(const heated of [false,true])DRIVERS[cmKey46(code,heated)]=[label+(heated?' met':' zonder')+' vloerverwarming','CM-%',heated?warm:cold,1.5,6,BW46[src][0]+'. '+why];
}
DRIVERS.endMargin461=['Planningsmarge eindvocht','CM-procentpunt',0,-0.3,0.5,'De planningswaarde is de gekozen CM-grens plus de marge. Ze bepaalt de waterlast en de duur. De meetgrens voor plaatsing blijft gelijk. Hars houdt de referentie van 2,0 CM-%.'];
DRIVERS.redGap46=['Rode melding vanaf','dagen',3,1,365,'Verschil tussen technische droogdagen en geplande huurdagen. Kleinere tekorten blijven oranje.'];
DRIVERS.tileMin46=['Minimumouderdom tegelwerk','dagen',28,1,365,BW46.age[0]];
DRIVERS.tileDay46=['Ouderdom per cm chape','dagen/cm',7,1,60,BW46.tiles[0]];
const oldCalculation46=Symbol('vergelijking');
function target(s,side){
 if(side==='wall'){
  if(s.plaster!=='gips'||!['verf','tegel','behang'].includes(s.wallGoal))return null;
  const tile=s.wallGoal==='tegel',paper=s.wallGoal==='behang',src=BW46[tile?'wall':'paint'];
  return {value:1,unit:tile?'CM-%':'massa-%',operator:'≤',name:paper?'Interne planning op basis van schilderwerk · '+src[0]:src[0],url:src[1],
   conditions:(paper?'Geen afzonderlijke Buildwise-grens voor behang in deze bron. ':'')+'Controleer of de bepleistering volledig droog is.'};
 }
 const code=s.floorGoal,entry=FINISH46[code];
 if(s.chape!=='cement'||!entry)return null;
 const heated=s.under==='ja',[name,url]=BW46[entry[3]];
 const wetKey=cmKey46(code,true),dryKey=cmKey46(code,false);
 const key=heated?wetKey:dryKey;
 // Historische planningsgrenzen uitsluitend voor de vergelijkingskolom, nooit voor vrijgave.
 if(s[oldCalculation46])return {value:code==='hars'?heated?2.5:4:['hout','laminaat','vinyl','pvc'].includes(code)?heated?1.5:code==='hout'?1.8:2:2,operator:'<',unit:'CM-%',name:'Historische vergelijking'};
 const value=driver(s,key),changed=value!==DRIVERS[key][2];
 return {value,operator:code==='tegel'?'<':'≤',unit:'CM-%',url,name:(changed?'Eigen instelling · basis ':'')+name,conditions:entry[4]};
}
function status46(s,a,b){
 if(!a||!b||!Number.isFinite(a.billDays)||!Number.isFinite(b.days))return {mode:'missing',gap:null,delta:null};
 const gap=Math.max(0,b.days-a.billDays),delta=b.days-a.days;
 return {mode:gap>=driver(s,'redGap46')?'red':gap?'amber':'ok',gap,delta};
}

// Eén bron voor de functietelling in de pagina en de rekenworker.
const HOMES44={"app40":[[1,0,1,0,0]],
"app60":[[1,1,1,1,0]],
"app85":[[1,2,1,1,0]],
"app110":[[1,3,1,1,0]],
"app140":[[1,4,1,1,0]],
"app170":[[1,4,1,1,0]],
"app200":[[1,5,1,1,0]],
"app250":[[1,6,1,1,0]],
"app120":[[1,0,1,1,0],[0,2,1,0,0]],
"app180":[[1,1,1,1,0],[0,3,1,0,0]],
"app220":[[1,1,1,1,0],[0,3,1,0,0],[0,1,1,0,0]],
"rij100":[[1,0,1,1,0],[0,2,1,0,0]],
"rij130":[[1,0,1,1,0],[0,2,1,0,0],[0,1,1,0,0]],
"rij160":[[1,0,1,1,0],[0,2,1,0,0],[0,1,1,0,0]],
"rij190":[[1,0,1,1,0],[0,3,1,0,0],[0,1,1,0,0]],
"rij220":[[1,0,1,1,0],[0,2,1,0,0],[0,2,1,0,0],[0,1,1,0,0]],
"rij250":[[1,1,1,1,0],[0,2,1,0,0],[0,2,1,0,0],[0,1,1,0,0]],
"rij300":[[1,1,1,1,0],[0,2,1,0,0],[0,3,1,0,0],[0,1,1,0,0]],
"rij350":[[0,0,0,0,1],[1,1,1,1,0],[0,2,1,0,0],[0,3,1,0,0],[0,1,1,0,0]],
"rij240":[[1,0,1,1,0],[0,2,1,0,0],[0,2,1,0,0],[0,1,1,0,0]],
"rij150":[[0,0,0,0,1],[1,0,1,1,0],[0,2,1,0,0]],
"half140":[[1,0,1,1,0],[0,3,1,0,0]],
"half170":[[1,1,1,1,0],[0,3,1,0,0]],
"half200":[[1,1,1,1,0],[0,3,1,0,0]],
"half230":[[1,1,1,1,0],[0,4,1,0,0]],
"half270":[[1,1,1,1,0],[0,3,1,0,0],[0,1,1,0,0]],
"half320":[[1,1,1,1,0],[0,4,1,0,0],[0,1,1,0,0]],
"half360":[[0,0,0,0,1],[1,1,1,1,0],[0,4,1,0,0],[0,1,1,0,0]],
"half400":[[0,0,0,0,1],[1,1,1,1,0],[0,4,1,0,0],[0,2,1,0,0]],
"open180":[[1,1,1,1,0],[0,3,1,0,0]],
"open220":[[1,1,1,1,0],[0,3,1,0,0]],
"open260":[[1,1,1,1,0],[0,4,1,0,0]],
"open320":[[1,2,1,1,0],[0,4,1,0,0]],
"open380":[[1,2,1,1,0],[0,5,1,0,0]],
"open450":[[1,2,1,1,0],[0,4,1,0,0],[0,2,1,0,0]],
"open550":[[1,2,1,1,0],[0,5,1,0,0],[0,2,1,0,0]],
"open700":[[0,0,0,0,1],[1,3,1,1,0],[0,5,1,0,0],[0,3,1,0,0]],
"bungalow110":[[1,2,1,1,0]],
"bungalow140":[[1,3,1,1,0]],
"bungalow180":[[1,4,1,1,0]],
"bungalow220":[[1,5,1,1,0]],
"bungalow250":[[1,5,1,1,0]],
"bungalow300":[[1,6,1,1,0]],
"bungalow350":[[1,7,1,1,0]],
"bungalow190":[[1,3,1,1,0],[0,1,1,0,0]],
"bungalow200":[[0,0,0,0,1],[1,4,1,1,0]]};
const code44=c=>c.type+c.area;
const reference44=(s,c)=>s.circuitLevels44?.[code44(c)]??HOMES44[code44(c)];
function levelRole45(c,name,i){
 if(!c)return null;
 const j=c.levels.findIndex((l,k)=>exampleFloor41(l,k,c)===name);
 return j<0?i:j;
}
function estimateRooms45(s,distribution){
 if(!s.layout41||s.scope==='partial'||!distribution.length)return;
 const c=dwelling43(s,{area:s.area,distribution});
 if(!c)return;
 const rows=reference44(s,c);
 const bel=c.type==='rij'&&c.area===150&&['Gelijkvloers','+1','+2'].every(k=>distribution.some(l=>l.name===k));
 for(const [i,l] of distribution.entries()){
  const counts=rows?.[levelRole45(c,l.name,i)];
  if(!Array.isArray(counts)||!Number.isInteger(l.rooms)||l.rooms<1)continue;
  const measured=!!l.knownRoomRuns?.trim();
  if(bel){
   l.bel45=true;
   if(l.name==='Gelijkvloers'&&!measured&&l.garage41==null&&!(l.open41>0)){
    l.garage41=l.area;l.autoGarage45=true;
    l.open41=0;
   }
  }
  if(measured||l.rest41!=null)continue;
  // De kamertelling van de werf blijft leidend. Minstens één plaats moet overblijven.
  const available=l.rooms-1-Number(l.garage41>0&&l.garage41<l.area&&l.open41>0);
  const rest=Number(counts[2])+Number(counts[3]);
  l.rest41=Math.min(Math.max(0,available),Number.isInteger(rest)&&rest>0?rest:0);
  l.autoRest45=true;
 }
}
const openSeat45=t=>t.kind==='open'||t.kind==='aanvulling';
function onLift45(s,r,g){
 if(s.type!=='app'||s.apartment41!=='lift')return false;
 const names=[...new Set(g.distribution.map(f=>f.siteLevel??f.name))].filter(n=>n!=='Kelder'&&n!=='Zolder');
 if(!names.length)return false;
 const order=n=>n==='Gelijkvloers'?0:/^\+\d+$/.test(n)?Number(n.slice(1)):1e4;
 return r.siteLevel===names.sort((a,b)=>order(a)-order(b))[0];
}
function supplyBlock45(s,g,ls,fleet,internal=false){
 if(!s.layout41||!Array.isArray(ls)||!ls.length||g.issue||!g.distribution?.length||over41(s,g)||separateDryZones(s,g))return '';
 // De uitzondering vereist een inzetbare 350 S. Voor een klantvoorstel
 // telt alleen het actieve model. Pas intern speelt de vrije voorraad mee.
 const canShare49=fleet.some(d=>d.id==='perf'&&d.active&&(!internal||d.stock>0));
 const b=layoutTasks41(s,g,ls,canShare49);
 if(b.reason||!b.layout.length)return '';
 const high=fleet.find(d=>d.id==='high');
 const free=high?.active?high.stock:0;
 const heat=needsRentalHeat(s)&&(!s.preferredHeat||['auto','electric'].includes(s.preferredHeat))?heaterGuideline(s,g.area):0;
 const demand=b.layout.reduce((sum,x)=>sum+x.baseFans,0)+heat*driver(s,'fanHeat42');
 const heatIssue=heaterIssue451(b.layout,heat);
 const notes=[];
 if(internal&&Number.isFinite(free)&&demand>free)notes.push('Deze opstelling vereist '+demand+' TTV 4500. Er zijn '+free+' beschikbaar. Het tekort bedraagt '+(demand-free)+' '+(demand-free===1?'ventilator':'ventilatoren')+'.');
 if(heatIssue)notes.push(heatIssue);
 return notes.join(' ');
}
const preferred45=p=>p?.items?.[0]?.style45===0;
function selectLayout45(entries){
 const primary=entries.filter(c=>preferred45(c.plan??c)&&c.key?.eligible!==false);
 if(primary.length)return primary;
 const reserve=entries.filter(c=>(c.plan??c).items?.[0]?.style45===9&&c.key?.eligible!==false);
 if(!reserve.length)return entries;
 const fewest=Math.min(...reserve.map(c=>(c.plan??c).items[0].second451));
 return reserve.filter(c=>(c.plan??c).items[0].second451===fewest);
}

function variant45(s,pool,net){
 const other=pool.filter(c=>!preferred45(c.plan)&&c.plan?.items?.[0]?.style45>0);
 const selected=selectCustomerPackage(s,usefulPackages(other));
 if(!selected)return null;
 const p=selected.best.plan;
 p.powerAllocation??=placeElectric(p.items,net,true);
 return p.powerAllocation?p:null;
}


// De capaciteitstoets (nominaal L/dag) en de materiaalbalans (liter water) hebben verschillende eenheden.
const DEFAULTS42=['pdNew42','pdRenov42','pdExisting42','cdDefault42'];
const SIZING42=['guide41','gypsumArea42','gypsumPower42','pairLoad42','pairMin42','small41'];
const OPEN42=['openA41','openB41','openC41','openD41','wallB42','bothB42','bothC42','bothD42'];
const VENT42=['fanArea','fanMin42','fanPair42','fanChape42','fanWall42','fanHeat42','roomSpeed42','openSpeed42','bigSpeed42','heatSpeed42'];
const INTEGER42=VENT42.slice(1);
function setup42(){
 const g='De klant kan de dikte op de werf wijzigen. Een eigen dikte blijft voorrang krijgen.';
 const step='TTV 4500 volgens de gekozen toestelrevisie. Een snelheidsstand verandert het aantal plaatsen niet.';
 const limit='Voorkeursgrens voor de open ruimte. De berekende vochtvraag per niveau kan een zwaardere opstelling vereisen.';
 Object.assign(DRIVERS,{
  pdNew42:['Gipspleister · nieuwbouw','cm',1,.1,10,g],
  pdRenov42:['Gipspleister · renovatie','cm',1,.1,10,g],
  pdExisting42:['Gipspleister · bestaande woning','cm',1,.1,10,g],
  cdDefault42:['Cementchape · alle projecten','cm',6,.1,50,g],
  gypsumArea42:['Dekking pleister bij 1 cm','m² per L/d',3.5,.1,30,'Netto natte wanden en plafonds, gedeeld door dit getal. Deze waarde bepaalt de keuze van de drogers. De waterlast staat bij Materialen.'],
  gypsumPower42:['Invloed van de pleisterdikte op de toestelkeuze','exponent',1,.1,3,'Vermenigvuldig de vraag bij 1 cm met de dikte in cm tot deze macht. Bij 1 is de schaal lineair. De duur heeft een eigen exponent.'],
  pairLoad42:['Kamerpaar opsplitsen boven','L/d',50,1,400,'Som van de vraag van beide aangrenzende kamers. Bij gelijkheid blijven ze een paar. Ontbreekt in een bungalow één kachelplaats, dan mag één paar tot en met 63,5 L/d een TTK 350 S delen.'],
  pairMin42:['Eigen droger vanaf','m²',10,4,100,'Bij overschrijding van de paargrens krijgt elke kamer vanaf deze vloermaat een eigen plaats. De strengere plaatsingseis van het model gaat altijd voor.'],
  wallB42:['Alleen pleister · 350 S t/m','m²',120,5,500,limit],
  bothB42:['Samen · 350 S t/m','m²',40,5,200,limit],
  bothC42:['Samen · 380 ECO t/m','m²',52,6,250,limit],
  bothD42:['Samen · 650 S t/m','m²',59,7,300,'Daarboven toetsen we het tekort en bereik van de laag. Een extra toestel begint bij de kleinste passende capaciteit.'],
  fanMin42:['Minimum per nat niveau','stuks',1,1,30,'Alleen op niveaus met meer dan één ruimte. Een hoger werfminimum geldt daar ook.'],
  fanPair42:['Per gedeeld kamerpaar','stuks',1,1,8,'Plaatsing in de kamer zonder eigen droger.'],
  fanChape42:['Eigen droger · alleen chape','stuks',0,0,8,'Per aparte kamer met uitsluitend natte chape. Een open ruimte telt afzonderlijk.'],
  fanWall42:['Eigen droger · nat pleisterwerk','stuks',0,0,8,'Standaard geen extra ventilator in een kamer met een eigen droger. Bij één ruimte met een eigen droger rekenen we geen ventilator. Op andere natte niveaus geldt het minimum.'],
  fanHeat42:['Extra per huurkachel','stuks',0,0,8,'Standaard geen extra ventilator bij de huurkachel. Verhoog dit alleen als de luchtweg erom vraagt. De kachel houdt een aparte plaats.'],
  roomSpeed42:['Kamerstand','stand',3,1,3,step],
  openSpeed42:['Stand open ruimte t/m één schijf','stand',3,1,3,step],
  bigSpeed42:['Stand open ruimte boven één schijf','stand',3,1,3,step],
  heatSpeed42:['Stand bij huurkachel','stand',3,1,3,step]
 });
 for(const k of ['openA41','openB41','openC41','openD41'])DRIVERS[k][0]='Chape · '+DRIVERS[k][0].replace('Open ruimte · ','');
 DRIVERS.openA41[0]='Chape of pleister apart · 170 ECO t/m';
 DRIVERS.fanArea[0]='Open ruimte per ventilator';
 DRIVERS.fanArea[5]='Rond per open ruimte naar boven af. Een kamerpaar en een aparte kamer volgen hun eigen regel.';
}
function key42(s,k){return k==='cd'?'cdDefault42':s.jobType==='renov'?'pdRenov42':s.jobType==='existing'?'pdExisting42':'pdNew42';}
function default42(s,k){return driver(s,key42(s,k));}
function syncDefault42(s,key){
 for(const k of ['pd','cd'])if((key==null||key===key42(s,k))&&s[k+'Auto42']===true)s[k]=default42(s,k);
}
function input42(s){
 for(const k of INTEGER42)if(!Number.isInteger(driver(s,k)))return 'Vul een geheel getal in voor '+DRIVERS[k][0]+'.';
 if(driver(s,'wallB42')<=driver(s,'openA41'))return 'De grens voor 350 S bij pleister moet hoger zijn dan die voor 170 ECO.';
 const b=driver(s,'bothB42'),c=driver(s,'bothC42'),d=driver(s,'bothD42');
 if(!(b<c&&c<d))return 'Laat de drie grenzen voor chape en pleister oplopen.';
 if(s.scope!=='partial'&&s.levels?.some?.(f=>f&&['garage41','open41','rest41'].some(k=>f[k]!=null&&(!Number.isFinite(f[k])||f[k]<0))))return 'Controleer de indeling per verdieping.';
 return '';
}
function wallUnits42(s,pd){return Math.pow(pd??default42(s,'pd'),driver(s,'gypsumPower42'))/driver(s,'gypsumArea42');}
function need42(s,row,floor,wall){
 const slab=(floor?.area??0)*row.floorShare,plaster=(wall?.area??0)*row.wallShare;
 const screedDemand=slab/driver(s,'guide41'),wallDemand=plaster*wallUnits42(s,wall?.thick);
 return {slabM2:slab,gypsumM2:plaster,screedDemand,wallDemand,required:screedDemand+wallDemand,
  floorWater:(floor?.water??0)*row.floorShare,wallWater:(wall?.water??0)*row.wallShare};
}
function active42(r){return r.screedDemand>0?(r.wallDemand>0?'both':'chape'):'pleister';}
function garage42(room){return room.role41==='garage'||(!room.role41||room.role41==='auto')&&/^garage\b/i.test(room.name??'');}
function scope42(s,g,ls){
 const wall=ls.find(x=>x.side==='wall'&&!x.atGoal),floor=ls.find(x=>x.side==='floor'&&!x.atGoal);
 return wall?(floor?'both':'pleister'):'chape';
}
function openRank42(s,work,a){
 if(work==='chape')return openModel41(s,a);
 if(work==='both')return a<=driver(s,'bothB42')?2:a<=driver(s,'bothC42')?3:4;
 return a<=driver(s,'openA41')?1:a<=driver(s,'wallB42')?2:3;
}
function nominal42(d){return d.nom??fixedCapacity(d)??0;}
function fanBase42(s,x){
 if(x.single51)return 0;
 const byTask=x.openFans+x.pairs*driver(s,'fanPair42')+x.soloWall*driver(s,'fanWall42')+(x.solo-x.soloWall)*driver(s,'fanChape42');
 return Math.max(driver(s,'fanMin42'),floorFanMinimum(s,x.name)??1,byTask);
}
function plasterShare42(s,f){
 return !s.layout41||!f.garage41||!(f.area>0)?1:Math.max(0,1-f.garage41/f.area);
}

// Bedrijfsregels voor nieuwe werven. De vaste historische ijkproeven houden hun eigen uitgangspunten.
const CASES41=[
 {
  "type": "app",
  "label": "40 m² (studio)",
  "area": 40,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "eco170"
     ],
     "rooms": []
    },
    "pleister": {
     "open": [
      "eco170"
     ],
     "rooms": []
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": []
    }
   }
  ],
  "products": {
   "chape": [
    "eco170"
   ],
   "pleister": [
    "eco170"
   ],
   "both": [
    "eco380"
   ]
  }
 },
 {
  "type": "app",
  "label": "60 m²",
  "area": 60,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "perf"
     ],
     "rooms": [
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "boost"
   ],
   "pleister": [
    "boost"
   ],
   "both": [
    "perf",
    "eco170"
   ]
  }
 },
 {
  "type": "app",
  "label": "85 m²",
  "area": 85,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "perf"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco170",
    "boost"
   ],
   "pleister": [
    "eco170",
    "boost"
   ],
   "both": [
    "perf",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "app",
  "label": "110 m²",
  "area": 110,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "app",
  "label": "140 m²",
  "area": 140,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "boost"
   ]
  }
 },
 {
  "type": "app",
  "label": "170 m²",
  "area": 170,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco380",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "app",
  "label": "200 m²",
  "area": 200,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco380",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "app",
  "label": "250 m² (penthouse)",
  "area": 250,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco380"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "ult",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco380",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "app",
  "label": "Duplex 120 m²",
  "area": 120,
  "levels": [
   {
    "name": "Leeflaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Nachtlaag",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "app",
  "label": "Duplex 180 m²",
  "area": 180,
  "levels": [
   {
    "name": "Leeflaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170"
     ]
    }
   },
   {
    "name": "Nachtlaag",
    "chape": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost",
    "eco170"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "app",
  "label": "Triplex 220 m²",
  "area": 220,
  "levels": [
   {
    "name": "Leeflaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170"
     ]
    }
   },
   {
    "name": "Nachtlaag",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "100 m², 2 lagen",
  "area": 100,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "eco170"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco170",
    "boost"
   ],
   "pleister": [
    "eco170",
    "boost"
   ],
   "both": [
    "perf",
    "boost"
   ]
  }
 },
 {
  "type": "rij",
  "label": "130 m², 2 lagen + dak",
  "area": 130,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "eco170"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco170",
    "boost"
   ],
   "pleister": [
    "eco170",
    "boost"
   ],
   "both": [
    "perf",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "160 m², 2 lagen + dak",
  "area": 160,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "190 m², 2 lagen + dak",
  "area": 190,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "eco170"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "eco380",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "rij",
  "label": "220 m², 3 lagen + dak",
  "area": 220,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost",
      "eco170"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "2e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "250 m², 3 lagen + dak",
  "area": 250,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost",
      "eco170"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "2e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost",
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "300 m², 3 lagen + dak",
  "area": 300,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "2e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "350 m², kelder + 3 lagen + dak",
  "area": 350,
  "levels": [
   {
    "name": "Kelder",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "2e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "240 m², 4 lagen met plat dak",
  "area": 240,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "2e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "3e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "rij",
  "label": "Bel-etage 150 m²",
  "area": 150,
  "levels": [
   {
    "name": "Garage",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Leeflaag",
    "chape": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Nachtlaag",
    "chape": {
     "rooms": [
      "eco170"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco170",
    "boost"
   ],
   "pleister": [
    "eco170",
    "boost"
   ],
   "both": [
    "perf",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "half",
  "label": "140 m², 2 lagen",
  "area": 140,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult"
     ],
     "rooms": [
      "eco170"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "half",
  "label": "170 m², 2 lagen",
  "area": 170,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "half",
  "label": "200 m², 2 lagen",
  "area": 200,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost",
    "eco170"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "half",
  "label": "230 m², 2 lagen",
  "area": 230,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "half",
  "label": "270 m², 2 lagen + dak",
  "area": 270,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "eco170"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "perf",
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost",
    "eco170"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost",
    "perf"
   ]
  }
 },
 {
  "type": "half",
  "label": "320 m², 2 lagen + dak",
  "area": 320,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "half",
  "label": "360 m², kelder + 2 lagen + dak",
  "area": 360,
  "levels": [
   {
    "name": "Kelder",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "perf",
      "eco170"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "boost",
    "eco170",
    "perf"
   ]
  }
 },
 {
  "type": "half",
  "label": "400 m², kelder + 2 lagen + dak",
  "area": 400,
  "levels": [
   {
    "name": "Kelder",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "open",
  "label": "180 m², 2 lagen",
  "area": 180,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost",
    "eco170"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "eco380",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "open",
  "label": "220 m², 2 lagen",
  "area": 220,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "open",
  "label": "260 m², 2 lagen",
  "area": 260,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost",
    "eco170"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "open",
  "label": "320 m², 2 lagen",
  "area": 320,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco170"
     ],
     "rooms": [
      "perf",
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "eco170",
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco380",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost",
    "eco170"
   ],
   "both": [
    "ult",
    "eco170",
    "perf",
    "boost"
   ]
  }
 },
 {
  "type": "open",
  "label": "380 m², 2 lagen",
  "area": 380,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "ult",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "perf",
    "boost"
   ]
  }
 },
 {
  "type": "open",
  "label": "450 m², 2 lagen + dak",
  "area": 450,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "ult"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco170"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "ult",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "open",
  "label": "550 m², 2 lagen + dak",
  "area": 550,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "ult",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "open",
  "label": "700 m², kelder + 2 lagen + dak",
  "area": 700,
  "levels": [
   {
    "name": "Kelder",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "1e verdieping",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Dak",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "ult",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco380",
    "boost",
    "eco170"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "110 m²",
  "area": 110,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "140 m²",
  "area": 140,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "eco380",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "180 m²",
  "area": 180,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "boost"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "220 m²",
  "area": 220,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco380",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "boost"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "250 m²",
  "area": 250,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "eco170"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "eco380",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "eco170",
    "boost"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "300 m²",
  "area": 300,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "ult",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "perf",
    "boost"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "350 m²",
  "area": 350,
  "levels": [
   {
    "name": "Woonlaag",
    "chape": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "eco380"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "ult"
     ],
     "rooms": [
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "ult",
    "boost"
   ],
   "pleister": [
    "eco380",
    "boost"
   ],
   "both": [
    "ult",
    "boost"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "190 m², met ingerichte zolder",
  "area": 190,
  "levels": [
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   },
   {
    "name": "Zolder",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "perf"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "boost",
    "eco170",
    "perf"
   ]
  }
 },
 {
  "type": "bungalow",
  "label": "200 m², met kelder",
  "area": 200,
  "levels": [
   {
    "name": "Kelder",
    "chape": {
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "rooms": [
      "boost"
     ]
    }
   },
   {
    "name": "Gelijkvloers",
    "chape": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "pleister": {
     "open": [
      "perf"
     ],
     "rooms": [
      "boost"
     ]
    },
    "both": {
     "open": [
      "ult",
      "boost"
     ],
     "rooms": [
      "eco170",
      "boost"
     ]
    }
   }
  ],
  "products": {
   "chape": [
    "perf",
    "boost"
   ],
   "pleister": [
    "perf",
    "boost"
   ],
   "both": [
    "ult",
    "boost",
    "eco170"
   ]
  }
 }
]
;
const TYPES41={app:'Appartement',rij:'Rijwoning',half:'Halfopen bebouwing',open:'Open bebouwing',bungalow:'Bungalow'};
const MAX41={app:250,rij:350,half:400,open:700,bungalow:350};
const ORDER41=['boost','eco170','perf','eco380','ult'];
const LIMITS41=Object.keys(MAX41).map(t=>'limit_'+t);
const AREA41=['full41','roof41','cellar41','living41','break41','growth41'];
const EQUIP41=[...SIZING42,...OPEN42];
const SETTINGS41=[...LIMITS41,...AREA41,...DEFAULTS42,...EQUIP41,...VENT42.slice(1)];
function setup41(){
 for(const t in MAX41)DRIVERS['limit_'+t]=[TYPES41[t]+' · standaard tot en met','m²',MAX41[t],1,3000,'Boven deze som van de te drogen vloeren is een aanvraag op maat verplicht.'];
 Object.assign(DRIVERS,{
 full41:['Volle verdieping','×',.92,.1,3,'Verhouding tegenover het gelijkvloers bij ontbrekende maten.'],
 roof41:['Dakverdieping of zolder','×',.58,.1,3,'Afzonderlijk niveau. Opmetingen hebben voorrang.'],
 cellar41:['Kelder','×',.60,.1,3,'Afzonderlijk niveau. Opmetingen hebben voorrang.'],
 living41:['Aandeel open leefruimte','%',70,0,100,'Van de woonlaag zonder garage, tot het omslagpunt.'],
 break41:['Omslagpunt leefruimte','m²',130,10,1000,'Grootte van de woonlaag zonder garage.'],
 growth41:['Aandeel van de extra vloer','%',45,0,100,'Alleen op het deel boven het omslagpunt.'],
 guide41:['Dekking bij chape','m² per L/d',1.15,.1,5,'Toets per laag op basis van de nominale fichewaarde. De benutting geldt apart bij het ramen van de duur.'],
 small41:['Kleine kast of vestiaire onder','m²',10,1,25,'Kleine kasten en vestiaires drogen via de verbonden buurkamer mee. Badkamer, berging, hal en wc zijn standaard restruimtes.'],
 openA41:['Open ruimte · 170 ECO t/m','m²',40,5,200,'Bij onvoldoende plaats of voorraad wordt een alternatief getoetst.'],
 openB41:['Open ruimte · 350 S t/m','m²',73,6,250,'Tweede oppervlakteklasse.'],
 openC41:['Open ruimte · 380 ECO t/m','m²',90,7,300,'Op het gelijkvloers of in de onderste open leefruimte van een appartement met geschikte lift.'],
 openD41:['Open ruimte · 650 S t/m','m²',100,8,350,'Daarboven toetsen we de resterende vraag en het bereik. Alleen bij een tekort volgt de kleinste passende aanvulling.']
 });
}
function rulesIssue41(s){
 const badPreferences=preferenceIssue43(s)||settingsIssue451(s);if(badPreferences)return badPreferences;
 for(const key of SETTINGS41){const v=driver(s,key),a=DRIVERS[key];if(!Number.isFinite(v)||v<a[3]||v>a[4])return 'Controleer '+a[0]+' in Factoren.';}
 const limits=['openA41','openB41','openC41','openD41'].map(k=>driver(s,k));
 return limits.some((v,i)=>i&&v<=limits[i-1])?'Laat de vier grenzen voor open ruimtes oplopen.':input42(s);
}
function weight41(s,f){
 if(!s.layout41||f.name==='Gelijkvloers')return 1;
 return driver(s,f.name==='Kelder'?'cellar41':f.name==='Zolder'?'roof41':'full41');
}
function over41(s,g){
 return !!s.layout41&&Number.isFinite(g?.area)&&g.area>offerFloorLimit(s)+1e-8;
}
function example41(s){
 if(s.scope==='partial'||!Number.isInteger(s.example41))return null;
 const x=CASES41[s.example41];
 if(!x||s.type!==x.type||x.area!==s.area||x.levels.length!==s.levels.length||s.levels.some(l=>l.area!=null||l.knownRoomRuns?.trim()||l.open41!=null||l.garage41||l.rest41))return null;
 return x.levels.every((l,i)=>exampleFloor41(l,i,x)===s.levels[i].name)?x:null;
}
function exampleFloor41(l,i,x){
 return l.name==='Kelder'?'Kelder':['Dak','Zolder'].includes(l.name)?'Zolder':i===0||i===1&&x.levels[0].name==='Kelder'?'Gelijkvloers':'+'+(i-Number(x.levels[0].name==='Kelder'));
}
function openModel41(s,a){
 return a<=driver(s,'openA41')?1:a<=driver(s,'openB41')?2:a<=driver(s,'openC41')?3:4;
}
function floorTask41(s,g,r,profile,index,profileJob,freeOne49=false){
 const details=g.details?.filter(x=>x.level===r.name);
 const f=g.distribution.find(l=>l.name===r.name),upper=r.siteLevel!=='Gelijkvloers'||(s.type==='app'&&s.apartment41!=='ground');
 const lift=onLift45(s,r,g);
 let heaterPair49=null;
 const tasks=[],small=[],separate=[],routes=[],waiting=new Map();
 let pairs=0,solo=0,soloWall=0,rest=0,openFans=0,openLow=0,openRooms=0,openArea=0,reason='';
 const add=(rank,room,label,guess=false,kind='kamer')=>tasks.push({rank,room,label,guess,kind});
 const jobHere=active42(r);
 // De woningvoorkeur volgt de werksoort van het project. De garage
 // houdt haar eigen vochtvraag, ook als alleen de chape daar nat is.
 const types=modelTypes43(s,profile,profileJob);
 const pref451=floorPrefs451(s,profile,profileJob,r,g);
 const actualRooms=[];
 const register=(label,area,guess=false,accept=true)=>{
  const key=actualRooms.length;
  actualRooms.push({key,label,area,guess,accept});return key;
 };
 const open=(a,label,approx,job,load,roomKey451)=>{
  if(!(a>4))return;
  openRooms++;openArea+=a;
  const fans=Math.ceil(a/driver(s,'fanArea')-1e-10);
  openFans+=fans;if(fans===1)openLow++;
  const selection=localModel43(s,pref451?.open.length?profile:null,job,a,approx,upper&&!lift);
  const start=tasks.length;
  // Ook een geraamde open ruimte moet haar eigen vloer- en pleistervraag dekken.
  // Alleen voor de interne vergelijking reconstrueren we de opstelling van 35.48.
  const shareOnly=(!!s[ref50]||!!s[before51])&&selection.source==='woning'&&f.rooms>1&&approx;
  const rank=shareOnly?selection.rank:loadRank43(selection.rank,load,upper&&!lift,a);
  add(rank,a,label,approx,'open');
  Object.assign(tasks[start],{roomKey451,surface451:a,group:start,load:shareOnly?0:load,openNeed51:load,shareOnly,initial:selection.rank,source:selection.source,job,area:a});
  routes.push(label+' · '+fmt(a,1)+' m²');
 };
 const single=x=>{
  solo++;if(x.wall)soloWall++;
  add(x.guess?0:loadRank43(0,x.load,upper,x.room),x.room,x.name,x.guess);
  Object.assign(tasks.at(-1),{roomKey451:x.key,surface451:x.floor});
  if(!x.guess)Object.assign(tasks.at(-1),{group:tasks.length-1,load:x.load});
 };
 const shared=(a,b)=>{
  const min=driver(s,'pairMin42');
  if(a.load+b.load>driver(s,'pairLoad42')+1e-8&&a.floor>=min&&b.floor>=min){
   // Tweede poging voor precies één ontbrekende plaats. Behoud de gewone
   // kamerindeling en reken met de ongeronde vraag van het bestaande paar.
   const load=a.load+b.load;
   if(freeOne49&&!heaterPair49&&load<=63.5+1e-10&&a.floor>4+1e-9&&b.floor>4+1e-9){
    const hosts=[a,b].sort((u,v)=>v.floor-u.floor);
    const host=hosts.find(h=>actualRooms[h===a?b.key:a.key].accept);
    if(host){
     const other=host===a?b:a;
     pairs++;
     heaterPair49={load,host:host.key,free:other.key};
     add(ORDER41.indexOf('perf'),host.floor,host.name,host.guess,'paar');
     Object.assign(tasks.at(-1),{roomKey451:host.key,surface451:host.floor,group:tasks.length-1,load,paired49:true});
     routes.push(other.name+' → '+host.name+' · '+fmt(load,1)+' L/d');
     return;
    }
   }
   single(a);single(b);return;
  }
  pairs++;
  const host=a.floor>=b.floor?a:b,other=host===a?b:a;
  add(host.guess?0:loadRank43(0,a.load+b.load,upper,host.room),host.room,host.name,host.guess,'paar');
  Object.assign(tasks.at(-1),{roomKey451:host.key,surface451:host.floor});
  if(!host.guess)Object.assign(tasks.at(-1),{group:tasks.length-1,load:a.load+b.load});
  routes.push(other.name+' → '+host.name);
 };
 const classify=(a,name,role,slab,gypsum,guess=false,max=a,key=register(name,a,guess))=>{
  if(max<=4||role==='rest'||role==='auto'&&(/^(badkamer|berging|hal|gang|wc|toilet)\b/i.test(name)||/^(kast|vestiaire)\b/i.test(name)&&a<driver(s,'small41'))){rest++;return;}
  if(role==='open'||role==='auto'&&/^(living|leefruimte|woonkamer|woonkeuken|open ruimte|studio)\b/i.test(name))return open(a,name,guess,slab>0?(gypsum>0?'both':'chape'):'pleister',slab+gypsum,key);
  const x={key,name,floor:a,room:max,guess,wall:gypsum>0,load:slab+gypsum};
  if(role==='solo'||role==='garage'){single(x);tasks.at(-1).garage51=role==='garage';return;}
  if(role.startsWith('pair')){
   if(waiting.has(role)){shared(waiting.get(role),x);waiting.delete(role);}
   else waiting.set(role,x);
  }else small.push(x);
 };
 if(details){
  for(const d of details){
   const z=s.zones[g.details.indexOf(d)];
   const slab=r.screedDemand?d.base/driver(s,'guide41'):0;
   const gypsum=r.wallDemand?((s.surface==='ceiling'?0:d.net)+(s.surface==='wall'?0:d.top))*wallUnits42(s,s.pd):0;
   const roomKey=register(d.name,d.floor,false,z.noHeat451!=='yes');
   if(slab+gypsum<=0){
    if(!garage42(z)&&z.role41!=='rest'&&!/^(badkamer|berging|hal|gang|wc|toilet)\b/i.test(d.name))separate.push({...d,roomKey});
    continue;
   }
   const role=garage42(z)?'garage':z.role41||'auto';
   if(role.startsWith('pair')&&details.filter(q=>s.zones[g.details.indexOf(q)].role41===role).length>2)reason='Kies per aangrenzend paar maximaal twee kamers op hetzelfde niveau.';
   classify(d.floor,d.name,role,slab,gypsum,false,d.floor,roomKey);
  }
  for(const x of waiting.values())single(x);
 }else if(f.knownRoomRuns?.trim()){
  const known=floorRoomRuns(f.knownRoomRuns,f,projectShape(s));
  if(known.error)reason=known.error;
  else if(f.garage41||f.rest41||f.open41!=null)reason='Gebruik bij individuele kamermaten de optie Geselecteerde ruimtes om garage en leefruimte te koppelen.';
  else for(const [i,t] of known.parts.entries())classify(t.area,'Kamer '+(i+1),t.area>driver(s,'openA41')?'open':'auto',r.screedDemand*t.area/r.area,r.wallDemand*t.area/r.area);
 }else{
  const garage=f.garage41??0,restCount=f.rest41??0;
  const fullGarage=garage>0&&Math.abs(garage-r.area)<1e-7;
  const rooms=fullGarage?0:f.rooms-Number(garage>0)-restCount;
  rest=restCount;
  const normal=f.bel45?r.siteLevel==='+1':(r.siteLevel==='Gelijkvloers'||s.type==='app'&&!index)&&r.siteLevel!=='Kelder'&&r.siteLevel!=='Zolder';
  const base=r.area-garage,split=driver(s,'break41');
  const living=f.open41??(normal&&rooms>0?(rooms===1&&!rest?base:Math.min(base,split)*driver(s,'living41')/100+Math.max(0,base-split)*driver(s,'growth41')/100):0);
  if(![garage,living,restCount].every(x=>Number.isFinite(x)&&x>=0)||!Number.isInteger(restCount)||rooms<0||restCount+Number(garage>0)>f.rooms||rooms===0&&living>0||garage>r.area||living>base+1e-7||living>0&&living<=4||rooms>1&&living>=base||rooms===1&&living>0&&living<base-1e-7&&!rest||!rooms&&base>0&&!rest)
   reason='Controleer de kamers en m² voor leefruimte, garage en restruimtes op '+r.name+'.';
  if(living>0)open(living,'Open ruimte',f.open41==null&&s.levels.find(floor=>floor.name===r.name)?.area==null&&!garage&&s.wall==null&&s.wallRun==null&&s.ceiling==null,active42(r),r.screedDemand*living/r.area+r.wallDemand*living/(base||1),register('Open ruimte',living,f.open41==null));
  if(garage>0&&r.screedDemand>0)classify(garage,'Garage','garage',garage/driver(s,'guide41'),0);
  else if(garage>0)register('Garage',garage,!!f.autoGarage45);
  const n=Math.max(0,rooms-Number(living>0));
  const sharedFloor=Math.max(0,base-living),a=sharedFloor/(n+rest||1);
  for(let i=0;i<Math.min(rest,201);i++)register('Restruimte '+(i+1),a,true);
  for(let i=0;i<Math.min(n,201);i++)classify(a,'Kamer '+(i+1),'auto',r.screedDemand*a/r.area,r.wallDemand*a/(base||1),n>1||restCount>0,sharedFloor);
  if(!n&&base-living>4&&rooms>0&&!restCount)reason='Controleer de kamerindeling op '+r.name+'.';
 }
 for(let i=0;i<small.length;i+=2){
  if(small[i+1])shared(small[i],small[i+1]);else single(small[i]);
 }
 if(!tasks.length){
  const other=separate.find(d=>d.floor>4);
  if(other){add(0,other.floor,other.name);Object.assign(tasks.at(-1),{roomKey451:other.roomKey,surface451:other.floor});}
  else reason='Geen geschikte verbonden buurkamer voor de restruimtes op '+r.name+'.';
 }
 sortRooms451(tasks,pref451);
 const heat451=freeHeat451(s,r,f,actualRooms,tasks);
 reason=reason||heat451.heatError451;
 if(tasks.length>100)reason='Te veel toestelplaatsen op één niveau.';
 const single51=!s[ref50]&&!s[before51]&&f.rooms===1&&tasks.length===1;
 if(single51){openFans=0;openLow=0;}
 return {name:r.name,upper,lift,tasks,rooms51:f.rooms,single51,restrict51:!s[ref50]&&!s[before51],openArea,openFans,openLow,solo,soloWall,pairs,rest,routes,reason,types,profileLabel:profile?.label??null,job:jobHere,required:r.required,wall:r.wallDemand>0,
  estimated:!details,heaterPair49,pref451,...heat451,a:r.area};
}
function layoutTasks41(s,g,ls,canShare49=true){
 const rows=levelDemands(s,g,ls),profile=dwelling43(s,g);
 const job=scope42(s,g,ls);
 const layout=rows.map((r,i)=>floorTask41(s,g,r,profile,i,job));
 if(!s[ref50]&&s.type==='bungalow'&&needsRentalHeat(s)&&canShare49&&(!s.internalDryer||s.internalDryer==='perf')&&(!s.preferredHeat||['auto','electric'].includes(s.preferredHeat))&&!layout.some(x=>x.reason)){
  const need=heaterGuideline(s,g.area);
  const deficit=layout.some(x=>x.heatZone451)
   ?layout.reduce((n,x)=>n+Math.max(0,x.heatZone451-x.slots),0)
   :need-layout.reduce((n,x)=>n+x.slots,0);
  if(deficit===1){
   for(const [i,r] of rows.entries()){
    const trial=floorTask41(s,g,r,profile,i,job,true);
    if(!trial.heaterPair49||trial.reason||trial.slots!==layout[i].slots+1)continue;
    const candidate=layout.slice();candidate[i]=trial;
    if(!heaterIssue451(candidate,need)){layout[i]=trial;break;}
   }
  }
 }
 for(const x of layout){
  x.baseFans=fanBase42(s,x);
  x.wanted=roomModels43(x);
 }
 return {rows,layout,profile,plaster:rows.some(r=>r.wallDemand>0),reason:layout.find(x=>x.reason)?.reason};
}
// Eén startpositie per open ruimte. Extra plaatsen volgen uitsluitend uit het tekort.
function positions43(s,task){return [task];}
// Plan eerst de plaatsen. Houd hetzelfde grondplan vast bij klimaatproeven en de tweede capaciteitstoets.
function fixedFloors41(rows,dry,design){
 const seq=new Map(),remaining=new Map(dry.map(e=>[e.d.id,e.n]));
 if(rows.length!==design.length)return null;
 const result=[];
 for(const [i,row] of rows.entries()){
  const x=design[i],entries=[];
  if(row.name!==x.name)return null;
  for(const seat of x.seats){
   const d=dry.find(e=>e.d.id===seat.id)?.d;
   if(!d||!(remaining.get(seat.id)>0)||seat.room<=dryerMinimumArea(d)+1e-9)return null;
   remaining.set(seat.id,remaining.get(seat.id)-1);entries.push({d,n:1});
  }
  if(entries.reduce((n,e)=>n+nominal42(e.d),0)+1e-7<row.required)return null;
  const f=allocateDryers([row],entries)?.[0];
  if(!f)return null;
  // Laat ook voorraadvervangingen en vaste herberekeningen aan dezelfde
  // lokale voorwaarden voldoen, vóór de klimaat- en stroomcontrole.
  if(x.restrict51){
   for(const t of x.seats){
    if(!permitted451(x,t,entries.find(e=>e.d.id===t.id).d))return null;
    if(t.load>0&&x.seats.reduce((n,u,j)=>n+(u.roomKey451===t.roomKey451?nominal42(entries[j].d):0),0)+1e-7<t.load)return null;
   }
  }
  const seats=x.seats.slice();
  for(const u of f.units){
   const id=u.model,n=seq.get(id)??0;seq.set(id,n+1);
   const seat=seats.splice(seats.findIndex(t=>t.id===id),1)[0];
   u.id=id+'-'+n;u.name=entries.find(e=>e.d.id===id).d.name+' #'+(n+1);u.location41=seat.label;
   if(seat.guess)f.roomCheck=true;
  }
  f.layout41=x;
  result.push(f);
 }
 return [...remaining.values()].some(Boolean)?null:result;
}
function fanFit41(s,layout,fan,heat,internal){
 const heating=heat.reduce((n,e)=>n+e.n,0);
 const levels=layout.map(x=>({...x,heaters:0}));
 if(!fitHeat451(levels,heating))return null;
 const speeds={};
 for(const x of levels){
  const extra=x.heaters*driver(s,'fanHeat42');
  x.fans=x.baseFans+extra;
  x.stands={};
  const add=(stand,n)=>{if(n>0){const st=internal||stand;x.stands[st]=(x.stands[st]??0)+n;speeds[st]=(speeds[st]??0)+n;}};
  add('Stand '+driver(s,'openSpeed42'),x.openLow);
  add('Stand '+driver(s,'bigSpeed42'),x.openFans-x.openLow);
  add('Stand '+driver(s,'roomSpeed42'),x.baseFans-x.openFans);
  add('Stand '+driver(s,'heatSpeed42'),extra);
 }
 const n=levels.reduce((a,x)=>a+x.fans,0);
 if(!n)return {levels,entry:null};
 if(!fan||n>fan.stock)return null;
 let flow=0,watts=0,maxKw=0,hasUpper=false;
 const modes=Object.keys(speeds).sort();
 for(const mode of modes){
  const d=operatingFan(fan,mode);
  if(!positive(d.flow)||!positive(d.kw))return null;
  flow+=d.flow*speeds[mode];watts+=d.kw*speeds[mode];maxKw=Math.max(maxKw,d.kw);
  hasUpper||=!!d.powerBound;
 }
 // Hetzelfde voorraadartikel in meer dan één stand. Stroomtoets met de hoogste stand van de groep.
 const d={...fan,kw:maxKw,flow:flow/n,setting:modes.length===1?modes[0]:modes.map(k=>speeds[k]+' × '+k).join(' · '),powerBound:hasUpper,watts41:watts};
 return {levels,entry:{d,n}};
}
function rawDesign451(s,blueprint,dryers,style){
 const {layout,rows,plaster}=blueprint,remain=new Map(dryers.map(d=>[d.id,d.stock]));
 const rated=nominal42;
 const use=(d,n=1)=>remain.set(d.id,remain.get(d.id)-n);
 const list=layout.map(x=>({...x,seats:[],tasks:x.tasks.flatMap(t=>positions43(s,t).map(u=>x.upper&&!(x.lift&&openSeat45(u))&&u.rank>2?{...u,rank:2}:u))}));
 if(list.some(x=>x.tasks.length>100))return null;
 const ranks=new Map(ORDER41.map((id,i)=>[id,i]));
 let changes=0;
 const cover=driver(s,'guide41');
 const adequate=(d,x,t)=>positive(d.volume)&&positive(rated(d))&&remain.get(d.id)>0&&permitted451(x,t,d);
 const assigned45=id=>dryers.find(d=>d.id===id);
 const allowed=(x,t)=>{
  const main=x.seats.filter(openSeat45);
  const ceiling=openSeat45(t)||!main.length?Infinity:Math.max(...main.map(z=>rated(assigned45(z.id))));
  return dryers.filter(d=>adequate(d,x,t)&&rated(d)<=ceiling+1e-8);
 };
 const penalty=(d,rank,x)=>{
  const i=ranks.get(d.id)??5;
  if(style===1)return runningAmps(d)+d.cost/100;
  if(style===2)return -rated(d);
  if(style===3)return d.cost+runningAmps(d)/100;
  if(style>=4&&i===style-4)return -1;
  // Bij gelijke geschiktheid gaat de voorkeur naar een ondersteunend type uit dezelfde woningklasse.
  return i===rank?0:10+Math.abs(i-rank)+Number(i<rank)*.1-Number(x.types.includes(d.id))*.25;
 };
 const assign=(x,t,d)=>{use(d);x.seats.push({...t,id:d.id});};
 const preferred=list.flatMap((x,i)=>x.tasks.map(t=>({x,t,i})));
 if(preferred.length>dryers.reduce((sum,d)=>sum+d.stock,0))return null;
 preferred.sort((a,b)=>Number(openSeat45(b.t))-Number(openSeat45(a.t))||Number(b.x.upper)-Number(a.x.upper)||a.t.room-b.t.room||b.t.rank-a.t.rank);
 for(const {x,t} of preferred){
  const options=allowed(x,t);
  if(!options.length)return null;
  const expected=ORDER41[t.rank];
  // Zoek ook een stroomzuinige variant. Elke variant moet de lokale en totale vraag dekken.
  const possible=options.some(d=>d.id===expected);
  const fallback=possible&&style!==1?options.filter(d=>rated(d)+1e-8>=rated(options.find(q=>q.id===expected))):options;
  fallback.sort((a,b)=>penalty(a,t.rank,x)-penalty(b,t.rank,x));
  assign(x,t,fallback[0]);
 }
 const lookup=id=>dryers.find(d=>d.id===id);
 function totals(x){
  const ds=x.seats.map(t=>lookup(t.id));
  const sum=fn=>ds.reduce((a,d)=>a+fn(d),0);
  return {q:sum(rated),volume:sum(d=>d.volume),reach:sum(dryerAreaLimit)};
 }
 for(const [i,x] of list.entries()){
  const row=rows[i],need=row.required;
  // Alleen daadwerkelijk gekoppelde kamers en open ruimtes krijgen een eigen capaciteitstoets.
  // Een overschot in een andere kamer kan een lokaal tekort niet verbergen.
  const groups=new Map(x.tasks.filter(t=>t.load>0).map(t=>[t.group,t.load]));
  let guard=0;
  while(++guard<=110){
   const v=totals(x);
   const short=[...groups].find(([id,q])=>x.seats.reduce((n,t)=>n+(t.group===id?rated(lookup(t.id)):0),0)+1e-7<q);
   if(!short&&v.q+1e-7>=need&&v.volume+1e-7>=row.volume&&v.reach+1e-7>=row.area)break;
   // Alleen de resterende vraag op dit niveau of in deze opgemeten zone telt.
   // De kleinste passende aanvulling krijgt voorrang, ongeacht de oppervlakteschijf.
   const opens=x.tasks.filter(t=>openSeat45(t)&&(!short||t.group===short[0])).sort((a,b)=>b.room-a.room);
   const target=opens[0];
   const missingGroup=short?short[1]-x.seats.reduce((n,t)=>n+(t.group===short[0]?rated(lookup(t.id)):0),0):0;
   const missing=Math.max(0,need-v.q,missingGroup);
   // In een bezette kamer eerst één vervanging die alle tekorten dekt.
   // De eigen vraag van een open ruimte blijft aan die ruimte gekoppeld.
   if(!s[ref50]&&missing>0){
    const from=lookup('boost');
    let replaced=false;
    for(const id of ['eco170','perf']){
     const d=lookup(id);
     if(!from||!d||rated(d)-rated(from)+1e-7<missing||
        v.volume-from.volume+d.volume+1e-7<row.volume||
        v.reach-dryerAreaLimit(from)+dryerAreaLimit(d)+1e-7<row.area)continue;
     const seat=x.seats.find(t=>t.id==='boost'&&(target?t.roomKey451===target.roomKey451:!openSeat45(t))&&(!short||t.group===short[0])&&t.surface451>dryerMinimumArea(d)+1e-9&&allowed(x,t).includes(d));
     if(!seat)continue;
     use(from,-1);use(d);seat.id=id;seat.upgrade49=true;replaced=true;break;
    }
    if(replaced)continue;
   }
   const addSmallest=t=>{
    if(t.paired49)return false;
    const candidates=allowed(x,t).sort((a,b)=>rated(a)-rated(b)||a.id.localeCompare(b.id));
    if(!candidates.length)return false;
    const pref=style===0&&t.source==='woning'?(openSeat45(t)?
     (!x.seats.some(o=>o.extra&&o.roomKey451===t.roomKey451)?x.pref451?.open?.[1]:null)
     :x.pref451?.rooms.at(-1)):null;
    const preferred=pref?candidates.find(d=>d.id===pref):null;
    const fitsAll=d=>rated(d)+1e-7>=missing&&v.volume+d.volume+1e-7>=row.volume&&v.reach+dryerAreaLimit(d)+1e-7>=row.area;
    // Geen overmaat bij een klein tekort. Een opgegeven tweede klasse blijft
    // richtinggevend als één aanvulling niet alle drie de eisen afdekt.
    const d=(!openSeat45(t)?preferred:null)??candidates.find(fitsAll)??preferred
      ??candidates.find(d=>rated(d)+1e-7>=missing)??candidates.at(-1);
    assign(x,{...t,kind:openSeat45(t)?'aanvulling':t.kind,extra:true,rank:ranks.get(d.id)??0,load:0,deficit45:missing},d);
    return true;
   };
   if(style===0&&!short&&!target&&x.pref451?.rooms.length&&x.tasks.some(t=>t.fromRoom451)){
    const hosts=x.tasks.filter(t=>t.fromRoom451&&!t.paired49);
    const count=t=>x.seats.filter(o=>o.roomKey451===t.roomKey451).length;
    const host=hosts.sort((a,b)=>count(a)-count(b)||b.surface451-a.surface451)[0];
    if(host&&addSmallest(host))continue;
   }
   if(target?.source==='woning'&&x.pref451?.open?.[1]&&!x.seats.some(o=>o.extra&&o.roomKey451===target.roomKey451)&&addSmallest(target))continue;
   if(target&&target.job!=='pleister'&&target.area>driver(s,target.job==='both'?'bothD42':'openD41')+1e-7&&addSmallest(target))continue;
   const swaps=[];
   for(const t of x.seats){
    if(short&&t.group!==short[0])continue;
    if(target&&x.pref451&&!openSeat45(t))continue;
    if(style===0&&target?.source==='woning'&&x.pref451?.open?.[1])continue;
    const from=lookup(t.id);
    for(const d of allowed(x,t)){
     if(rated(d)<=rated(from)||(!short&&v.q+1e-7>=need&&v.volume<row.volume&&d.volume<=from.volume&&v.reach>=row.area)||(!short&&v.q+1e-7>=need&&v.reach<row.area&&dryerAreaLimit(d)<=dryerAreaLimit(from)&&v.volume>=row.volume))continue;
     swaps.push({t,from,d,score:(plaster&&t.rank>=2?-1000:0)+rated(d)-rated(from)});
    }
   }
   const best=swaps.sort((a,b)=>a.score-b.score)[0];
   if(best){use(best.from,-1);use(best.d);best.t.id=best.d.id;continue;}
   const t=target??x.tasks.filter(t=>!t.paired49&&(!short||t.group===short[0])).sort((a,b)=>b.room-a.room)[0];
   if(!t||!addSmallest(t))return null;
  }
  if(guard>110)return null;
 }
 // Extra toestellen zijn alleen nodig voor de lokale vraag, de laagvraag of het bereik.
 for(const x of list){
  const open=x.seats.filter(openSeat45);
  if(open.length&&Math.max(...x.seats.map(t=>rated(lookup(t.id))))>Math.max(...open.map(t=>rated(lookup(t.id))))+1e-8)return null;
  x.nominal=totals(x).q;x.coverageArea=x.nominal*cover;
  // Extra toestellen op een al bezette plaats maken geen nieuwe kamer.
  // Alleen de primaire plaatsen laten meetellen voor de productvoorkeur. Bijkomende
  // capaciteit blijft onderworpen aan de gewone prijs- en termijnvergelijking.
  for(const seat of x.seats)if(!seat.extra&&seat.id!==ORDER41[seat.rank])changes++;
  x.alternative=x.seats.some(t=>t.extra||t.id!==ORDER41[t.rank]);
  delete x.tasks;
 }
 const items=dryers.map(d=>({d,n:d.stock-remain.get(d.id)})).filter(e=>e.n);
 return {list,items,changes};
}
function options41(s,g,ls,dryers,fan,heat,internal,inventory,send,out){
 const b=layoutTasks41(s,g,ls,dryers.some(d=>d.id==='perf'&&d.stock>0));
 if(b.reason){out.layoutError=b.reason;return;}
 const seen=new Set(),styles=[1,2,3,4,5,6,7,8];
 if(!fan&&b.layout.some(x=>x.baseFans)){out.layoutError='Geen inzetbare TTV 4500. Controleer de toestelrevisie en de actieve modellen.';return;}
 const n=b.layout.reduce((sum,x)=>sum+x.baseFans,0)+heat.reduce((v,e)=>v+e.n,0)*driver(s,'fanHeat42');
 if(n>(fan?.stock??0)){out.layoutError='Deze opstelling vraagt '+n+' TTV 4500. Ingesteld aantal beschikbaar: '+(fan?.stock??0)+'.';return;}
 let possible=false;
 const ideal=preferredDesign451(s,b,dryers);
 const first=supplyDesign451(ideal,dryers);
 const more=alternatives451(ideal,first,dryers);
 for(const [style,pack] of [[0,first],...more.map(p=>[9,p]),...styles.map(i=>[i,design41(s,b,dryers,i)])]){
   if(!pack)continue;
   const signature=JSON.stringify(pack.list.map(f=>f.seats.map(d=>[d.roomKey451,d.id])));
   if(seen.has(signature))continue;
   seen.add(signature);
   const air=fanFit41(s,pack.list,fan,heat,internal);
   if(!air)continue;
   possible=true;
   const items=[...pack.items,...(air.entry?[air.entry]:[]),...heat];
   items[0].layout41=air.levels;
   items[0].changes41=pack.changes;items[0].style45=style;items[0].replacements451=pack.substitutions451??0;items[0].second451=pack.seconds??0;
   out.tested++;
   send(items);
 }
 if(!possible)out.equipmentIssue452=true;
 if(!possible)out.layoutError=heat.length?'Controleer de aparte kachelplaatsen, de TTV-standen en de toestelkeuze.':'Controleer of per kamer en per niveau voldoende geschikte drogers en TTV 4500 beschikbaar zijn.';
}

// Deze catalogus bevat alleen woningkenmerken en unieke producttypen.
// Een opgeslagen voorbeeldnummer, referentieaantallen en TTV-totalen zijn geen rekeninvoer.
const JOBS43={chape:'Chape',pleister:'Pleister',both:'Chape en pleister'};
const MODELS43={boost:'170 S',eco170:'170 ECO',perf:'350 S',eco380:'380 ECO',ult:'650 S'};
function preferenceKey43(c,job){return [c.type,c.area,job].join('-');}
function preferenceIssue43(s){
 if(s.modelPrefs43==null)return '';
 if(!record(s.modelPrefs43)||Object.entries(s.modelPrefs43).some(([k,v])=>
  !CASES41.some(c=>Object.keys(JOBS43).some(j=>preferenceKey43(c,j)===k))||
  v!=='area'&&!ORDER41.includes(v)))return 'Controleer de modelvoorkeuren bij Woning en opstelling.';
 return '';
}
function modelTypes43(s,c,job){
 if(!c)return [];
 const ids=c.products[job],override=s.modelPrefs43?.[preferenceKey43(c,job)];
 if(override==='area')return [];
 return override?[override,...ids.filter(id=>id!==override)]:ids.slice();
}
function dwelling43(s,g){
 const area=g?.area;
 if(!positive(area)||over41(s,g)||s.scope==='partial')return null;
 const names=[...new Set(g.distribution.map(f=>f.siteLevel??f.name))];
 const same=CASES41.filter(c=>c.type===s.type&&c.levels.length===names.length);
 // Bij een ontbrekend profiel gebruiken we de lokale ruimte en het werk als basis.
 if(!same.length)return null;
 const diff=c=>Math.abs(c.area-area);
 const match=c=>c.levels.filter((l,i)=>names.includes(exampleFloor41(l,i,c))).length;
 return same.sort((a,b)=>diff(a)-diff(b)||match(b)-match(a)||a.area-b.area)[0];
}
function localModel43(s,profile,job,a,estimated,upper){
 const ladder=openRank42(s,job,a);
 const types=modelTypes43(s,profile,job);
 const fromPlan=ORDER41.indexOf(types[0]);
 // Werkelijke kamermaten en eigen grenzen zijn specifieker dan het woningprofiel.
 const keys=job==='chape'?OPEN42.slice(0,4):job==='pleister'?['openA41','wallB42']:OPEN42.slice(-3);
 const ownRule=[...keys,...AREA41,...SIZING42.slice(0,3)].some(k=>driver(s,k)!==DRIVERS[k][2]);
 const custom=profile&&s.modelPrefs43?.[preferenceKey43(profile,job)];
 const areas=profile?CASES41.filter(c=>c.type===s.type&&c.levels.length===profile.levels.length).map(c=>c.area):[];
 const similar=profile&&s.area>=Math.min(...areas)&&s.area<=Math.max(...areas);
 const useProfile=!!(estimated&&fromPlan>=0&&!ownRule&&(similar||custom));
 let rank=useProfile?fromPlan:ladder;
 if(upper)rank=Math.min(rank,2);
 // De minimumgrootte per model blijft bovendien op de werkelijke fiche getoetst.
 while(rank>0&&a<=dryerMinimumArea(FLEET.find(d=>d.id===ORDER41[rank]))+1e-9)rank--;
 return {rank,source:useProfile?'woning':'ruimte',preferred:types[0]??null};
}
function loadRank43(rank,load,upper,room){
 // Eén passende klasse bij een klein tekort. Pas bij meer vraag volgt een extra toestel.
 const max=upper?2:4;
 for(let k=rank;k<=max;k++){
  const d=FLEET.find(d=>d.id===ORDER41[k]);
  if(room>dryerMinimumArea(d)+1e-9&&nominal42(d)+1e-7>=load)return k;
 }
 for(let k=max;k>=0;k--)if(room>dryerMinimumArea(FLEET.find(d=>d.id===ORDER41[k]))+1e-9)return k;
 return 0;
}
function roomModels43(x){
 return [...new Set(x.tasks.map(t=>ORDER41[t.rank]))];
}

// Een bouwlaag bevat modelvoorkeuren, nooit aantallen of ventilatortotalen.
const VERVANG451={
 boost:[['eco170']],
 eco170:[['perf'],['boost','boost']],
 perf:[['eco380'],['eco170','eco170']],
 eco380:[['ult'],['perf','boost']],
 ult:[['eco380','boost'],['perf','perf']]
};
function layerKey451(c,job,i,key){return preferenceKey43(c,job)+'-'+i+'-'+key;}
function preferences451(s,c,job,i){
 const raw=c?.levels[i]?.[job];
 if(!raw||s.modelPrefs43?.[preferenceKey43(c,job)]==='area')return null;
 const choice=(k,d)=>s.layerPrefs451?.[layerKey451(c,job,i,k)]??d;
 const first=s.modelPrefs43?.[preferenceKey43(c,job)]??raw.open?.[0];
 return {open:raw.open?[first,choice('extra',raw.open[1])].filter(Boolean):[],
  rooms:[choice('room',raw.rooms[0]),choice('next',raw.rooms[1])].filter(Boolean)};
}
function floorPrefs451(s,c,j,r,g){
 if(!c||s.scope==='partial')return null;
 const f=g.distribution.find(l=>l.name===r.name);
 if(!f||f.knownRoomRuns?.trim())return null;
 const i=levelRole45(c,r.siteLevel,g.distribution.indexOf(f));
 const local=localModel43(s,c,j,100,true,false);
 if(local.source!=='woning')return null;
 const pref=preferences451(s,c,j,i);
 if(!pref)return null;
 const isBel=c.type==='rij'&&c.area===150;
 if(isBel&&!f.bel45)return null;
 return {...pref,name:c.levels[i].name,index:i};
}
function settingsIssue451(s){
 if(s.layerPrefs451==null)return '';
 if(record(s.layerPrefs451)&&Object.entries(s.layerPrefs451).every(([key,v])=>{
  const [type,a,j,i,k]=key.split('-');
  const c=CASES41.find(c=>c.type===type&&String(c.area)===a);
  return c&&Object.hasOwn(JOBS43,j)&&c.levels[+i]&&['room','next','extra'].includes(k)
   &&key===layerKey451(c,j,+i,k)&&ORDER41.includes(v);
 }))return '';
 return 'Controleer de modelkeuzes per bouwlaag in Factoren.';
}
function sortRooms451(tasks,profile){
 if(!profile?.rooms.length)return;
 const closed=tasks.filter(t=>!openSeat45(t)).sort((a,b)=>b.surface451-a.surface451);
 let pos=0;
 for(const t of closed){
  if(t.paired49)continue;
  const pool=profile.rooms;
  const id=pool[Math.min(pos,pool.length-1)];
  const d=FLEET.find(d=>d.id===id);
  if(!d)continue;
  if(t.surface451<=dryerMinimumArea(d)+1e-9){
   t.skipped451=id;
   const lower=pool.find(k=>t.surface451>dryerMinimumArea(FLEET.find(d=>d.id===k))+1e-9);
   if(lower){t.rank=Math.max(t.rank,ORDER41.indexOf(lower));t.fromRoom451=lower;t.source='woning';}
   continue;
  }
  const rank=ORDER41.indexOf(id);
  // Een gemeten lokale ondergrens mag alleen verhogen.
  t.rank=Math.max(rank,t.rank);t.fromRoom451=id;t.source='woning';pos++;
 }
}
// Elke vrije ruimte krijgt één sleutel. Een tweede droger in dezelfde kamer
// neemt geen tweede kachelplaats weg. Een vrije plaats blijft te controleren.
function freeHeat451(s,r,f,rooms,tasks){
 const occupied=new Set(tasks.map(t=>t.roomKey451));
 const candidates=rooms.filter(q=>!occupied.has(q.key)&&q.area>4+1e-9&&q.accept)
  .sort((a,b)=>Number(a.guess)-Number(b.guess)||b.area-a.area);
 const cap=f.heatRooms451;
 const valid=cap==null||Number.isInteger(cap)&&cap>=0;
 const places=valid?candidates.slice(0,cap??candidates.length):[];
 return {places451:places,slots:places.length,free451:candidates.length,
  heatZone451:groupedAir(s)?heaterGuideline({...s,zoneAir:'shared'},r.area):0,
  heatError451:valid?'':'Controleer het maximum voor de afzonderlijke kachelruimtes op '+r.name+'.'};
}
function heaterIssue451(layout,need){
 if(!need)return '';
 const local=layout.filter(l=>l.heatZone451>l.slots);
 if(local.length)return local.map(l=>l.name+' vraagt '+l.heatZone451+' afzonderlijke kachelplaats(en) en heeft er '+l.slots+'.').join(' ')+' Een andere afgesloten zone kan dit tekort niet opvangen.';
 const n=layout.reduce((v,l)=>v+l.slots,0);
 if(n<need)return 'Voor de huurverwarming zijn er te weinig afzonderlijke kachelplaatsen. De opstelling vraagt er '+need+' en de huidige indeling biedt er '+n+'. Controleer de indeling en de luchtweg per bouwlaag.';
 return '';
}
function fitHeat451(levels,heating){
 for(const l of levels)l.heaterPlaces451=[];
 if(!heating)return true;
 if(heaterIssue451(levels,heating))return false;
 const zoned=levels.some(x=>x.heatZone451);
 if(zoned&&levels.reduce((n,x)=>n+x.heatZone451,0)!==heating)return false;
 for(let i=0;i<heating;i++){
  const free=levels.filter(x=>x.slots>x.heaters&&(!zoned||x.heatZone451>x.heaters));
  const l=free.sort((a,b)=>b.a/(1+b.heaters)-a.a/(1+a.heaters))[0];
  if(!l)return false;
  l.heaterPlaces451.push(l.places451[l.heaters++]);
 }
 return true;
}
function permitted451(l,t,d){
 if(t.paired49&&(d.id!=='perf'||nominal42(d)+1e-10<t.load))return false;
 if(t.upgrade49&&t.surface451<=dryerMinimumArea(d)+1e-9)return false;
 const large=['eco380','ult'].includes(d.id)||(fixedCapacity(d)??d.nom)>63.5;
 if(l.restrict51&&l.rooms51!==1&&!openSeat45(t)&&!t.garage51&&
    (large||nominal42(d)>63.5+1e-8))return false;
 return (!l.upper||!large||l.lift&&openSeat45(t))&&t.room>dryerMinimumArea(d)+1e-9&&
  (dryerMinimumArea(d)<=4||(t.surface451??t.room)>dryerMinimumArea(d)+1e-9);
}
// De ideale verdeling is al berekend. Toets elk alternatief als één geheel,
// inclusief identieke dubbele toestellen. Reserveer de schaarse aantallen per werf.
function supplyDesign451(original,dryers,secondary=0){
 if(!original)return null;
 const devices=new Map(dryers.map(d=>[d.id,d])),free=new Map(dryers.map(d=>[d.id,d.stock]));
 const list=original.list.map(l=>({...l,seats:[],swaps451:[]}));
 let changes=0,seconds=0;
 const jobs=original.list.flatMap((l,i)=>l.seats.map(t=>({t,i})));
 jobs.sort((a,b)=>Number(openSeat45(b.t))-Number(openSeat45(a.t))||Number(list[b.i].upper)-Number(list[a.i].upper)||a.t.room-b.t.room);
 for(const {t,i} of jobs){
  const l=list[i],main=l.seats.filter(openSeat45);
  const ceiling=openSeat45(t)||!main.length?Infinity:Math.max(...main.map(z=>nominal42(devices.get(z.id))));
  const can=ids=>ids.every(id=>{
   const d=devices.get(id);
   return d&&free.get(id)>=ids.filter(v=>v===id).length&&positive(d.volume)&&positive(nominal42(d))
    &&permitted451(l,t,d)&&nominal42(d)<=ceiling+1e-8;
  });
  const choices=VERVANG451[t.id]??[];
  let ids=[t.id],order=0;
  if(!can(ids)){
   const swap=secondary&(1<<ORDER41.indexOf(t.id));
   const idx=(swap?[1,0]:[0,1]).find(k=>choices[k]&&!(k===0&&t.id==='perf'&&l.upper)&&can(choices[k]));
   if(idx==null)return null;
   order=idx+1;ids=choices[idx];changes++;seconds+=idx;
   l.swaps451.push({label:t.label,from:t.id,to:ids,order});l.alternative=true;
  }
  for(const [j,id] of ids.entries()){
   free.set(id,free.get(id)-1);
   l.seats.push({...t,id,...(order?{replaced451:t.id,order451:order}:{}),...(j?{extra:true,load:0}:{})});
  }
 }
 for(const l of list){
  const q=l.seats.reduce((n,t)=>n+nominal42(devices.get(t.id)),0);
  if(q<l.required-1e-7)return null;
  for(const t of l.seats)if(t.load>0&&l.seats.reduce((v,y)=>v+(y.group===t.group?nominal42(devices.get(y.id)):0),0)<t.load-1e-7)return null;
  l.coverageArea*=q/l.nominal;l.nominal=q;
 }
 const items=dryers.map(d=>({d,n:d.stock-free.get(d.id)})).filter(e=>e.n);
 return {list,items,changes:original.changes+changes,seconds,substitutions451:changes};
}
// Zoek de tweede vervanging alleen voor modeltypes die werkelijk ontbreken.
// Bij verschillende tekorten kunnen eerste en tweede vervangingen samengaan.
function alternatives451(ideal,first,dryers){
 if(!ideal||first&&!first.substitutions451)return [];
 const demand=new Map();
 for(const x of ideal.list)for(const t of x.seats)demand.set(t.id,1+(demand.get(t.id)??0));
 const masks=[0];
 for(const [id,n] of demand){
  if(VERVANG451[id]?.length===2&&(n>(dryers.find(d=>d.id===id)?.stock??0)||!first||first.list.some(l=>l.swaps451.some(a=>a.from===id))))
    masks.push(...masks.map(mask=>mask|(1<<ORDER41.indexOf(id))));
 }
 return masks.slice(1).map(mask=>supplyDesign451(ideal,dryers,mask)).filter(Boolean).sort((a,b)=>a.seconds-b.seconds||a.changes-b.changes);
}
function preferredDesign451(s,blueprint,dryers){
 const all=ORDER41.map(id=>({...((dryers.find(d=>d.id===id))??FLEET.find(d=>d.id===id)),stock:1000}));
 return rawDesign451(s,blueprint,all,0);
}
function design41(s,b,dryers,style){
 return style?rawDesign451(s,b,dryers,style):supplyDesign451(preferredDesign451(s,b,dryers),dryers);
}

// De vergelijking gebruikt dezelfde invoer, de actuele fiches en de oorspronkelijke
// indeling van 35.48. Alleen interne berekeningen gebruiken deze markeringen.
const before51=Symbol('planning met de verdeling van 35.50');
const ref50=Symbol('referentie per bouwlaag'),sample50=Symbol('voedingsproef');
const capIssue50='Controleer de capaciteit en de verdeling per bouwlaag. Er is geen pakket binnen het aantal en dagtarief van de referentie met dezelfde droogduur.';
// De keuze 'weet ik niet' gebruikt dezelfde invoer als eigen verwarming.
function ownHeating51(s){
 const own={...s,heat:'ja',hireHeat:'nee',baseTemp:20};
 for(const k of ['limitedHeating','requiredHeatType','heatComparison','compareWithoutHeat','preferredHeat'])delete own[k];
 return own;
}
const advised50=r=>r.business??r.extended;
const cents50=d=>Math.round(d.cost*100);
const cost50=(x,models)=>x.seats.reduce((n,t)=>n+cents50(models.get(t.id)),0);
function order50(a,b){return a.n-b.n||a.cost-b.cost||a.diff-b.diff||a.amps-b.amps;}

// Wijs een toestelverzameling toe aan de reeds gekozen kamers. De kamers van
// kachels, doorgangen, restruimtes en de richting van kamerparen blijven vast.
// De open ruimte, gemeten kamers en expliciete koppels hebben een lokale ondergrens.
function distribute50(x,rooms,ds,counts){
 const powers=ds.map(nominal42),left=counts.slice();
 const peak=Math.max(...powers.map((p,i)=>counts[i]?p:0));
 const targets=rooms.map(t=>{
  const ids=ds.map((d,i)=>i).filter(i=>left[i]&&permitted451(x,t,ds[i]));
  ids.sort((a,b)=>Number(ds[b].id===t.id)-Number(ds[a].id===t.id)||powers[b]-powers[a]);
  return {t,ids,open:openSeat45(t)};
 });
 if(targets.some(y=>!y.ids.length))return null;
 targets.sort((a,b)=>Number(!!b.t.paired49)-Number(!!a.t.paired49)||Number(b.open)-Number(a.open)||a.ids.length-b.ids.length||(b.t.load||0)-(a.t.load||0));
 const main=targets.some(z=>z.open);
 const spare=counts.reduce((n,m)=>n+m,0)-rooms.length;
 if(spare<0||targets.some(t=>(t.t.load??0)>Math.max(...t.ids.map(i=>powers[i]))*(1+spare)+1e-7))return null;
 const placed=[],failed=new Set();
 const canTake=(z,i)=>!z.t.paired49&&z.ids.includes(i);
 const put=(t,i,extra)=>({...t,id:ds[i].id,extra,kind:extra&&openSeat45(t)?'aanvulling':t.kind,
  load:extra?0:t.load,upgrade49:false,changed50:ds[i].id!==t.id});
 function assign(j,large){
  if(j===targets.length){
   // Restcapaciteit alleen bij een al gekozen droogplaats.
   const extra=[];
   for(let i=0;i<ds.length;i++)if(left[i]){
    const target=targets.find(z=>canTake(z,i)&&z.open)??targets.find(z=>canTake(z,i));
    if(!target)return null;
    for(let n=0;n<left[i];n++)extra.push(put(target.t,i,true));
   }
   const all=placed.concat(extra);
   if(main&&!large&&!extra.some(t=>openSeat45(t)&&nominal42(ds.find(d=>d.id===t.id))===peak))return null;
   return all;
  }
  const key=j+'|'+left.join(',')+'|'+large;
  if(failed.has(key))return null;
  const {t,ids,open}=targets[j];
  const demand=t.load??0;
  function fill(start,q,number,hasPeak){
   // Vermijd het doorlopen van onmogelijke verdelingen bij diepe natte lagen.
   if(q+1e-7<demand&&ids.reduce((v,i)=>v+powers[i]*left[i],q)+1e-7<demand)return null;
   if(number&&q+1e-7>=demand)return assign(j+1,hasPeak);
   if(number&&t.paired49)return null;
   if(left.reduce((n,r)=>n+r,0)<=targets.length-j-1)return null;
   for(let k=start;k<ids.length;k++){
    const i=ids[k];if(!left[i])continue;
    left[i]--;placed.push(put(t,i,number>0));
    const fit=fill(k,q+powers[i],number+1,hasPeak||open&&powers[i]===peak);
    left[i]++;placed.pop();
    if(fit)return fit;
   }
   return null;
  }
  const match=fill(0,0,0,large);
  if(!match)failed.add(key);
  return match;
 }
 return assign(0,false);
}
// Doorloop de mogelijke aantallen per model, eerst op aantal en dan op
// dagtarief. Gelijkwaardige varianten behouden de bestaande modelvoorkeur.
function floorOptions50(s,level,prior,models,relax51=false,retry51=0){
 const x=level.layout41,rooms=x.seats.filter(t=>!t.extra);
 const cap=prior?.layout41??x;
 const limit=retry51===2?Math.max(cap.seats.length,x.seats.length)+1:relax51?Math.max(cap.seats.length,x.seats.length):cap.seats.length;
 const budget=relax51||retry51===2?Infinity:cost50(cap,models);
 const original=cost50(x,models);
 const base={x,n:x.seats.length,cost:original,diff:0,amps:0};
 const accepted=!retry51&&base.n<=limit&&original<=budget;
 // Een vastgelegd model op een enkele bestaande plaats is een expliciete keuze.
 if(accepted&&base.n===rooms.length&&(s.modelPrefs43||s.layerPrefs451)){
  const c=CASES41.find(r=>r.type===s.type&&r.label===x.profileLabel);
  const key=c&&preferenceKey43(c,s.work);
  if(key&&(s.modelPrefs43?.[key]||Object.keys(s.layerPrefs451??{}).some(k=>k.startsWith(key+'-'))))return [base];
 }
 const list=accepted?[base]:[];
 const ds=[...models.values()].filter(d=>rooms.some(t=>permitted451(x,t,d)));
 if(!ds.length||!rooms.length)return list;
 const rated=ds.map(nominal42),cost=ds.map(cents50),reach=ds.map(dryerAreaLimit);
 const maxQ=Math.max(...rated),minCost=Math.min(...cost);
 const minN=Math.max(rooms.length,Math.ceil((x.required-1e-7)/maxQ),Math.ceil((level.area-1e-7)/Math.max(...reach)),Math.ceil((level.volume-1e-7)/Math.max(...ds.map(d=>d.volume))));
 if(accepted&&minN===base.n&&base.cost===base.n*minCost)return list;
 const counts=ds.map(()=>0),before=ds.map(d=>x.seats.filter(t=>t.id===d.id).length);
 const suffix=ds.map((_,i)=>Math.max(...rated.slice(i)));
 function walk(i,fresh,n,q,area,volume,price){
  if(price+minCost*fresh>budget||(fresh>0&&q+suffix[i]*fresh+1e-7<x.required))return;
  if(i===ds.length){
   if(fresh||q+1e-7<x.required||area+1e-7<level.area||volume+1e-7<level.volume)return;
   if(accepted&&(n>base.n||n===base.n&&price>=original))return;
   const seats=distribute50(x,rooms,ds,counts);
   if(!seats)return;
   // Noem in elke ruimte het zwaarste model eerst. Locatie, kamerrol en
   // plaatselijke vraag blijven bij dezelfde ruimte.
   for(const t of seats.filter(t=>!t.extra)){
    const more=seats.filter(v=>v.extra&&v.roomKey451===t.roomKey451);
    for(const z of more)if(nominal42(models.get(z.id))>nominal42(models.get(t.id)))[z.id,t.id]=[t.id,z.id];
   }
   const sorted=seats.sort((a,b)=>Number(!!a.extra)-Number(!!b.extra)||a.roomKey451-b.roomKey451);
   const diff=counts.reduce((sum,c,j)=>sum+Math.abs(c-before[j]),0);
   const amps=counts.reduce((sum,c,j)=>sum+c*runningAmps(ds[j]),0);
   list.push({x:{...x,seats:sorted,nominal:q,coverageArea:q*driver(s,'guide41'),swaps451:[],optimized50:true},n,cost:price,diff,amps});
   return;
  }
  const d=ds[i],lowest=i===ds.length-1?fresh:0;
  for(let m=fresh;m>=lowest;m--){
   counts[i]=m;
   walk(i+1,fresh-m,n,q+m*rated[i],area+m*reach[i],volume+m*d.volume,price+m*cost[i]);
  }
 }
 for(let n=minN;n<=Math.min(limit,accepted?base.n:limit);n++){
  walk(0,n,n,0,0,0,0);
 }
 // Alleen als geen toelaatbare combinatie onder beide oude plafonds
 // bestaat, krijgt de plaatsings- of dekkingsvoorwaarde voorrang.
 if(!list.length&&!relax51&&prior&&x.restrict51)return floorOptions50(s,level,prior,models,true,retry51);
 return list.sort(order50);
}
// Het materiaal- en vochtmodel blijft de werkelijk geraamde fasen berekenen.
// Extra opstellingscapaciteit verkort op zichzelf de afgesproken eerste
// periode niet. Een fysiek langere raming mag nooit worden afgekapt.
function planned51(s,plan,reference){
 if(!reference||plan.days===reference.days||plan.phases[0]?.capacityMode!=='commercial')return plan;
 if(plan.days>reference.days)return null;
 const days=reference.days,billDays=bookedDays(days),invoice=packageRent(s,plan.items,days);
 const q={...plan,modelDays51:plan.days,days,billDays,...invoice,dayPrice:invoice.rent==null?null:invoice.rent/billDays};
 if(plan.firstDays48){
  q.firstDays48=days;
  q.reserveDays48=Math.max(billDays,plan.technicalDays462??0);
 }
 return q;
}
function reviseKit50(s,p,earlier,fleet,profiles,second,reference,retry51=0){
 if(!p?.levelPlan?.every(l=>l.layout41)||!s.layout41||s.internalDryer||s[ref50])return p;
 const net=netFor(s);if(!net)return p;
 const models=new Map(proposalFleet47(fleet).filter(d=>d.kind==='droger'&&d.active&&!deviceIssue(d)).map(d=>[d.id,d]));
 const g=packageGeometry(s,fleet),ls=layers(s,profiles);
 const affected=f=>f.layout41.restrict51&&f.layout41.rooms51>1&&f.layout41.seats.some(t=>t.openNeed51||!t.garage51);
 const floors=p.levelPlan.map(f=>floorOptions50(s,f,earlier?.levelPlan.find(l=>l.name===f.name),models,false,affected(f)?retry51:0));
 if(floors.some(opts=>!opts.length))return retry51<2&&p.levelPlan.some(affected)?reviseKit50(s,p,earlier,fleet,profiles,second,reference,retry51+1):null;
 // De technische proef blijft de nieuwe toestellen beoordelen.
 const deadline=reference??p;
 const seen=new Set(),pending=[];
 function enqueue(indices){
  const key=indices.join();if(seen.has(key))return;
  seen.add(key);
  const a={n:0,cost:0,diff:0,amps:0,indices,layout:[]};
  indices.forEach((v,i)=>{const item=floors[i][v];a.layout.push(item.x);for(const k of ['n','cost','diff','amps'])a[k]+=item[k];});
  let n=pending.length;
  while(n>0){
   const parent=(n-1)>>1;
   if(order50(pending[parent],a)<=0)break;
   pending[n]=pending[parent];n=parent;
  }
  pending[n]=a;
 }
 enqueue(floors.map(()=>0));
 net.exactAllocations=new Map();
 function test(layout){
  if(layout.every((x,j)=>x===p.levelPlan[j].layout41))return planned51(s,p,deadline);
  const quantities=new Map();
  for(const x of layout)for(const t of x.seats)quantities.set(t.id,(quantities.get(t.id)||0)+1);
  const active=[...models.values()].filter(d=>quantities.has(d.id)).sort((a,b)=>a.id.localeCompare(b.id));
  const items=active.map(d=>({d,n:quantities.get(d.id)}));
  if(!items.length)return null;
  for(const k of ['changes41','style45','replacements451','second451'])items[0][k]=p.items[0][k];
  items[0].layout41=layout;
  items.push(...p.items.filter(e=>e.d.kind!=='droger').map(e=>({...e})));
  if(second&&!placeElectric(items,second))return null;
  const raw=fixedEquipmentPlan(s,g,ls,items,net,fleet);
  if(!raw)return null;
  const q=planned51(s,raw,deadline);
  if(!q||q.days!==deadline.days||q.billDays!==deadline.billDays)return null;
  if((s.customerMax!=null||s.marginFloor!=null)&&!commercialValues(s,rankPlan48(q)).eligible)return null;
  q.powerAllocation=placeElectric(q.items,net,true);
  return q.powerAllocation?q:null;
 }
 while(pending.length){
  const next=pending[0],last=pending.pop();
  if(pending.length){
   let n=0;
   while(2*n+1<pending.length){
    let child=2*n+1;
    if(child+1<pending.length&&order50(pending[child+1],pending[child])<0)child++;
    if(order50(last,pending[child])<=0)break;
    pending[n]=pending[child];n=child;
   }
   pending[n]=last;
  }
  const q=test(next.layout);
  if(q)return q;
  next.indices.forEach((v,i)=>{
   if(v+1<floors[i].length){const a=next.indices.slice();a[i]++;enqueue(a);}
  });
 }
 // Bij een vertraagde kameropstelling vergelijken we eerst alle combinaties
 // onder de plafonds. Pas daarna mag de extra ruimtevraag tot uitbreiding leiden.
 if(retry51<2&&p.levelPlan.some(affected))return reviseKit50(s,p,earlier,fleet,profiles,second,reference,retry51+1);
 // Als het origineel binnen de plafonds past, is het zelf een kandidaat.
 // Een onhaalbare combinatie mag de plafonds nooit stilzwijgend overschrijden.
 return null;
}
function replacePlan50(ctx,before,after){
 if(before===after)return ctx;
 const swap=p=>p===before?after:p;
 const result={...ctx,p:after};
 if(ctx.entries)result.entries=ctx.entries.map(e=>e.plan===before?supplyEntries(ctx.cfg,e.id,[after],after)[0]:e);
 if(ctx.choices)result.choices=ctx.choices.map(swap);
 if(ctx.review)result.review={...ctx.review,reviewChoices:ctx.review.reviewChoices?.map(swap)};
 return result;
}
// Wijzig de hoofdkeuze op bevestigde voeding ook voor rechtstreekse
// berekeningen. Voorbeeldnetten worden pas na hun onderlinge keuze vergeleken.
function solve(s,fleet,profiles={},internalFans={},requireLargePerLevel=false,guidelineOnly=false,inventory=null){
 if(s.layout41&&s.heat==='onbekend')s=ownHeating51(s);
 const out=solveBase50(s,fleet,profiles,internalFans,requireLargePerLevel,guidelineOnly,inventory);
 const p=advised50(out);
 if(!p||s[ref50]||s[before51]||s[sample50]||inventory||!s.layout41||s.internalDryer||
    s.heatComparison||requireLargePerLevel||Object.keys(internalFans).length)return out;
 const ref=solveBase50({...s,[ref50]:true},fleet,profiles,internalFans,requireLargePerLevel,guidelineOnly);
 const reference=advised50(solveBase50({...s,[before51]:true},fleet,profiles,internalFans,requireLargePerLevel,guidelineOnly));
 const q=reviseKit50(s,p,advised50(ref),fleet,profiles,null,reference);
 if(q===p)return out;
 if(!q)return {...out,business:null,extended:null,packageChoices:[],reviewChoices:[],layoutError:capIssue50,why:capIssue50};
 for(const k of ['business','extended','businessBase','extendedBase','fast','technicalFast'])if(out[k]===p)out[k]=q;
 for(const k of ['packageChoices','reviewChoices','speedOptions'])if(out[k])out[k]=out[k].map(v=>v===p?q:v);
 return out;
}

setup41();setup42();

// Interne vervanging. Het offertebedrag begrenst de huur, ook na een andere toestelkeuze.
// Een datum is een kalenderdag. Beide grensdagen van een reservatie zijn bezet.
function stockDay(value){
 if(typeof value!=='string'||!/^\d{4}-\d\d-\d\d$/.test(value))return NaN;
 const t=Date.parse(value+'T00:00:00Z');
 return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===value?t/86400000:NaN;
}
function stockEnd(start,days){
 const t=stockDay(start)+days-1;
 if(!Number.isSafeInteger(days)||days<1||!Number.isFinite(t)||t>2932896)return '';
 return new Date(t*86400000).toISOString().slice(0,10);
}
function stockCount(n){return Number.isInteger(n)&&n>=0&&n<=100;}
function bookingIssue(rows){
 if(!recordList(rows)||rows.some(b=>typeof b.id!=='string'||!b.id||typeof b.name!=='string'||!b.name.trim()||
  !(stockDay(b.end)>=stockDay(b.start))||!recordList(b.items)||!b.items.length||
  b.items.some(e=>typeof e.id!=='string'||!e.id||!stockCount(e.n)||e.n===0)||
  new Set(b.items.map(e=>e.id)).size!==b.items.length)||new Set(rows.map(b=>b.id)).size!==rows.length)
  return 'Controleer de opgeslagen reservaties en hun datums.';
 return '';
}
function peakReserved(rows,id,start,end){
 const a=stockDay(start),b=stockDay(end);
 if(!(a<=b))return Infinity;
 // Niet-overlappende reservaties mogen dezelfde toestellen gebruiken.
 const deltas=new Map();
 for(const r of rows){
  if(r.start>end||r.end<start)continue;
  const n=r.items.find(e=>e.id===id)?.n??0;
  if(!n)continue;
  const x=Math.max(a,stockDay(r.start)),y=Math.min(b,stockDay(r.end))+1;
  deltas.set(x,(deltas.get(x)??0)+n);
  deltas.set(y,(deltas.get(y)??0)-n);
 }
 let v=0,peak=0;
 for(const [t,n] of [...deltas].sort((a,b)=>a[0]-b[0]))peak=Math.max(peak,v+=n);
 return peak;
}
function quoteValid(q){
 return record(q)&&(q.firstBill48==null||Number.isSafeInteger(q.firstBill48)&&q.firstBill48>0&&q.firstBill48<=36500)&&Number.isSafeInteger(q.days)&&q.days>0&&q.days<=36500&&Number.isFinite(q.rent)&&q.rent>=0&&q.rent<=1e9;
}
function stockSchedule(fleet,req){
 const {start,bookings,limits}=req;
 if(!Number.isFinite(stockDay(start))||!record(limits)||bookingIssue(bookings))throw Error('Controleer de datum en de reservaties.');
 const seen=new Set(),memo=new Map();
 const inventory=fleet.map(d=>{
  if(seen.has(d.id))throw Error('Dubbele toestelcode. Controleer de vloot.');
  seen.add(d.id);
  if(deviceIssue(d))return {...d,stock:0};
  const n=Object.hasOwn(limits,d.id)?limits[d.id]:d.stock;
  if(n==null&&supplyPlanned(d))return {...d,stock:0,uncounted47:true};
  if(!stockCount(n)||d.stock!=null&&n>d.stock)throw Error('Controleer het inzetbare aantal voor '+d.name+'.');
  return {...d,stock:n};
 });
 const available=days=>{
  if(!memo.has(days)){
   const end=stockEnd(start,days);
   if(!end)throw Error('De huurperiode valt buiten de kalender.');
   const v=new Map();
   for(const d of inventory){
    const peak=peakReserved(bookings,d.id,start,end);
    v.set(d.id,{peak,free:d.stock==null?null:Math.max(0,d.stock-peak)});
   }
   memo.set(days,v);
  }
  return memo.get(days);
 };
 // Een reservatie op de eerste dag sluit een toestel voor ieder mogelijk pakket uit.
 const first=available(1);
 const models=inventory.map(d=>({...d,stock:first.get(d.id).free}));
 return {models,available};
}
function calendarDays48(q,p){
 if(!p?.firstDays48)return bookedDays(q.days);
 // Een al vastgelegde oudere offerte behoudt minimaal de oorspronkelijke einddatum.
 return Math.max(reservedDays48(p),q.days,q.firstBill48??0,q.legacyEnd48??0);
}
function stockCheck47(req,plan){
 const days=calendarDays48(req.quote,plan),schedule=stockSchedule(req.fleet,req),free=schedule.available(days);
 const demand=new Map();
 for(const {d,n} of plan.items)demand.set(d.id,(demand.get(d.id)??0)+n);
 const rows=schedule.models.filter(d=>demand.has(d.id)||d.active&&!deviceIssue({...d,stock:1})).map(d=>{
  const needed=demand.get(d.id)??0,n=free.get(d.id).free;
  return {id:d.id,name:d.name,needed,free:n,missing:Math.max(0,needed-n),pending:!!d.ecoPending,uncounted:!!d.uncounted47};
 });
 const lack=rows.filter(x=>x.missing>0);
 return {rows,lack,ok:!lack.length,days,end:stockEnd(req.start,days)};
}
function stockFits(available,plan){
 if(plan.technicalMissing462||plan.commercialMissing48)return false;
 const counts=available(reservedDays48(plan));
 return plan.items.every(e=>counts.has(e.d.id)&&(counts.get(e.d.id).free??Infinity)>=e.n);
}
function lockedEconomics(s,plan,price){
 const cents=n=>Math.round((n+Number.EPSILON)*100);
 const normal=cents(plan.rent),locked=cents(price);
 const values=commercialValues(s,{...plan,rent:locked/100});
 const cost=values.contribution==null?null:cents(values.revenue-values.contribution);
 return {normal,locked,gap:normal-locked,discount:Math.max(0,normal-locked),cost,...values};
}
function stockCompare(a,b){
 for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]<b[i]?-1:1;}
 return 0;
}
function stockRank(candidates,quote){
 const real=candidates.length>0&&candidates.every(c=>c.cost!=null);
 const value=c=>real?(c.rankCost48??c.cost):(c.rankNormal48??c.normal);
 // Eerst een gelijke termijn. Een snellere oplossing gaat vóór vertraging.
 const order=c=>{
  const diff=(c.plan.technicalDays462??c.plan.days)-quote.days;
  const item=c.plan.items[0];
  const type=item.style45===0?0:item.style45===9?1:2;
  return [diff===0?0:diff<0?1:2,Math.abs(diff),type,item.second451??0,item.replacements451??0,
   Number(c.unknown.length>0),c.rankDiscount48??c.discount,value(c),c.units,c.plan.kwh,c.key];
 };
 const seen=new Set(),choices=[];
 for(const c of candidates.slice().sort((a,b)=>stockCompare(order(a),order(b)))){
  if(seen.has(c.key))continue;
  seen.add(c.key);
  choices.push({...c,labels:[choices.length?'Alternatief '+(choices.length+1):'Beste vervanging']});
  if(choices.length===3)break;
 }
 return {choices,real};
}
function replacementSearch(req){
 const {cfg:s,quote,fleet,profiles,start,alternate}=req;
 if(!quoteValid(quote)||!stockEnd(start,quote.days))throw Error('Controleer de oorspronkelijke prijs, start en termijn.');
 if(!netFor(s))throw Error('Voor deze vergelijking ontbreekt een bruikbare voeding.');
 const schedule=stockSchedule(fleet,req);
 const second=alternate?netFor(alternate):null;
 if(alternate&&!second)throw Error('Controleer de tweede vereiste netvariant.');
 if(second){second.compareSupply=true;second.exactAllocations=new Map();}
 const filters={calendar:0,feed:0,commercial:0};
 const permits=p=>{
  // Een snellere vervanging moet ook de volledige overeengekomen eerste huur dekken.
  if(p.firstDays48)p.reserveDays48=Math.max(reservedDays48(p),quote.firstBill48??0,quote.legacyEnd48??0);
  if(!stockFits(schedule.available,p)){filters.calendar++;return false;}
  if(second&&!placeElectric(p.items,second)){filters.feed++;return false;}
  return true;
 };
 // Herbereken budget en marge op de klantprijs, nooit op de losse vervangingshuur.
 const out=replacementCandidates({...s,customerMax:null,marginFloor:null},schedule.models,profiles,quote.days,permits);
 // Ook een latere reservatie kan het eerste model blokkeren. Bereken voor
 // iedere afwijkende vrije voorraad opnieuw de vaste volgorde van de bouwlagen.
 if(s.layout41&&req.bookings.some(b=>b.start>start)){
  const signature=ms=>ms.map(d=>d.stock).join('|');
  const seen=new Set([signature(schedule.models)]);
  const windows=[...new Set(req.bookings.filter(b=>b.start>start).map(b=>1+stockDay(b.start)-stockDay(start)))].sort((a,b)=>a-b);
  for(const days of windows){
   const counts=schedule.available(days);
   const stock=schedule.models.map(d=>({...d,stock:counts.get(d.id).free}));
   const id=signature(stock);if(seen.has(id))continue;
   seen.add(id);
   const extra=replacementCandidates({...s,customerMax:null,marginFloor:null},stock,profiles,quote.days,permits);
   out.tested+=extra.tested;
   if(extra.limited){out.limited=true;out.why=extra.why;}
   for(const p of extra.plans)if(reservedDays48(p)>=days)out.plans.push(p);
  }
 }
 if(second?.electricSearch?.interrupted){
  out.limited=true;out.why='De tweede netvariant kon niet volledig worden gecontroleerd. Beoordeel de stroomverdeling opnieuw.';
 }
 const candidates=[];
 for(const p of out.plans){
  if(!Number.isFinite(p.rent)||p.rent<0||!p.powerAllocation||p.technicalMissing462||p.commercialMissing48)continue;
  const late=(p.technicalDays462??p.days)>quote.days;
  const economic=lockedEconomics(s,p,quote.rent);
  let ceiling=economic.locked;
  if(late&&s.customerMax!=null&&Number.isFinite(economic.total)){
   ceiling=Math.min(ceiling,Math.floor((s.customerMax-economic.total+economic.locked/100+1e-8)*100));
  }
  const check=ceiling<economic.locked?lockedEconomics(s,p,ceiling/100):economic;
  if(ceiling<0||!check.eligible){filters.commercial++;continue;}
  const free=schedule.available(reservedDays48(p));
  const unknown=p.items.filter(e=>e.d.ecoPending||free.get(e.d.id).free==null).map(e=>e.d.name);
  const units=p.items.reduce((v,e)=>v+e.n,0);
  const key=JSON.stringify(p.items.map(e=>[e.d.id,e.n,e.d.setting??'']).sort());
  const rank=p.selection48?lockedEconomics(s,rankPlan48(p),quote.rankRent48??quote.rent):economic;
  candidates.push({...economic,rankDiscount48:rank.discount,rankNormal48:rank.normal,rankCost48:rank.cost,eligible:check.eligible,total:check.total,margin:check.margin,contribution:check.contribution,revenue:check.revenue,plan:p,units,key,late,ceiling,unknown,end:stockEnd(start,reservedDays48(p))});
 }
 const known=candidates.filter(c=>!c.unknown.length);
 // Alleen varianten met een getoetste voeding en vrije aantallen over hun volledige periode.
 const pool=candidates;
 const {choices,real}=stockRank(pool,quote);
 const why=out.limited?out.why:choices.length?'':filters.commercial?'Geen vervanging voldoet aan de budget- of margegrens met de afgesproken prijs. Controleer ook de eigen kosten en verbruikstarieven.':filters.feed&&!filters.calendar?'Geen van de beschikbare combinaties voldoet ook aan de tweede vereiste netvariant.':filters.calendar||filters.feed?'Geen pakket past gedurende de interne reservatieperiode binnen de beschikbare voorraad en de vereiste voeding.':out.why||'Geen technisch passend pakket met volledige huurprijzen.';
 return {choices,real,why,limited:out.limited,filters,tested:out.tested,count:pool.length,unconfirmed:candidates.length-known.length};
}

const labSum=(rows,value)=>rows.reduce((total,row)=>total+value(row),0);
const FAN_READINGS=[
 [0,0,0,0],[.20,.38,.21,.10],[.25,.50,.27,.13],[.30,.61,.33,.16],
 [.35,.72,.40,.19],[.40,.84,.47,.23],[.45,.96,.55,.27],[.50,1.09,.62,.31],
 [.55,1.19,.69,.34],[.60,1.27,.77,.38],[.65,1.38,.86,.43],[.70,1.50,.96,.47],
 [.75,1.62,1.05,.53],[.80,1.75,1.15,.60]
];
const FAN_ANCHORS=FAN_READINGS.filter(r=>[0,.25,.50,.75,.80].includes(r[0]));

const ROOM_CONTACT_INITIAL={
 roomSource:'example',fanSource:'example',capacitySource:'example',rooms:4,area:100,volume:260,thickness:1,
 fans:2,flow:5100,layout:'spread',climate:'warm',climateModel:'surface',ref:6,capacity:45,otherLoad:0,route:'local',sinkTemp:20,sinkRh:50,ownAir:20,ownWall:20,ownRh:50,
 length:5,depth:.25,eta:50,threshold:.3,exchange:50
};

function labTime(row,speed){
 if(!row[0])return 0;
 const upper=speed>1.2, a=upper?row[2]:row[1],b=upper?row[3]:row[2];
 const weight=upper?(speed-1.2)/1.3:speed/1.2;
 return a*(b/a)**weight;
}
function fanStrip(flow,area,cover,length,depth,share){
 if(![flow,area,cover,length,depth,share].every(Number.isFinite)||flow<0||area<=0||cover<0||cover>100||length<=0||depth<=0||share<0||share>100)return null;
 if(!cover)return {section:0,speed:0};
 const section=(area*cover/100)*depth/length;
 return {section,speed:flow*share/100/(3600*section)};
}
function zoneTransfer(exchange,t,rh,tsink,rhsink){
 if(![exchange,t,rh,tsink,rhsink].every(Number.isFinite)||exchange<0||t< -30||t>60||tsink< -30||tsink>60||rh<0||rh>100||rhsink<0||rhsink>100)return NaN;
 const vap=vapourPressure(t,rh),dryAirDensity=(101.325-vap)*1000/(287.05*(t+273.15));
 return 24*exchange*dryAirDensity*(moistureRatio(vap)-moistureRatio(vapourPressure(tsink,rhsink)));
}
function contactStates(fans,rooms,layout,index,flows){
 if(flows?.length&&flows.some(q=>q!==flows[0])){
  const allocations=Array.from({length:rooms},()=>({n:0,q:0}));
  flows.forEach((q,i)=>{const a=allocations[layout==='together'?0:i%rooms];a.n++;a.q+=q;});
  if(layout!=='rotate')return [{...allocations[index],frac:1}];
  return allocations.map(a=>({...a,frac:1/rooms}));
 }
 if(layout==='together')return [{n:index===0?fans:0,frac:1}];
 const each=Math.floor(fans/rooms),extra=fans%rooms;
 if(layout==='spread'||extra===0)return [{n:each+Number(index<extra),frac:1}];
 return [{n:each,frac:1-extra/rooms},{n:each+1,frac:extra/rooms}];
}
function zoneContactCalc(p){
 const missing=reason=>({valid:false,reason,days:null,base:null,gain:null,zones:[]});
 const {rooms,area,volume,fans,flow,layout,waterPerM2,ref,capacity,threshold,length,depth,eta,airTemp,surfaceTemp,rh,climateModel}=p;
 if(![rooms,area,volume,fans,flow,waterPerM2,ref,capacity,threshold,length,depth,eta,airTemp,surfaceTemp,rh].every(Number.isFinite)||
    !Number.isInteger(rooms)||rooms<1||rooms>300||!Number.isInteger(fans)||fans<0||
    [area,volume,waterPerM2,ref,threshold,length,depth].some(x=>x<=0)||flow<0||capacity<0||eta<0||eta>100||
    rh<0||rh>100||[airTemp,surfaceTemp].some(t=>t< -30||t>60)||
    !['spread','together','rotate'].includes(layout)||!['surface','device'].includes(climateModel))return missing('Controleer de invoer voor kamers, lucht, gips en afvoer.');
 if(surfaceTemp<=0)return missing('Het gipsoppervlak ligt op of onder het vriespunt. De proef met vloeibaar water geeft hier geen betrouwbare duur.');
 const geometry=p.roomsData??Array.from({length:rooms},(_,i)=>({name:'Kamer '+(i+1),area:area/rooms,volume:volume/rooms}));
 if(geometry.length!==rooms||geometry.some(r=>!positive(r.area)||!positive(r.volume))||
    Math.abs(labSum(geometry,r=>r.area)-area)>1e-6*Math.max(1,area)||
    Math.abs(labSum(geometry,r=>r.volume)-volume)>1e-6*Math.max(1,volume))return missing('De som van de ingevoerde natte kameroppervlaktes en volumes moet overeenkomen met de droogzone.');
 if(p.flows&&(p.flows.length!==fans||p.flows.some(q=>!Number.isFinite(q)||q<0)||Math.abs(labSum(p.flows,q=>q)-fans*flow)>1e-6*Math.max(1,fans*flow)))return missing('Controleer de debieten van de afzonderlijke ventilatoren.');
 if(p.dryerFlows&&(p.dryerFlows.length!==rooms||p.dryerFlows.some(q=>!Number.isFinite(q)||q<0)||!Number.isFinite(p.dryerEta)||p.dryerEta<0||p.dryerEta>100))return missing('Controleer het bruikbare debiet uit de bouwdrogers.');
 if(p.doorFan&&fans>0&&(!Number.isFinite(p.doorExtra)||p.doorExtra<0||p.doorExtra>flow))return missing('Vul de extra effectieve uitwisseling in voor de gekozen ventilator, tussen nul en zijn fichedebiet.');
 const remote=p.exchange!=null;
 const path=remote?zoneTransfer(p.exchange,airTemp,rh,p.sinkTemp,p.sinkRh):Infinity;
 if(remote&&!Number.isFinite(path))return missing('Controleer het uitwisselingsdebiet en het klimaat van de centrale ruimte.');
 const dp=vapourPressure(surfaceTemp,100)-vapourPressure(airTemp,rh);
 const rateFactor=dp<=1e-9?0:climateModel==='surface'?dp/vapourPressure(20,50):1;
 const loop=p.fixedWork&&rooms===1&&String(p.loopReach??'').trim()?String(p.loopReach).split(';').map(v=>v.trim()===''?NaN:Number(v.trim().replace(',','.'))):[];
 if(loop.length&&(!Number.isFinite(p.loopSpeed)||p.loopSpeed<=0||p.loopSpeed>2.5||loop.some((v,i)=>!Number.isFinite(v)||v<0||v>100||(i&&v<loop[i-1]))))return missing('Controleer de gemeten lusdekking per aantal (0–100%, oplopend) en de representatieve snelheid langs het gips (tot 2,5 m/s).');
 const phases=FAN_ANCHORS.filter(row=>row[0]<=.5);
 const zones=geometry.map((room,i)=>{
  const areaShare=room.area/area,water=room.area*waterPerM2;
  const cap=Math.min(capacity*areaShare,Math.max(0,path));
  const dryerQ=p.dryerFlows?.[i]??0;
  const makeState=({n,q=n*flow,frac})=>{
   const atDoor=p.doorFan===true&&n>0,wallFans=n-Number(atDoor&&!p.sharedDoor);
   const diverted=atDoor?(p.sharedDoor?p.doorExtra:flow):0;
   let wallQ=Math.max(0,q-diverted);
   if(p.fixedWork&&wallFans>1)wallQ=Math.min(p.flows?.length?Math.max(...p.flows):flow,wallQ);
   const covered=p.fixedWork&&rooms===1&&wallFans>0&&loop.length?loop[Math.min(wallFans,loop.length)-1]/100:0;
   const strip=fanStrip(wallQ*eta/100+dryerQ*(p.dryerEta??0)/100,room.area,100,length,depth,100);
   const transport=atDoor?zoneTransfer(p.exchange+p.doorExtra,airTemp,rh,p.sinkTemp,p.sinkRh):path;
   const background=fanStrip(dryerQ*(p.dryerEta??0)/100,room.area,100,length,depth,100).speed;
   return {n,q,frac,v:covered>0?p.loopSpeed:strip.speed,covered,background,measured:p.fixedWork&&rooms===1&&wallFans>0&&loop.length>0,limit:Math.min(capacity*areaShare,Math.max(0,transport))};
  };
  const states=(p.placementStates?.[i]??contactStates(fans,rooms,layout,i,p.flows)).map(makeState);
  const timeFor=options=>{
   if(rateFactor<=0||options.every(x=>x.limit<=0))return Infinity;
   if(options.some(x=>x.frac>0&&(x.v>2.5+1e-10||x.background>2.5+1e-10)))return null;
   let days=0;
   for(let j=1;j<phases.length;j++){
    const stageWater=water*(phases[j][0]-phases[j-1][0]);
    const removal=labSum(options,state=>{
     const rateAt=v=>stageWater*rateFactor/(ref*(labTime(phases[j],Math.min(2.5,v))-labTime(phases[j-1],Math.min(2.5,v)))/1.09);
     const release=state.measured?state.covered*rateAt(state.v)+(1-state.covered)*rateAt(state.background):rateAt(state.v);
     return state.frac*Math.min(state.limit,release);
    });
    days+=stageWater/removal;
   }
   return days;
  };
  return {...room,water,cap,states,fans:labSum(states,x=>x.frac*x.n),duty:labSum(states,x=>x.n>0?x.frac:0),
   turns:labSum(states,x=>x.frac*x.q)/room.volume,velocity:Math.max(...states.map(x=>x.v)),
   geomCover:labSum(states,x=>x.frac*(x.measured?x.covered*Math.min(1,x.v/threshold)+(1-x.covered)*Math.min(1,x.background/threshold):Math.min(1,x.v/threshold))),
   base:timeFor([makeState({n:0,frac:1})]),days:timeFor(states)};
 });
 const outOfRange=zones.some(z=>z.days===null||z.base===null);
 const base=zones.some(z=>z.base===null)?null:Math.max(...zones.map(z=>z.base));
 const days=outOfRange?null:Math.max(...zones.map(z=>z.days));
 const reason=outOfRange?'Een berekende luchtsnelheid ligt boven de uitgewerkte 2,5 m/s.':rateFactor===0?'Het vochtige oppervlak bereikt bij dit klimaat het dauwpunt of ligt eronder.':remote&&path<=0&&!Number.isFinite(days)?'Het opgegeven vochtpad voert in dit klimaat geen vocht uit de natte kamer af.':capacity<=0?'De beschikbare ontvochtiging is nul.':'';
 return {valid:!outOfRange,reason,zones,days,base,gain:Number.isFinite(days)&&Number.isFinite(base)?100*(1-days/base):null,
  water:area*waterPerM2,nominal:fans*flow/volume,dp,rateFactor,path,
  instant:100*labSum(zones,z=>z.area*z.duty)/area,geomCover:100*labSum(zones,z=>z.area*z.geomCover)/area};
}
function roomContactGeometry(s,g){
 if(Array.isArray(g.details))return g.details.map(d=>({name:d.name,level:d.level,floor:d.floor,volume:d.floor*d.h,
  area:(s.surface==='ceiling'?0:d.net)+(s.surface==='wall'?0:d.top)})).filter(d=>d.area>0);
 const levels=g.distribution;
 if(!levels?.length||levels.some(f=>!positive(f.area)||!Number.isInteger(f.rooms)||f.rooms<1))return undefined;
 const shape=projectShape(s);
 const roomRun=(f,i)=>f.roomParts?f.roomParts[i].run:estimatedRoomRun(f.area,f.rooms,shape)/f.rooms;
 const wallWeight=labSum(levels,f=>f.roomParts?labSum(f.roomParts,r=>r.run):f.rooms*roomRun(f,0));
 const list=[];
 // Per ronde één kamer per niveau, ook wanneer het pakket minder ventilatoren dan kamers heeft.
 for(let i=0;i<Math.max(...levels.map(f=>f.rooms));i++){
  for(const f of levels){
   if(i>=f.rooms)continue;
   const roomArea=f.roomParts?f.roomParts[i].area:f.area/f.rooms;
   const wall=s.surface==='ceiling'?0:g.wall*roomRun(f,i)/wallWeight;
   const ceiling=s.surface==='wall'?0:g.ceiling*roomArea/g.area;
   list.push({name:f.name+' · kamer '+(i+1),level:f.name,floor:roomArea,area:wall+ceiling,volume:roomArea*s.height});
  }
 }
 return list;
}
function fanPlacementByLevel(levels,rooms,n,flow,layout,background=null,minimums=[],targets=[]){
 // Reserve one fan per project level before assigning extras to wet rooms.
 const groups=levels.map(l=>({name:l.name,indices:[],area:0,count:0}));
 for(const [i,room] of rooms.entries()){
  const group=groups.find(g=>g.name===room.level);
  if(!group)return null;
  group.indices.push(i);
  group.area+=room.area;
 }
 for(const group of groups)group.indices.sort((a,b)=>(background?background[a]/rooms[a].area-background[b]/rooms[b].area:0)||rooms[b].area-rooms[a].area||a-b);
 const byArea=groups.slice().sort((a,b)=>b.area-a.area);
 if(layout==='together'){
  if(byArea[0])byArea[0].count=n;
 }else{
  for(const [i,group] of byArea.entries())group.count=Number(i<n);
  let available=Math.max(0,n-groups.length);
  for(const [i,group] of groups.entries()){
   const add=Math.min(available,Math.max(0,(minimums[i]??1)-group.count));
   group.count+=add;available-=add;
  }
  for(let left=available;left>0;left--){
   const open=byArea.filter(g=>g.count<g.indices.length);
   const under=groups.filter((g,i)=>g.count<targets[i]&&g.indices.length);
   const candidates=under.length?under:open.length?open:byArea.filter(g=>g.indices.length);
   const next=candidates.reduce((a,b)=>!a||b.area/(1+b.count)>a.area/(1+a.count)?b:a,null);
   if(!next)break;
   next.count++;
  }
 }
 const states=Array(rooms.length);
 for(const group of groups){
  group.indices.forEach((index,position)=>{
   states[index]=contactStates(group.count,group.indices.length,layout,position).map(x=>({...x,q:x.n*flow}));
  });
 }
 return {states,groups};
}
function dryerPlacement(s,g,pkg,rooms,remote){
 const owned=new Map((pkg.levelPlan??[]).flatMap(f=>f.units.map(u=>[u.id,f.name])));
 const units=pkg.items.filter(x=>x.d.kind==='droger').flatMap(({d,n})=>Array.from({length:n},(_,i)=>({id:d.id+'-'+i,name:d.name+' #'+(i+1),q:d.airflow??null,minimum:dryerMinimumArea(d),capacity:fixedCapacity(d)??d.nom??0})));
 const flow=rooms.map(()=>0),loads=rooms.map(()=>0);
 const seats=owned.size?null:floorDryerSeats(s,g,units,rooms);
 const key=JSON.stringify([measurementZone(s),rooms.map(r=>[r.name,r.level,r.area]),units.map(d=>d.id)]);
 const overrides=s.dryerRoomChoices?.key===key?s.dryerRoomChoices.map:{};
 const placement=units.map((unit,i)=>{
  const floor=owned.get(unit.id)??seats?.[i]?.level;
  const eligible=r=>r&&(!floor||r.level===floor)&&(r.floor==null||r.floor>unit.minimum);
  let fallback=seats?.[i]?.index??-1;
  if(!eligible(rooms[fallback])){
   fallback=-1;
   for(let j=0;j<rooms.length;j++)if(eligible(rooms[j])&&(fallback<0||rooms[j].area/(1+loads[j])>rooms[fallback].area/(1+loads[fallback])))fallback=j;
  }
  const pos=overrides?.[unit.id];
  const index=remote||pos===-1?-1:Number.isInteger(pos)&&eligible(rooms[pos])?pos:fallback;
  if(index>=0){loads[index]++;if(positive(unit.q))flow[index]+=unit.q;}
  return {...unit,index,fallback,floor:floor??rooms[index]?.level??null};
 });
 return {flow,units:placement,key,missing:placement.some(u=>u.index>=0&&!positive(u.q))};
}
function earlyGypsumInputs(s,g,ls,pkg){
 const layer=ls.find(x=>x.side==='wall');
 if(!layer||s.plaster!=='gips')return {why:'Voor cementchape ontbreekt een getoetste relatie tussen ventilatorstand en droogtijd.'};
 const roomsData=roomContactGeometry(s,g);
 if(!roomsData?.length||roomsData.length>300)return {why:'Voor deze indeling ontbreekt een kamerberekening.'};
 const p={...ROOM_CONTACT_INITIAL,...s.roomContact};
 const first=pkg.phases[0],airTemp=first.temp,rh=first.rh;
 const surfaceGiven=s.fanWallMode==='entered';
 const surfaceTemp=surfaceGiven?s.fanWallTemp:airTemp;
 if(surfaceGiven&&!Number.isFinite(surfaceTemp))return {why:'Vul de temperatuur van het natte gips in om de fasewinst te berekenen.'};
 const remote=p.route==='remote',inletT=remote?p.sinkTemp:airTemp,inletRh=remote?p.sinkRh:rh;
 const dryers=dryerPlacement(s,g,pkg,roomsData,remote);
 const dryerEta=s.fanDryerEta??p.eta;
 const doorFan=remote&&['door','shared'].includes(s.fanAtDoor);
 const gross=Math.min(first.effectiveCapacity??Infinity,labSum(pkg.items.filter(e=>e.d.kind==='droger'),e=>e.n*phaseCapacity(e.d,inletT,inletRh,first.climateRated,first.yieldPct,first.capacityMode)));
 const floorLoad=labSum(first.rates.filter(x=>x.side==='floor'),x=>x.litres);
 const capacityNet=Math.max(0,gross+first.ventNet-first.heaterWater-first.extraWater-floorLoad-p.otherLoad);
 return {dryers,p:{...p,dryerFlows:dryers.flow,dryerEta,doorFan,sharedDoor:remote&&s.fanAtDoor==='shared',doorExtra:s.fanExtraExchange,area:g.plaster,volume:labSum(roomsData,r=>r.volume),rooms:roomsData.length,roomsData,airTemp,surfaceTemp,rh,fixedWork:true,loopReach:null,loopSpeed:null,layout:'spread',
  waterPerM2:layer.water/g.plaster,ref:p.ref*layer.thick**driver(s,'gipsExponent'),capacity:capacityNet,exchange:remote?p.exchange:undefined},
  duration:pkg.phases.length>1?first.duration:Infinity, floorLoad};
}
function compareFanCount(s,g,ls,pkg,fan,n,net=netFor(s),balanceMemo=null){
 const fixed=pkg.items.filter(e=>e.d.kind!=='ventilator');
 if(!Number.isInteger(n)||n<0||n>fan.stock)return {why:'Onvoldoende voorraad'};
 const items=n?[...fixed,{d:fan,n}]:fixed;
 if(!net||!fits(items,net))return {why:net?.electricSearch?.last==='unknown'?ELECTRIC_REVIEW:'Stroomkring te klein'};
 if(n<fixedFanMinimum(s,g)&&!(n===0&&directDryerRoom(s,g)&&hasLocalDryer(s,fixed)))return {why:n===0?'Vergelijkingsbasis':'Onder de vereiste vaste bezetting'};
 const plan=evaluatePlan(s,g,ls,items,net,balanceMemo);
 if(!plan)return {why:'Werfvoorwaarden'};
 if(s.fanSizing==='full'&&plan.coverage<1-1e-8)return {why:'Onder vereiste dekking'};
 return {plan};
}
function fanClimateInputs(s,g,ls,pkg,fan){
 const inputs=earlyGypsumInputs(s,g,ls,pkg);
 inputs.minimums=g.distribution.map(level=>floorFanMinimum(s,level.name)??1);
 inputs.targets=fanPerLevel(s,g,fan.flow);
 const loopKey=JSON.stringify([measurementZone(s),g.plaster,fan.id,fan.flow,inputs.p?.route,s.fanAtDoor??'wall',inputs.dryers?.units.map(d=>[d.id,d.index,d.q])]);
 if(s.loopSurvey?.key===loopKey&&inputs.p){
  inputs.p.loopReach=s.loopSurvey.reach;inputs.p.loopSpeed=s.loopSurvey.speed;
 }
 inputs.loopKey=loopKey;
 return inputs;
}

function fixedFanContact(inputs,g,fan,n){
  const placement=inputs.p?fanPlacementByLevel(g.distribution,inputs.p.roomsData,n,fan.flow,inputs.p.layout,inputs.p.dryerFlows,inputs.minimums,inputs.targets):null;
  const c=placement?zoneContactCalc({...inputs.p,climateModel:'device',flow:fan.flow,fans:n,placementStates:placement.states}):null;
  const phaseChanges=Number.isFinite(c?.days)&&(c.days>inputs.duration+1e-8||(Number.isFinite(c.base)&&c.base>inputs.duration+1e-8));
  if(inputs.dryers?.missing&&c){c.days=null;c.base=null;c.gain=null;c.reason='Vul het luchtdebiet van de lokaal geplaatste bouwdroger in op zijn toestelfiche.';}
  const validTime=Number.isFinite(c?.days)&&!phaseChanges;
  const blocked=c?.days===Infinity||c?.reason?.includes('vriespunt')||Boolean(inputs.p?.doorFan&&n>0&&!Number.isFinite(inputs.p.doorExtra));
  return {c,validTime,phaseChanges,placement,blocked};
}

function projectFanCases(s,g,ls,pkg,fan,net=netFor(s),balanceMemo=null){
 s=planningCase(s);
 const risk=s.climateRisk==='range',goal=fanCount(s,g);
 const climates=risk?[s,adverseClimate(s)]:[s];
 const contexts=climates.map((climate,i)=>{
  const extra=i?(s.riskWater??0):0;
  const raw=risk?evaluate(climate,g,ls,pkg.items,net,extra,1,balanceMemo):pkg;
  return {climate,extra,raw,inputs:fanClimateInputs(climate,g,ls,raw,fan)};
 });
 const display=risk&&pkg.riskGoverns?1:0,inputs=contexts[display].inputs;
 const coverageCount=fanPerLevel(s,g,fan.flow).reduce((a,b)=>a+b,0);
 const roomLimit=inputs.p?.rooms??g.rooms;
 // Compare through one per wet room, the internal sizing target and the currently used count.
 const measuredCount=inputs.p?.rooms===1?String(inputs.p.loopReach??'').split(';').length:0;
 const max=Math.min(fan.stock,Math.max(roomLimit,coverageCount,pkg.nF,measuredCount,inputs.p?.rooms===1?2:0));
 const rows=[];
 for(let n=0;n<=max;n++){
  const choice=compareFanCount(s,g,ls,pkg,fan,n,net,balanceMemo);
  if(balanceMemo&&!choice.plan)continue;
  const contacts=contexts.map(ctx=>{
   const contact=fixedFanContact(ctx.inputs,g,fan,n);
   const completion=Object.fromEntries(ctx.raw.byLayer).wall;
   if(ctx.inputs.p?.route==='remote'&&contact.validTime&&contact.c.days>completion+1e-8){
    contact.blocked=true;
    contact.c.reason='De geraamde overdracht naar de gang duurt voor de eerste helft al langer dan de volledige gipsraming. Controleer het debiet en de retourweg.';
   }
   return contact;
  });
  rows.push({n,...choice,...contacts[display],blocked:contacts.some(x=>x.blocked),contacts});
 }
 const feasible=rows.filter(x=>x.plan&&!x.blocked);
 const baseline=feasible[0];
 const timed=feasible.filter(x=>x.validTime);
 const best=timed.reduce((a,b)=>!a||a.c.days>b.c.days+1e-8?b:a,null);
 const comparable=feasible.length>0&&feasible.every(x=>x.validTime);
 let lastQualifying=null;const selectable=[];
 for(const row of feasible){
  let comparableFinish=true;
  const cases=contexts.map(({climate,extra,raw},i)=>{
   const reference=baseline.contacts[i],trial=row.contacts[i];
   const rawPlan=contexts.length===1?row.plan:evaluate(climate,g,ls,row.plan.items,net,extra,1,balanceMemo);
   if(!reference.validTime||!trial.validTime){comparableFinish=false;return rawPlan;}
   const times=Object.fromEntries(raw.byLayer);
   const earlyDaysSaved=reference.c.days-trial.c.days;
   // No reduction in project duration when screed governs, nor for a local
   // estimate which already exceeds the entire baseline gypsum trajectory.
   if(earlyDaysSaved<=1e-8||times.floor>=times.wall||reference.c.days>times.wall+1e-8)return rawPlan;
   let low=1,high=reference.c.days/trial.c.days,bestPlan=rawPlan;
   // Solve the material and extraction balance again. Limit any credited
   // reduction to the independently modelled local early-stage difference.
   const run=factor=>evaluate(climate,g,ls,row.plan.items,net,extra,factor,balanceMemo);
   const accept=plan=>plan&&plan.exact<=rawPlan.exact+1e-8&&rawPlan.exact-plan.exact<=earlyDaysSaved+1e-8;
   const candidate=run(high);
   if(accept(candidate))return candidate;
   for(let j=0;j<14;j++){
    const mid=(low+high)/2,plan=run(mid);
    if(accept(plan)){low=mid;bestPlan=plan;}else high=mid;
   }
   return bestPlan;
  });
  const adverseLeads=risk&&cases[1].exact>=cases[0].exact;
  row.plan=risk?{...(adverseLeads?cases[1]:cases[0]),baseDays:cases[0].days,riskDays:cases[1].days,usedElectricHeat:cases.some(c=>c.usedElectricHeat),riskGoverns:adverseLeads}:cases[0];
  row.endDays=row.plan.days;
  if(comparableFinish)row.endHours=24*(baseline.plan.exact-row.plan.exact);
  row.economy=commercialValues(s,row.plan);
  row.technicalEligible=row===baseline||(comparableFinish&&Number.isFinite(baseline.endHours)&&row.endDays<baseline.endDays&&row.endHours-baseline.endHours+1e-8>=(s.minFanHours??24));
  if(!row.economy.eligible)continue;
  if(row!==baseline){
   const previous=lastQualifying??baseline;
   if(!comparableFinish||!Number.isFinite(previous.endHours)||row.endDays>=previous.endDays||
     row.endHours-previous.endHours+1e-8<(s.minFanHours??24))continue;
   const worthwhile=other=>s.dayValue==null||other.economy?.total==null||row.plan.rent<=other.plan.rent+.005||row.economy.total-other.economy.total<=
     (other.endDays-row.endDays)*(s.dayValue??0)+.005;
   if(!worthwhile(previous)||!worthwhile(baseline))continue;
  }
  row.packageEligible=true;
  lastQualifying=row;
  const key={...row.economy,rent:row.plan.rent,days:row.plan.days};
  selectable.push({key,row,count:heaterCount(row.plan.items)});
 }
 const packagePick=selectCustomerPackage(s,selectable)?.best.row??null;
 return {rows,inputs,goal,coverageCount,best:comparable?best:null,packagePick,allBlocked:rows.some(x=>x.plan)&&!baseline,first:baseline,max};
}
export { AREA41, BW46, CASE, CASES41, COMPARISON_ELECTRIC_BUDGET, DEFAULTS42, DEFAULT_CAPACITY_MODE, DEFAULT_ELECTRIC_BUDGET, DEFAULT_KINDS, DEFAULT_TIERS, DRIVERS, DRYER_REVIEW, ELECTRIC_PARTIAL, ELECTRIC_REVIEW, EQUIP41, FACTORS, FAN_ANCHORS, FAN_READINGS, FINISH46, FIXED_TTK, FLEET, HEATED_REVIEW, HEAT_ENERGY, HEAT_VOLUME, HEAT_WEEK_FACTORS, HOMES44, INTEGER42, JOBS43, LIGHT_RULES, LIMITS41, MATERIALS, MAX41, MAX_OFFER_DAYS, MODELS43, OPEN42, ORDER41, POWER_RESERVE, PRESETS, ROOM_CONTACT_INITIAL, RUN_REFERENCE, SEASONS, SETTINGS41, SIZING42, SOURCES, STANDARD_FLOOR_LIMIT, SURFACE_PROFILES, TARGET_DAYS, TTK_MIN_AREA, TTK_REVISIONS, TTK_SAFETY_URL, TTV_REVISIONS, TYPES41, UNFINISHED, USAGE_PROFILES, VENT42, VERVANG451, WEEK_DAYS, accessCharge, active42, activeProfile, adverseClimate, advised50, allocateDryers, alternatives451, before51, bookedDays, bookingIssue, byRentAndTime, calendarDays48, capIssue50, capacity, capacityBasis, ceilingArea, cents50, chooseFixedPackage, clamp, climateCapacity, climateCapacityBasis, climatePlan462, climateRiskIssue, cmKey46, code44, coldBound, combustion, commercialMax, commercialValues, compareCapacityPlans, compareFanCount, compareSupplyJobs, contactStates, cost50, default42, design41, deviceIssue, directDryerRoom, distribute50, distributeDryers, driver, dryerAreaLimit, dryerFloorIssue, dryerMinimumArea, dryerPlacement, dryerYield, drying, dryingGroup, dwelling43, earlierPackage, earlyGypsumInputs, electricHeater, electricHeaterLimit, electricHoursLimit, electricReport, electricalKey, energyOf, estimateRooms45, estimatedRoomRun, evaluate, evaluatePlan, example41, exampleFloor41, fanBase42, fanClimateInputs, fanContext, fanCount, fanCoverage, fanFit41, fanLevelTargets, fanOutlet, fanOutletIssue, fanPerLevel, fanPlacementByLevel, fanRoomFactor, fanSettings, fanStrip, fitHeat451, fits, fixedCapacity, fixedEquipmentPlan, fixedFanContact, fixedFanMinimum, fixedFloors41, fixedModels, fleetReferenceFlow, floorAtStart, floorCapacity, floorDryerSeats, floorFanMinimum, floorOptions50, floorPrefs451, floorRoomRuns, floorTask41, fmt, freeHeat451, garage42, geometry, groupAreas, groupDryers, groupedAir, hasLocalDryer, heatAreaIssue, heatFit, heatHours, heatLossIssue, heatLossSummary, heatLossWPerK, heatScenarioRows, heatVolumeEstimate, heatVolumeFactor, heatVolumeProfile, heatZoneKey, heaterComparison, heaterCount, heaterGuideline, heaterIssue451, heatingPhase, humidIndex, ibfRecipe, idleRentalHeat, inletCeiling, input42, inputIssue, interp, invoice48, isHeater33, key42, labSum, labTime, layerKey451, layerRecipe, layers, layoutTasks41, levelDemands, levelRole45, lightOpening, lightRoomAreas, listedOpenings, loadRank43, localModel43, lockedEconomics, matchesHeatComparison, materialRate, maximumFanSetting, maximumRoom, maximumYield, measuredAir, measurementZone, modelTypes43, moistureRatio, money, need42, needsRentalHeat, netFor, nominal42, offerFloorLimit, offerLimit, oldCalculation46, onLift45, openModel41, openRank42, openSeat45, operatingFan, options41, order50, outdoorClimate, outdoorIssue, over41, ownHeatOption, ownHeating51, packageGeometry, packagePolicy, packagePremium, packageRent, packageScore, peakReserved, permitted451, phaseBasis, phaseCapacity, placeElectric, placementConflict, planMode, planned51, plannedHeatHours, planningCase, plasterShare42, pointsFor, positions43, positive, powerSurvey, preferFloorLarge, preferenceIssue43, preferenceKey43, preferences451, preferred45, preferredDesign451, profileKey, projectFanCases, projectOpenings, projectShape, proposalFleet47, quoteValid, rankPlan48, rawDesign451, readableGrid, realDryers, record, recordList, recordSelection, ref50, reference44, referenceAmps, referenceFlow, rentalHeatIssue, rentalUnit, replacePlan50, replacementCandidates, replacementSearch, reserveDays, reservedDays48, reviseKit50, rhBounds, roomBounds, roomContactGeometry, roomGeometry, roomModels43, rowsAt, rulesIssue41, runningAmps, safeDryerSeat, scope42, searchElectric, searchMixedOutlets, selectCustomerPackage, selectLayout45, selectSupplyPlans, separateDryZones, settingsIssue451, setup41, setup42, sheetOutcome, siteSupply, solve, solveBase50, sortRooms451, startReadingKey, startTemperature, status46, stockCheck47, stockCompare, stockCount, stockDay, stockEnd, stockFits, stockRank, stockSchedule, supplyBlock45, supplyDesign451, supplyEntries, supplyPlanned, supplyQuantity, syncDefault42, target, targetLimit, tariffIssue, tempBounds, tempIndex, tierDiscount, ttkModel, ttkReference, ttkRevision, usefulPackages, utilizationRule, validGrid, validPoints, validStartCurve, vapourPressure, variant45, wallDeduction, wallTemperatureIssue, wallUnits42, weekPrice, weight41, weightedRent, wetSurfaceAreas, zoneContactCalc, zoneSurface, zoneTransfer };
