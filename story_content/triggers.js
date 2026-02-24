function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5r59g5YHzCo":
        Script1();
        break;
      case "6AHpSjkki79":
        Script2();
        break;
      case "6OvYvGjbrXx":
        Script3();
        break;
      case "5wxSlcT5wOq":
        Script4();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  player.once(() => {
const target = object('64TIFZE8yaF');
const duration = 750;
const easing = 'ease-out';
const id = '5Y3mStYbrxl';
const pulseAmount = 0.07;
const delay = 2208;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  const target = object('64TIFZE8yaF');
const duration = 750;
const easing = 'ease-out';
const id = '5Y3mStYbrxl';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
