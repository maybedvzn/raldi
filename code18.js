gdjs.yctp5Code = {};
gdjs.yctp5Code.localVariables = [];
gdjs.yctp5Code.GDNewSpriteObjects1= [];
gdjs.yctp5Code.GDNewSpriteObjects2= [];
gdjs.yctp5Code.GDNewTextObjects1= [];
gdjs.yctp5Code.GDNewTextObjects2= [];
gdjs.yctp5Code.GDanswerObjects1= [];
gdjs.yctp5Code.GDanswerObjects2= [];
gdjs.yctp5Code.GDcheck1Objects1= [];
gdjs.yctp5Code.GDcheck1Objects2= [];
gdjs.yctp5Code.GDcheck2Objects1= [];
gdjs.yctp5Code.GDcheck2Objects2= [];
gdjs.yctp5Code.GDcheck3Objects1= [];
gdjs.yctp5Code.GDcheck3Objects2= [];
gdjs.yctp5Code.GDNewText2Objects1= [];
gdjs.yctp5Code.GDNewText2Objects2= [];


gdjs.yctp5Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level5", false);
}}

}


};

gdjs.yctp5Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.yctp5Code.GDNewSpriteObjects1.length = 0;
gdjs.yctp5Code.GDNewSpriteObjects2.length = 0;
gdjs.yctp5Code.GDNewTextObjects1.length = 0;
gdjs.yctp5Code.GDNewTextObjects2.length = 0;
gdjs.yctp5Code.GDanswerObjects1.length = 0;
gdjs.yctp5Code.GDanswerObjects2.length = 0;
gdjs.yctp5Code.GDcheck1Objects1.length = 0;
gdjs.yctp5Code.GDcheck1Objects2.length = 0;
gdjs.yctp5Code.GDcheck2Objects1.length = 0;
gdjs.yctp5Code.GDcheck2Objects2.length = 0;
gdjs.yctp5Code.GDcheck3Objects1.length = 0;
gdjs.yctp5Code.GDcheck3Objects2.length = 0;
gdjs.yctp5Code.GDNewText2Objects1.length = 0;
gdjs.yctp5Code.GDNewText2Objects2.length = 0;

gdjs.yctp5Code.eventsList0(runtimeScene);

return;

}

gdjs['yctp5Code'] = gdjs.yctp5Code;
