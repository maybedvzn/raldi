gdjs.endsceneCode = {};
gdjs.endsceneCode.localVariables = [];
gdjs.endsceneCode.GDNewSpriteObjects1= [];
gdjs.endsceneCode.GDNewSpriteObjects2= [];
gdjs.endsceneCode.GDNewSpriteObjects3= [];


gdjs.endsceneCode.asyncCallback17227052 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.endsceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("NewSprite"), gdjs.endsceneCode.GDNewSpriteObjects3);

{for(var i = 0, len = gdjs.endsceneCode.GDNewSpriteObjects3.length ;i < len;++i) {
    gdjs.endsceneCode.GDNewSpriteObjects3[i].getBehavior("Animation").setAnimationName("3");
}
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "ERRSound4.mp3", 2, false, 100, 1);
}{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 1);
}gdjs.endsceneCode.localVariables.length = 0;
}
gdjs.endsceneCode.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.endsceneCode.localVariables);
for (const obj of gdjs.endsceneCode.GDNewSpriteObjects2) asyncObjectsList.addObject("NewSprite", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.endsceneCode.asyncCallback17227052(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.endsceneCode.asyncCallback17484940 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.endsceneCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.endsceneCode.GDNewSpriteObjects2);
{for(var i = 0, len = gdjs.endsceneCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.endsceneCode.GDNewSpriteObjects2[i].getBehavior("Animation").setAnimationName("2");
}
}
{ //Subevents
gdjs.endsceneCode.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.endsceneCode.localVariables.length = 0;
}
gdjs.endsceneCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.endsceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.05), (runtimeScene) => (gdjs.endsceneCode.asyncCallback17484940(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.endsceneCode.asyncCallback16380460 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.endsceneCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "finish", false);
}gdjs.endsceneCode.localVariables.length = 0;
}
gdjs.endsceneCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.endsceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.endsceneCode.asyncCallback16380460(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.endsceneCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "ERRSound3.mp3", 1, false, 100, 1);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.endsceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.endsceneCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.endsceneCode.GDNewSpriteObjects1.length;i<l;++i) {
    if ( gdjs.endsceneCode.GDNewSpriteObjects1[i].getBehavior("Animation").getAnimationName() == "3" ) {
        isConditionTrue_0 = true;
        gdjs.endsceneCode.GDNewSpriteObjects1[k] = gdjs.endsceneCode.GDNewSpriteObjects1[i];
        ++k;
    }
}
gdjs.endsceneCode.GDNewSpriteObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.endsceneCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.endsceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.endsceneCode.GDNewSpriteObjects1.length = 0;
gdjs.endsceneCode.GDNewSpriteObjects2.length = 0;
gdjs.endsceneCode.GDNewSpriteObjects3.length = 0;

gdjs.endsceneCode.eventsList3(runtimeScene);

return;

}

gdjs['endsceneCode'] = gdjs.endsceneCode;
