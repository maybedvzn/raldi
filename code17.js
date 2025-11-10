gdjs.yctp4Code = {};
gdjs.yctp4Code.localVariables = [];
gdjs.yctp4Code.GDNewSpriteObjects1= [];
gdjs.yctp4Code.GDNewSpriteObjects2= [];
gdjs.yctp4Code.GDNewTextObjects1= [];
gdjs.yctp4Code.GDNewTextObjects2= [];
gdjs.yctp4Code.GDanswerObjects1= [];
gdjs.yctp4Code.GDanswerObjects2= [];
gdjs.yctp4Code.GDcheck1Objects1= [];
gdjs.yctp4Code.GDcheck1Objects2= [];
gdjs.yctp4Code.GDcheck2Objects1= [];
gdjs.yctp4Code.GDcheck2Objects2= [];
gdjs.yctp4Code.GDcheck3Objects1= [];
gdjs.yctp4Code.GDcheck3Objects2= [];
gdjs.yctp4Code.GDNewText2Objects1= [];
gdjs.yctp4Code.GDNewText2Objects2= [];


gdjs.yctp4Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level4", false);
}}

}


};

gdjs.yctp4Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.yctp4Code.GDNewSpriteObjects1.length = 0;
gdjs.yctp4Code.GDNewSpriteObjects2.length = 0;
gdjs.yctp4Code.GDNewTextObjects1.length = 0;
gdjs.yctp4Code.GDNewTextObjects2.length = 0;
gdjs.yctp4Code.GDanswerObjects1.length = 0;
gdjs.yctp4Code.GDanswerObjects2.length = 0;
gdjs.yctp4Code.GDcheck1Objects1.length = 0;
gdjs.yctp4Code.GDcheck1Objects2.length = 0;
gdjs.yctp4Code.GDcheck2Objects1.length = 0;
gdjs.yctp4Code.GDcheck2Objects2.length = 0;
gdjs.yctp4Code.GDcheck3Objects1.length = 0;
gdjs.yctp4Code.GDcheck3Objects2.length = 0;
gdjs.yctp4Code.GDNewText2Objects1.length = 0;
gdjs.yctp4Code.GDNewText2Objects2.length = 0;

gdjs.yctp4Code.eventsList0(runtimeScene);

return;

}

gdjs['yctp4Code'] = gdjs.yctp4Code;
