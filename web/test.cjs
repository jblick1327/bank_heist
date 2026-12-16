// Run: node web/test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const html = fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
const src=html.split("<script>")[1].split("</script>")[0];
const factory=Function(src.slice(0,src.lastIndexOf("browserMain();"))+";return createEngine;")();
let count=0;
const check=(name,condition)=>{assert.ok(condition,name);console.log("PASS "+name);count++;};
function jumpTo(e,s){while(e.game.state!==s)e.next();}
function frames(e,n,held={},pressed={},delta=0){for(let i=0;i<n;i++)e.update(1/30,{held,pressed:i===0?pressed:{},delta});}
const e=factory(()=>.5), g=e.game;
jumpTo(e,"outside");
frames(e,47,{right:true});frames(e,155,{up:true});check("Ladder reaches roof",g.data.roof&&g.data.ground);
frames(e,62,{right:true});frames(e,45,{right:true},{a:true});check("Roof gap is crossable",g.data.ground&&g.data.x>850);
frames(e,82,{right:true});frames(e,1,{}, {a:true});check("Skylight interaction advances",g.state==="card");
jumpTo(e,"glass");frames(e,120,{}, {},3);check("Glass completes on a smooth full rotation",g.state==="result"&&g.data.ok&&g.score>0);const glassScore=g.score;
e.update(.1);check("Result screen does not instantly disappear",g.state==="result");
jumpTo(e,"radar");g.data.amp=g.data.targetAmp;e.update(1/30,{delta:360-g.data.offset-g.angle});check("Radar score is awarded",g.state==="result"&&g.data.ok&&g.score>glassScore);
jumpTo(e,"rappel");e.update(1/30,{delta:-500});check("Rappel top boundary is clamped",g.data.y===8);
frames(e,101,{}, {},10);check("Rappel has a successful scored outcome",g.state==="result"&&g.data.ok&&g.data.points>0);
jumpTo(e,"inside");frames(e,200,{right:true});frames(e,1,{}, {a:true});check("Vault interaction advances",g.state==="card");
jumpTo(e,"safe");for(let i=0;i<3;i++){const d=g.data,a=e.mod(d.low+10-g.angle,360),delta=d.dir>0?(a||360):(a-360||-360);e.update(1/30,{delta,held:{[d.dpad]:true},pressed:{[d.face]:true}});}
check("Three correct safe combinations complete it",g.state==="result"&&g.data.ok);
jumpTo(e,"escape");g.data.elapsed=9.99;const before=g.score;e.update(.02);check("Escape awards its 15-point survival bonus",g.state==="result"&&g.score===before+15);e.next();e.next();check("Best score updates before final screen",g.state==="success"&&g.best===g.score);
const crash=factory(()=>.5);jumpTo(crash,"escape");Object.assign(crash.game.data,{elapsed:2,y:75,cars:[{x:30,y:100}]});crash.update(1/30);check("Traffic collision produces a failure",crash.game.state==="result"&&!crash.game.data.ok);
const timeout=factory(()=>.5);jumpTo(timeout,"safe");timeout.game.data.elapsed=60;timeout.update(.01);check("Safe timeout is a failure",timeout.game.state==="result"&&!timeout.game.data.ok);
const wrong=factory(()=>.5);jumpTo(wrong,"safe");const d=wrong.game.data;wrong.game.angle=d.low+20;wrong.update(1/30,{delta:-d.dir,held:{[d.dpad]:true},pressed:{[d.face]:true}});check("Wrong safe crank direction is rejected",d.cracks===0);
const fast=factory(()=>.5);jumpTo(fast,"rappel");fast.update(1/30,{delta:15});check("Rappel overspeed fails",fast.game.state==="result"&&!fast.game.data.ok);
const reverse=factory(()=>.5);jumpTo(reverse,"glass");frames(reverse,5,{}, {},3);reverse.update(1/30,{delta:-4});check("Glass reverse motion fails",reverse.game.state==="result"&&!reverse.game.data.ok);
const art=JSON.parse(html.match(/const ART=(.*?);\nconst MUSIC=/)[1]);check("45 embedded PNGs",Object.keys(art).length===45&&Object.values(art).every(x=>x.startsWith("iVBOR")));
console.log(count+" checks passed.");
