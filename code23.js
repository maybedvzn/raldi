gdjs.bookmessageCode = {};
gdjs.bookmessageCode.localVariables = [];
gdjs.bookmessageCode.GDNewSpriteObjects1= [];
gdjs.bookmessageCode.GDNewSpriteObjects2= [];
gdjs.bookmessageCode.GDNewTextObjects1= [];
gdjs.bookmessageCode.GDNewTextObjects2= [];


gdjs.bookmessageCode.asyncCallback19659484 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.bookmessageCode.localVariables);
{gdjs.evtsExt__MousePointerLock__ExitPointerLock.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "startscene", false);
}gdjs.bookmessageCode.localVariables.length = 0;
}
gdjs.bookmessageCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.bookmessageCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(6), (runtimeScene) => (gdjs.bookmessageCode.asyncCallback19659484(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.bookmessageCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.bookmessageCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "book message.wav", false, 100, 1);
}}

}


};

gdjs.bookmessageCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.bookmessageCode.GDNewSpriteObjects1.length = 0;
gdjs.bookmessageCode.GDNewSpriteObjects2.length = 0;
gdjs.bookmessageCode.GDNewTextObjects1.length = 0;
gdjs.bookmessageCode.GDNewTextObjects2.length = 0;

gdjs.bookmessageCode.eventsList1(runtimeScene);

return;

}

gdjs['bookmessageCode'] = gdjs.bookmessageCode;
