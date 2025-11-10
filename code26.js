gdjs.settingsCode = {};
gdjs.settingsCode.localVariables = [];
gdjs.settingsCode.GDfullscreentextObjects1= [];
gdjs.settingsCode.GDfullscreentextObjects2= [];
gdjs.settingsCode.GDfullscreen_9595buttonObjects1= [];
gdjs.settingsCode.GDfullscreen_9595buttonObjects2= [];
gdjs.settingsCode.GDNewSpriteObjects1= [];
gdjs.settingsCode.GDNewSpriteObjects2= [];
gdjs.settingsCode.GDfullscreen_9595button2Objects1= [];
gdjs.settingsCode.GDfullscreen_9595button2Objects2= [];
gdjs.settingsCode.GDNewTextObjects1= [];
gdjs.settingsCode.GDNewTextObjects2= [];


gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDfullscreen_95959595buttonObjects1Objects = Hashtable.newFrom({"fullscreen_button": gdjs.settingsCode.GDfullscreen_9595buttonObjects1});
gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDfullscreen_95959595button2Objects1Objects = Hashtable.newFrom({"fullscreen_button2": gdjs.settingsCode.GDfullscreen_9595button2Objects1});
gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDNewTextObjects1Objects = Hashtable.newFrom({"NewText": gdjs.settingsCode.GDNewTextObjects1});
gdjs.settingsCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("fullscreen_button"), gdjs.settingsCode.GDfullscreen_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDfullscreen_95959595buttonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, false, true);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("fullscreen_button2"), gdjs.settingsCode.GDfullscreen_9595button2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDfullscreen_95959595button2Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.settingsCode.GDNewTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.settingsCode.mapOfGDgdjs_9546settingsCode_9546GDNewTextObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "startscene", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.settingsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.settingsCode.GDfullscreentextObjects1.length = 0;
gdjs.settingsCode.GDfullscreentextObjects2.length = 0;
gdjs.settingsCode.GDfullscreen_9595buttonObjects1.length = 0;
gdjs.settingsCode.GDfullscreen_9595buttonObjects2.length = 0;
gdjs.settingsCode.GDNewSpriteObjects1.length = 0;
gdjs.settingsCode.GDNewSpriteObjects2.length = 0;
gdjs.settingsCode.GDfullscreen_9595button2Objects1.length = 0;
gdjs.settingsCode.GDfullscreen_9595button2Objects2.length = 0;
gdjs.settingsCode.GDNewTextObjects1.length = 0;
gdjs.settingsCode.GDNewTextObjects2.length = 0;

gdjs.settingsCode.eventsList0(runtimeScene);

return;

}

gdjs['settingsCode'] = gdjs.settingsCode;
