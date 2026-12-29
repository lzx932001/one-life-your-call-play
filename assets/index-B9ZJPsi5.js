(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var R={taster:{id:`taster`,name:`Taster`,rounds:20,days:3,mediumTurn:6,bigTurn:13,play:`15–20 min`,wealth:1},standard:{id:`standard`,name:`Standard`,rounds:50,days:7,mediumTurn:13,bigTurn:31,play:`35–50 min`,wealth:4},long:{id:`long`,name:`Long`,rounds:100,days:14,mediumTurn:26,bigTurn:61,play:`70–100 min`,wealth:12}},z={my:{id:`my`,name:`Malaysia`,city:`Kuala Lumpur`,currency:`RM`,code:`MYR`,retirementMonthly:450},sg:{id:`sg`,name:`Singapore`,city:`Singapore`,currency:`S$`,code:`SGD`,retirementMonthly:900},us:{id:`us`,name:`America`,city:`New York City`,currency:`US$`,code:`USD`,retirementMonthly:400},cn:{id:`cn`,name:`China`,city:`Shanghai`,currency:`¥`,code:`CNY`,retirementMonthly:1400}},$={cafe:{id:`cafe`,name:`Café or retail worker`,pay:{my:2300,sg:2500,us:3200,cn:5500},education:`any`,remote:!1},admin:{id:`admin`,name:`Admin assistant`,pay:{my:3200,sg:3200,us:4400,cn:8e3},education:`general`,remote:!1},remote:{id:`remote`,name:`Remote support agent`,pay:{my:3e3,sg:3e3,us:4e3,cn:7e3},education:`general`,remote:!0},nurse:{id:`nurse`,name:`Nurse`,pay:{my:3400,sg:3800,us:5500,cn:8500},education:`care`,remote:!1},teacher:{id:`teacher`,name:`Teacher`,pay:{my:3500,sg:4e3,us:4600,cn:9e3},education:`care`,remote:!1},developer:{id:`developer`,name:`Junior software developer`,pay:{my:5e3,sg:5e3,us:6800,cn:14e3},education:`technical`,remote:!1}},r=[`cafe`,`admin`,`remote`,`nurse`,`teacher`,`developer`],i={my:{tight:2500,modest:8e3,comfortable:2e4,large:55e3},sg:{tight:3e3,modest:6e3,comfortable:15e3,large:45e3},us:{tight:5e3,modest:1e4,comfortable:25e3,large:6e4},cn:{tight:7500,modest:2e4,comfortable:6e4,large:32e4}},a={my:{home:550,mixed:800,out:1300},sg:{home:400,mixed:650,out:1e3},us:{home:500,mixed:800,out:1400},cn:{home:1300,mixed:1800,out:2800}},o={my:220,sg:180,us:300,cn:400},s={my:150,sg:120,us:130,cn:200},c={my:450,sg:500,us:700,cn:1300},l={my:1200,sg:1500,us:2500,cn:3500},u={my:350,sg:200,us:500,cn:800},d={my:800,sg:1e3,us:1500,cn:2500},f={my:1500,sg:2600,us:2400,cn:4500},p={my:2400,sg:3200,us:3500,cn:7e3},ee={my:4e5,sg:4e5,us:45e4,cn:15e5},m={my:4e4,sg:4e4,us:45e3,cn:3e5},te={my:1719,sg:1708,us:2428,cn:5389},ne={my:500,sg:500,us:800,cn:1800},re={my:350,sg:350,us:500,cn:900},ie={my:100,sg:60,us:300,cn:250},ae={my:1800,sg:2e3,us:1e4,cn:7e3},oe={my:6e3,sg:6e3,us:18e3,cn:18e3},se={my:130,sg:100,us:180,cn:0},ce={clinic:50,serious:2500,private:4500},le={my:350,sg:300,us:400,cn:800},ue={light:{my:70,sg:50,us:70,cn:150},moderate:{my:350,sg:300,us:400,cn:800},heavy:{my:1800,sg:1500,us:2e3,cn:4e3},major:{my:9e3,sg:8e3,us:1e4,cn:2e4}},h={cinebox:{name:`CineBox`,category:`video`,cost:{my:18,sg:12,us:10,cn:25},blurb:`Video streaming. Helps happiness if you spend hobby time.`},dramanow:{name:`DramaNow`,category:`video`,cost:{my:25,sg:16,us:15,cn:30},blurb:`Another video service. A second entertainment plan still helps a little.`},tunewave:{name:`TuneWave`,category:`music`,cost:{my:15,sg:10,us:11,cn:15},blurb:`Music streaming for commutes and evenings.`},playpass:{name:`PlayPass`,category:`games`,cost:{my:30,sg:15,us:15,cn:40},blurb:`A game library. Counts as entertainment.`},cloudgame:{name:`Cloud gaming`,category:`games`,cost:{my:22,sg:10,us:10,cn:25},blurb:`Stream games without buying each title.`},foodclub:{name:`Food delivery membership`,category:`food`,cost:{my:12,sg:8,us:12,cn:25},blurb:`Cuts mixed or eating-out food bills by 5%.`},gym:{name:`Gym membership`,category:`gym`,cost:{my:140,sg:80,us:100,cn:300},blurb:`Helps health only when you actually exercise.`},learnplus:{name:`Online learning`,category:`learn`,cost:{my:35,sg:20,us:20,cn:40},blurb:`Each learning hour counts as 1.5 hours toward a qualification.`},sparkplus:{name:`Premium dating app`,category:`dating`,cost:{my:25,sg:20,us:25,cn:50},blurb:`Makes meeting someone more likely. The odds stay hidden.`}},g={cinema:{name:`Cinema trip`,cost:{my:35,sg:25,us:40,cn:80},luxury:!0,entertainment:!0},game:{name:`Video game`,cost:{my:180,sg:80,us:70,cn:200},luxury:!0,entertainment:!0},dinner:{name:`Dinner date or dinner with friends`,cost:{my:150,sg:100,us:160,cn:350},luxury:!0,entertainment:!0},trip:{name:`Weekend trip`,cost:{my:900,sg:900,us:1100,cn:2200},luxury:!0,entertainment:!0},phone:{name:`New phone`,cost:{my:1500,sg:1e3,us:900,cn:3e3},luxury:!0,entertainment:!1},course:{name:`Professional course`,cost:{my:700,sg:500,us:700,cn:2e3},luxury:!1,entertainment:!1}},_={financial:{name:`Financial security`,blurb:`Grow net worth from where you started.`,sacrifice:`Entertainment, free time and sometimes relationships.`},health:{name:`Healthy life`,blurb:`Keep average health high across the run.`,sacrifice:`Money for food, gym or treatment, and time that could go to work.`},happiness:{name:`Happiness`,blurb:`Keep average happiness high across the run.`,sacrifice:`Savings, because comfort and enjoyment cost money or time.`},love:{name:`Love and family`,blurb:`Keep your strongest relationships close.`,sacrifice:`Career progress and savings from fewer overtime hours.`},career:{name:`Career success`,blurb:`Build career standing and promotions.`,sacrifice:`Health, rest and time with loved ones.`},balanced:{name:`Balanced life`,blurb:`Do reasonably well in every area, not just one.`,sacrifice:`The highest peak in any single area.`}},de={cooking:`cooking`,football:`football`,reading:`reading`,gaming:`games`,music:`music`,walking:`walking`,photography:`photography`,drawing:`drawing`},et=Object.keys(de),tt={general:`General education`,care:`Care or teaching background`,technical:`Technical background`},nt={my:{outerTransit:11,outerCar:7,centralTransit:5,centralCar:4},sg:{outerTransit:7,outerCar:5,centralTransit:4,centralCar:3},us:{outerTransit:9,outerCar:8,centralTransit:4,centralCar:4},cn:{outerTransit:11,outerCar:9,centralTransit:5,centralCar:5}},rt={my:{man:[`Aiman`,`Hafiz`,`Daniel`,`Wei Jian`,`Arjun`,`Farid`,`Irfan`,`Jason`],woman:[`Mei Ling`,`Aisyah`,`Nurul`,`Priya`,`Siti`,`Hannah`,`Li Ying`,`Farah`]},sg:{man:[`Wei Ming`,`Jun Hao`,`Ryan`,`Arun`,`Hakim`,`Marcus`,`Zhi Hao`,`Daniel`],woman:[`Xin Yi`,`Priya`,`Nur Aisyah`,`Mei Shan`,`Clara`,`Hui Min`,`Siti`,`Jia En`]},us:{man:[`Marcus`,`Daniel`,`Andre`,`Luis`,`James`,`Noah`,`Ethan`,`Malik`],woman:[`Maya`,`Sofia`,`Ava`,`Priya`,`Hannah`,`Leah`,`Camila`,`Nina`]},cn:{man:[`Wei Chen`,`Hao Yu`,`Jun Jie`,`Ming Hao`,`Lei`,`Tao`,`Peng`,`Yi Fan`],woman:[`Mei`,`Xiao Yu`,`Jia Hui`,`Lin`,`Yu Tong`,`Xin`,`Fang`,`Qing`]}},it={my:{man:[`Adam`,`Ken`,`Rizal`,`Samuel`],woman:[`Aina`,`Shu Ting`,`Divya`,`Amira`]},sg:{man:[`Darren`,`Wei Jie`,`Irfan`,`Kevin`],woman:[`Rachel`,`Hui Ling`,`Nadia`,`Pei Shan`]},us:{man:[`Chris`,`Jordan`,`Omar`,`Alex`],woman:[`Elena`,`Jordan`,`Aisha`,`Riley`]},cn:{man:[`Chen Hao`,`Bo`,`Yang`,`Kai`],woman:[`Yue`,`Lan`,`Xin Yue`,`Rou`]}},at=[`Ms Tan`,`Mr Rahman`,`Coach Ellis`,`Auntie Lin`,`Mr Cole`];function v(e,t){return Math.round(e*t/30)}function y(e){return Math.max(0,Math.min(100,Math.round(e)))}function ot(e,t){let n=new Set([e]);return t&&n.add(t),r.filter(e=>{let t=$[e];return t.education===`any`||t.education===`general`||n.has(t.education)})}function b(e,t){let n=z[e].currency;return`${t<0?`-`:``}${n}${Math.abs(Math.round(t)).toLocaleString(`en-GB`)}`}function st(e){return e>=100?`Achieved`:e>=70?`Close`:e>=40?`Making progress`:`Just getting started`}var x=class{state;constructor(e){this.state=e|0||1}next(){let e=function(e){let t=e+0x6d2b79f5|0,n=Math.imul(t^t>>>15,1|t);return n^=n+Math.imul(n^n>>>7,61|n),{state:t,value:((n^n>>>14)>>>0)/4294967296}}(this.state);return this.state=e.state,e.value}int(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=e.reduce((e,t)=>e+t.weight,0),n=this.next()*t;for(let t of e)if((n-=t.weight)<=0)return t.item;return e[e.length-1].item}};function ct(e,t,n){let r=new x(t),a=n?{...n}:function(e,t){let n=e.weighted([{item:`both`,weight:55},{item:`mum`,weight:20},{item:`dad`,weight:15},{item:`none`,weight:10}]),r=e.chance(.6),a=n!==`none`,o=e.next(),s=`none`;a&&o<.55&&(s=`provided`),!a&&o<.3&&(s=`gifted`);let c=s===`none`||e.chance(.6)?`outer`:`central`,l=e.weighted([{item:`tight`,weight:25},{item:`modest`,weight:45},{item:`comfortable`,weight:23},{item:`large`,weight:7}]),u=e.weighted([{item:`general`,weight:60},{item:`care`,weight:20},{item:`technical`,weight:20}]);return{seed:e.state,name:e.pick(rt[t.country][t.gender]),hobby:e.pick(et),parents:n,sibling:r,home:s,area:c,savingsBand:l,startingCash:i[t.country][l],education:u,health:e.int(70,85),mentorName:n===`none`?e.pick(at):null}}(r,e);n&&(r.state=n.seed);let o=60;a.parents===`both`&&(o+=5),a.parents===`none`&&(o-=5);let s=a.parents===`none`?55:45,c=function(e,t){return e.home===`provided`||e.home===`gifted`?{kind:e.home,area:e.area,monthly:u[t],deposit:0,mortgageBalance:0,monthlyMortgage:0,ownedShare:+(e.home===`gifted`)}:{kind:`none`,area:`outer`,monthly:0,deposit:0,mortgageBalance:0,monthlyMortgage:0,ownedShare:0}}(a,e.country),l={version:1,setup:e,background:a,name:a.name,age:25,turn:1,day:0,ended:!1,cash:a.startingCash,savings:{emergency:0,car:0,house:0},debt:0,retirement:e.country===`sg`?1e4:0,health:a.health,happiness:o,stress:20,career:20,family:a.parents===`none`?0:60,friends:s,partner:null,child:null,pet:null,job:null,housing:c,vehicle:{kind:`none`,value:0,loanBalance:0,monthlyLoan:0,broken:!1,used:!1},food:`home`,subs:[],insurance:!1,routine:{sleep:8,work:0,food:`home`,family:4,partner:0,friends:3,exercise:3,hobby:4,learning:2,side:0,rest:0},lastRoutine:null,learningHours:0,qualification:null,listings:[],applications:[],pendingOffers:[],firstOffersTaken:!1,flags:{lostHoursNext:0,payFactorNext:1,unpaidLeaveTurns:0,forcedReducedTurns:0,hospitalThisTurn:!1,recoveringTurns:0,loanRepayTurn:0,loanAmount:0,loanFrom:null,businessResolveTurn:0,businessKind:null,businessStake:0,datingDoubleTurns:0,parentSickTurns:0,seriousProtectTurns:0,hobbyBoostTurns:0,lastEntertainment:null,lastEntertainmentTurn:0,quietStreak:0,lastBigTurn:-99,childWaitUntil:0,childDecided:!1,trialSub:null,trialEndsTurn:0,commuteDelta:0,sickLeavePayCut:!1,burnoutBreakCut:!1,parentGiftUsed:!1,meetingGuaranteed:!1,insurance:!1,usPersonalInsurance:!1},cooldowns:{},firedOnce:[],healthSum:0,happinessSum:0,turnsLived:0,goal:e.goal,goalHistory:[{goal:e.goal,fromTurn:1,toTurn:null}],startNetWorth:0,journal:[],proud:[],regrets:[],declined:[],visitedFamilyRegularly:!1,exercisedEver:!1,activeEvent:null,birthdayPending:!1,lastSummary:null,rngState:r.state,purchasesThisTurn:[],happinessReasons:[]};l.listings=function(e,t){let n=ot(e.background.education,e.qualification),r=[],i=n.includes(`cafe`)?`cafe`:n[0];r.push({id:`offer-${i}`,jobId:i,monthlyPay:$[i].pay[e.setup.country]});let a=n.filter(e=>e!==i);for(;r.length<3&&a.length;){let n=Math.floor(t.next()*a.length),i=a.splice(n,1)[0];r.push({id:`offer-${i}`,jobId:i,monthlyPay:$[i].pay[e.setup.country]})}for(;r.length<3;)r.push({id:`offer-cafe-${r.length}`,jobId:`cafe`,monthlyPay:$.cafe.pay[e.setup.country]});return r}(l,r),l.rngState=r.state,l.startNetWorth=ut(l);let d=z[e.country].city,f=R[e.mode];return l.journal.push({turn:1,day:0,kind:`life`,text:`${l.name} begins a ${f.name.toLowerCase()} life in ${d}, aged 25.`}),l}function lt(e){return e.cash+e.savings.emergency+e.savings.car+e.savings.house}function ut(e){let t=e.housing.kind===`owned`?Math.round((e.setup.country===`cn`?15e5:e.setup.country===`us`?45e4:4e5)*e.housing.ownedShare):0;return e.cash+e.savings.emergency+e.savings.car+e.savings.house+e.housing.deposit+t+e.vehicle.value-e.debt-e.housing.mortgageBalance-e.vehicle.loanBalance}function dt(e){return e.background.parents!==`none`}function en(e){return e===`home`?24:e===`out`?19:21}function tn(e,t){let n=function(e){if(!e.job||$[e.job.id].remote||e.flags.unpaidLeaveTurns>0||e.flags.hospitalThisTurn)return 0;let t=nt[e.setup.country],n=e.housing.area,r=(e.vehicle.kind===`usedCar`||e.vehicle.kind===`newCar`)&&!e.vehicle.broken,i=0;return i=n===`outer`?r?t.outerCar:t.outerTransit:r?t.centralCar:t.centralTransit,e.vehicle.kind===`motorcycle`&&!e.vehicle.broken&&(i=n===`outer`?8:Math.max(3,i-1)),e.vehicle.kind===`ebike`&&!e.vehicle.broken&&(i=n===`outer`?9:Math.max(3,i-1)),i+=e.flags.commuteDelta,Math.max(0,Math.min(14,i))}(e);return t<=0?0:Math.round(n*t/40)}function nn(e,t){let n=t.sleep*7+en(t.food)+t.work+(e.job?0:10)+tn(e,t.work)+((e.child?10:0)+(e.pet?3:0))+e.flags.lostHoursNext;return Math.max(0,168-n)}function rn(e){return e.family+e.partner+e.friends+e.exercise+e.hobby+e.learning+e.side+e.rest}function S(e,t){let n={...t};e.job||(n.work=0),(e.flags.unpaidLeaveTurns>0||e.flags.hospitalThisTurn)&&(n.work=0),(e.flags.forcedReducedTurns>0||e.flags.recoveringTurns>0)&&n.work>30&&(n.work=30),e.partner||(n.partner=0),e.background.parents!==`none`||e.background.mentorName||(n.family=0);let r=nn(e,n),i=rn(n);if(i>r){let e=i-r,t=t=>{let r=n[t];if(typeof r!=`number`)return;let i=Math.min(r,e);n[t]=r-i,e-=i};t(`rest`),t(`hobby`),t(`learning`),t(`friends`),t(`exercise`),t(`family`),t(`partner`),t(`side`),i=rn(n)}return n.rest+=Math.max(0,r-rn(n)),n}function an(e,t){let n={...e.routine},r=nn(e,n),i=+!!e.partner,a=e.background.parents!==`none`||e.background.mentorName?1:0;return Object.assign(n,{family:0,partner:0,friends:0,exercise:0,hobby:0,learning:0,side:0,rest:0}),t===`balanced`?(n.family=a?4:0,n.partner=i?6:0,n.friends=3,n.exercise=4,n.hobby=6,n.learning=3,n.rest=4):t===`career`?(n.family=a?2:0,n.partner=i?4:0,n.friends=2,n.exercise=2,n.hobby=2,n.learning=6,n.side=r>30?5:0,n.rest=2,e.job&&e.flags.forcedReducedTurns===0&&(n.work=50)):t===`family`?(n.family=a?8:0,n.partner=i?8:0,n.friends=4,n.exercise=3,n.hobby=4,n.rest=8,e.job&&(n.work=40)):(n.family=a?3:0,n.partner=i?4:0,n.friends=2,n.exercise=2,n.hobby=2,n.learning=2,n.side=10,n.rest=3),S(e,n)}function C(e,t){return ue[t][e]}function w(e,t){let n=e.setup.country,r=t===`clinic`?ie[n]:t===`serious`?ae[n]:oe[n];return n===`us`?on(e)&&(r=ce[t]):n===`cn`&&!e.job?r=Math.round(r*1.5):(n===`my`||n===`sg`)&&e.insurance&&(r=Math.round(r/2)),r}function on(e){return e.setup.country===`us`?e.flags.usPersonalInsurance?!0:!e.job||e.job.id===`cafe`?!1:e.routine.work>=30:!1}function sn(e){if(!e.job||e.flags.unpaidLeaveTurns>0||e.flags.hospitalThisTurn)return 0;let t=e.job.monthlyPay;e.routine.work===30&&(t*=.75),e.routine.work===50&&(t*=1.3),e.routine.work===0&&(t=0),t*=e.flags.payFactorNext,e.flags.sickLeavePayCut&&(t*=.75),e.flags.burnoutBreakCut&&(t=Math.max(0,t-C(e.setup.country,`moderate`)));let n=e.routine.side===0?0:re[e.setup.country]*(e.routine.side/5);return Math.round(t+n)}function cn(e){let t=e.setup.country,n=[],r=(e,t)=>{t&&n.push({label:e,amount:t})};return r(`Housing`,function(e){let t=e.housing.kind===`owned`?e.housing.monthlyMortgage:e.housing.monthly;return e.partner?.livingTogether&&(e.housing.kind===`shared`||e.housing.kind===`flat`||e.housing.kind===`owned`)?Math.round(t*.6):t}(e)),r(`Food`,function(e){let t=a[e.setup.country][e.food];return e.subs.includes(`foodclub`)&&e.food!==`home`&&(t*=.95),Math.round(t)}(e)),r(`Utilities and phone`,o[t]),r(`Transport`,function(e){if(e.job&&$[e.job.id].remote)return 0;let t=e.vehicle;return t.kind===`motorcycle`?150:t.kind===`ebike`?60:(t.kind===`usedCar`||t.kind===`newCar`)&&!t.broken?ne[e.setup.country]+t.monthlyLoan:s[e.setup.country]}(e)),e.partner&&r(`Dating`,c[t]*(e.flags.datingDoubleTurns>0?2:1)),e.child&&r(`Childcare`,l[t]),e.pet&&r(`Pet care`,le[t]),r(`Subscriptions`,function(e){return e.subs.reduce((t,n)=>t+h[n].cost[e.setup.country],0)}(e)),r(`Insurance`,function(e){let t=e.setup.country;return t===`us`?on(e)&&e.job&&e.job.id!==`cafe`?se.us:e.flags.usPersonalInsurance?500:0:(t===`my`||t===`sg`)&&e.insurance?se[t]:0}(e)),{total:n.reduce((e,t)=>e+t.amount,0),lines:n}}function T(e,t){let n=Math.max(0,Math.round(t)),r=Math.min(e.cash,n);e.cash-=r,n-=r;for(let t of[`emergency`,`car`,`house`]){if(n<=0)break;let r=Math.min(e.savings[t],n);e.savings[t]-=r,n-=r}return n>0&&(e.debt+=n),n}function E(e,t){e.cash+=Math.round(t)}function ln(e,t,n,r){let i=Math.round(n);if(i<=0)return`Enter an amount above zero.`;if(r){if(e.cash<i)return`Not enough cash.`;e.cash-=i,e.savings[t]+=i}else{if(e.savings[t]<i)return`That pot does not hold enough.`;e.savings[t]-=i,e.cash+=i}return null}function un(e,t,n){let r=e.setup.country,i=t===`shared`?d[r]:n===`central`?p[r]:f[r];if(e.housing.kind===`owned`)return`You already own a home.`;let a=e.housing.deposit,o=i-a;return o>0&&lt(e)<o&&e.turn>1?`You need the deposit in cash or savings.`:(a&&E(e,a),T(e,i),e.housing={kind:t,area:t===`shared`?`outer`:n,monthly:i,deposit:i,mortgageBalance:0,monthlyMortgage:0,ownedShare:0},null)}function dn(e,t,n){if(e.housing.kind===`owned`)return`You already own a home.`;let r=e.setup.country,i=Math.round(ee[r]*(t?.9:1)),a=Math.round(m[r]*(t?.9:1));n&&e.partner&&e.partner.relationship>=70&&(a=Math.round(a/2));let o=0;r===`sg`&&(o=Math.min(e.retirement,Math.round(m[r]*.5),a));let s=a-o;if(lt(e)<s)return`You cannot cover the down payment yet.`;e.housing.deposit&&E(e,e.housing.deposit),T(e,s),e.retirement-=o;let c=Math.round(te[r]*(n?.5:1)*(t?.9:1));return e.housing={kind:`owned`,area:`outer`,monthly:0,deposit:0,mortgageBalance:i-Math.round(m[r]*(t?.9:1)),monthlyMortgage:c,ownedShare:n?.5:1},null}function er(e){return{my:36e3,sg:6e4,us:16e3,cn:12e4}[e]}function tr(e){return{my:3600,sg:18e3,us:1600,cn:24e3}[e]}function nr(e){if(e.vehicle.kind===`none`)return;let t=e.vehicle.value;if(e.vehicle.loanBalance>0){let n=Math.min(t,e.vehicle.loanBalance);t-=n,e.vehicle.loanBalance-=n,e.vehicle.loanBalance>0&&(e.debt+=e.vehicle.loanBalance)}E(e,t),e.vehicle={kind:`none`,value:0,loanBalance:0,monthlyLoan:0,broken:!1,used:!1}}function rr(e){return e.vehicle.broken?(T(e,C(e.setup.country,`heavy`)),e.vehicle.broken=!1,null):`Nothing to repair.`}function ir(e){switch(e){case`provided`:return`Family home`;case`gifted`:return`Gifted home`;case`shared`:return`Shared room`;case`flat`:return`Rented flat`;case`owned`:return`Owned home`;default:return`No home yet`}}function D(e){return e===`man`?`woman`:`man`}function O(e){return e===`man`?`boyfriend`:`girlfriend`}function k(e){return!!(e.partner&&e.partner.gender===D(e.setup.gender))}function A(e){return e.partner?O(e.partner.gender):`partner`}function ar(e){if(!e||typeof e!=`object`||e.version!==1||!e.setup?.gender)return null;if(`dating`in e.setup&&delete e.setup.dating,e.partner){let t=D(e.setup.gender);if(e.partner.gender!==t){e.partner.gender=t;let n=it[e.setup.country][t];n.includes(e.partner.name)||(e.partner.name=n[0])}}return e}function j(e,t){let n=C(e.setup.country,t);return`${{my:`RM`,sg:`S$`,us:`US$`,cn:`¥`}[e.setup.country]}${n.toLocaleString(`en-GB`)}`}function M(e,t,n){e[t]=y(e[t]+n)}function N(e,t){e.partner&&(e.partner.relationship=y(e.partner.relationship+t))}function P(e,t){T(e,C(e.setup.country,t))}function F(e){return!!e.job}var or=[`cinebox`,`dramanow`],sr=[{id:`delayed-commute`,tier:`small`,chance:.08,category:`work`,title:`Delayed commute`,body:()=>`The ride in is crawling. You can pay for a faster trip or wait it out.`,eligible:e=>F(e)&&!$[e.job.id].remote,choices:e=>[{id:`taxi`,label:`Pay for a taxi`,detail:`Costs ${j(e,`light`)}.`},{id:`wait`,label:`Wait it out`,detail:`Stress rises and the morning feels wasted.`}],apply:(e,t)=>t===`taxi`?(P(e,`light`),`You paid for a taxi and made it in.`):(M(e,`stress`,3),M(e,`happiness`,-2),`You waited. The delay left you tense.`)},{id:`lunch-colleagues`,tier:`small`,chance:.06,category:`work`,title:`Lunch with colleagues`,body:()=>`The team is heading out for lunch and looking at you.`,eligible:F,choices:e=>[{id:`treat`,label:`Treat the table`,detail:`${j(e,`moderate`)}. Friends and happiness rise.`},{id:`split`,label:`Split the bill`,detail:`${j(e,`light`)}. A smaller lift.`},{id:`skip`,label:`Skip and save`,detail:`Keep the money.`}],apply:(e,t)=>t===`treat`?(P(e,`moderate`),M(e,`friends`,3),M(e,`happiness`,4),`You treated the table.`):t===`split`?(P(e,`light`),M(e,`friends`,2),M(e,`happiness`,3),`You split the bill and stayed for lunch.`):`You skipped lunch and saved the money.`},{id:`friend-meet`,tier:`small`,chance:.07,category:`people`,title:`A friend wants to meet`,body:()=>`A friend messages: free later?`,eligible:()=>!0,choices:e=>[{id:`out`,label:`Go out`,detail:`${j(e,`light`)}. Friends +.`},{id:`walk`,label:`Invite them for a walk`,detail:`Free, smaller lift.`},{id:`home`,label:`Stay home`,detail:`Friends dip, stress eases a little.`}],apply:(e,t)=>t===`out`?(P(e,`light`),M(e,`friends`,4),M(e,`happiness`,3),`You went out with a friend.`):t===`walk`?(M(e,`friends`,2),M(e,`happiness`,1),`You walked and talked.`):(M(e,`friends`,-2),M(e,`stress`,-1),`You stayed home.`)},{id:`lost-wallet`,tier:`small`,chance:.05,category:`money`,title:`Lost wallet`,body:()=>`Your wallet is gone. Cards, cash, the usual scramble.`,eligible:()=>!0,choices:e=>[{id:`replace`,label:`Replace cards and contents`,detail:`${j(e,`light`)}. Happiness dips.`},{id:`search`,label:`Spend time searching`,detail:`Lose 3 free hours next turn.`}],apply:(e,t)=>t===`replace`?(P(e,`light`),M(e,`happiness`,-2),`You replaced the wallet contents.`):(e.flags.lostHoursNext+=3,M(e,`happiness`,-1),`You searched. Next turn loses 3 free hours.`)},{id:`free-trial`,tier:`small`,chance:.06,once:!0,category:`money`,title:`A free trial is ending`,body:e=>`${h[e.flags.trialSub??`cinebox`].name} wants a decision before the trial ends.`,eligible:e=>!e.firedOnce.includes(`free-trial`),choices:e=>[{id:`start`,label:`Keep ${h[e.flags.trialSub??`cinebox`].name}`,detail:`The subscription starts at the normal price.`},{id:`cancel`,label:`Cancel the trial`,detail:`Save the money.`}],apply:(e,t)=>{let n=e.flags.trialSub??`cinebox`;return e.flags.trialSub=null,t===`start`?(e.subs.includes(n)||e.subs.push(n),`You kept ${h[n].name}.`):`You cancelled the trial.`}},{id:`heavy-rain`,tier:`small`,chance:.06,category:`health`,title:`Heavy rain spoils plans`,body:()=>`The sky opens. Outdoor plans are suddenly optional.`,eligible:()=>!0,choices:e=>[{id:`cancel`,label:`Cancel outdoor exercise`,detail:`Health dips a little.`},{id:`go`,label:`Go anyway`,detail:`Health up, stress up.`},{id:`film`,label:`Watch a film at home`,detail:e.subs.some(e=>or.includes(e))?`A video plan makes this nicer.`:`A quiet night in.`}],apply:(e,t)=>t===`cancel`?(M(e,`health`,-1),`You skipped exercise because of the rain.`):t===`go`?(M(e,`health`,1),M(e,`stress`,1),`You went out in the rain.`):(M(e,`happiness`,e.subs.some(e=>or.includes(e))?2:1),`You stayed in and watched a film.`)},{id:`family-dinner`,tier:`small`,chance:.06,category:`people`,title:`Family dinner invitation`,body:()=>`Someone at home asks if you will come for dinner.`,eligible:dt,choices:e=>[{id:`food`,label:`Bring food`,detail:`${j(e,`light`)}. Family and happiness rise.`},{id:`attend`,label:`Attend`,detail:`Family rises a little.`},{id:`study`,label:`Miss it to study`,detail:`Family falls, career rises.`}],apply:(e,t)=>t===`food`?(P(e,`light`),M(e,`family`,4),M(e,`happiness`,3),`You brought food to the family dinner.`):t===`attend`?(M(e,`family`,2),`You went to the family dinner.`):(M(e,`family`,-3),M(e,`career`,1),e.regrets.push({turn:e.turn,text:`You missed a family dinner to study.`}),`You studied instead of going home for dinner.`)},{id:`manager-praise`,tier:`small`,chance:.06,category:`work`,title:`Praise from your manager`,body:()=>`Your manager notices the work and leaves the next step to you.`,eligible:F,choices:()=>[{id:`extra`,label:`Take on an extra task`,detail:`Career up, stress up.`},{id:`thanks`,label:`Thank them and keep your routine`,detail:`A smaller career lift, happier.`}],apply:(e,t)=>t===`extra`?(M(e,`career`,3),M(e,`stress`,2),`You took on extra work after the praise.`):(M(e,`career`,1),M(e,`happiness`,2),`You thanked your manager and kept your routine.`)},{id:`neighbour-move`,tier:`small`,chance:.05,category:`people`,title:`A neighbour needs help moving`,body:()=>`Boxes in the corridor. Someone asks if you have an hour.`,eligible:()=>!0,choices:()=>[{id:`help`,label:`Help`,detail:`Lose 3 free hours next turn. Friends and happiness rise.`},{id:`decline`,label:`Politely decline`,detail:`No change.`}],apply:(e,t)=>t===`help`?(e.flags.lostHoursNext+=3,M(e,`friends`,3),M(e,`happiness`,2),`You helped a neighbour move.`):`You declined the moving help.`},{id:`new-game`,tier:`small`,chance:.06,category:`life`,title:`New game release`,body:()=>`A game you have been watching is out today.`,eligible:()=>!0,choices:e=>[{id:`buy`,label:`Buy it`,detail:`${j(e,`moderate`)}. Happiness rises.`},{id:`free`,label:`Try a free game`,detail:`A small happiness lift.`},{id:`skip`,label:`Skip and save`,detail:`Keep the money.`}],apply:(e,t)=>t===`buy`?(P(e,`moderate`),M(e,`happiness`,4),`You bought the new game.`):t===`free`?(M(e,`happiness`,1),`You tried a free game instead.`):`You skipped the release and saved.`},{id:`partner-argument`,tier:`small`,chance:.06,category:`people`,title:`Small argument with your partner`,body:e=>`A small thing with your ${A(e)} turns sharp. How you handle it matters.`,eligible:k,choices:e=>[{id:`date`,label:`Plan a peace-making date`,detail:`${j(e,`light`)}.`},{id:`talk`,label:`Talk honestly`,detail:`Partner closer, stress down.`},{id:`avoid`,label:`Avoid the topic`,detail:`The distance grows.`}],apply:(e,t)=>t===`date`?(P(e,`light`),N(e,3),M(e,`happiness`,2),`You planned a date after the argument.`):t===`talk`?(N(e,2),M(e,`stress`,-1),`You talked it through.`):(N(e,-4),e.regrets.push({turn:e.turn,text:`You avoided a talk with your ${A(e)} after an argument.`}),`You avoided the topic.`)},{id:`refund`,tier:`small`,chance:.05,category:`money`,title:`Unexpected refund`,body:e=>`A refund of ${j(e,`light`)} lands without warning.`,eligible:()=>!0,choices:()=>[{id:`save`,label:`Save it`,detail:`Keep the money.`},{id:`treat`,label:`Spend it on a treat`,detail:`Happiness rises.`},{id:`charity`,label:`Give it to charity`,detail:`A quieter happiness lift.`}],apply:(e,t)=>{let n=C(e.setup.country,`light`);return t===`save`?(E(e,n),`You saved the refund.`):t===`treat`?(M(e,`happiness`,3),`You spent the refund on a treat.`):(M(e,`happiness`,2),`You gave the refund to charity.`)}},{id:`meet-someone`,tier:`small`,chance:.08,category:`people`,title:`Meet someone interesting`,body:e=>`A conversation with a ${D(e.setup.gender)===`man`?`man`:`woman`} lasts longer than you expected.`,eligible:e=>!e.partner,choices:e=>[{id:`date`,label:`Ask them on a date`,detail:`${j(e,`light`)}. A relationship can start.`},{id:`friends`,label:`Stay friends`,detail:`Friends rise.`},{id:`decline`,label:`Decline`,detail:`No change.`}],apply:(e,t,n)=>{if(t===`date`){P(e,`light`);let t=D(e.setup.gender),r=it[e.setup.country][t];return e.partner={name:n.pick(r),gender:t,relationship:55,married:!1,livingTogether:!1},e.proud.push({turn:e.turn,text:`You started seeing your ${O(t)}, ${e.partner.name}.`}),`You started a relationship with your ${O(t)}, ${e.partner.name}.`}return t===`friends`?(M(e,`friends`,3),`You stayed friends.`):`You declined.`}},{id:`sub-increase`,tier:`small`,chance:.05,category:`money`,title:`Subscription price increase`,body:e=>`${h[e.subs[0]??`cinebox`].name} is raising its price.`,eligible:e=>e.subs.length>0,choices:()=>[{id:`keep`,label:`Keep it at 20% more`,detail:`The plan stays, the bill grows.`},{id:`cancel`,label:`Cancel it`,detail:`Lose its benefit.`},{id:`switch`,label:`Switch within the same category`,detail:`Normal price on another service.`}],apply:(e,t)=>{let n=e.subs[0];if(!n)return`No subscription left to change.`;if(t===`keep`)return e.journal.push({turn:e.turn,day:e.day,kind:`money`,text:`${h[n].name} now costs 20% more.`}),e.subMarkup={...e.subMarkup??{},[n]:1.2},`You kept ${h[n].name} at the higher price.`;if(t===`cancel`)return e.subs=e.subs.filter(e=>e!==n),`You cancelled ${h[n].name}.`;let r=h[n].category,i=Object.keys(h).find(e=>h[e].category===r&&e!==n);return e.subs=e.subs.filter(e=>e!==n),i&&!e.subs.includes(i)&&e.subs.push(i),i?`You switched to ${h[i].name}.`:`You cancelled ${h[n].name}.`}}];sr.push({id:`sick`,tier:`medium`,chance:.07,category:`health`,title:`You get sick`,body:()=>`Fever, fog, and a week that suddenly feels heavier.`,eligible:()=>!0,choices:e=>[{id:`clinic`,label:`Visit a clinic and rest`,detail:`Pay the clinic fee. Next turn's pay drops by a quarter.`},{id:`leave`,label:`Take paid sick leave`,detail:`Health recovers some. Career dips.`},{id:`work`,label:`Keep working`,detail:`Health falls and stress rises.`}].map(t=>t.id===`clinic`?{...t,detail:`Clinic ${w(e,`clinic`)}. Next turn's pay drops by a quarter.`}:t),apply:(e,t)=>t===`clinic`?(T(e,w(e,`clinic`)),e.flags.sickLeavePayCut=!0,M(e,`health`,6),`You saw a clinic and rested.`):t===`leave`?(M(e,`health`,3),M(e,`career`,-1),`You took paid sick leave.`):(M(e,`health`,-7),M(e,`stress`,4),e.regrets.push({turn:e.turn,text:`You kept working through an illness.`}),`You kept working while sick.`)},{id:`car-break`,tier:`medium`,chance:.05,category:`money`,title:`Car breaks down`,body:()=>`The car will not start. Repair now, or live without it for a while.`,eligible:e=>(e.vehicle.kind===`usedCar`||e.vehicle.kind===`newCar`)&&!e.vehicle.broken,choices:e=>[{id:`repair`,label:`Repair now`,detail:`${j(e,`heavy`)}. Shortfall becomes debt.`},{id:`delay`,label:`Delay the repair`,detail:`Use transport without the car until it is fixed.`}],apply:(e,t)=>t===`repair`?(rr(e),`You repaired the car.`):(e.vehicle.broken=!0,`The car stays broken. You are back on public transport.`)},{id:`raise`,tier:`medium`,chance:.06,category:`work`,title:`Company gives a raise`,body:()=>`Your pay is going up by 8%.`,eligible:e=>F(e)&&e.career>=40,choices:e=>[{id:`celebrate`,label:`Accept and celebrate with friends`,detail:`${j(e,`light`)}. Happiness rises more.`},{id:`save`,label:`Accept and save the increase`,detail:`Happiness still rises.`}],apply:(e,t)=>(e.job&&(e.job.monthlyPay=Math.round(e.job.monthlyPay*1.08)),t===`celebrate`?(P(e,`light`),M(e,`happiness`,7),`You accepted the raise and celebrated.`):(M(e,`happiness`,5),`You accepted the raise and saved the increase.`))},{id:`rent-raise`,tier:`medium`,chance:.06,category:`money`,title:`Landlord raises rent`,body:()=>`The landlord wants more. You can accept, negotiate, or move.`,eligible:e=>e.housing.kind===`shared`||e.housing.kind===`flat`,choices:()=>[{id:`accept`,label:`Accept 15% higher rent`,detail:`Stress rises.`},{id:`negotiate`,label:`Negotiate`,detail:`It might land at 5%, or stay at 15%.`},{id:`move`,label:`Move to the cheapest shared room`,detail:`Pay a new deposit. Happiness dips.`}],apply:(e,t,n)=>{if(t===`accept`)return e.housing.monthly=Math.round(e.housing.monthly*1.15),M(e,`stress`,3),`You accepted the rent increase.`;if(t===`negotiate`){let t=n.chance(.5);return e.housing.monthly=Math.round(e.housing.monthly*(t?1.05:1.15)),t?`You negotiated the rise down.`:`Negotiation failed. Rent rose 15%.`}return un(e,`shared`,`outer`),M(e,`happiness`,-3),`You moved to a cheaper shared room.`}},{id:`wedding`,tier:`medium`,chance:.04,once:!0,category:`people`,title:`Friend's wedding`,body:()=>`An invitation arrives. Gifts and presence both say something.`,eligible:e=>!e.firedOnce.includes(`wedding`),choices:e=>[{id:`generous`,label:`Give a generous gift`,detail:j(e,`moderate`)},{id:`small`,label:`Give a small gift`,detail:j(e,`light`)},{id:`miss`,label:`Miss it`,detail:`Friends fall.`}],apply:(e,t)=>t===`generous`?(P(e,`moderate`),M(e,`friends`,6),M(e,`happiness`,5),`You gave a generous wedding gift.`):t===`small`?(P(e,`light`),M(e,`friends`,3),M(e,`happiness`,3),`You gave a small wedding gift.`):(M(e,`friends`,-5),e.regrets.push({turn:e.turn,text:`You missed a friend's wedding.`}),`You missed the wedding.`)},{id:`neglected`,tier:`medium`,chance:.05,category:`people`,title:`Partner feels neglected`,body:e=>`Your ${A(e)} says the relationship has been running on leftovers. ${(e.partner.gender===`man`?`he`:`she`)==`he`?`He wants`:`She wants`} more of your time.`,eligible:k,choices:e=>[{id:`time`,label:`Take time to reconnect`,detail:`Next turn must use standard or reduced work.`},{id:`trip`,label:`Plan a trip`,detail:j(e,`heavy`)},{id:`distant`,label:`Stay distant`,detail:`The relationship ends.`}],apply:(e,t)=>t===`time`?(e.routine.work>40&&(e.routine.work=40),e.flags.forcedReducedTurns=Math.max(e.flags.forcedReducedTurns,1),N(e,10),`You made time to reconnect.`):t===`trip`?(P(e,`heavy`),N(e,12),M(e,`happiness`,6),`You planned a trip together.`):(e.partner=null,M(e,`happiness`,-15),e.flags.seriousProtectTurns=2,e.regrets.push({turn:e.turn,text:`You let a relationship end by staying distant.`}),`The relationship ended.`)},{id:`better-job`,tier:`medium`,chance:.05,category:`work`,title:`Better job offer`,body:()=>`Another employer wants you. The pay is higher. The commute may change.`,eligible:F,choices:()=>[{id:`accept`,label:`Accept`,detail:`Pay +12%. New commute. Stress rises.`},{id:`match`,label:`Ask your company to match`,detail:`Pay +4%. Career rises.`},{id:`decline`,label:`Decline to keep stability`,detail:`Stress eases.`}],apply:(e,t,n)=>e.job?t===`accept`?(e.job.monthlyPay=Math.round(e.job.monthlyPay*1.12),e.flags.commuteDelta=n.chance(.5)?1:-1,M(e,`stress`,3),`You accepted the better offer.`):t===`match`?(e.job.monthlyPay=Math.round(e.job.monthlyPay*1.04),M(e,`career`,3),`Your company matched part of the offer.`):(M(e,`stress`,-2),e.declined.push(`better job offer`),`You declined the offer and kept stability.`):`You no longer have that job.`},{id:`pet`,tier:`medium`,chance:.04,once:!0,category:`life`,title:`Adopt a pet`,body:()=>`A shelter visit, or a quieter way to help.`,eligible:e=>!e.pet&&!e.firedOnce.includes(`pet`),choices:e=>[{id:`adopt`,label:`Adopt`,detail:`${j(e,`heavy`)} now, then monthly care and 3 hours a week.`},{id:`volunteer`,label:`Volunteer at a shelter`,detail:`Friends and happiness rise.`},{id:`decline`,label:`Decline`,detail:`No change.`}],apply:(e,t,n)=>t===`adopt`?(P(e,`heavy`),e.pet={name:n.pick([`Mochi`,`Kopi`,`Bean`,`Nori`])},e.proud.push({turn:e.turn,text:`You adopted ${e.pet.name}.`}),`You adopted ${e.pet.name}.`):t===`volunteer`?(M(e,`friends`,2),M(e,`happiness`,3),`You volunteered at a shelter.`):`You decided not to adopt.`},{id:`festive`,tier:`medium`,chance:.05,category:`people`,title:`Festive season`,body:e=>e.setup.country===`my`?`A festive stretch is here: family tables, travel, and gifts.`:e.setup.country===`cn`?`Spring Festival is close. People are travelling home.`:`The festive season is here, with invitations and costs.`,eligible:()=>!0,choices:e=>[{id:`travel`,label:`Travel and buy gifts`,detail:j(e,`moderate`)},{id:`simple`,label:`Celebrate simply`,detail:j(e,`light`)},{id:`work`,label:`Work through it`,detail:`Gain ${j(e,`moderate`)}. Relationships dip.`}],apply:(e,t)=>{let n=function(e){return dt(e)?`family`:`friends`}(e),r=+(e.job?.id===`teacher`);return t===`travel`?(P(e,`moderate`),M(e,n,6),M(e,`happiness`,6+r),`You travelled and bought gifts.`):t===`simple`?(P(e,`light`),M(e,n,3),M(e,`happiness`,3+r),`You celebrated simply.`):(E(e,C(e.setup.country,`moderate`)),M(e,n,-4),`You worked through the festive season.`)}},{id:`loan-ask`,tier:`medium`,chance:.04,category:`people`,title:`Someone asks for a loan`,body:e=>e.background.sibling?`A sibling asks to borrow money for a tight month.`:`A friend asks to borrow money for a tight month.`,eligible:()=>!0,choices:e=>[{id:`lend`,label:`Lend the full amount`,detail:`${j(e,`moderate`)}. Repaid after 5 turns.`},{id:`gift`,label:`Give half as a gift`,detail:`Smaller relationship lift.`},{id:`decline`,label:`Decline`,detail:`That relationship falls.`}],apply:(e,t)=>{let n=e.background.sibling?`family`:`friends`;if(t===`lend`){let t=C(e.setup.country,`moderate`);return T(e,t),e.flags.loanAmount=t,e.flags.loanRepayTurn=e.turn+5,e.flags.loanFrom=n,M(e,n,6),`You lent the money.`}return t===`gift`?(T(e,Math.round(C(e.setup.country,`moderate`)/2)),M(e,n,3),`You gave half as a gift.`):(M(e,n,-5),e.regrets.push({turn:e.turn,text:`You declined a loan request from someone close.`}),`You declined the loan.`)}},{id:`burnout-warning`,tier:`medium`,chance:.04,category:`health`,title:`Warning signs of burnout`,body:()=>`You have been feeling exhausted. The week is starting to blur.`,eligible:e=>e.stress>=60,choices:()=>[{id:`break`,label:`Take a short break`,detail:`Next turn's pay drops. Stress falls hard.`},{id:`rest`,label:`Skip learning and rest`,detail:`Learning hours become rest this turn.`},{id:`push`,label:`Push through`,detail:`Career up, stress up, health down.`}],apply:(e,t)=>t===`break`?(e.flags.burnoutBreakCut=!0,M(e,`stress`,-15),`You took a short break.`):t===`rest`?(e.routine.rest+=e.routine.learning,e.routine.learning=0,M(e,`stress`,-10),`You moved learning time into rest.`):(M(e,`career`,3),M(e,`stress`,8),M(e,`health`,-4),e.regrets.push({turn:e.turn,text:`You pushed through warning signs of burnout.`}),`You pushed through.`)},{id:`move-in`,tier:`medium`,chance:.05,category:`people`,title:`Move in together`,body:e=>`Your ${A(e)} asks whether you should share a home.`,eligible:e=>k(e)&&e.partner.relationship>=65&&!e.partner.livingTogether,choices:()=>[{id:`share`,label:`Share a home`,detail:`Partner covers 40% of rent or mortgage.`},{id:`keep`,label:`Keep separate homes`,detail:`Partner relationship dips.`}],apply:(e,t)=>!k(e)||!e.partner?`There is no partner to decide with.`:t===`share`?(e.partner.livingTogether=!0,N(e,8),M(e,`happiness`,5),e.proud.push({turn:e.turn,text:`You moved in with your ${O(e.partner.gender)}, ${e.partner.name}.`}),`You moved in together.`):(N(e,-2),`You kept separate homes.`)},{id:`appliance`,tier:`medium`,chance:.04,category:`money`,title:`Home appliance breaks`,body:()=>`Something essential at home has stopped working.`,eligible:()=>!0,choices:e=>[{id:`new`,label:`Buy a new one`,detail:j(e,`moderate`)},{id:`repair`,label:`Repair cheaply`,detail:j(e,`light`)},{id:`without`,label:`Live without it`,detail:`Happiness down, stress up.`}],apply:(e,t)=>t===`new`?(P(e,`moderate`),M(e,`happiness`,1),`You bought a new appliance.`):t===`repair`?(P(e,`light`),`You repaired the appliance cheaply.`):(M(e,`happiness`,-4),M(e,`stress`,2),`You lived without the appliance.`)},{id:`parent-hospital`,tier:`big`,chance:.04,once:!0,category:`people`,title:`Parent needs a long hospital stay`,body:()=>`A parent needs hospital care and a long recovery. There is no easy option.`,eligible:e=>dt(e)&&!e.firedOnce.includes(`parent-hospital`)&&e.flags.seriousProtectTurns<=0,choices:e=>[{id:`private`,label:`Pay for private care`,detail:`Private care ${w(e,`private`)}.`},{id:`leave`,label:`Take unpaid leave for 2 turns`,detail:`No salary for those turns.`},{id:`help`,label:e.background.sibling?`Ask your sibling to help`:`Ask a close friend to help`,detail:j(e,`heavy`)}],apply:(e,t)=>(e.flags.seriousProtectTurns=2,t===`private`?(T(e,w(e,`private`)),M(e,`family`,15),M(e,`happiness`,-4),e.flags.parentSickTurns=2,e.proud.push({turn:e.turn,text:`You paid for a parent's private care.`}),`You paid for private care.`):t===`leave`?(e.flags.unpaidLeaveTurns=2,M(e,`family`,12),M(e,`health`,-2),e.flags.parentSickTurns=4,e.proud.push({turn:e.turn,text:`You took unpaid leave to care for a parent.`}),`You took unpaid leave to care for your parent.`):(P(e,`heavy`),M(e,`family`,6),e.background.sibling||M(e,`friends`,-5),e.flags.parentSickTurns=4,e.background.sibling?`Your sibling helped with care.`:`A close friend helped with care.`))},{id:`layoff`,tier:`big`,chance:.03,once:!0,category:`work`,title:`Layoff`,body:()=>`The company is cutting roles. Your name is on the list.`,eligible:e=>F(e)&&!e.firedOnce.includes(`layoff`)&&e.flags.seriousProtectTurns<=0,choices:()=>[{id:`severance`,label:`Accept severance and job-hunt`,detail:`Two months of pay. You become unemployed.`},{id:`lower`,label:`Ask to stay in a lower role`,detail:`Pay falls 20%. Stress rises.`}],apply:(e,t)=>(e.flags.seriousProtectTurns=2,e.job?t===`severance`?(E(e,e.job.monthlyPay*2),e.job=null,e.routine.work=0,M(e,`career`,-5),M(e,`happiness`,-10),`You accepted severance and started looking for work.`):(e.job.monthlyPay=Math.round(e.job.monthlyPay*.8),M(e,`stress`,5),`You stayed in a lower role.`):`The job is already gone.`)},{id:`promotion`,tier:`big`,chance:.04,category:`work`,title:`Promotion to manager`,body:()=>`A manager role is open. More pay, more weight.`,eligible:e=>F(e)&&e.career>=60,choices:()=>[{id:`accept`,label:`Accept`,detail:`Pay +15%. Career resets some. Stress and happiness rise.`},{id:`flex`,label:`Negotiate flexible hours`,detail:`Pay +8%. Career still resets some.`},{id:`decline`,label:`Decline`,detail:`Stress down, happiness up.`}],apply:(e,t)=>e.job?t===`accept`?(e.job.monthlyPay=Math.round(e.job.monthlyPay*1.15),e.job.promotions+=1,M(e,`career`,-20),M(e,`stress`,8),M(e,`happiness`,10),e.proud.push({turn:e.turn,text:`You accepted a promotion to manager.`}),`You accepted the promotion.`):t===`flex`?(e.job.monthlyPay=Math.round(e.job.monthlyPay*1.08),e.job.promotions+=1,M(e,`career`,-20),e.proud.push({turn:e.turn,text:`You negotiated a flexible promotion.`}),`You negotiated flexible hours with the promotion.`):(M(e,`stress`,-5),M(e,`happiness`,3),e.declined.push(`promotion`),e.regrets.push({turn:e.turn,text:`You declined a promotion.`}),`You declined the promotion.`):`You no longer have that job.`},{id:`proposal`,tier:`big`,chance:.04,category:`people`,title:`Marriage proposal`,body:e=>`The conversation with your ${A(e)} turns to marriage.`,eligible:e=>k(e)&&e.partner.relationship>=70&&!e.partner.married,choices:e=>[{id:`big`,label:`Hold a big wedding`,detail:j(e,`major`)},{id:`small`,label:`Hold a small wedding`,detail:j(e,`heavy`)},{id:`wait`,label:`Wait`,detail:`Partner relationship dips.`}],apply:(e,t)=>!k(e)||!e.partner?`There is no partner.`:t===`big`?(P(e,`major`),e.partner.married=!0,N(e,15),M(e,`happiness`,15),e.proud.push({turn:e.turn,text:`You married your ${O(e.partner.gender)}, ${e.partner.name}.`}),`You held a big wedding.`):t===`small`?(P(e,`heavy`),e.partner.married=!0,N(e,12),M(e,`happiness`,12),e.proud.push({turn:e.turn,text:`You married your ${O(e.partner.gender)}, ${e.partner.name}.`}),`You held a small wedding.`):(N(e,-5),`You asked to wait.`)},{id:`child`,tier:`big`,chance:.03,category:`people`,title:`Thinking about a child`,body:e=>`You and your ${A(e)} are talking about a child. The decision changes the weekly hours.`,eligible:e=>k(e)&&e.partner.relationship>=65&&!e.child&&!e.flags.childDecided&&e.turn>=e.flags.childWaitUntil,choices:()=>[{id:`yes`,label:`Have a child`,detail:`Childcare costs and 10 hours of weekly care begin.`},{id:`wait`,label:`Wait`,detail:`The conversation can return later.`},{id:`no`,label:`Decide not to`,detail:`Partner relationship dips. The question closes.`}],apply:(e,t,n)=>t===`yes`?(e.child={name:n.pick([`Ari`,`Noor`,`Jun`,`Sam`,`Lea`])},e.flags.childDecided=!0,N(e,12),M(e,`happiness`,15),e.proud.push({turn:e.turn,text:`You welcomed ${e.child.name}.`}),`You had a child, ${e.child.name}.`):t===`wait`?(e.flags.childWaitUntil=e.turn+8,`You decided to wait.`):(e.flags.childDecided=!0,N(e,-3),`You decided not to have a child.`)},{id:`diagnosis`,tier:`big`,chance:.03,once:!0,category:`health`,title:`Serious health diagnosis`,body:()=>`A doctor uses careful words. Treatment, recovery, or delay.`,eligible:e=>!e.firedOnce.includes(`diagnosis`)&&e.flags.seriousProtectTurns<=0,choices:e=>[{id:`now`,label:`Get serious treatment now`,detail:`Cost ${w(e,`serious`)}.`},{id:`reduce`,label:`Reduce work and recover`,detail:`Half the cost. Reduced hours for 3 turns.`},{id:`delay`,label:`Delay treatment`,detail:`Health and happiness fall hard.`}],apply:(e,t)=>(e.flags.seriousProtectTurns=2,t===`now`?(T(e,w(e,`serious`)),M(e,`health`,10),M(e,`stress`,5),`You started serious treatment.`):t===`reduce`?(T(e,Math.round(w(e,`serious`)/2)),e.flags.forcedReducedTurns=3,M(e,`health`,5),`You reduced work and started recovering.`):(M(e,`health`,-20),M(e,`happiness`,-10),e.regrets.push({turn:e.turn,text:`You delayed treatment for a serious diagnosis.`}),e.health<=0&&(e.flags.hospitalThisTurn=!0),`You delayed treatment.`))},{id:`home-deal`,tier:`big`,chance:.03,once:!0,category:`money`,title:`Opportunity to buy a discounted home`,body:()=>`A starter home is offered at 10% off, if the down payment is ready.`,eligible:e=>e.housing.kind!==`owned`&&!e.firedOnce.includes(`home-deal`),choices:()=>[{id:`buy`,label:`Buy the starter home`,detail:`Needs the down payment. Happiness rises.`},{id:`pass`,label:`Pass and keep saving`,detail:`No change.`}],apply:(e,t)=>t===`buy`?dn(e,!0,!!(k(e)&&e.partner&&e.partner.relationship>=70))||(M(e,`happiness`,12),e.proud.push({turn:e.turn,text:`You bought a starter home.`}),`You bought the starter home.`):(e.declined.push(`discounted home`),`You passed on the home and kept saving.`)},{id:`side-business`,tier:`big`,chance:.03,once:!0,category:`money`,title:`Chance to start a side business`,body:()=>`A small venture needs money now. The return is uncertain.`,eligible:e=>!e.firedOnce.includes(`side-business`),choices:e=>[{id:`big`,label:`Invest a heavy amount`,detail:`${j(e,`heavy`)}. Stress rises. Outcome later.`},{id:`small`,label:`Start small`,detail:`${j(e,`moderate`)}. A modest return later.`},{id:`pass`,label:`Pass`,detail:`No change.`}],apply:(e,t)=>{if(t===`big`){let t=C(e.setup.country,`heavy`);return T(e,t),e.flags.businessKind=`big`,e.flags.businessStake=t,e.flags.businessResolveTurn=e.turn+4,M(e,`stress`,8),`You invested in a side business.`}if(t===`small`){let t=C(e.setup.country,`moderate`);return T(e,t),e.flags.businessKind=`small`,e.flags.businessStake=t,e.flags.businessResolveTurn=e.turn+4,`You started a small side venture.`}return e.declined.push(`side business`),`You passed on the side business.`}},{id:`partner-move`,tier:`big`,chance:.03,once:!0,category:`people`,title:`Partner receives a job offer in another city`,body:e=>`Your ${A(e)} has an offer elsewhere. The life you built here is suddenly a question.`,eligible:e=>k(e)&&e.partner.relationship>=50&&!e.firedOnce.includes(`partner-move`)&&e.flags.seriousProtectTurns<=0,choices:()=>[{id:`move`,label:`Move together and quit`,detail:`You become unemployed. Partner closer.`},{id:`long`,label:`Try long distance`,detail:`Partner relationship dips. Dating costs double for a while.`},{id:`end`,label:`End the relationship`,detail:`Happiness falls hard.`}],apply:(e,t)=>!k(e)||!e.partner?`There is no partner.`:t===`move`?(e.job=null,e.routine.work=0,N(e,12),M(e,`happiness`,-5),`You moved together and left your job.`):t===`long`?(N(e,-8),e.flags.datingDoubleTurns=4,`You tried long distance.`):(e.partner=null,M(e,`happiness`,-18),e.flags.seriousProtectTurns=2,e.regrets.push({turn:e.turn,text:`You ended a relationship after a job offer in another city.`}),`The relationship ended.`)});function cr(e,t){let n=1;return t.id===`sick`&&(e.routine.sleep===6&&(n*=1.5),e.routine.exercise<=0&&(n*=1.3),e.stress>=70&&(n*=1.5)),t.id===`diagnosis`&&(e.routine.sleep===6&&(n*=1.3),e.health<40&&(n*=2)),t.id===`burnout-warning`&&e.stress>=70&&(n*=1.5),t.id===`car-break`&&e.vehicle.used&&(n*=2),t.id===`meet-someone`&&(e.routine.family+e.routine.partner+e.routine.friends>=6&&(n*=1.5),e.subs.includes(`sparkplus`)&&(n*=1.5),e.goal===`love`&&!e.partner&&(n*=1.5)),t.id===`neglected`&&k(e)&&e.partner&&(e.partner.relationship<40?n*=3:e.partner.relationship<60&&(n*=1.5)),(t.id===`raise`||t.id===`better-job`||t.id===`promotion`)&&e.career>=60&&(n*=1.5),t.id===`layoff`&&e.job&&(e.job.id===`nurse`||e.job.id===`teacher`)&&(n*=.5),n}function lr(e,t){let n=e.partner?O(e.partner.gender):O(D(e.setup.gender)),r={"partner-argument":`Small argument with your ${n}`,neglected:`Your ${n} feels neglected`,"move-in":`Move in with your ${n}`,proposal:`Marriage proposal`,child:`Thinking about a child`,"partner-move":`Your ${n} receives a job offer in another city`,"meet-someone":`Meet someone interesting`};return{id:t.id,title:r[t.id]??t.title,body:t.body(e),category:t.category,choices:t.choices(e)}}function I(e,t){let n=Math.max(1,e.turnsLived),r=e.turnsLived?e.healthSum/n:e.health,i=e.turnsLived?e.happinessSum/n:e.happiness,a=(ut(e)-e.startNetWorth)/function(e,t){return $.admin.pay[e]*R[t].wealth}(e.setup.country,e.setup.mode),o=function(e){let t=[e.friends];e.background.parents!==`none`&&t.push(e.family),e.partner&&t.push(e.partner.relationship),t.sort((e,t)=>t-e);let n=t.slice(0,2);return n.reduce((e,t)=>e+t,0)/n.length}(e),s=(e.career+30*(e.job?.promotions??0))/80,c={financial:a*100,health:r/80*100,happiness:i/75*100,love:o/80*100,career:s*100};if(t!==`balanced`)return ur(c[t]);let l=Object.values(c),u=l.reduce((e,t)=>e+t,0)/l.length,d=Math.min(...l);return ur(.5*u+.5*d)}function ur(e){return Math.max(0,Math.min(100,Math.round(e)))}function L(e,t,n){e[t]=y(e[t]+n)}function dr(e){e.routine=S(e,e.routine),e.purchasesThisTurn=[],e.happinessReasons=[]}function ei(e){let t={financial:I(e,`financial`),health:I(e,`health`),happiness:I(e,`happiness`),love:I(e,`love`),career:I(e,`career`),balanced:I(e,`balanced`)},n=e.goalHistory.map(t=>{let n=t.toTurn??e.turn,r=Math.max(1,n-t.fromTurn+1),i=I(e,t.goal);return{goal:t.goal,name:_[t.goal].name,turns:r,score:i,label:st(i)}}),r=function(e,t){return t.love>=70&&t.love>=t.career?`A life built around family`:t.career>=70&&(e.job?.promotions??0)>0?`The ambitious climber`:e.stress<40&&t.happiness>=60?`Finding my own pace`:e.health>=75&&e.routine.exercise>=3?`Learning when to slow down`:t.financial>=70?`A steadier kind of security`:`An ordinary life, chosen day by day`}(e,t),i=z[e.setup.country].city,a=e.background,o=a.parents===`both`?`both parents`:a.parents===`mum`?`your mum`:a.parents===`dad`?`your dad`:`no parents, and a close mentor instead`,s=e.job?$[e.job.id].name.toLowerCase():`between jobs`,c=k(e)&&e.partner?`${e.partner.married?`married to`:`with`} your ${O(e.partner.gender)}, ${e.partner.name}`:`single`,l=[`${e.name} started at 25 in ${i} with ${o} and ${b(e.setup.country,a.startingCash)} in hand.`,`Work settled around being ${s}. Home ended as ${ir(e.housing.kind).toLowerCase()} in the ${e.housing.area} area.`,`Relationships closed ${c}. Family stood at ${e.family}, friends at ${e.friends}.`,e.goalHistory.length>1?`The goal changed along the way, ending on ${_[e.goal].name.toLowerCase()}.`:`The chosen goal stayed ${_[e.goal].name.toLowerCase()}.`,`After ${R[e.setup.mode].rounds} turns, health was ${e.health} and happiness ${e.happiness}.`],u=[`Net worth ${b(e.setup.country,ut(e))}, cash ${b(e.setup.country,e.cash)}${e.debt?`, debt ${b(e.setup.country,e.debt)}`:``}.`,`${ir(e.housing.kind)}. Transport: ${e.vehicle.kind===`none`?`public transport`:e.vehicle.broken?`a car waiting on repair`:e.vehicle.kind===`motorcycle`?`a motorcycle`:e.vehicle.kind===`ebike`?`an e-bike`:e.vehicle.kind===`newCar`?`a new car`:`a used car`}.`,`Health ${e.health}, career ${e.career}, promotions ${e.job?.promotions??0}.`,function(e){let t=[`friends ${e.friends}`];return e.background.parents!==`none`&&t.unshift(`family ${e.family}`),k(e)&&e.partner&&t.push(`${O(e.partner.gender)} ${e.partner.name} ${e.partner.relationship}`),`Strongest ties: ${t.join(`, `)}.`}(e)],d=[];!e.visitedFamilyRegularly&&e.background.parents!==`none`&&d.push(`Family time rarely reached a regular rhythm.`),e.declined.includes(`promotion`)&&d.push(`A promotion was declined.`),e.exercisedEver||d.push(`Exercise never became part of the routine.`),k(e)||d.push(`No romantic relationship started.`),e.housing.kind!==`owned`&&d.push(`A home was never bought.`),e.declined.includes(`side business`)&&d.push(`The side business chance was passed over.`),d.length||d.push(`Few paths were left completely untouched. The trade-offs still shaped the years.`);let f=e.proud.slice(0,3).map(e=>e.text);e.debt<=0&&e.startNetWorth>=0&&f.length<3&&f.push(`You finished without consumer debt.`);let p=e.regrets.slice(0,3).map(e=>e.text);p.length||p.push(`No sharp regret was logged. The quieter costs still show in the stats.`);let ee=e.happiness<50?`If you lived these years again, what would you spend more time on?`:e.stress>=60?`Where would you have protected more rest?`:k(e)?`If you lived these years again, what would you spend more time on?`:`Which relationships deserved another evening?`;return{title:r,summary:l,goals:n,gained:u,missed:d.slice(0,5),proud:f.slice(0,3),regrets:p.slice(0,3),question:ee,million:e.cash+e.savings.emergency+e.savings.car+e.savings.house>=1e6}}var ti=`one-life-your-call-save-v1`;function e(e,t,n,r,i,a,o,s,c){let l=``;for(let u=0;u<r;u++)for(let r=0;r<n;r++)l+=`<rect x="${e+r*o}" y="${t+u*s}" width="${i}" height="${a}" rx="0.6" fill="${c}" opacity="0.78"/>`;return l}function t(e,t,n=1){return`<g transform="translate(${e} ${t}) scale(${n})">
    <path d="M0 0 C2 -18 1 -34 0 -46" fill="none" stroke="#6b4a32" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M0 -46 C-16 -40 -22 -28 -18 -22 C-8 -30 -2 -36 0 -46 Z" fill="#3f6a4d"/>
    <path d="M0 -46 C16 -42 24 -30 18 -22 C8 -30 2 -36 0 -46 Z" fill="#4d7a58"/>
    <path d="M0 -46 C-8 -58 4 -64 10 -56 C4 -52 1 -48 0 -46 Z" fill="#2f5a42"/>
    <path d="M0 -46 C8 -58 -6 -62 -12 -54 C-4 -50 0 -48 0 -46 Z" fill="#3f6a4d"/>
  </g>`}var ni={my:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Kuala Lumpur skyline">
      <defs>
        <linearGradient id="kl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f0c49a"/>
          <stop offset="0.55" stop-color="#f6d7b4"/>
          <stop offset="1" stop-color="#f7ead4"/>
        </linearGradient>
        <linearGradient id="kl-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8eaa78"/>
          <stop offset="1" stop-color="#5f7d58"/>
        </linearGradient>
      </defs>
      <rect width="640" height="280" fill="url(#kl-sky)"/>
      <circle cx="528" cy="58" r="26" fill="#f0b27a"/>
      <circle cx="528" cy="58" r="38" fill="#f0b27a" opacity="0.22"/>
      <ellipse cx="120" cy="52" rx="46" ry="12" fill="#fff6ea" opacity="0.55"/>
      <ellipse cx="168" cy="48" rx="28" ry="9" fill="#fff6ea" opacity="0.4"/>
      <path d="M0 158 C70 128 130 146 200 132 C280 116 340 146 420 128 C500 112 560 138 640 122 L640 280 L0 280 Z" fill="url(#kl-hill)"/>
      <path d="M0 186 C90 164 170 182 260 168 C360 152 450 180 640 160 L640 280 L0 280 Z" fill="#6a8a62"/>
      <rect x="78" y="168" width="92" height="52" fill="#efe0c6"/>
      <polygon points="78,168 124,146 170,168" fill="#b85c45"/>
      <rect x="90" y="180" width="14" height="18" fill="#cfe0d8"/>
      <rect x="114" y="180" width="14" height="18" fill="#f7efe2"/>
      <rect x="138" y="180" width="14" height="18" fill="#cfe0d8"/>
      <rect x="188" y="150" width="52" height="70" fill="#c9845a"/>
      ${e(196,160,3,4,8,8,14,12,`#f7efe2`)}
      <rect x="248" y="72" width="34" height="148" rx="3" fill="#e4d0b0"/>
      <rect x="304" y="72" width="34" height="148" rx="3" fill="#d7c09c"/>
      <polygon points="265,72 265,46 276,72" fill="#b08968"/>
      <polygon points="321,72 321,46 332,72" fill="#a67c5d"/>
      <rect x="262" y="118" width="42" height="8" rx="2" fill="#8a6a4a"/>
      ${e(254,84,2,8,8,8,14,14,`#f4efe4`)}
      ${e(310,84,2,8,8,8,14,14,`#f4efe4`)}
      <rect x="368" y="108" width="16" height="112" fill="#6f847a"/>
      <circle cx="376" cy="98" r="14" fill="#7d9388"/>
      <rect x="372" y="52" width="8" height="48" fill="#5a6d64"/>
      <polygon points="376,40 370,54 382,54" fill="#c46b3a"/>
      <rect x="404" y="142" width="46" height="78" fill="#8aa0a4"/>
      ${e(410,150,3,5,8,8,12,12,`#e7eef0`)}
      <rect x="462" y="128" width="38" height="92" fill="#6d8490"/>
      ${e(468,138,2,6,8,8,14,12,`#e7eef0`)}
      <rect x="512" y="156" width="70" height="64" fill="#f3e6d0"/>
      <polygon points="512,156 547,136 582,156" fill="#c46b3a"/>
      <rect x="524" y="170" width="14" height="16" fill="#cfe0d8"/>
      <rect x="548" y="170" width="14" height="16" fill="#f7efe2"/>
      ${t(42,248,1.05)}
      ${t(600,250,.95)}
      <rect x="0" y="236" width="640" height="18" fill="#cbb892"/>
      <rect x="0" y="254" width="640" height="26" fill="#b7a27e"/>
      <path d="M0 246 H640" stroke="#efe0c6" stroke-width="2" stroke-dasharray="16 12" opacity="0.7"/>
    </svg>`,sg:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Singapore skyline">
      <defs>
        <linearGradient id="sg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b9d4d0"/>
          <stop offset="1" stop-color="#eef4ea"/>
        </linearGradient>
        <linearGradient id="sg-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7eaaa6"/>
          <stop offset="1" stop-color="#5d8b88"/>
        </linearGradient>
      </defs>
      <rect width="640" height="280" fill="url(#sg-sky)"/>
      <circle cx="92" cy="54" r="20" fill="#f2d7a2"/>
      <ellipse cx="210" cy="46" rx="40" ry="10" fill="#ffffff" opacity="0.35"/>
      <rect x="0" y="176" width="640" height="104" fill="url(#sg-water)"/>
      <path d="M0 176 C110 166 230 186 360 172 C470 160 550 178 640 168 L640 188 L0 188 Z" fill="#6b9794"/>
      <rect x="58" y="148" width="70" height="40" fill="#f4efe4"/>
      <rect x="68" y="156" width="12" height="16" fill="#8d2f3a" opacity="0.4"/>
      <rect x="88" y="156" width="12" height="16" fill="#cfe0d8"/>
      <rect x="108" y="156" width="12" height="16" fill="#8d2f3a" opacity="0.4"/>
      <rect x="148" y="118" width="40" height="70" fill="#efe6d6"/>
      ${e(154,126,3,5,7,7,11,10,`#d7ebe4`)}
      <rect x="206" y="86" width="30" height="102" fill="#dccbb2"/>
      <rect x="248" y="70" width="30" height="118" fill="#d0bea4"/>
      <rect x="290" y="86" width="30" height="102" fill="#dccbb2"/>
      <path d="M198 86 H328 L314 66 H212 Z" fill="#8d2f3a"/>
      <rect x="214" y="74" width="98" height="6" fill="#c46b3a" opacity="0.55"/>
      ${e(212,96,2,6,7,8,12,12,`#f7efe2`)}
      ${e(254,82,2,7,7,8,12,12,`#f7efe2`)}
      ${e(296,96,2,6,7,8,12,12,`#f7efe2`)}
      <rect x="340" y="108" width="48" height="80" fill="#e7dcc8"/>
      ${e(348,116,3,5,8,8,12,12,`#cfe0d8`)}
      <rect x="408" y="148" width="14" height="40" fill="#2f5a4c"/>
      <ellipse cx="415" cy="136" rx="18" ry="16" fill="#4f8576"/>
      <ellipse cx="415" cy="124" rx="12" ry="10" fill="#6aa08e"/>
      <rect x="444" y="138" width="16" height="50" fill="#2f5a4c"/>
      <ellipse cx="452" cy="124" rx="22" ry="18" fill="#3f6d62"/>
      <ellipse cx="452" cy="110" rx="14" ry="12" fill="#5b9484"/>
      <rect x="484" y="150" width="14" height="38" fill="#2f5a4c"/>
      <ellipse cx="491" cy="138" rx="16" ry="14" fill="#4f8576"/>
      <rect x="520" y="132" width="54" height="56" fill="#efe6d6"/>
      ${e(528,140,3,4,8,8,14,10,`#d7ebe4`)}
      <path d="M0 214 C80 206 160 222 250 210 C360 196 470 220 640 206 L640 232 L0 232 Z" fill="#6a9a96" opacity="0.55"/>
      <rect x="0" y="236" width="640" height="44" fill="#4f7d7a"/>
      <rect x="0" y="228" width="640" height="10" fill="#d9c7a4"/>
    </svg>`,us:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="New York City skyline">
      <defs>
        <linearGradient id="ny-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a9b8c8"/>
          <stop offset="1" stop-color="#e6e0d4"/>
        </linearGradient>
      </defs>
      <rect width="640" height="280" fill="url(#ny-sky)"/>
      <circle cx="548" cy="50" r="18" fill="#f0d7b0"/>
      <ellipse cx="140" cy="44" rx="50" ry="11" fill="#f4efe6" opacity="0.45"/>
      <rect x="0" y="206" width="640" height="74" fill="#8ea0b0"/>
      <path d="M28 206 C110 138 210 138 292 206" fill="none" stroke="#4f6070" stroke-width="7"/>
      <path d="M28 206 C110 150 210 150 292 206" fill="none" stroke="#6d7d8c" stroke-width="2"/>
      <path d="M64 206 V164 M108 206 V146 M160 206 V140 M212 206 V146 M256 206 V164" stroke="#4f6070" stroke-width="3"/>
      <rect x="52" y="168" width="18" height="38" fill="#5d6d7c"/>
      <rect x="250" y="168" width="18" height="38" fill="#5d6d7c"/>
      <rect x="86" y="176" width="54" height="30" fill="#cfc3b2"/>
      <rect x="94" y="182" width="10" height="12" fill="#efe6d6"/>
      <rect x="112" y="182" width="10" height="12" fill="#d7e0e6"/>
      <rect x="308" y="112" width="36" height="94" fill="#6d7c8c"/>
      ${e(314,120,2,6,8,8,14,12,`#e7eef4`)}
      <rect x="350" y="78" width="44" height="128" fill="#4a5c6e"/>
      <rect x="358" y="62" width="28" height="18" fill="#4a5c6e"/>
      ${e(358,88,3,8,8,8,12,12,`#e7eef4`)}
      <rect x="400" y="98" width="32" height="108" fill="#5c6e80"/>
      ${e(406,108,2,7,8,8,12,12,`#d7e4ee`)}
      <rect x="438" y="58" width="34" height="148" fill="#3a4c5e"/>
      <polygon points="455,58 455,28 464,58" fill="#3a4c5e"/>
      <rect x="452" y="22" width="6" height="10" fill="#c46b3a"/>
      ${e(444,70,2,9,8,8,14,12,`#e7eef4`)}
      <rect x="478" y="88" width="40" height="118" fill="#556778"/>
      ${e(486,98,2,7,9,8,14,12,`#e7eef4`)}
      <rect x="524" y="118" width="36" height="88" fill="#647586"/>
      ${e(530,128,2,5,8,8,14,12,`#d7e4ee`)}
      <rect x="568" y="142" width="42" height="64" fill="#4f6070"/>
      <rect x="578" y="132" width="10" height="12" fill="#6b4a32"/>
      <ellipse cx="583" cy="130" rx="8" ry="5" fill="#8a6a4a"/>
      <rect x="0" y="246" width="640" height="34" fill="#6a7d8c"/>
      <path d="M0 214 C90 206 180 222 280 210 C400 196 500 220 640 208" fill="none" stroke="#a8b8c4" stroke-width="3" opacity="0.45"/>
    </svg>`,cn:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Shanghai skyline">
      <defs>
        <linearGradient id="sh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e4b0a8"/>
          <stop offset="0.6" stop-color="#f0cfc0"/>
          <stop offset="1" stop-color="#f6e6d6"/>
        </linearGradient>
      </defs>
      <rect width="640" height="280" fill="url(#sh-sky)"/>
      <circle cx="108" cy="58" r="22" fill="#f0c2a0"/>
      <ellipse cx="240" cy="48" rx="44" ry="10" fill="#fff4ea" opacity="0.4"/>
      <rect x="0" y="188" width="640" height="92" fill="#7d98a2"/>
      <rect x="36" y="142" width="168" height="52" fill="#f0e2ce"/>
      <rect x="36" y="136" width="168" height="8" fill="#d9c4a8"/>
      <rect x="48" y="154" width="12" height="28" fill="#c9b49a"/>
      <rect x="72" y="154" width="12" height="28" fill="#c9b49a"/>
      <rect x="96" y="154" width="12" height="28" fill="#c9b49a"/>
      <rect x="120" y="154" width="12" height="28" fill="#c9b49a"/>
      <rect x="144" y="154" width="12" height="28" fill="#c9b49a"/>
      <rect x="168" y="154" width="12" height="28" fill="#c9b49a"/>
      <rect x="52" y="148" width="8" height="8" fill="#8d6a62" opacity="0.5"/>
      <rect x="248" y="112" width="24" height="84" fill="#8d6a62"/>
      <circle cx="260" cy="98" r="18" fill="#b08980"/>
      <circle cx="260" cy="132" r="13" fill="#a67c72"/>
      <rect x="256" y="42" width="8" height="42" fill="#7a2e2a"/>
      <polygon points="260,28 254,44 266,44" fill="#c46b3a"/>
      <path d="M312 196 L332 62 L352 196 Z" fill="#6a7d84"/>
      <rect x="326" y="78" width="12" height="10" fill="#d7e4e8" opacity="0.7"/>
      <rect x="368" y="78" width="38" height="118" fill="#5a6e76"/>
      <polygon points="387,78 387,46 400,78" fill="#5a6e76"/>
      ${e(376,90,2,7,8,8,14,12,`#e4eef0`)}
      <rect x="414" y="108" width="30" height="88" fill="#73868c"/>
      ${e(420,118,2,5,7,8,12,12,`#e4eef0`)}
      <rect x="452" y="86" width="46" height="110" fill="#4a6068"/>
      <path d="M452 86 H498 V108 H470 V86" fill="#3d525a"/>
      <rect x="470" y="96" width="16" height="14" fill="#f6e6d6"/>
      ${e(460,118,3,6,8,8,12,12,`#d7e4e8`)}
      <rect x="508" y="124" width="34" height="72" fill="#647880"/>
      ${e(514,134,2,4,8,8,12,12,`#e4eef0`)}
      <rect x="552" y="148" width="48" height="48" fill="#7a8c92"/>
      <path d="M70 214 C78 206 96 206 104 214 L100 222 H74 Z" fill="#efe0cc"/>
      <rect x="84" y="204" width="4" height="12" fill="#8a6a4a"/>
      <rect x="0" y="228" width="640" height="52" fill="#5f808a"/>
      <path d="M0 200 C100 192 200 208 320 196 C440 184 540 204 640 192" fill="none" stroke="#c9d6da" stroke-width="3" opacity="0.4"/>
    </svg>`};function B(e,t=`city-scene`){return ni[e].replace(`<svg `,`<svg class="${t}" `)}function V(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" class="home-art" viewBox="0 0 320 200" role="img" aria-label="${e}">
    <rect width="320" height="200" rx="18" fill="${t}"/>
    ${n}
  </svg>`}function H(e,t,n=22,r=18){return`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="2" fill="#cfe4dc"/>
    <path d="M${e+n/2} ${t} V${t+r} M${e} ${t+r/2} H${e+n}" stroke="#f7f1e6" stroke-width="1.4"/>`}function ri(e,t=`outer`){if(e===`none`)return V(`No home yet`,`#f3e6d4`,`<rect y="148" width="320" height="52" fill="#d7c4a6"/>
       <rect x="36" y="78" width="70" height="70" rx="6" fill="#cbb79c"/>
       <rect x="48" y="92" width="46" height="8" fill="#8a6a4a"/>
       <rect x="118" y="108" width="54" height="40" rx="4" fill="#b08968"/>
       <circle cx="168" cy="128" r="4" fill="#f4efe4"/>
       <path d="M196 148 V96" stroke="#8a6a4a" stroke-width="4"/>
       <circle cx="196" cy="88" r="12" fill="none" stroke="#c46b3a" stroke-width="4"/>
       <path d="M196 100 V124 M196 112 H210" stroke="#c46b3a" stroke-width="4" stroke-linecap="round"/>
       <rect x="230" y="118" width="52" height="30" rx="4" fill="#efe0c8"/>
       <path d="M238 118 V104 H274 V118" fill="none" stroke="#8a6a4a" stroke-width="3"/>`);if(e===`shared`)return V(`Shared room`,`#efe4d2`,`<rect x="28" y="28" width="264" height="132" fill="#e4d3b8"/>
       <rect x="28" y="28" width="264" height="18" fill="#d7c4aa"/>
       <rect x="214" y="52" width="58" height="46" rx="3" fill="#cfe0d8"/>
       <path d="M243 52 V98 M214 75 H272" stroke="#f7f1e6" stroke-width="2"/>
       <rect x="44" y="78" width="92" height="18" fill="#8a6a4a"/>
       <rect x="44" y="96" width="92" height="46" fill="#c46b3a"/>
       <rect x="52" y="70" width="28" height="16" rx="3" fill="#f7f1e6"/>
       <rect x="148" y="108" width="70" height="10" fill="#b08968"/>
       <rect x="156" y="118" width="8" height="28" fill="#8a6a4a"/>
       <rect x="202" y="118" width="8" height="28" fill="#8a6a4a"/>
       <rect x="168" y="86" width="22" height="22" rx="2" fill="#f4efe4"/>
       <rect x="44" y="148" width="18" height="8" fill="#5d6b66"/>
       <rect x="68" y="148" width="18" height="8" fill="#3f5164"/>
       <rect y="160" width="320" height="40" fill="#d7c4a6"/>`);if(e===`flat`){let e=t===`central`;return V(e?`Central rented flat`:`Outer rented flat`,e?`#e7e0d4`:`#efe6d4`,`<rect y="156" width="320" height="44" fill="#d2c0a4"/>
       ${e?`<rect x="48" y="70" width="36" height="86" fill="#c4b49c"/><rect x="236" y="54" width="40" height="102" fill="#b7a890"/>`:`<circle cx="46" cy="142" r="18" fill="#6f8d68"/><rect x="42" y="142" width="8" height="18" fill="#8a6a4a"/>`}
       <rect x="${e?96:78}" y="${e?22:48}" width="${e?128:164}" height="${e?134:108}" fill="#cbb79c"/>
       <rect x="${e?96:78}" y="${e?22:48}" width="${e?128:164}" height="12" fill="#b08968"/>
       ${H(e?112:96,e?46:72)}
       ${H(e?148:136,e?46:72)}
       ${H(e?184:176,e?46:72)}
       ${H(e?112:96,e?78:104)}
       ${H(e?148:136,e?78:104)}
       ${e?H(184,78):H(176,104)}
       ${e?`${H(112,110)}${H(148,110)}${H(184,110)}`:``}
       <rect x="${e?146:142}" y="128" width="28" height="28" fill="#7a5a40"/>
       <circle cx="${e?168:164}" cy="144" r="2.2" fill="#f4efe4"/>
       ${e?`<rect x="108" y="64" width="18" height="4" fill="#8a6a4a"/><rect x="188" y="96" width="18" height="4" fill="#8a6a4a"/>`:`<rect x="214" y="132" width="16" height="24" fill="#6f8d68"/>`}`)}return e===`owned`?V(`Owned home`,`#f4ead8`,`<circle cx="268" cy="42" r="16" fill="#f0c9a0"/>
       <rect y="150" width="320" height="50" fill="#cfe0c4"/>
       <polygon points="62,98 160,36 258,98" fill="#b85c45"/>
       <rect x="86" y="98" width="148" height="58" fill="#f6ead6"/>
       <rect x="148" y="116" width="28" height="40" fill="#7a5a40"/>
       <circle cx="170" cy="138" r="2.2" fill="#f4efe4"/>
       ${H(104,114,24,20)}
       ${H(192,114,24,20)}
       <rect x="214" y="70" width="14" height="28" fill="#b08968"/>
       <rect x="40" y="128" width="28" height="22" fill="#efe0c8"/>
       <circle cx="54" cy="122" r="16" fill="#6f8d68"/>
       <rect x="50" y="128" width="8" height="22" fill="#8a6a4a"/>
       <path d="M250 150 C258 128 278 126 286 150" fill="#3f6a4d"/>
       <rect x="292" y="132" width="4" height="22" fill="#8a6a4a"/>
       <rect x="286" y="128" width="16" height="8" fill="#c46b3a"/>`):e===`gifted`?V(`Gifted home`,`#f7efe4`,`<circle cx="52" cy="40" r="14" fill="#f0c9a0"/>
       <rect y="152" width="320" height="48" fill="#d7e4cc"/>
       <polygon points="70,102 160,42 250,102" fill="#c46b3a"/>
       <rect x="92" y="102" width="136" height="54" fill="#fff8ee"/>
       <rect x="146" y="118" width="28" height="38" fill="#7a5a40"/>
       ${H(108,116,22,18)}
       ${H(190,116,22,18)}
       <path d="M160 42 L160 22 L190 34 Z" fill="#8d2f3a"/>
       <circle cx="42" cy="140" r="14" fill="#6f8d68"/>
       <circle cx="278" cy="138" r="16" fill="#4f8576"/>
       <rect x="38" y="140" width="8" height="16" fill="#8a6a4a"/>
       <rect x="274" y="138" width="8" height="18" fill="#8a6a4a"/>
       <path d="M128 156 H192" stroke="#efe0c8" stroke-width="6"/>`):V(`Family home`,`#f3ead8`,`<circle cx="270" cy="38" r="15" fill="#f0c9a0"/>
     <rect y="150" width="320" height="50" fill="#d5e0c6"/>
     <polygon points="56,106 160,40 264,106" fill="#3f6a4d"/>
     <rect x="80" y="106" width="160" height="50" fill="#f6ead6"/>
     <rect x="146" y="120" width="28" height="36" fill="#7a5a40"/>
     <circle cx="168" cy="140" r="2.2" fill="#f4efe4"/>
     ${H(98,118,24,18)}
     ${H(198,118,24,18)}
     <rect x="214" y="74" width="16" height="32" fill="#b08968"/>
     <rect x="218" y="66" width="8" height="10" fill="#8a6a4a"/>
     <circle cx="48" cy="138" r="16" fill="#6f8d68"/>
     <rect x="44" y="138" width="8" height="18" fill="#8a6a4a"/>
     <rect x="250" y="132" width="22" height="18" rx="3" fill="#c46b3a"/>
     <circle cx="256" cy="150" r="4" fill="#5d6b66"/>
     <circle cx="268" cy="150" r="4" fill="#5d6b66"/>`)}var ii=[`#f0d2b4`,`#e2b892`,`#c98d68`,`#a86b4c`,`#8d5640`],ai=[`#2b2420`,`#4a3428`,`#6b4a32`,`#1f1c1a`,`#7a5a3a`,`#3d2a22`],oi={cooking:`#c46b3a`,football:`#2f6f5e`,reading:`#3f5164`,gaming:`#5b4b8a`,music:`#8d2f3a`,walking:`#6f8d68`,photography:`#7a5a40`,drawing:`#b08968`,care:`#2f6f5e`,technical:`#243e6a`,general:`#1c3d36`,family:`#8a6a4a`,mentor:`#5d6b66`,child:`#c9845a`,friend:`#6f8d68`,partner:`#8d2f3a`};function si(e,t){return t>=70||e<40?`tired`:e>=70?`happy`:`calm`}function U(e){let t=function(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return Math.abs(t)}(e.name+e.gender+(e.role??`player`)),n=ii[t%ii.length],r=e.age??25,i=r>=45,a=e.role===`child`||r<12,o=r>=28&&!i&&!a,s=e.gender===`woman`,c=e.expression??`calm`,l=oi[e.hobby??``]??oi[e.education??``]??oi[e.role??`general`]??`#1c3d36`,u=function(e,t,n,r){let i=r?`#8a8178`:ai[Math.floor(e/7)%ai.length],a=e%3;return n?{back:`<ellipse cx="60" cy="42" rx="30" ry="26" fill="${i}"/>`,front:`<path d="M34 50 C38 32 82 32 86 50 C78 42 42 42 34 50 Z" fill="${i}"/>`}:t?a===0?{back:`<path d="M26 64 C26 24 94 24 94 64 C94 96 84 110 74 112 L46 112 C34 108 26 92 26 64 Z" fill="${i}"/>`,front:`<path d="M34 52 C38 34 82 34 86 52 C78 44 42 44 34 52 Z" fill="${i}"/>`}:a===1?{back:`<path d="M30 60 C32 26 88 26 90 60 C92 84 84 96 76 98 L44 98 C34 94 28 80 30 60 Z" fill="${i}"/>`,front:`<path d="M34 50 C40 32 80 32 86 50 C74 42 46 42 34 50 Z" fill="${i}"/>
          <path d="M32 56 C28 70 30 84 38 90" fill="${i}"/>`}:{back:`<path d="M28 60 C30 26 90 26 92 60 C90 78 84 74 78 68 L42 68 C34 74 30 78 28 60 Z" fill="${i}"/>
        <path d="M78 56 C98 68 100 98 86 112 C80 94 78 74 78 56 Z" fill="${i}"/>`,front:`<path d="M34 50 C40 32 80 32 86 50 C76 42 44 42 34 50 Z" fill="${i}"/>`}:a===0?{back:`<path d="M32 54 C34 28 86 28 88 54 C84 40 36 40 32 54 Z" fill="${i}"/>`,front:`<path d="M34 50 C40 36 80 36 86 50 C76 42 44 42 34 50 Z" fill="${i}"/>`}:a===1?{back:`<path d="M30 56 C32 26 88 26 90 56 C84 38 36 38 30 56 Z" fill="${i}"/>`,front:`<path d="M32 52 C40 34 78 32 88 50 C74 40 48 40 32 52 Z" fill="${i}"/>`}:{back:`<path d="M32 54 C36 28 84 28 88 54 C80 38 40 38 32 54 Z" fill="${i}"/>`,front:`<path d="M34 50 C42 34 80 34 86 50 C74 42 46 42 34 50 Z" fill="${i}"/>
      <path d="M34 50 C28 58 30 70 36 74" fill="${i}"/>`}}(t,s,a,i),d=c===`happy`?`<ellipse cx="46" cy="72" rx="5" ry="3" fill="#e0a090" opacity="0.55"/><ellipse cx="74" cy="72" rx="5" ry="3" fill="#e0a090" opacity="0.55"/>`:``,f=c===`tired`?`<path d="M44 56 Q50 58 56 56" fill="none" stroke="#3a2a24" stroke-width="1.6" stroke-linecap="round"/>
         <path d="M64 56 Q70 58 76 56" fill="none" stroke="#3a2a24" stroke-width="1.6" stroke-linecap="round"/>`:c===`happy`?`<path d="M44 55 Q50 52 56 55" fill="none" stroke="#3a2a24" stroke-width="1.6" stroke-linecap="round"/>
           <path d="M64 55 Q70 52 76 55" fill="none" stroke="#3a2a24" stroke-width="1.6" stroke-linecap="round"/>`:`<path d="M44 56 Q50 54 56 56" fill="none" stroke="#3a2a24" stroke-width="1.5" stroke-linecap="round"/>
           <path d="M64 56 Q70 54 76 56" fill="none" stroke="#3a2a24" stroke-width="1.5" stroke-linecap="round"/>`,p=c===`tired`?`<path d="M46 63 Q50 66 54 63" fill="none" stroke="#2b2420" stroke-width="1.8" stroke-linecap="round"/>
         <path d="M66 63 Q70 66 74 63" fill="none" stroke="#2b2420" stroke-width="1.8" stroke-linecap="round"/>`:`<ellipse cx="50" cy="63" rx="2.6" ry="3.1" fill="#2b2420"/>
         <ellipse cx="70" cy="63" rx="2.6" ry="3.1" fill="#2b2420"/>
         <circle cx="51" cy="62" r="0.8" fill="#f7f1e6"/>
         <circle cx="71" cy="62" r="0.8" fill="#f7f1e6"/>`,ee=c===`happy`?`<path d="M48 76 Q60 86 72 76" fill="none" stroke="#6b3f32" stroke-width="2.3" stroke-linecap="round"/>`:c===`tired`?`<path d="M50 80 H70" fill="none" stroke="#6b3f32" stroke-width="2.2" stroke-linecap="round"/>`:`<path d="M50 78 Q60 82 70 78" fill="none" stroke="#6b3f32" stroke-width="2.1" stroke-linecap="round"/>`,m=i?`<path d="M44 70 Q46 74 44 78 M76 70 Q74 74 76 78" stroke="#b98972" stroke-width="1.2" fill="none"/>
       <path d="M52 50 Q60 48 68 50" stroke="#c4b8ae" stroke-width="1.4" fill="none" opacity="0.8"/>`:o?`<path d="M46 71 Q47 74 46 76 M74 71 Q73 74 74 76" stroke="#c49a84" stroke-width="1.1" fill="none"/>`:``,te=a?62:64,ne=a?23:27,re=a?25:29;return`<svg xmlns="http://www.w3.org/2000/svg" class="portrait" viewBox="0 0 120 120" role="img" aria-label="${e.name.replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`)}">
    <circle cx="60" cy="60" r="58" fill="#f7f1e6"/>
    <circle cx="60" cy="60" r="56" fill="#efe4d2"/>
    <path d="M28 112 C34 90 46 82 60 82 C74 82 86 90 92 112 Z" fill="${l}"/>
    <path d="M48 84 Q60 92 72 84" fill="${n}"/>
    ${u.back}
    <ellipse cx="34" cy="${te}" rx="5" ry="7" fill="${n}"/>
    <ellipse cx="86" cy="${te}" rx="5" ry="7" fill="${n}"/>
    <ellipse cx="60" cy="${te}" rx="${ne}" ry="${re}" fill="${n}"/>
    ${u.front}
    ${f}
    ${p}
    <path d="M60 66 Q58 72 60 74" fill="none" stroke="#b98972" stroke-width="1.3" stroke-linecap="round"/>
    ${d}
    ${ee}
    ${m}
    ${s&&!a?`<circle cx="34" cy="70" r="1.6" fill="#c46b3a"/><circle cx="86" cy="70" r="1.6" fill="#c46b3a"/>`:``}
  </svg>`}var W={screen:`title`,setupStep:0,setup:{mode:`taster`,country:`my`,gender:`woman`,goal:`balanced`},message:``,dinnerInvite:`friends`,savingsPot:`emergency`,savingsAmount:`100`},G=function(){let e=localStorage.getItem(ti);if(!e)return null;try{return ar(JSON.parse(e))}catch{return null}}(),K;function q(){G&&function(e){localStorage.setItem(ti,JSON.stringify(e))}(G)}function J(e){W.screen=e,W.message=``,Y()}function Y(){!G&&![`title`,`howto`,`setup`].includes(W.screen)&&(W.screen=`title`),G?.ended&&W.screen!==`ending`&&W.screen!==`title`&&(W.screen=`ending`),G&&!G.ended&&(G.birthdayPending&&W.screen!==`birthday`?W.screen=`birthday`:G.activeEvent&&W.screen!==`event`&&!G.birthdayPending&&(W.screen=`event`)),K.innerHTML=function(){switch(W.screen){case`title`:return ci();case`howto`:return li();case`setup`:return ui();case`reveal`:return ea();case`offers`:return ta();case`event`:return oa();case`birthday`:return sa();case`ending`:return ca();default:return na(ia())}}(),K.dataset.country=G?.setup.country??W.setup.country}function ci(){let e=!(!G||G.ended);return`
    <main class="title-screen">
      <div class="title-art">
        <svg xmlns="http://www.w3.org/2000/svg" class="title-mark" viewBox="0 0 88 88" role="img" aria-label="One Life, Your Call">
    <rect width="88" height="88" rx="22" fill="#1c3d36"/>
    <circle cx="44" cy="30" r="16" fill="#f3e6c8"/>
    <path d="M30 34 C34 22 54 22 58 34" fill="#4a3428"/>
    <circle cx="38" cy="32" r="1.6" fill="#2b2420"/>
    <circle cx="50" cy="32" r="1.6" fill="#2b2420"/>
    <path d="M38 40 Q44 44 50 40" fill="none" stroke="#6b3f32" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M22 72 C28 54 36 48 44 48 C52 48 60 54 66 72" fill="#c46b3a"/>
  </svg>
        <div class="title-cities" aria-hidden="true">
          ${B(`my`,`city-scene tiny`)}
          ${B(`sg`,`city-scene tiny`)}
          ${B(`us`,`city-scene tiny`)}
          ${B(`cn`,`city-scene tiny`)}
        </div>
      </div>
      <p class="eyebrow">A grounded life sim</p>
      <h1>One Life,<br>Your Call</h1>
      <p class="lede">Start at 25. Find work. Spend time and money with care. See what the years keep, and what they cost.</p>
      <div class="stack">
        <button class="btn primary" data-act="new">New life</button>
        <button class="btn" data-act="continue" ${e?``:`disabled`}>Continue</button>
        <button class="btn ghost" data-act="howto">How to play</button>
      </div>
    </main>`}function li(){return`
    <main class="page">
      <button class="btn ghost" data-act="title">Back</button>
      <h1>How to play</h1>
      <ol class="howto">
        <li>Choose a length, a city, and a goal. Your background is random and cannot be rerolled.</li>
        <li>Each turn, handle anything that happened, then manage work, money and time.</li>
        <li>Sleep, work, commute and care take fixed hours. Split the rest.</li>
        <li>Finish the turn. Income, bills and stats update, then the calendar skips ahead.</li>
        <li>After the last turn, the game reflects on the life you lived. There is no single score.</li>
      </ol>
      <p>Repeat last routine if nothing needs changing. Saves stay in this browser. You can export a save file from Home.</p>
    </main>`}function ui(){let e=[`Length`,`City`,`You`,`Goal`],t=W.setupStep,n=``;return n=t===0?Object.values(R).map(e=>`
        <button class="choice ${W.setup.mode===e.id?`on`:``}" data-act="mode" data-id="${e.id}">
          <strong>${e.name}</strong>
          <span>${e.rounds} turns · ${e.play}</span>
        </button>`).join(``):t===1?Object.values(z).map(e=>`
        <button class="choice city-choice ${W.setup.country===e.id?`on`:``}" data-act="country" data-id="${e.id}">
          ${B(e.id,`city-scene card`)}
          <strong>${e.city}</strong>
          <span>${e.name} · ${e.currency}</span>
        </button>`).join(``):t===2?`
      <p class="label">Gender</p>
      <div class="row">
        ${di(`gender`,`man`,`Man`,W.setup.gender===`man`)}
        ${di(`gender`,`woman`,`Woman`,W.setup.gender===`woman`)}
      </div>`:Object.keys(_).map(e=>`
        <button class="choice ${W.setup.goal===e?`on`:``}" data-act="goal" data-id="${e}">
          <strong>${_[e].name}</strong>
          <span>${_[e].blurb}</span>
        </button>`).join(``),`
    <main class="page">
      <button class="btn ghost" data-act="title">Back</button>
      <p class="eyebrow">New life · ${e[t]}</p>
      <h1>${[`How long?`,`Where do you live?`,`Who are you?`,`What matters first?`][t]}</h1>
      <div class="stack">${n}</div>
      <div class="row end">
        ${t>0?`<button class="btn" data-act="setup-back">Previous</button>`:``}
        <button class="btn primary" data-act="setup-next">${t===3?`Reveal this life`:`Next`}</button>
      </div>
    </main>`}function di(e,t,n,r){return`<button class="choice compact ${r?`on`:``}" data-act="${e}" data-id="${t}">${n}</button>`}function ea(){if(!G)return ci();let e=G.background,t=e.parents===`both`?`Both parents`:e.parents===`mum`?`Mum only`:e.parents===`dad`?`Dad only`:`No parents`;return`
    <main class="page">
      ${B(G.setup.country,`city-scene banner`)}
      <div class="reveal-art">
        ${U({name:G.name,gender:G.setup.gender,age:25,education:e.education,hobby:e.hobby,expression:`calm`})}
        ${ri(e.home===`none`?`none`:e.home,e.area)}
      </div>
      <p class="eyebrow">This life is set</p>
      <h1>${Q(G.name)}</h1>
      <p class="lede">There is no reroll. The background below is saved.</p>
      <label class="field">Name
        <input data-field="name" value="${Q(G.name)}" maxlength="32" />
      </label>
      <dl class="facts">
        <div><dt>City</dt><dd>${z[G.setup.country].city}</dd></div>
        <div><dt>Age</dt><dd>25</dd></div>
        <div><dt>Family</dt><dd>${t}${e.sibling?`, one sibling`:`, no sibling`}</dd></div>
        <div><dt>Home</dt><dd>${e.home===`none`?`Need to rent on turn 1`:`${e.home===`gifted`?`Gifted home`:`Family home`} · ${e.area}`}</dd></div>
        <div><dt>Savings</dt><dd>${b(G.setup.country,G.cash)} · ${e.savingsBand}</dd></div>
        <div><dt>Education</dt><dd>${tt[e.education]}</dd></div>
        <div><dt>Favourite hobby</dt><dd>${de[e.hobby]}</dd></div>
        <div><dt>Health</dt><dd>${G.health}</dd></div>
      </dl>
      ${e.mentorName?`<p>You grew up without parents. ${Q(e.mentorName)} is a close mentor, counted among friends.</p>`:``}
      <button class="btn primary" data-act="to-offers">See first job offers</button>
    </main>`}function ta(){return G?`
    <main class="page">
      <p class="eyebrow">Turn 1</p>
      <h1>Three offers</h1>
      <p>These roles are open now. You can also stay unemployed and keep looking.</p>
      <div class="stack">
        ${G.listings.map(e=>`
          <button class="choice" data-act="take-offer" data-id="${e.jobId}" data-pay="${e.monthlyPay}">
            <strong>${$[e.jobId].name}</strong>
            <span>${b(G.setup.country,e.monthlyPay)} a month take-home</span>
          </button>`).join(``)}
      </div>
      <button class="btn ghost" data-act="skip-offers">Stay unemployed for now</button>
    </main>`:ci()}function na(e){if(!G)return ci();let t=R[G.setup.mode];return`
    <div class="shell">
      <div class="city-backdrop">${B(G.setup.country,`city-scene banner`)}</div>
      <header class="top">
        <div class="who">
          ${U({name:G.name,gender:G.setup.gender,age:G.age,education:G.background.education,hobby:G.background.hobby,expression:si(G.happiness,G.stress)})}
          <div>
            <p class="eyebrow">${z[G.setup.country].city} · ${function(e){let t=new Date(Date.UTC(2026,2,1));return t.setUTCDate(t.getUTCDate()+e),t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})}(G.day)}</p>
            <strong>${Q(G.name)}</strong>
          </div>
        </div>
        <div class="top-meta">
          <span>Turn ${G.turn}/${t.rounds}</span>
          <span>${b(G.setup.country,G.cash)}</span>
        </div>
      </header>
      ${W.message?`<p class="banner">${Q(W.message)}</p>`:``}
      ${G.lastSummary&&W.screen===`home`?function(e){let t=G.setup.country;return`<article class="card summary"><p class="label">Last turn</p><p>Income ${b(t,e.income)} · expenses ${b(t,e.expenses)}</p>${e.happinessReasons.slice(0,4).map(e=>`<p>${Q(e)}</p>`).join(``)}${e.notes.map(e=>`<p>${Q(e)}</p>`).join(``)}</article>`}(G.lastSummary):``}
      <section class="content">${e}</section>
      <nav class="nav">
        ${ra(`home`,`Home`)}
        ${ra(`work`,`Work`)}
        ${ra(`money`,`Money`)}
        ${ra(`people`,`People`)}
        ${ra(`journal`,`Journal`)}
      </nav>
    </div>`}function ra(e,t){return`<button class="nav-btn ${W.screen===e||e===`home`&&W.screen===`time`?`on`:``}" data-act="nav" data-id="${e}">${t}</button>`}function ia(){return G?W.screen===`work`?function(){let e=G;return`
    <h1>Work</h1>
    <article class="card">
      <p class="label">Current job</p>
      <h2>${e.job?$[e.job.id].name:`Unemployed`}</h2>
      <p>${e.job?`${b(e.setup.country,e.job.monthlyPay)} a month`:`Job hunting uses 10 hours a week.`}</p>
      <p>Commute ${tn(e,e.routine.work)} hours a week</p>
      ${e.job?`<div class="row">
              ${[30,40,50].map(t=>`<button class="choice compact ${e.routine.work===t?`on`:``}" data-act="hours" data-id="${t}">${t===30?`Reduced`:t===40?`Standard`:`Overtime`}</button>`).join(``)}
            </div>
            <button class="btn" data-act="quit">Quit this job</button>`:``}
    </article>
    ${e.pendingOffers.length?`<article class="card"><p class="label">Application results</p>${e.pendingOffers.map(t=>t.hired?`<button class="choice" data-act="take-offer" data-id="${t.jobId}" data-pay="${t.monthlyPay}"><strong>${$[t.jobId].name}</strong><span>Offer ready · ${b(e.setup.country,t.monthlyPay)}</span></button>`:`<p>${$[t.jobId].name}: not this time.</p>`).join(``)}</article>`:``}
    <article class="card">
      <p class="label">Listings · apply to two</p>
      ${e.listings.map(t=>`
        <div class="listing">
          <div><strong>${$[t.jobId].name}</strong><span>${b(e.setup.country,t.monthlyPay)}</span></div>
          <button class="btn" data-act="apply" data-id="${t.id}">Apply</button>
        </div>`).join(``)}
      <p class="hint">Applications resolve next turn. Hiring odds stay hidden.</p>
    </article>
    <article class="card">
      <p class="label">Side work</p>
      <div class="row">
        ${[0,5,10].map(t=>`<button class="choice compact ${e.routine.side===t?`on`:``}" data-act="side" data-id="${t}">${t}h</button>`).join(``)}
      </div>
    </article>
    <article class="card">
      <p class="label">Qualification</p>
      <p>Learning hours: ${Math.round(e.learningHours)} / 24</p>
      <div class="row">
        <button class="btn" data-act="qualify" data-id="care">Care or teaching</button>
        <button class="btn" data-act="qualify" data-id="technical">Technical</button>
      </div>
    </article>`}():W.screen===`money`?function(){let e=G,t=cn(e);return`
    <h1>Money</h1>
    <div class="stats">
      ${aa(`Cash`,b(e.setup.country,e.cash))}
      ${aa(`Debt`,b(e.setup.country,e.debt))}
      ${aa(`Net worth`,b(e.setup.country,ut(e)))}
      ${aa(`Retirement`,b(e.setup.country,e.retirement))}
    </div>
    <article class="card">
      <p class="label">This month, before the skip</p>
      <p>Income ${b(e.setup.country,sn(e))} · bills ${b(e.setup.country,t.total)}</p>
      <ul>${t.lines.map(t=>`<li>${t.label}: ${b(e.setup.country,t.amount)}</li>`).join(``)}</ul>
    </article>
    <article class="card">
      <p class="label">Savings pots</p>
      <p>Emergency ${b(e.setup.country,e.savings.emergency)} · Car ${b(e.setup.country,e.savings.car)} · House ${b(e.setup.country,e.savings.house)}</p>
      <div class="row">
        ${[`emergency`,`car`,`house`].map(e=>`<button class="choice compact ${W.savingsPot===e?`on`:``}" data-act="pot" data-id="${e}">${e}</button>`).join(``)}
      </div>
      <input data-field="savings" type="number" min="1" value="${W.savingsAmount}" />
      <div class="row">
        <button class="btn" data-act="save-in">Move to pot</button>
        <button class="btn" data-act="save-out">Move to cash</button>
      </div>
      ${e.debt>0?`<button class="btn" data-act="repay">Repay debt from available money</button>`:``}
    </article>
    <article class="card">
      <p class="label">Food</p>
      <div class="row">
        ${[`home`,`mixed`,`out`].map(t=>`<button class="choice compact ${e.food===t?`on`:``}" data-act="food" data-id="${t}">${t===`home`?`Home cooking`:t===`mixed`?`Mixed`:`Eating out`}</button>`).join(``)}
      </div>
    </article>
    <article class="card">
      <p class="label">Housing · ${ir(e.housing.kind)}</p>
      ${ri(e.housing.kind,e.housing.area)}
      <div class="stack">
        <button class="btn" data-act="rent" data-id="shared-outer">Rent a shared room</button>
        <button class="btn" data-act="rent" data-id="flat-outer">Rent an outer flat</button>
        <button class="btn" data-act="rent" data-id="flat-central">Rent a central flat</button>
        <button class="btn" data-act="buy-home">Buy a starter home</button>
        <button class="btn" data-act="parent-gift">Ask parents for down-payment help</button>
      </div>
    </article>
    <article class="card">
      <p class="label">Transport</p>
      <div class="stack">
        <button class="btn" data-act="vehicle" data-id="usedCar-loan">Used car on loan</button>
        <button class="btn" data-act="vehicle" data-id="usedCar-cash">Used car in full</button>
        <button class="btn" data-act="vehicle" data-id="newCar-loan">New car on loan</button>
        ${e.setup.country===`my`?`<button class="btn" data-act="vehicle" data-id="motorcycle-cash">Used motorcycle</button>`:``}
        ${e.setup.country===`cn`?`<button class="btn" data-act="vehicle" data-id="ebike-cash">E-bike</button>`:``}
        ${e.vehicle.broken?`<button class="btn" data-act="repair">Repair the car</button>`:``}
        ${e.vehicle.kind===`none`?``:`<button class="btn" data-act="sell-vehicle">Sell vehicle</button>`}
      </div>
    </article>
    <article class="card">
      <p class="label">Subscriptions</p>
      ${Object.keys(h).map(t=>`
        <button class="toggle ${e.subs.includes(t)?`on`:``}" data-act="sub" data-id="${t}">
          <strong>${h[t].name}</strong>
          <span>${b(e.setup.country,h[t].cost[e.setup.country])} · ${h[t].blurb}</span>
        </button>`).join(``)}
    </article>
    <article class="card">
      <p class="label">Insurance</p>
      ${e.setup.country===`us`?`<button class="btn" data-act="us-insure">${e.flags.usPersonalInsurance?`Cancel personal insurance`:`Buy personal insurance`}</button>`:e.setup.country===`cn`?`<p>Employed care uses the listed prices. Unemployed care costs more.</p>`:`<button class="btn" data-act="insure">${e.insurance?`Cancel insurance`:`Add optional insurance`}</button>`}
    </article>
    <article class="card">
      <p class="label">One-off spending · two treats a turn</p>
      <div class="row">
        ${[`partner`,`friends`,`family`].map(t=>`<button class="choice compact ${W.dinnerInvite===t?`on`:``}" data-act="invite" data-id="${t}">Dinner with ${t===`partner`?e.partner?O(e.partner.gender):`partner`:t}</button>`).join(``)}
      </div>
      ${Object.keys(g).map(t=>`<button class="btn" data-act="buy" data-id="${t}">${g[t].name} · ${b(e.setup.country,g[t].cost[e.setup.country])}</button>`).join(``)}
    </article>`}():W.screen===`time`?function(){let e=G,t=e.routine,n=nn(e,t),r={...t};return`
    <h1>Time planner</h1>
    <p>A representative week of 168 hours. Unassigned hours become rest.</p>
    <div class="row">
      ${[`balanced`,`career`,`family`,`save`].map(e=>`<button class="btn" data-act="preset" data-id="${e}">${e===`family`?`Family and rest`:e===`save`?`Save money`:e===`career`?`Career focus`:`Balanced`}</button>`).join(``)}
    </div>
    <article class="card">
      <p>Sleep</p>
      <div class="row">
        ${[6,7,8].map(e=>`<button class="choice compact ${t.sleep===e?`on`:``}" data-act="sleep" data-id="${e}">${e}h a night</button>`).join(``)}
      </div>
      <p class="hint">Meals and care: ${en(t.food)}h · Work ${t.work}h · Commute ${tn(e,t.work)}h · Free ${n}h</p>
    </article>
    ${Z(`family`,`Family`,r.family)}
    ${k(e)&&e.partner?Z(`partner`,O(e.partner.gender)===`boyfriend`?`Boyfriend`:`Girlfriend`,r.partner):``}
    ${Z(`friends`,`Friends`,r.friends)}
    ${Z(`exercise`,`Exercise`,r.exercise)}
    ${Z(`hobby`,`Hobbies`,r.hobby)}
    ${Z(`learning`,`Learning`,r.learning)}
    ${Z(`rest`,`Extra rest`,r.rest)}
    <p>Placed ${rn(r)} of ${n} free hours. Leftover hours count as rest.</p>
    <button class="btn primary" data-act="nav" data-id="home">Back to home</button>`}():W.screen===`people`?function(){let e=G;return`
    <h1>People and goals</h1>
    <article class="card">
      <div class="people-art">
        ${U({name:e.name,gender:e.setup.gender,age:e.age,education:e.background.education,hobby:e.background.hobby,expression:si(e.happiness,e.stress)})}
        ${e.background.parents===`both`||e.background.parents===`mum`?U({name:`${e.name}-mum`,gender:`woman`,age:55,role:`family`,expression:`calm`}):``}
        ${e.background.parents===`both`||e.background.parents===`dad`?U({name:`${e.name}-dad`,gender:`man`,age:57,role:`family`,expression:`calm`}):``}
        ${e.background.sibling?U({name:`${e.name}-sibling`,gender:e.setup.gender===`man`?`woman`:`man`,age:23,role:`family`}):``}
        ${e.background.mentorName?U({name:e.background.mentorName,gender:`woman`,age:48,role:`mentor`}):``}
        ${k(e)&&e.partner?U({name:e.partner.name,gender:e.partner.gender,age:26,role:`partner`,expression:e.partner.relationship>=70?`happy`:e.partner.relationship<40?`tired`:`calm`}):``}
        ${e.child?U({name:e.child.name,gender:`woman`,age:2,role:`child`,expression:`happy`}):``}
      </div>
      ${X(`Family`,e.background.parents===`none`?0:e.family)}
      ${X(`Friends`,e.friends)}
      ${k(e)&&e.partner?`<p class="label">${O(e.partner.gender)}</p>${X(e.partner.name,e.partner.relationship)}`:`<p>No ${e.setup.gender===`man`?`girlfriend`:`boyfriend`} right now.</p>`}
      ${e.child?`<p>Child: ${Q(e.child.name)}</p>`:``}
      ${e.pet?`<p>Pet: ${Q(e.pet.name)}</p>`:``}
      ${e.background.mentorName?`<p>Mentor: ${Q(e.background.mentorName)}</p>`:``}
    </article>
    <article class="card">
      <p class="label">Goal · switching is free</p>
      ${Object.keys(_).map(t=>`
        <button class="choice ${e.goal===t?`on`:``}" data-act="switch-goal" data-id="${t}">
          <strong>${_[t].name}</strong>
          <span>${_[t].sacrifice}</span>
        </button>`).join(``)}
    </article>`}():W.screen===`journal`?`
    <h1>Life journal</h1>
    <ol class="journal">
      ${[...G.journal].reverse().map(e=>`<li><span>Turn ${e.turn}</span>${Q(e.text)}</li>`).join(``)}
    </ol>`:function(){var e,t;let n=G,r=(e=I(n,n.goal),{score:e,label:st(e),name:_[n.goal].name}),i=(t=[],n.stress>=90?t.push(`You have been feeling burned out.`):n.stress>=70&&t.push(`You have been feeling exhausted.`),n.health<40&&t.push(`Your health has been fragile.`),n.happiness<35&&t.push(`The days have felt heavier than usual.`),n.debt>0&&t.push(`Consumer debt is still open.`),n.vehicle.broken&&t.push(`The car is still waiting on a repair.`),n.flags.unpaidLeaveTurns>0&&t.push(`You are on unpaid leave.`),n.flags.forcedReducedTurns>0&&t.push(`Reduced hours are required for now.`),t);return`
    <div class="dash">
      <div class="stats">
        ${X(`Health`,n.health)}
        ${X(`Happiness`,n.happiness)}
        ${X(`Stress`,n.stress)}
        ${X(`Career`,n.career)}
      </div>
      <article class="card">
        <p class="label">Goal</p>
        <h2>${r.name}</h2>
        <p>${r.label}</p>
        <button class="btn" data-act="nav" data-id="people">Change goal</button>
      </article>
      <article class="card">
        <p class="label">Today</p>
        <div class="home-row">
          ${ri(n.housing.kind,n.housing.area)}
          <p>${n.job?$[n.job.id].name:`Unemployed`} · ${ir(n.housing.kind)}</p>
        </div>
        <p>Rest this week: ${n.routine.rest} hours, including any hours left unassigned.</p>
        ${i.map(e=>`<p class="warn">${e}</p>`).join(``)}
        ${n.housing.kind===`none`?`<button class="btn primary" data-act="nav" data-id="money">Choose a home</button>`:``}
        <div class="stack">
          <button class="btn" data-act="nav" data-id="time">Plan today's time</button>
          <button class="btn" data-act="repeat" ${n.lastRoutine?``:`disabled`}>Repeat last routine</button>
          <button class="btn primary" data-act="finish">Finish today's turn</button>
        </div>
      </article>
      <article class="card">
        <p class="label">Save</p>
        <div class="row">
          <button class="btn" data-act="export">Export save</button>
          <label class="btn file">Import<input type="file" accept="application/json" data-field="import" /></label>
        </div>
      </article>
    </div>`}():``}function X(e,t){return`<div class="bar"><span>${e}</span><div><i style="width:${t}%"></i></div><b>${t}</b></div>`}function aa(e,t){return`<div class="mini"><span>${e}</span><strong>${t}</strong></div>`}function Z(e,t,n){return`<div class="stepper"><span>${t}</span><button data-act="hour" data-id="${e}" data-dir="-1">−</button><b>${n}</b><button data-act="hour" data-id="${e}" data-dir="1">+</button></div>`}function oa(){let e=G,t=e.activeEvent;return`
    <main class="page event">
      ${B(e.setup.country,`city-scene banner`)}
      <p class="eyebrow">${t.category}</p>
      <h1>${Q(t.title)}</h1>
      <p class="lede">${Q(t.body)}</p>
      <div class="stack">
        ${t.choices.map(e=>`<button class="choice" data-act="event" data-id="${e.id}"><strong>${Q(e.label)}</strong><span>${Q(e.detail)}</span></button>`).join(``)}
      </div>
    </main>`}function sa(){return`
    <main class="page event">
      <p class="eyebrow">Birthday</p>
      <h1>Another year</h1>
      <p class="lede">A birthday does not replace anything else that happened. Choose how to mark it.</p>
      <div class="stack">
        <button class="choice" data-act="bday" data-id="celebrate"><strong>Spend a little on a celebration</strong><span>A light expense, and a warmer day.</span></button>
        <button class="choice" data-act="bday" data-id="rest"><strong>Give the day to rest</strong><span>Stress eases.</span></button>
        <button class="choice" data-act="bday" data-id="quiet"><strong>Keep it quiet</strong><span>See who shows up.</span></button>
      </div>
    </main>`}function ca(){let e=G,t=ei(e);return`
    <main class="page ending">
      ${B(e.setup.country,`city-scene banner`)}
      <div class="reveal-art">
        ${U({name:e.name,gender:e.setup.gender,age:e.age,education:e.background.education,hobby:e.background.hobby,expression:si(e.happiness,e.stress)})}
        ${ri(e.housing.kind,e.housing.area)}
      </div>
      <p class="eyebrow">${z[e.setup.country].city} · ${R[e.setup.mode].name}</p>
      <h1>${Q(t.title)}</h1>
      ${t.summary.map(e=>`<p>${Q(e)}</p>`).join(``)}
      <h2>Goals pursued</h2>
      <ul>${t.goals.map(e=>`<li>${e.name}: ${e.turns} turns · ${e.label}</li>`).join(``)}</ul>
      <h2>What you gained</h2>
      <ul>${t.gained.map(e=>`<li>${Q(e)}</li>`).join(``)}</ul>
      <h2>What you missed</h2>
      <ul>${t.missed.map(e=>`<li>${Q(e)}</li>`).join(``)}</ul>
      <h2>Proud moments</h2>
      <ul>${t.proud.map(e=>`<li>${Q(e)}</li>`).join(``)}</ul>
      <h2>Regrets</h2>
      <ul>${t.regrets.map(e=>`<li>${Q(e)}</li>`).join(``)}</ul>
      <p class="question">${Q(t.question)}</p>
      ${t.million?`<p>You also reached the optional million-in-cash challenge.</p>`:``}
      <div class="stack">
        <button class="btn primary" data-act="card">Download result card</button>
        <button class="btn" data-act="replay">Replay with the same background</button>
        <button class="btn" data-act="new">Play a new life</button>
      </div>
    </main>`}function la(e,t,n,r,i,a){let o=t.split(` `),s=``,c=r;for(let t of o){let r=s?`${s} ${t}`:t;e.measureText(r).width>i?(e.fillText(s,n,c),s=t,c+=a):s=r}s&&e.fillText(s,n,c)}function Q(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}var n=document.querySelector(`#app`);if(!n)throw Error(`Missing app root`);(K=n).addEventListener(`click`,function(e){let t=e.target.closest(`[data-act]`);if(!t)return;let n=t.dataset.act,r=t.dataset.id??``;if(W.message=``,n===`new`)W.setupStep=0,J(`setup`);else if(n===`continue`&&G)dr(G),J(G.ended?`ending`:`home`);else{if(n===`howto`)return J(`howto`);if(n===`title`)return J(`title`);if(n===`mode`&&(W.setup.mode=r),n===`country`&&(W.setup.country=r),n===`gender`&&(W.setup.gender=r),n===`goal`&&(W.setup.goal=r),n===`setup-back`&&(W.setupStep=Math.max(0,W.setupStep-1)),n===`setup-next`)W.setupStep<3?W.setupStep+=1:function(){let e=Date.now()^Math.floor(Math.random()*1e9)|0;G=ct(W.setup,e),q(),W.screen=`reveal`}(),Y();else{if(n===`to-offers`)return J(`offers`);if(n===`take-offer`&&G)(function(e,t,n){e.job={id:t,monthlyPay:n,promotions:e.job?.promotions??0},e.routine.work=40,e.listings=[],e.pendingOffers=[],e.journal.push({turn:e.turn,day:e.day,kind:`life`,text:`Started work as a ${$[t].name.toLowerCase()}.`})})(G,r,Number(t.dataset.pay)),G.routine=an(G,`balanced`),G.firstOffersTaken=!0,dr(G),q(),J(`home`);else if(n===`skip-offers`&&G)G.firstOffersTaken=!0,q(),J(`home`);else{if(n===`nav`)return J(r);if(!G)Y();else{if(n===`repeat`&&function(e){e.lastRoutine&&(e.routine=S(e,{...e.lastRoutine}))}(G),n===`finish`){let e=function(e){if(e.ended)return{error:`This life is already finished.`};if(e.activeEvent)return{error:`Resolve the current event first.`};if(e.birthdayPending)return{error:`Finish the birthday first.`};if(e.housing.kind===`none`)return{error:`Choose a place to live before finishing the turn.`};if(!e.job&&e.turn===1&&!e.firstOffersTaken)return{error:`Look at the first job offers before finishing the first turn.`};let t=R[e.setup.mode];e.turnsLived===0&&(e.startNetWorth=ut(e)),e.routine=S(e,e.routine);let n=[],r=[],i=function(e,t){let n=[],r=v(sn(e),t);E(e,r),r&&n.push(`Income ${r}`),e.job&&!e.flags.hospitalThisTurn&&e.flags.unpaidLeaveTurns===0&&(e.retirement+=v(z[e.setup.country].retirementMonthly,t));let i=cn(e),a=v(i.total,t);T(e,a);for(let e of i.lines)n.push(`${e.label} ${v(e.amount,t)}`);if(e.debt>0){let r=Math.round(e.debt*.015*(t/30));e.debt+=r,n.push(`Debt interest ${r}`)}if(e.vehicle.value>0&&(e.vehicle.value=Math.max(0,Math.round(e.vehicle.value*(1-t/30*.01)))),e.housing.kind===`owned`&&e.housing.mortgageBalance>0){let n=v(e.housing.monthlyMortgage,t);e.housing.mortgageBalance=Math.max(0,e.housing.mortgageBalance-Math.round(n*.55))}if(e.vehicle.loanBalance>0){let n=v(e.vehicle.monthlyLoan,t);e.vehicle.loanBalance=Math.max(0,e.vehicle.loanBalance-n),e.vehicle.loanBalance===0&&(e.vehicle.monthlyLoan=0)}return{income:r,expenses:a,lines:n}}(e,t.days);(function(e,t,n){let r=e.routine;if(r.sleep===8?(L(e,`health`,1),L(e,`stress`,-1)):r.sleep===6&&(L(e,`health`,-2),L(e,`stress`,3)),r.exercise>=4?(L(e,`health`,2),e.subs.includes(`gym`)&&L(e,`health`,1)):r.exercise<=0&&L(e,`health`,-1),e.food===`home`&&L(e,`health`,1),e.food===`out`&&(L(e,`happiness`,1),L(e,`health`,-1),t.push(`Eating out often: happiness +1`)),!e.job)L(e,`career`,-1);else if(e.flags.unpaidLeaveTurns>0||e.flags.hospitalThisTurn)L(e,`career`,-1);else{let t=r.work===50?3:r.work===30?1:r.work===40?2:0;$[e.job.id].remote&&(t=Math.max(0,t-1)),L(e,`career`,t),r.work===50&&L(e,`stress`,4),r.work===30&&L(e,`stress`,-2),(e.job.id===`nurse`||e.job.id===`developer`)&&L(e,`stress`,1)}tn(e,r.work)>=10&&L(e,`stress`,2),e.background.parents===`none`?e.background.mentorName&&L(e,`friends`,+(r.family>=3)):L(e,`family`,r.family>=3?2:-1),e.partner&&(e.partner.relationship=y(e.partner.relationship+(r.partner>=6?2:-2))),L(e,`friends`,r.friends>=3?1:-1),r.learning>=3&&L(e,`career`,1),r.side>0&&L(e,`stress`,r.side/5),e.debt>0&&(L(e,`stress`,2),L(e,`happiness`,-2),t.push(`Consumer debt: happiness −2`)),r.rest>=8&&L(e,`stress`,-2),L(e,`stress`,-1),e.stress>=70&&(L(e,`health`,-2),L(e,`happiness`,-3),L(e,`career`,-1),n.push(`You have been feeling exhausted.`),t.push(`High stress: happiness −3`)),e.pet&&(L(e,`happiness`,2),t.push(`${e.pet.name} the pet: +2`))})(e,n,r),function(e,t){e.happiness=y(e.happiness+(50-e.happiness)*.1);let n=0;if(e.background.hobby,e.routine.hobby>=6){let r=e.routine.hobby>=6?3:2;n+=r,t.push(`Hobby time: +${r}`)}else e.routine.hobby>=6&&(n+=2,t.push(`Hobby time: +2`));e.flags.hobbyBoostTurns>0&&e.routine.hobby>=3&&(n+=1,t.push(`New game still feels fresh: +1`));let r=e.routine.family+e.routine.partner+e.routine.friends;r>=6?(n+=2,t.push(`Time with people: +2`)):r<=0&&(n-=2,t.push(`No time with anyone: −2`));let i=e.subs.filter(e=>[`video`,`music`,`games`].includes(h[e].category)).length;if(e.routine.hobby>=3&&i>=1){let e=i>=2?2:1;n+=e,t.push(`Entertainment plans: +${e}`)}(e.housing.kind===`flat`||e.housing.kind===`owned`)&&(n+=1,t.push(`Living in your own flat: +1`)),e.health<30&&(n-=3,t.push(`Low health: −3`)),n=Math.max(-6,Math.min(4,n)),e.happiness=y(e.happiness+n)}(e,n),e.health<=0&&function(e,t){T(e,w(e,`serious`)),e.health=30,e.flags.hospitalThisTurn=!0,e.flags.recoveringTurns=1,e.flags.forcedReducedTurns=Math.max(e.flags.forcedReducedTurns,1),t.push(`You had a long hospital stay and are recovering. There is no game over.`),e.journal.push({turn:e.turn,day:e.day,kind:`life`,text:`A long hospital stay. You recovered and returned to reduced hours.`})}(e,r),e.stress>=90&&e.flags.forcedReducedTurns<=0&&(e.flags.forcedReducedTurns=2,L(e,`health`,-5),L(e,`happiness`,-8),r.push(`Burnout set in. Reduced hours are required for a while.`),e.regrets.push({turn:e.turn,text:`Burnout forced you onto reduced hours.`})),e.stress<50&&e.flags.forcedReducedTurns>0&&e.stress,e.routine.family>=3&&e.background.parents!==`none`&&(e.visitedFamilyRegularly=!0),e.routine.exercise>0&&(e.exercisedEver=!0);let a=e.subs.includes(`learnplus`)?e.routine.learning*1.5:e.routine.learning;e.routine.learning>=3&&(e.learningHours+=a),e.healthSum+=e.health,e.happinessSum+=e.happiness,e.turnsLived+=1,e.lastRoutine={...e.routine},function(e,t){e.flags.unpaidLeaveTurns>0&&--e.flags.unpaidLeaveTurns,e.flags.forcedReducedTurns>0&&--e.flags.forcedReducedTurns,e.flags.recoveringTurns>0&&--e.flags.recoveringTurns,e.flags.datingDoubleTurns>0&&--e.flags.datingDoubleTurns,e.flags.parentSickTurns>0&&(--e.flags.parentSickTurns,e.flags.parentSickTurns===0&&t.push(`Your parent has recovered.`)),e.flags.seriousProtectTurns>0&&--e.flags.seriousProtectTurns,e.flags.hobbyBoostTurns>0&&--e.flags.hobbyBoostTurns}(e,r);let o={turn:e.turn,income:i.income,expenses:i.expenses,net:i.income-i.expenses,lines:i.lines,happinessReasons:n,notes:r};if(e.lastSummary=o,e.journal.push({turn:e.turn,day:e.day,kind:`life`,text:`Finished turn ${e.turn}. Cash ${e.cash}.`}),e.turn>=t.rounds){e.ended=!0;let t=e.goalHistory[e.goalHistory.length-1];return t&&t.toTurn===null&&(t.toTurn=e.turn),e.debt<=0&&e.proud.every(e=>!e.text.includes(`debt`)),o}e.turn+=1,e.day+=t.days,e.flags.payFactorNext=1,e.flags.sickLeavePayCut=!1,e.flags.burnoutBreakCut=!1,e.flags.lostHoursNext=0,e.flags.hospitalThisTurn=!1;let s=new x(e.rngState);if(function(e,t){if(e.flags.trialSub||e.firedOnce.includes(`free-trial`)||e.turn<2||!t.chance(.08))return;let n=Object.keys(h).filter(t=>!e.subs.includes(t));n.length&&(e.flags.trialSub=t.pick(n),e.flags.trialEndsTurn=e.turn+1)}(e,s),function(e,t){let n=e.applications.filter(t=>t.resolveTurn<=e.turn);e.applications=e.applications.filter(t=>t.resolveTurn>e.turn),e.pendingOffers=n.map(n=>({jobId:n.jobId,monthlyPay:n.monthlyPay,hired:t.chance(function(e,t){if(t===`cafe`)return .92;let n=.32+e.career*.004,r=$[t];return r.education!==`any`&&r.education!==`general`&&(e.background.education===r.education||e.qualification===r.education?n+=.18:n-=.2),e.job&&e.job.id===t&&(n+=.05),Math.max(.08,Math.min(.88,n))}(e,n.jobId))}));for(let t of e.pendingOffers)e.journal.push({turn:e.turn,day:e.day,kind:`life`,text:t.hired?`A ${$[t.jobId].name.toLowerCase()} role offered you the job.`:`The ${$[t.jobId].name.toLowerCase()} application did not work out.`})}(e,s),e.rngState=s.state,function(e){let t=new x(e.rngState);e.listings=function(e,t){let n=ot(e.background.education,e.qualification),r=[],i=[...n];for(;r.length<3&&i.length;){let e=Math.floor(t.next()*i.length);r.push(i.splice(e,1)[0])}return!r.includes(`cafe`)&&r.length===3&&t.chance(.35)&&(r[2]=`cafe`),r.map((t,n)=>({id:`list-${e.turn}-${n}-${t}`,jobId:t,monthlyPay:$[t].pay[e.setup.country]}))}(e,t),e.rngState=t.state}(e),e.flags.loanRepayTurn&&e.turn>=e.flags.loanRepayTurn&&e.flags.loanAmount&&(E(e,e.flags.loanAmount),e.journal.push({turn:e.turn,day:e.day,kind:`money`,text:`The loan you gave was repaid.`}),e.flags.loanAmount=0,e.flags.loanRepayTurn=0),e.flags.businessResolveTurn&&e.turn>=e.flags.businessResolveTurn&&e.flags.businessKind){let t=new x(e.rngState);e.flags.businessKind===`big`?t.chance(.5)?(E(e,C(e.setup.country,`major`)),e.proud.push({turn:e.turn,text:`The side business paid off.`}),r.push(`The side business paid off.`)):e.regrets.push({turn:e.turn,text:`The side business investment was lost.`}):E(e,e.flags.businessStake+C(e.setup.country,`light`)),e.rngState=t.state,e.flags.businessKind=null,e.flags.businessStake=0,e.flags.businessResolveTurn=0}e.birthdayPending=function(e){let t=R[e.setup.mode].rounds,n=Math.ceil(t*.25),r=Math.floor(t*.75);if(e.setup.mode!==`long`){let t=Math.round((n+r)/2);return e.turn===t}let i=Math.max(1,Math.round(365/R.long.days));return e.turn>1&&(e.turn-Math.round((n+r)/2))%i===0&&e.turn<=t}(e);let c=new x(e.rngState);return e.activeEvent=function(e,t){if(e.turn<=1)return null;let n=function(e){return sr.filter(t=>!(!function(e,t){let n=R[e.setup.mode];return t===`small`?e.turn>=2:t===`medium`?e.turn>=n.mediumTurn:e.turn>=n.bigTurn}(e,t.tier)||t.once&&e.firedOnce.includes(t.id)||(e.cooldowns[t.id]??0)>e.turn||t.tier===`big`&&e.turn-e.flags.lastBigTurn<4||!t.eligible(e)))}(e);if(!n.length)return null;let r=Math.ceil(R[e.setup.mode].rounds/2);if(e.goal===`love`&&!e.partner&&e.turn>=r&&!e.flags.meetingGuaranteed){let t=sr.find(e=>e.id===`meet-someone`);if(t&&t.eligible(e))return e.flags.meetingGuaranteed=!0,lr(e,t)}let i=[];for(let r of n){let n=Math.min(.3,r.chance*cr(e,r));t.chance(n)&&i.push({event:r,chance:n})}let a=null;return i.length?a=t.weighted(i.map(e=>({item:e.event,weight:e.chance}))):e.flags.quietStreak>=2&&(a=t.pick(n)),a?(e.flags.quietStreak=0,lr(e,a)):(e.flags.quietStreak+=1,null)}(e,c),e.rngState=c.state,e.routine=S(e,e.routine),o}(G);if(`error`in e)W.message=e.error;else{q(),G.ended?J(`ending`):J(`home`);return}}if(n===`event`)(function(e,t){return function(e,t){let n=sr.find(t=>t.id===e.activeEvent?.id);if(!n||!e.activeEvent)return`No event to resolve.`;let r=new x(e.rngState),i=n.apply(e,t,r);return e.rngState=r.state,n.once&&e.firedOnce.push(n.id),e.cooldowns[n.id]=e.turn+(n.tier===`small`?5:8),n.tier===`big`&&(e.flags.lastBigTurn=e.turn),e.journal.push({turn:e.turn,day:e.day,kind:`event`,text:`${n.title}: ${i}`}),e.activeEvent=null,i}(e,t)})(G,r),q(),J(`home`);else if(n===`bday`)(function(e,t){return function(e,t){let n=`You marked your birthday quietly.`;return k(e)&&e.partner&&e.partner.relationship>=40?(M(e,`happiness`,6),n=`Your ${O(e.partner.gender)}, ${e.partner.name}, celebrated your birthday.`):(dt(e)||e.friends>=40)&&(M(e,`happiness`,3),n=dt(e)?`Family celebrated your birthday.`:`Friends celebrated your birthday.`),t===`celebrate`?(P(e,`light`),M(e,`happiness`,4),n+=` You spent a little on the day.`):t===`rest`&&(M(e,`stress`,-3),n+=` You gave the day to rest.`),e.age+=1,e.birthdayPending=!1,e.journal.push({turn:e.turn,day:e.day,kind:`life`,text:n}),n}(e,t)})(G,r),q(),J(G.activeEvent?`event`:`home`);else{if(n===`hours`&&(G.routine.work=Number(r)),n===`side`&&(G.routine.side=Number(r)),n===`sleep`&&(G.routine.sleep=Number(r)),n===`food`&&(G.food=r,G.routine.food=G.food),n===`preset`&&(G.routine=an(G,r)),n===`hour`){let e=Number(t.dataset.dir),n={...G.routine,[r]:Math.max(0,Number(G.routine[r])+e)};{let e=G;e.routine=S(e,n),e.food=n.food}}if(n===`apply`&&(W.message=function(e,t){if(e.applications.length>=2)return`You can apply to two listings each turn.`;if(e.applications.some(e=>e.listingId===t))return`Already applied.`;let n=e.listings.find(e=>e.id===t);return n?ot(e.background.education,e.qualification).includes(n.jobId)?(e.applications.push({listingId:t,jobId:n.jobId,monthlyPay:n.monthlyPay,resolveTurn:e.turn+1}),null):`You need a qualification for that role.`:`That listing is gone.`}(G,r)??`Application sent.`),n===`quit`&&function(e){e.job&&(e.journal.push({turn:e.turn,day:e.day,kind:`life`,text:`Left the ${$[e.job.id].name.toLowerCase()} job.`}),e.job=null,e.routine.work=0)}(G),n===`qualify`&&(W.message=function(e,t){return e.qualification?`You already unlocked a qualification.`:e.learningHours<24?`You need 24 learning hours first.`:t===`care`&&e.background.education===`care`||t===`technical`&&e.background.education===`technical`?`You already have that background.`:(e.qualification=t,e.journal.push({turn:e.turn,day:e.day,kind:`life`,text:t===`care`?`Qualified for care and teaching work.`:`Qualified for technical work.`}),null)}(G,r)??`Qualification unlocked.`),n===`pot`&&(W.savingsPot=r),n===`save-in`&&(W.message=ln(G,W.savingsPot,Number(W.savingsAmount),!0)??`Moved.`),n===`save-out`&&(W.message=ln(G,W.savingsPot,Number(W.savingsAmount),!1)??`Moved.`),n===`repay`&&(W.message=function(e,t){let n=Math.min(Math.round(t),e.debt,lt(e));return n<=0?`Nothing to repay.`:(T(e,n),e.debt-=n,e.debt<0&&(e.debt=0),null)}(G,G.debt)??`Debt repaid.`),n===`rent`){let[e,t]=r.split(`-`);W.message=un(G,e,t)??`Moved home.`}if(n===`buy-home`&&(W.message=dn(G,!1,!!(k(G)&&G.partner&&G.partner.relationship>=70))??`Home purchased.`),n===`parent-gift`&&(W.message=function(e){return e.flags.parentGiftUsed?`Your parents already helped once.`:e.background.parents===`none`?`You have no parents to ask.`:e.family<70?`Family ties need to be stronger first.`:(E(e,Math.round(m[e.setup.country]*.3)),e.flags.parentGiftUsed=!0,null)}(G)??`Your parents helped with the deposit.`),n===`vehicle`){let[e,t]=r.split(`-`);W.message=function(e,t,n){if(t===`none`)return`Choose a vehicle.`;let r=e.setup.country;if(t===`motorcycle`&&r!==`my`)return`Motorcycles are only offered in Kuala Lumpur.`;if(t===`ebike`&&r!==`cn`)return`E-bikes are only offered in Shanghai.`;if(e.debt>0&&(t===`usedCar`||t===`newCar`))return`Luxury purchases are paused while you have consumer debt.`;let i=0,a=0;t===`usedCar`?(i=er(r),a=tr(r)):t===`newCar`?(i=function(e){return{my:85e3,sg:12e4,us:32e3,cn:22e4}[e]}(r),a=function(e,t,n,r){return Math.round(r/n*t)}(r,i,er(r),tr(r))):(a=i=t===`motorcycle`?5e3:3e3,n=!1),e.vehicle.kind!==`none`&&nr(e);let o=n?a:i;if(lt(e)<o)return`You cannot afford that yet.`;T(e,o);let s=n?i-a:0;return e.vehicle={kind:t,value:i,loanBalance:s,monthlyLoan:s?function(e){return Math.round(e*1.1/60)}(s):0,broken:!1,used:t===`usedCar`||t===`motorcycle`||t===`ebike`},null}(G,e,t===`loan`)??`Vehicle bought.`}if(n===`repair`&&(W.message=rr(G)??`Car repaired.`),n===`sell-vehicle`&&nr(G),n===`sub`&&(W.message=function(e,t){return e.subs.includes(t)?(e.subs=e.subs.filter(e=>e!==t),null):e.debt>0?`New subscriptions wait until consumer debt is cleared.`:(e.subs=[...e.subs,t],null)}(G,r)??`Subscriptions updated.`),n===`insure`&&(G.insurance=!G.insurance),n===`us-insure`&&(G.flags.usPersonalInsurance=!G.flags.usPersonalInsurance),n===`invite`&&(W.dinnerInvite=r),n===`buy`&&(W.message=function(e,t,n){let r=g[t];if(r.luxury&&!(e.debt<=0))return`Luxury spending is paused while you have debt.`;if(r.entertainment&&e.purchasesThisTurn.filter(e=>g[e].entertainment).length>=2)return`Two one-off treats a turn is the limit.`;T(e,r.cost[e.setup.country]),e.purchasesThisTurn.push(t);let i=0;return t===`cinema`&&(i=3),t===`game`&&(i=3,e.flags.hobbyBoostTurns=2),t===`dinner`&&(i=3,n===`partner`&&e.partner&&(e.partner.relationship=Math.min(100,e.partner.relationship+2)),n===`friends`&&(e.friends=Math.min(100,e.friends+2)),n===`family`&&e.background.parents!==`none`&&(e.family=Math.min(100,e.family+2))),t===`trip`&&(i=8,e.stress=Math.max(0,e.stress-8)),t===`phone`&&(i=2),t===`course`&&(e.learningHours+=12),r.entertainment&&e.flags.lastEntertainment===t&&e.flags.lastEntertainmentTurn===e.turn-1&&(i=Math.round(i/2)),r.entertainment&&(e.flags.lastEntertainment=t,e.flags.lastEntertainmentTurn=e.turn),e.happiness=Math.max(0,Math.min(100,e.happiness+i)),i&&e.happinessReasons.push(`${r.name}: +${i}`),null}(G,r,r===`dinner`?W.dinnerInvite:null)??`Purchased.`),n===`switch-goal`&&function(e,t){if(t===e.goal)return;let n=e.goalHistory[e.goalHistory.length-1];n&&n.toTurn===null&&(n.toTurn=e.turn),e.goal=t,e.goalHistory.push({goal:t,fromTurn:e.turn,toTurn:null}),e.journal.push({turn:e.turn,day:e.day,kind:`goal`,text:`Changed goal to ${_[t].name}.`})}(G,r),n===`export`&&function(e){let t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`one-life-${e.name.replace(/\s+/g,`-`).toLowerCase()}.json`,r.click(),URL.revokeObjectURL(n)}(G),n===`card`&&function(e){let t=ei(e),n=document.createElement(`canvas`);n.width=1080,n.height=1350;let r=n.getContext(`2d`);r.fillStyle=`#1c3d36`,r.fillRect(0,0,1080,1350),r.fillStyle=`#f4efe4`,r.fillRect(48,48,984,1254),function(e,t){let n={my:`#f0c49a`,sg:`#b9d4d0`,us:`#a9b8c8`,cn:`#e4b0a8`}[t],r={my:`#6a8a62`,sg:`#5d8b88`,us:`#8ea0b0`,cn:`#5f808a`}[t];e.fillStyle=n,e.fillRect(96,168,888,150),e.fillStyle=r,e.fillRect(96,278,888,40),t===`my`?(e.fillStyle=`#e4d0b0`,e.fillRect(500,198,28,80),e.fillRect(540,198,28,80),e.fillStyle=`#8a6a4a`,e.fillRect(528,228,12,6),e.fillStyle=`#6f847a`,e.fillRect(590,214,14,64),e.beginPath(),e.arc(597,208,10,0,Math.PI*2),e.fill()):t===`sg`?(e.fillStyle=`#dccbb2`,e.fillRect(470,214,24,64),e.fillRect(506,198,24,80),e.fillRect(542,214,24,64),e.fillStyle=`#8d2f3a`,e.fillRect(462,198,112,12),e.fillStyle=`#3f6d62`,e.beginPath(),e.arc(610,236,16,0,Math.PI*2),e.fill(),e.fillRect(604,236,12,42)):t===`us`?(e.strokeStyle=`#4f6070`,e.lineWidth=6,e.beginPath(),e.moveTo(180,278),e.quadraticCurveTo(280,200,380,278),e.stroke(),e.fillStyle=`#3a4c5e`,e.fillRect(430,176,32,102),e.fillRect(474,200,28,78),e.fillRect(514,188,36,90),e.beginPath(),e.moveTo(446,176),e.lineTo(446,156),e.lineTo(454,176),e.fill()):(e.fillStyle=`#f0e2ce`,e.fillRect(200,230,140,48),e.fillStyle=`#8d6a62`,e.beginPath(),e.arc(400,214,16,0,Math.PI*2),e.fill(),e.fillRect(392,214,16,64),e.fillStyle=`#5a6e76`,e.fillRect(450,188,28,90),e.fillStyle=`#4a6068`,e.fillRect(500,176,36,102))}(r,e.setup.country),r.fillStyle=`#1c3d36`,r.font=`28px Georgia, serif`,r.fillText(`One Life, Your Call`,96,140),r.font=`64px Georgia, serif`,la(r,t.title,96,240,880,72),r.font=`32px sans-serif`,r.fillText(`${e.name} · ${z[e.setup.country].city}`,96,420),r.fillText(`${R[e.setup.mode].name} life`,96,470),r.font=`28px sans-serif`,t.goals.slice(0,4).forEach((e,t)=>r.fillText(`${e.name}: ${e.label}`,96,560+t*48)),la(r,t.proud[0]??`A life lived on purpose.`,96,820,880,40),r.font=`24px sans-serif`,r.fillText(`No single score. Just the life you chose.`,96,1200);let i=document.createElement(`a`);i.href=n.toDataURL(`image/png`),i.download=`one-life-${e.name.replace(/\s+/g,`-`).toLowerCase()}.png`,i.click()}(G),n===`replay`){let e=G.setup,t=G.background;G=ct(e,t.seed,t),q(),J(`reveal`)}else q(),G&&dr(G),Y()}}}}}}),K.addEventListener(`change`,function(e){let t=e.target;t.dataset.field===`import`&&t.files?.[0]&&t.files[0].text().then(e=>{let t=ar(JSON.parse(e));if(!t)throw Error(`That file is not a One Life save.`);return t}).then(e=>{G=e,q(),J(e.ended?`ending`:`home`)}).catch(()=>{W.message=`Could not import that save.`,Y()})}),K.addEventListener(`input`,function(e){let t=e.target;G&&(t.dataset.field===`name`&&(G.name=t.value.trim()||G.background.name,q()),t.dataset.field===`savings`&&(W.savingsAmount=t.value))}),Y();