gdjs.jumpscare2Code = {};
gdjs.jumpscare2Code.localVariables = [];
gdjs.jumpscare2Code.GDNewSpriteObjects1= [];
gdjs.jumpscare2Code.GDNewSpriteObjects2= [];
gdjs.jumpscare2Code.GDNewSprite2Objects1= [];
gdjs.jumpscare2Code.GDNewSprite2Objects2= [];
gdjs.jumpscare2Code.GDNewSprite3Objects1= [];
gdjs.jumpscare2Code.GDNewSprite3Objects2= [];


gdjs.jumpscare2Code.asyncCallback11135548 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.jumpscare2Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "null", false);
}gdjs.jumpscare2Code.localVariables.length = 0;
}
gdjs.jumpscare2Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.jumpscare2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.jumpscare2Code.asyncCallback11135548(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.jumpscare2Code.eventsList1 = function(runtimeScene) {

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
gdjs.jumpscare2Code.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.jumpscare2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.jumpscare2Code.GDNewSpriteObjects1.length = 0;
gdjs.jumpscare2Code.GDNewSpriteObjects2.length = 0;
gdjs.jumpscare2Code.GDNewSprite2Objects1.length = 0;
gdjs.jumpscare2Code.GDNewSprite2Objects2.length = 0;
gdjs.jumpscare2Code.GDNewSprite3Objects1.length = 0;
gdjs.jumpscare2Code.GDNewSprite3Objects2.length = 0;

gdjs.jumpscare2Code.eventsList1(runtimeScene);

return;

}

gdjs['jumpscare2Code'] = gdjs.jumpscare2Code;
