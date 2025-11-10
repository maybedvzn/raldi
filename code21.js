gdjs.jumpscareCode = {};
gdjs.jumpscareCode.localVariables = [];
gdjs.jumpscareCode.GDNewSpriteObjects1= [];
gdjs.jumpscareCode.GDNewSpriteObjects2= [];
gdjs.jumpscareCode.GDNewSprite2Objects1= [];
gdjs.jumpscareCode.GDNewSprite2Objects2= [];


gdjs.jumpscareCode.asyncCallback19646644 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.jumpscareCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level4", false);
}gdjs.jumpscareCode.localVariables.length = 0;
}
gdjs.jumpscareCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.jumpscareCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.jumpscareCode.asyncCallback19646644(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.jumpscareCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.sound.playSound(runtimeScene, "output - 2024-07-31T213237.058.wav", true, 100, 1);
}}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.jumpscareCode.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.jumpscareCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.jumpscareCode.GDNewSpriteObjects1.length = 0;
gdjs.jumpscareCode.GDNewSpriteObjects2.length = 0;
gdjs.jumpscareCode.GDNewSprite2Objects1.length = 0;
gdjs.jumpscareCode.GDNewSprite2Objects2.length = 0;

gdjs.jumpscareCode.eventsList1(runtimeScene);

return;

}

gdjs['jumpscareCode'] = gdjs.jumpscareCode;
