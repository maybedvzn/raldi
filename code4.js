gdjs.level2bCode = {};
gdjs.level2bCode.localVariables = [];
gdjs.level2bCode.GDplayerObjects1= [];
gdjs.level2bCode.GDplayerObjects2= [];
gdjs.level2bCode.GDfloorObjects1= [];
gdjs.level2bCode.GDfloorObjects2= [];
gdjs.level2bCode.GDbrickwallObjects1= [];
gdjs.level2bCode.GDbrickwallObjects2= [];
gdjs.level2bCode.GDwoodObjects1= [];
gdjs.level2bCode.GDwoodObjects2= [];
gdjs.level2bCode.GDbasic_9595guyObjects1= [];
gdjs.level2bCode.GDbasic_9595guyObjects2= [];
gdjs.level2bCode.GDbookObjects1= [];
gdjs.level2bCode.GDbookObjects2= [];
gdjs.level2bCode.GDnotebook_9595countObjects1= [];
gdjs.level2bCode.GDnotebook_9595countObjects2= [];
gdjs.level2bCode.GDbaldiappearObjects1= [];
gdjs.level2bCode.GDbaldiappearObjects2= [];
gdjs.level2bCode.GDhead_9595basicObjects1= [];
gdjs.level2bCode.GDhead_9595basicObjects2= [];
gdjs.level2bCode.GDhuggerbotObjects1= [];
gdjs.level2bCode.GDhuggerbotObjects2= [];
gdjs.level2bCode.GDbuttonObjects1= [];
gdjs.level2bCode.GDbuttonObjects2= [];
gdjs.level2bCode.GDwalllockObjects1= [];
gdjs.level2bCode.GDwalllockObjects2= [];
gdjs.level2bCode.GDNewSprite3DObjects1= [];
gdjs.level2bCode.GDNewSprite3DObjects2= [];
gdjs.level2bCode.GDaddbuttonfloorObjects1= [];
gdjs.level2bCode.GDaddbuttonfloorObjects2= [];
gdjs.level2bCode.GDbook2Objects1= [];
gdjs.level2bCode.GDbook2Objects2= [];
gdjs.level2bCode.GDfadescreenObjects1= [];
gdjs.level2bCode.GDfadescreenObjects2= [];


gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2bCode.GDplayerObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbrickwallObjects1Objects = Hashtable.newFrom({"brickwall": gdjs.level2bCode.GDbrickwallObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDwoodObjects1Objects = Hashtable.newFrom({"wood": gdjs.level2bCode.GDwoodObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDwalllockObjects1Objects = Hashtable.newFrom({"walllock": gdjs.level2bCode.GDwalllockObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2bCode.GDplayerObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbookObjects1Objects = Hashtable.newFrom({"book": gdjs.level2bCode.GDbookObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2bCode.GDplayerObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbook2Objects1Objects = Hashtable.newFrom({"book2": gdjs.level2bCode.GDbook2Objects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2bCode.GDplayerObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbaldiappearObjects1Objects = Hashtable.newFrom({"baldiappear": gdjs.level2bCode.GDbaldiappearObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbasic_95959595guyObjects1Objects = Hashtable.newFrom({"basic_guy": gdjs.level2bCode.GDbasic_9595guyObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2bCode.GDplayerObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2bCode.GDplayerObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbuttonObjects1Objects = Hashtable.newFrom({"button": gdjs.level2bCode.GDbuttonObjects1});
gdjs.level2bCode.asyncCallback18752284 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.level2bCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("button"), gdjs.level2bCode.GDbuttonObjects2);

{gdjs.evtTools.sound.playSound(runtimeScene, "Click.mp3", false, 100, 1);
}{for(var i = 0, len = gdjs.level2bCode.GDbuttonObjects2.length ;i < len;++i) {
    gdjs.level2bCode.GDbuttonObjects2[i].getBehavior("Animation").setAnimationName("buttonidle");
}
}gdjs.level2bCode.localVariables.length = 0;
}
gdjs.level2bCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.level2bCode.localVariables);
for (const obj of gdjs.level2bCode.GDbuttonObjects1) asyncObjectsList.addObject("button", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4.3), (runtimeScene) => (gdjs.level2bCode.asyncCallback18752284(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.level2bCode.GDplayerObjects1});
gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDaddbuttonfloorObjects1Objects = Hashtable.newFrom({"addbuttonfloor": gdjs.level2bCode.GDaddbuttonfloorObjects1});
gdjs.level2bCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].setAngle(gdjs.level2bCode.GDplayerObjects1[i].getAngle() + (gdjs.evtsExt__MousePointerLock__MovementX.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) / 20));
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
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects, "", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + ((( gdjs.level2bCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.level2bCode.GDplayerObjects1[0].getBehavior("Object3D").getDepth())), "", 0);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("brickwall"), gdjs.level2bCode.GDbrickwallObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbrickwallObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("wood"), gdjs.level2bCode.GDwoodObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDwoodObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("walllock"), gdjs.level2bCode.GDwalllockObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2bCode.GDwalllockObjects1.length;i<l;++i) {
    if ( gdjs.level2bCode.GDwalllockObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.level2bCode.GDwalllockObjects1[k] = gdjs.level2bCode.GDwalllockObjects1[i];
        ++k;
    }
}
gdjs.level2bCode.GDwalllockObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
/* Reuse gdjs.level2bCode.GDwalllockObjects1 */
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDwalllockObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveForwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveBackwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveLeftKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveRightKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDplayerObjects1[i].getBehavior("Jump3D").SimulateJumpKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "aimbencea.mp3", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("book"), gdjs.level2bCode.GDbookObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects, gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbookObjects1Objects, 310, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "yctp3", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("book2"), gdjs.level2bCode.GDbook2Objects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects, gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbook2Objects1Objects, 310, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "yctpsecret", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("baldiappear"), gdjs.level2bCode.GDbaldiappearObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects, gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbaldiappearObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.level2bCode.GDbaldiappearObjects1 */
gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2bCode.GDbasic_9595guyObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDbaldiappearObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDbaldiappearObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.level2bCode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDbasic_9595guyObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2bCode.GDbasic_9595guyObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDbasic_9595guyObjects1[i].hide();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2bCode.GDbasic_9595guyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2bCode.GDbasic_9595guyObjects1.length;i<l;++i) {
    if ( gdjs.level2bCode.GDbasic_9595guyObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.level2bCode.GDbasic_9595guyObjects1[k] = gdjs.level2bCode.GDbasic_9595guyObjects1[i];
        ++k;
    }
}
gdjs.level2bCode.GDbasic_9595guyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.level2bCode.GDbasic_9595guyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDbasic_9595guyObjects1[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.level2bCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.level2bCode.GDplayerObjects1[0].getX()), (( gdjs.level2bCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.level2bCode.GDplayerObjects1[0].getY()));
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "output - 2024-07-31T212529.468.wav", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.level2bCode.GDbasic_9595guyObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbasic_95959595guyObjects1Objects, gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "jumpscare", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.level2bCode.GDbuttonObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects, gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDbuttonObjects1Objects, 350, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2bCode.GDbuttonObjects1.length;i<l;++i) {
    if ( gdjs.level2bCode.GDbuttonObjects1[i].getBehavior("Animation").getAnimationName() == "buttonidle" ) {
        isConditionTrue_0 = true;
        gdjs.level2bCode.GDbuttonObjects1[k] = gdjs.level2bCode.GDbuttonObjects1[i];
        ++k;
    }
}
gdjs.level2bCode.GDbuttonObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.level2bCode.GDbuttonObjects1 */
{for(var i = 0, len = gdjs.level2bCode.GDbuttonObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDbuttonObjects1[i].getBehavior("Animation").setAnimationName("buttonclicked");
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "Click.mp3", false, 100, 1);
}
{ //Subevents
gdjs.level2bCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.level2bCode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2bCode.GDbuttonObjects1.length;i<l;++i) {
    if ( gdjs.level2bCode.GDbuttonObjects1[i].getBehavior("Animation").getAnimationName() == "buttonclicked" ) {
        isConditionTrue_0 = true;
        gdjs.level2bCode.GDbuttonObjects1[k] = gdjs.level2bCode.GDbuttonObjects1[i];
        ++k;
    }
}
gdjs.level2bCode.GDbuttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("walllock"), gdjs.level2bCode.GDwalllockObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDwalllockObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDwalllockObjects1[i].hide();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.level2bCode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level2bCode.GDbuttonObjects1.length;i<l;++i) {
    if ( gdjs.level2bCode.GDbuttonObjects1[i].getBehavior("Animation").getAnimationName() == "buttonidle" ) {
        isConditionTrue_0 = true;
        gdjs.level2bCode.GDbuttonObjects1[k] = gdjs.level2bCode.GDbuttonObjects1[i];
        ++k;
    }
}
gdjs.level2bCode.GDbuttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("walllock"), gdjs.level2bCode.GDwalllockObjects1);
{for(var i = 0, len = gdjs.level2bCode.GDwalllockObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDwalllockObjects1[i].hide(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("addbuttonfloor"), gdjs.level2bCode.GDaddbuttonfloorObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.level2bCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDplayerObjects1Objects, gdjs.level2bCode.mapOfGDgdjs_9546level2bCode_9546GDaddbuttonfloorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(18755372);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.level2bCode.GDaddbuttonfloorObjects1 */
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.level2bCode.GDbuttonObjects1);
{gdjs.evtTools.sound.playSound(runtimeScene, "Click.mp3", false, 100, 1);
}{for(var i = 0, len = gdjs.level2bCode.GDbuttonObjects1.length ;i < len;++i) {
    gdjs.level2bCode.GDbuttonObjects1[i].putAround((( gdjs.level2bCode.GDaddbuttonfloorObjects1.length === 0 ) ? 0 :gdjs.level2bCode.GDaddbuttonfloorObjects1[0].getCenterXInScene()), (( gdjs.level2bCode.GDaddbuttonfloorObjects1.length === 0 ) ? 0 :gdjs.level2bCode.GDaddbuttonfloorObjects1[0].getCenterYInScene()), gdjs.randomWithStep(40, 200, 0), gdjs.randomWithStep(10, 70, 0));
}
}}

}


};

gdjs.level2bCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.level2bCode.GDplayerObjects1.length = 0;
gdjs.level2bCode.GDplayerObjects2.length = 0;
gdjs.level2bCode.GDfloorObjects1.length = 0;
gdjs.level2bCode.GDfloorObjects2.length = 0;
gdjs.level2bCode.GDbrickwallObjects1.length = 0;
gdjs.level2bCode.GDbrickwallObjects2.length = 0;
gdjs.level2bCode.GDwoodObjects1.length = 0;
gdjs.level2bCode.GDwoodObjects2.length = 0;
gdjs.level2bCode.GDbasic_9595guyObjects1.length = 0;
gdjs.level2bCode.GDbasic_9595guyObjects2.length = 0;
gdjs.level2bCode.GDbookObjects1.length = 0;
gdjs.level2bCode.GDbookObjects2.length = 0;
gdjs.level2bCode.GDnotebook_9595countObjects1.length = 0;
gdjs.level2bCode.GDnotebook_9595countObjects2.length = 0;
gdjs.level2bCode.GDbaldiappearObjects1.length = 0;
gdjs.level2bCode.GDbaldiappearObjects2.length = 0;
gdjs.level2bCode.GDhead_9595basicObjects1.length = 0;
gdjs.level2bCode.GDhead_9595basicObjects2.length = 0;
gdjs.level2bCode.GDhuggerbotObjects1.length = 0;
gdjs.level2bCode.GDhuggerbotObjects2.length = 0;
gdjs.level2bCode.GDbuttonObjects1.length = 0;
gdjs.level2bCode.GDbuttonObjects2.length = 0;
gdjs.level2bCode.GDwalllockObjects1.length = 0;
gdjs.level2bCode.GDwalllockObjects2.length = 0;
gdjs.level2bCode.GDNewSprite3DObjects1.length = 0;
gdjs.level2bCode.GDNewSprite3DObjects2.length = 0;
gdjs.level2bCode.GDaddbuttonfloorObjects1.length = 0;
gdjs.level2bCode.GDaddbuttonfloorObjects2.length = 0;
gdjs.level2bCode.GDbook2Objects1.length = 0;
gdjs.level2bCode.GDbook2Objects2.length = 0;
gdjs.level2bCode.GDfadescreenObjects1.length = 0;
gdjs.level2bCode.GDfadescreenObjects2.length = 0;

gdjs.level2bCode.eventsList1(runtimeScene);

return;

}

gdjs['level2bCode'] = gdjs.level2bCode;
