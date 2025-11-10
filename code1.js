gdjs.levelanjoCode = {};
gdjs.levelanjoCode.localVariables = [];
gdjs.levelanjoCode.GDplayerObjects1= [];
gdjs.levelanjoCode.GDplayerObjects2= [];
gdjs.levelanjoCode.GDfloorObjects1= [];
gdjs.levelanjoCode.GDfloorObjects2= [];
gdjs.levelanjoCode.GDbrickwallObjects1= [];
gdjs.levelanjoCode.GDbrickwallObjects2= [];
gdjs.levelanjoCode.GDwoodObjects1= [];
gdjs.levelanjoCode.GDwoodObjects2= [];
gdjs.levelanjoCode.GDbasic_9595guyObjects1= [];
gdjs.levelanjoCode.GDbasic_9595guyObjects2= [];
gdjs.levelanjoCode.GDbookObjects1= [];
gdjs.levelanjoCode.GDbookObjects2= [];
gdjs.levelanjoCode.GDnotebook_9595countObjects1= [];
gdjs.levelanjoCode.GDnotebook_9595countObjects2= [];
gdjs.levelanjoCode.GDheybaldiObjects1= [];
gdjs.levelanjoCode.GDheybaldiObjects2= [];
gdjs.levelanjoCode.GDchar1Objects1= [];
gdjs.levelanjoCode.GDchar1Objects2= [];
gdjs.levelanjoCode.GDchar2Objects1= [];
gdjs.levelanjoCode.GDchar2Objects2= [];
gdjs.levelanjoCode.GDchar3Objects1= [];
gdjs.levelanjoCode.GDchar3Objects2= [];
gdjs.levelanjoCode.GDchar4Objects1= [];
gdjs.levelanjoCode.GDchar4Objects2= [];
gdjs.levelanjoCode.GDchar5Objects1= [];
gdjs.levelanjoCode.GDchar5Objects2= [];
gdjs.levelanjoCode.GDchar6Objects1= [];
gdjs.levelanjoCode.GDchar6Objects2= [];
gdjs.levelanjoCode.GDchar7Objects1= [];
gdjs.levelanjoCode.GDchar7Objects2= [];
gdjs.levelanjoCode.GDchar8Objects1= [];
gdjs.levelanjoCode.GDchar8Objects2= [];
gdjs.levelanjoCode.GDchar9Objects1= [];
gdjs.levelanjoCode.GDchar9Objects2= [];
gdjs.levelanjoCode.GDchar10Objects1= [];
gdjs.levelanjoCode.GDchar10Objects2= [];
gdjs.levelanjoCode.GDsodaObjects1= [];
gdjs.levelanjoCode.GDsodaObjects2= [];
gdjs.levelanjoCode.GDjoeObjects1= [];
gdjs.levelanjoCode.GDjoeObjects2= [];


gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.levelanjoCode.GDplayerObjects1});
gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDbrickwallObjects1Objects = Hashtable.newFrom({"brickwall": gdjs.levelanjoCode.GDbrickwallObjects1});
gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDwoodObjects1Objects = Hashtable.newFrom({"wood": gdjs.levelanjoCode.GDwoodObjects1});
gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.levelanjoCode.GDplayerObjects1});
gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDbookObjects1Objects = Hashtable.newFrom({"book": gdjs.levelanjoCode.GDbookObjects1});
gdjs.levelanjoCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].setAngle(gdjs.levelanjoCode.GDplayerObjects1[i].getAngle() + (gdjs.evtsExt__MousePointerLock__MovementX.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) / 20));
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
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDplayerObjects1Objects, "", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + ((( gdjs.levelanjoCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.levelanjoCode.GDplayerObjects1[0].getBehavior("Object3D").getDepth())), "", 0);
}{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Object3D").setRotationY(gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Object3D").getRotationY() + (gdjs.evtsExt__MousePointerLock__MovementY.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) / 20));
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("brickwall"), gdjs.levelanjoCode.GDbrickwallObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDbrickwallObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("wood"), gdjs.levelanjoCode.GDwoodObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDwoodObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveForwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveBackwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveLeftKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveRightKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Jump3D").SimulateJumpKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "recording-21-5-2024 22_31_39.wav", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("book"), gdjs.levelanjoCode.GDbookObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDplayerObjects1Objects, gdjs.levelanjoCode.mapOfGDgdjs_9546levelanjoCode_9546GDbookObjects1Objects, 310, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "bookmessage", false);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Object3D").setRotationY(gdjs.evtTools.common.clamp((gdjs.levelanjoCode.GDplayerObjects1[i].getBehavior("Object3D").getRotationY()), -(55), 55));
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.levelanjoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.levelanjoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.levelanjoCode.GDplayerObjects1[i].hide();
}
}}

}


};

