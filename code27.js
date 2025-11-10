gdjs.gamemodesCode = {};
gdjs.gamemodesCode.localVariables = [];
gdjs.gamemodesCode.GDgaemmodeObjects1= [];
gdjs.gamemodesCode.GDgaemmodeObjects2= [];
gdjs.gamemodesCode.GDnormalmodeObjects1= [];
gdjs.gamemodesCode.GDnormalmodeObjects2= [];
gdjs.gamemodesCode.GDnullmodeObjects1= [];
gdjs.gamemodesCode.GDnullmodeObjects2= [];
gdjs.gamemodesCode.GDpurplemodeObjects1= [];
gdjs.gamemodesCode.GDpurplemodeObjects2= [];


gdjs.gamemodesCode.mapOfGDgdjs_9546gamemodesCode_9546GDnormalmodeObjects1Objects = Hashtable.newFrom({"normalmode": gdjs.gamemodesCode.GDnormalmodeObjects1});
gdjs.gamemodesCode.mapOfGDgdjs_9546gamemodesCode_9546GDnullmodeObjects1Objects = Hashtable.newFrom({"nullmode": gdjs.gamemodesCode.GDnullmodeObjects1});
gdjs.gamemodesCode.mapOfGDgdjs_9546gamemodesCode_9546GDpurplemodeObjects1Objects = Hashtable.newFrom({"purplemode": gdjs.gamemodesCode.GDpurplemodeObjects1});
gdjs.gamemodesCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("normalmode"), gdjs.gamemodesCode.GDnormalmodeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.gamemodesCode.mapOfGDgdjs_9546gamemodesCode_9546GDnormalmodeObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level0", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("nullmode"), gdjs.gamemodesCode.GDnullmodeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.gamemodesCode.mapOfGDgdjs_9546gamemodesCode_9546GDnullmodeObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "null", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("purplemode"), gdjs.gamemodesCode.GDpurplemodeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.gamemodesCode.mapOfGDgdjs_9546gamemodesCode_9546GDpurplemodeObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "PURPLE", false);
}}

}


};

gdjs.gamemodesCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.gamemodesCode.GDgaemmodeObjects1.length = 0;
gdjs.gamemodesCode.GDgaemmodeObjects2.length = 0;
gdjs.gamemodesCode.GDnormalmodeObjects1.length = 0;
gdjs.gamemodesCode.GDnormalmodeObjects2.length = 0;
gdjs.gamemodesCode.GDnullmodeObjects1.length = 0;
gdjs.gamemodesCode.GDnullmodeObjects2.length = 0;
gdjs.gamemodesCode.GDpurplemodeObjects1.length = 0;
gdjs.gamemodesCode.GDpurplemodeObjects2.length = 0;

gdjs.gamemodesCode.eventsList0(runtimeScene);

return;

}

gdjs['gamemodesCode'] = gdjs.gamemodesCode;
