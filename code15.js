gdjs.yctp3Code = {};
gdjs.yctp3Code.localVariables = [];
gdjs.yctp3Code.GDNewSpriteObjects1= [];
gdjs.yctp3Code.GDNewSpriteObjects2= [];
gdjs.yctp3Code.GDNewTextObjects1= [];
gdjs.yctp3Code.GDNewTextObjects2= [];
gdjs.yctp3Code.GDanswerObjects1= [];
gdjs.yctp3Code.GDanswerObjects2= [];
gdjs.yctp3Code.GDcheck1Objects1= [];
gdjs.yctp3Code.GDcheck1Objects2= [];
gdjs.yctp3Code.GDcheck2Objects1= [];
gdjs.yctp3Code.GDcheck2Objects2= [];
gdjs.yctp3Code.GDcheck3Objects1= [];
gdjs.yctp3Code.GDcheck3Objects2= [];
gdjs.yctp3Code.GDNewText2Objects1= [];
gdjs.yctp3Code.GDNewText2Objects2= [];


gdjs.yctp3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level3", false);
}}

}


};

gdjs.yctp3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.yctp3Code.GDNewSpriteObjects1.length = 0;
gdjs.yctp3Code.GDNewSpriteObjects2.length = 0;
gdjs.yctp3Code.GDNewTextObjects1.length = 0;
gdjs.yctp3Code.GDNewTextObjects2.length = 0;
gdjs.yctp3Code.GDanswerObjects1.length = 0;
gdjs.yctp3Code.GDanswerObjects2.length = 0;
gdjs.yctp3Code.GDcheck1Objects1.length = 0;
gdjs.yctp3Code.GDcheck1Objects2.length = 0;
gdjs.yctp3Code.GDcheck2Objects1.length = 0;
gdjs.yctp3Code.GDcheck2Objects2.length = 0;
gdjs.yctp3Code.GDcheck3Objects1.length = 0;
gdjs.yctp3Code.GDcheck3Objects2.length = 0;
gdjs.yctp3Code.GDNewText2Objects1.length = 0;
gdjs.yctp3Code.GDNewText2Objects2.length = 0;

gdjs.yctp3Code.eventsList0(runtimeScene);

return;

}

gdjs['yctp3Code'] = gdjs.yctp3Code;
