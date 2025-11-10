gdjs.level2aCode = {};
gdjs.level2aCode.localVariables = [];
gdjs.level2aCode.GDplayerObjects1= [];
gdjs.level2aCode.GDplayerObjects2= [];
gdjs.level2aCode.GDfloorObjects1= [];
gdjs.level2aCode.GDfloorObjects2= [];
gdjs.level2aCode.GDbrickwallObjects1= [];
gdjs.level2aCode.GDbrickwallObjects2= [];
gdjs.level2aCode.GDwoodObjects1= [];
gdjs.level2aCode.GDwoodObjects2= [];
gdjs.level2aCode.GDbasic_9595guyObjects1= [];
gdjs.level2aCode.GDbasic_9595guyObjects2= [];
gdjs.level2aCode.GDbookObjects1= [];
gdjs.level2aCode.GDbookObjects2= [];
gdjs.level2aCode.GDnotebook_9595countObjects1= [];
gdjs.level2aCode.GDnotebook_9595countObjects2= [];
gdjs.level2aCode.GDbaldiappearObjects1= [];
gdjs.level2aCode.GDbaldiappearObjects2= [];


gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2aCode.GDplayerObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbrickwallObjects1Objects = Hashtable.newFrom({"brickwall": gdjs.level2aCode.GDbrickwallObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDwoodObjects1Objects = Hashtable.newFrom({"wood": gdjs.level2aCode.GDwoodObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2aCode.GDplayerObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbookObjects1Objects = Hashtable.newFrom({"book": gdjs.level2aCode.GDbookObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2aCode.GDplayerObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbaldiappearObjects1Objects = Hashtable.newFrom({"baldiappear": gdjs.level2aCode.GDbaldiappearObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbasic_95959595guyObjects1Objects = Hashtable.newFrom({"basic_guy": gdjs.level2aCode.GDbasic_9595guyObjects1});
gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2aCode.GDplayerObjects1});
gdjs.level2aCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].setAngle(gdjs.level2aCode.GDplayerObjects1[i].getAngle() + (gdjs.evtsExt__MousePointerLock__MovementX.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) / 20));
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
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects, "", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + ((( gdjs.level2aCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.level2aCode.GDplayerObjects1[0].getBehavior("Object3D").getDepth())), "", 0);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("brickwall"), gdjs.level2aCode.GDbrickwallObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbrickwallObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("wood"), gdjs.level2aCode.GDwoodObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDwoodObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveForwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveBackwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveLeftKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveRightKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDplayerObjects1[i].getBehavior("Jump3D").SimulateJumpKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "schoola.mp3", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("book"), gdjs.level2aCode.GDbookObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects, gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbookObjects1Objects, 310, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "yctp2", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("baldiappear"), gdjs.level2aCode.GDbaldiappearObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects, gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbaldiappearObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.level2aCode.GDbaldiappearObjects1 */
gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2aCode.GDbasic_9595guyObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDbaldiappearObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDbaldiappearObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.level2aCode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDbasic_9595guyObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2aCode.GDbasic_9595guyObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDbasic_9595guyObjects1[i].hide();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2aCode.GDbasic_9595guyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2aCode.GDbasic_9595guyObjects1.length;i<l;++i) {
    if ( gdjs.level2aCode.GDbasic_9595guyObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.level2aCode.GDbasic_9595guyObjects1[k] = gdjs.level2aCode.GDbasic_9595guyObjects1[i];
        ++k;
    }
}
gdjs.level2aCode.GDbasic_9595guyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.level2aCode.GDbasic_9595guyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2aCode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.level2aCode.GDbasic_9595guyObjects1[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.level2aCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.level2aCode.GDplayerObjects1[0].getX()), (( gdjs.level2aCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.level2aCode.GDplayerObjects1[0].getY()));
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "output - 2024-07-31T212529.468.wav", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2aCode.GDbasic_9595guyObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2aCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDbasic_95959595guyObjects1Objects, gdjs.level2aCode.mapOfGDgdjs_9546level2aCode_9546GDplayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level2b", false);
}}

}


};

gdjs.level2aCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.level2aCode.GDplayerObjects1.length = 0;
gdjs.level2aCode.GDplayerObjects2.length = 0;
gdjs.level2aCode.GDfloorObjects1.length = 0;
gdjs.level2aCode.GDfloorObjects2.length = 0;
gdjs.level2aCode.GDbrickwallObjects1.length = 0;
gdjs.level2aCode.GDbrickwallObjects2.length = 0;
gdjs.level2aCode.GDwoodObjects1.length = 0;
gdjs.level2aCode.GDwoodObjects2.length = 0;
gdjs.level2aCode.GDbasic_9595guyObjects1.length = 0;
gdjs.level2aCode.GDbasic_9595guyObjects2.length = 0;
gdjs.level2aCode.GDbookObjects1.length = 0;
gdjs.level2aCode.GDbookObjects2.length = 0;
gdjs.level2aCode.GDnotebook_9595countObjects1.length = 0;
gdjs.level2aCode.GDnotebook_9595countObjects2.length = 0;
gdjs.level2aCode.GDbaldiappearObjects1.length = 0;
gdjs.level2aCode.GDbaldiappearObjects2.length = 0;

gdjs.level2aCode.eventsList0(runtimeScene);

return;

}

gdjs['level2aCode'] = gdjs.level2aCode;
