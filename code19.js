gdjs.yctp6Code = {};
gdjs.yctp6Code.localVariables = [];
gdjs.yctp6Code.GDNewSpriteObjects1= [];
gdjs.yctp6Code.GDNewSpriteObjects2= [];
gdjs.yctp6Code.GDNewTextObjects1= [];
gdjs.yctp6Code.GDNewTextObjects2= [];
gdjs.yctp6Code.GDanswerObjects1= [];
gdjs.yctp6Code.GDanswerObjects2= [];
gdjs.yctp6Code.GDcheck1Objects1= [];
gdjs.yctp6Code.GDcheck1Objects2= [];
gdjs.yctp6Code.GDcheck2Objects1= [];
gdjs.yctp6Code.GDcheck2Objects2= [];
gdjs.yctp6Code.GDcheck3Objects1= [];
gdjs.yctp6Code.GDcheck3Objects2= [];
gdjs.yctp6Code.GDNewText2Objects1= [];
gdjs.yctp6Code.GDNewText2Objects2= [];


gdjs.yctp6Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level6", false);
}}

}


};

gdjs.yctp6Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.yctp6Code.GDNewSpriteObjects1.length = 0;
gdjs.yctp6Code.GDNewSpriteObjects2.length = 0;
gdjs.yctp6Code.GDNewTextObjects1.length = 0;
gdjs.yctp6Code.GDNewTextObjects2.length = 0;
gdjs.yctp6Code.GDanswerObjects1.length = 0;
gdjs.yctp6Code.GDanswerObjects2.length = 0;
gdjs.yctp6Code.GDcheck1Objects1.length = 0;
gdjs.yctp6Code.GDcheck1Objects2.length = 0;
gdjs.yctp6Code.GDcheck2Objects1.length = 0;
gdjs.yctp6Code.GDcheck2Objects2.length = 0;
gdjs.yctp6Code.GDcheck3Objects1.length = 0;
gdjs.yctp6Code.GDcheck3Objects2.length = 0;
gdjs.yctp6Code.GDNewText2Objects1.length = 0;
gdjs.yctp6Code.GDNewText2Objects2.length = 0;

gdjs.yctp6Code.eventsList0(runtimeScene);

return;

}

gdjs['yctp6Code'] = gdjs.yctp6Code;
