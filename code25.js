gdjs.finishCode = {};
gdjs.finishCode.localVariables = [];
gdjs.finishCode.GDNewSpriteObjects1= [];
gdjs.finishCode.GDNewSpriteObjects2= [];


gdjs.finishCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Finish.mp3", 1, false, 100, 1);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isSoundOnChannelStopped(runtimeScene, 1);
if (isConditionTrue_0) {
{gdjs.evtsExt__MousePointerLock__ExitPointerLock.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "startscene", false);
}}

}


};

gdjs.finishCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.finishCode.GDNewSpriteObjects1.length = 0;
gdjs.finishCode.GDNewSpriteObjects2.length = 0;

gdjs.finishCode.eventsList0(runtimeScene);

return;

}

gdjs['finishCode'] = gdjs.finishCode;
