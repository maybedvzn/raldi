gdjs.startsceneCode = {};
gdjs.startsceneCode.localVariables = [];
gdjs.startsceneCode.GDNewSpriteObjects1= [];
gdjs.startsceneCode.GDNewSpriteObjects2= [];
gdjs.startsceneCode.GDNewSprite2Objects1= [];
gdjs.startsceneCode.GDNewSprite2Objects2= [];
gdjs.startsceneCode.GDgamemodetextObjects1= [];
gdjs.startsceneCode.GDgamemodetextObjects2= [];
gdjs.startsceneCode.GDnormaltextObjects1= [];
gdjs.startsceneCode.GDnormaltextObjects2= [];
gdjs.startsceneCode.GDNewTextObjects1= [];
gdjs.startsceneCode.GDNewTextObjects2= [];


gdjs.startsceneCode.asyncCallback11939652 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.startsceneCode.localVariables);
{gdjs.evtTools.sound.playSound(runtimeScene, "output - 2024-07-31T195758.044.wav", false, 100, 1);
}gdjs.startsceneCode.localVariables.length = 0;
}
gdjs.startsceneCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.startsceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.startsceneCode.asyncCallback11939652(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.startsceneCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "gamemodes", false);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "intro'.mp3", false, 100, 1);
}
{ //Subevents
gdjs.startsceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "settings", false);
}}

}


};

gdjs.startsceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.startsceneCode.GDNewSpriteObjects1.length = 0;
gdjs.startsceneCode.GDNewSpriteObjects2.length = 0;
gdjs.startsceneCode.GDNewSprite2Objects1.length = 0;
gdjs.startsceneCode.GDNewSprite2Objects2.length = 0;
gdjs.startsceneCode.GDgamemodetextObjects1.length = 0;
gdjs.startsceneCode.GDgamemodetextObjects2.length = 0;
gdjs.startsceneCode.GDnormaltextObjects1.length = 0;
gdjs.startsceneCode.GDnormaltextObjects2.length = 0;
gdjs.startsceneCode.GDNewTextObjects1.length = 0;
gdjs.startsceneCode.GDNewTextObjects2.length = 0;

gdjs.startsceneCode.eventsList1(runtimeScene);

return;

}

gdjs['startsceneCode'] = gdjs.startsceneCode;
