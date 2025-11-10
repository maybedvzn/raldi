gdjs.yctp7Code = {};
gdjs.yctp7Code.localVariables = [];
gdjs.yctp7Code.GDNewSpriteObjects1= [];
gdjs.yctp7Code.GDNewSpriteObjects2= [];
gdjs.yctp7Code.GDNewTextObjects1= [];
gdjs.yctp7Code.GDNewTextObjects2= [];
gdjs.yctp7Code.GDanswerObjects1= [];
gdjs.yctp7Code.GDanswerObjects2= [];
gdjs.yctp7Code.GDcheck1Objects1= [];
gdjs.yctp7Code.GDcheck1Objects2= [];
gdjs.yctp7Code.GDcheck2Objects1= [];
gdjs.yctp7Code.GDcheck2Objects2= [];
gdjs.yctp7Code.GDcheck3Objects1= [];
gdjs.yctp7Code.GDcheck3Objects2= [];
gdjs.yctp7Code.GDNewText2Objects1= [];
gdjs.yctp7Code.GDNewText2Objects2= [];


gdjs.yctp7Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level7", false);
}}

}


};

gdjs.yctp7Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.yctp7Code.GDNewSpriteObjects1.length = 0;
gdjs.yctp7Code.GDNewSpriteObjects2.length = 0;
gdjs.yctp7Code.GDNewTextObjects1.length = 0;
gdjs.yctp7Code.GDNewTextObjects2.length = 0;
gdjs.yctp7Code.GDanswerObjects1.length = 0;
gdjs.yctp7Code.GDanswerObjects2.length = 0;
gdjs.yctp7Code.GDcheck1Objects1.length = 0;
gdjs.yctp7Code.GDcheck1Objects2.length = 0;
gdjs.yctp7Code.GDcheck2Objects1.length = 0;
gdjs.yctp7Code.GDcheck2Objects2.length = 0;
gdjs.yctp7Code.GDcheck3Objects1.length = 0;
gdjs.yctp7Code.GDcheck3Objects2.length = 0;
gdjs.yctp7Code.GDNewText2Objects1.length = 0;
gdjs.yctp7Code.GDNewText2Objects2.length = 0;

gdjs.yctp7Code.eventsList0(runtimeScene);

return;

}

gdjs['yctp7Code'] = gdjs.yctp7Code;
