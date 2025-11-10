gdjs.level0Code = {};
gdjs.level0Code.localVariables = [];
gdjs.level0Code.GDplayerObjects1= [];
gdjs.level0Code.GDplayerObjects2= [];
gdjs.level0Code.GDfloorObjects1= [];
gdjs.level0Code.GDfloorObjects2= [];
gdjs.level0Code.GDbrickwallObjects1= [];
gdjs.level0Code.GDbrickwallObjects2= [];
gdjs.level0Code.GDwoodObjects1= [];
gdjs.level0Code.GDwoodObjects2= [];
gdjs.level0Code.GDbasic_9595guyObjects1= [];
gdjs.level0Code.GDbasic_9595guyObjects2= [];
gdjs.level0Code.GDbookObjects1= [];
gdjs.level0Code.GDbookObjects2= [];
gdjs.level0Code.GDnotebook_9595countObjects1= [];
gdjs.level0Code.GDnotebook_9595countObjects2= [];


gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level0Code.GDplayerObjects1});
gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDbrickwallObjects1Objects = Hashtable.newFrom({"brickwall": gdjs.level0Code.GDbrickwallObjects1});
gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDwoodObjects1Objects = Hashtable.newFrom({"wood": gdjs.level0Code.GDwoodObjects1});
gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level0Code.GDplayerObjects1});
gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDbookObjects1Objects = Hashtable.newFrom({"book": gdjs.level0Code.GDbookObjects1});
gdjs.level0Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].setAngle(gdjs.level0Code.GDplayerObjects1[i].getAngle() + (gdjs.evtsExt__MousePointerLock__MovementX.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) / 20));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)));
}
if (isConditionTrue_0) {
{gdjs.evtsExt__MousePointerLock__RequestPointerLock.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDplayerObjects1Objects, "", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + ((( gdjs.level0Code.GDplayerObjects1.length === 0 ) ? 0 :gdjs.level0Code.GDplayerObjects1[0].getBehavior("Object3D").getDepth())), "", 0);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("brickwall"), gdjs.level0Code.GDbrickwallObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDbrickwallObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("wood"), gdjs.level0Code.GDwoodObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDwoodObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveForwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveBackwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveLeftKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveRightKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);
{for(var i = 0, len = gdjs.level0Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level0Code.GDplayerObjects1[i].getBehavior("Jump3D").SimulateJumpKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "school.mp3", true, 100, 1);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "edf47bb4-2e0b-4559-82be-ad1eb27b870a.wav", 1, false, 60, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("book"), gdjs.level0Code.GDbookObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level0Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDplayerObjects1Objects, gdjs.level0Code.mapOfGDgdjs_9546level0Code_9546GDbookObjects1Objects, 310, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "yctp1", false);
}}

}


};

gdjs.level0Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.level0Code.GDplayerObjects1.length = 0;
gdjs.level0Code.GDplayerObjects2.length = 0;
gdjs.level0Code.GDfloorObjects1.length = 0;
gdjs.level0Code.GDfloorObjects2.length = 0;
gdjs.level0Code.GDbrickwallObjects1.length = 0;
gdjs.level0Code.GDbrickwallObjects2.length = 0;
gdjs.level0Code.GDwoodObjects1.length = 0;
gdjs.level0Code.GDwoodObjects2.length = 0;
gdjs.level0Code.GDbasic_9595guyObjects1.length = 0;
gdjs.level0Code.GDbasic_9595guyObjects2.length = 0;
gdjs.level0Code.GDbookObjects1.length = 0;
gdjs.level0Code.GDbookObjects2.length = 0;
gdjs.level0Code.GDnotebook_9595countObjects1.length = 0;
gdjs.level0Code.GDnotebook_9595countObjects2.length = 0;

gdjs.level0Code.eventsList0(runtimeScene);

return;

}

gdjs['level0Code'] = gdjs.level0Code;