gdjs.levelanjoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.levelanjoCode.GDplayerObjects1.length = 0;
gdjs.levelanjoCode.GDplayerObjects2.length = 0;
gdjs.levelanjoCode.GDfloorObjects1.length = 0;
gdjs.levelanjoCode.GDfloorObjects2.length = 0;
gdjs.levelanjoCode.GDbrickwallObjects1.length = 0;
gdjs.levelanjoCode.GDbrickwallObjects2.length = 0;
gdjs.levelanjoCode.GDwoodObjects1.length = 0;
gdjs.levelanjoCode.GDwoodObjects2.length = 0;
gdjs.levelanjoCode.GDbasic_9595guyObjects1.length = 0;
gdjs.levelanjoCode.GDbasic_9595guyObjects2.length = 0;
gdjs.levelanjoCode.GDbookObjects1.length = 0;
gdjs.levelanjoCode.GDbookObjects2.length = 0;
gdjs.levelanjoCode.GDnotebook_9595countObjects1.length = 0;
gdjs.levelanjoCode.GDnotebook_9595countObjects2.length = 0;
gdjs.levelanjoCode.GDheybaldiObjects1.length = 0;
gdjs.levelanjoCode.GDheybaldiObjects2.length = 0;
gdjs.levelanjoCode.GDchar1Objects1.length = 0;
gdjs.levelanjoCode.GDchar1Objects2.length = 0;
gdjs.levelanjoCode.GDchar2Objects1.length = 0;
gdjs.levelanjoCode.GDchar2Objects2.length = 0;
gdjs.levelanjoCode.GDchar3Objects1.length = 0;
gdjs.levelanjoCode.GDchar3Objects2.length = 0;
gdjs.levelanjoCode.GDchar4Objects1.length = 0;
gdjs.levelanjoCode.GDchar4Objects2.length = 0;
gdjs.levelanjoCode.GDchar5Objects1.length = 0;
gdjs.levelanjoCode.GDchar5Objects2.length = 0;
gdjs.levelanjoCode.GDchar6Objects1.length = 0;
gdjs.levelanjoCode.GDchar6Objects2.length = 0;
gdjs.levelanjoCode.GDchar7Objects1.length = 0;
gdjs.levelanjoCode.GDchar7Objects2.length = 0;
gdjs.levelanjoCode.GDchar8Objects1.length = 0;
gdjs.levelanjoCode.GDchar8Objects2.length = 0;
gdjs.levelanjoCode.GDchar9Objects1.length = 0;
gdjs.levelanjoCode.GDchar9Objects2.length = 0;
gdjs.levelanjoCode.GDchar10Objects1.length = 0;
gdjs.levelanjoCode.GDchar10Objects2.length = 0;
gdjs.levelanjoCode.GDsodaObjects1.length = 0;
gdjs.levelanjoCode.GDsodaObjects2.length = 0;
gdjs.levelanjoCode.GDjoeObjects1.length = 0;
gdjs.levelanjoCode.GDjoeObjects2.length = 0;

gdjs.levelanjoCode.eventsList0(runtimeScene);

return;

}

gdjs['levelanjoCode'] = gdjs.levelanjoCode;
