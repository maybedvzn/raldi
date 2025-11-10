gdjs.PURPLECode = {};
gdjs.PURPLECode.localVariables = [];
gdjs.PURPLECode.GDplayerObjects1= [];
gdjs.PURPLECode.GDplayerObjects2= [];
gdjs.PURPLECode.GDfloorObjects1= [];
gdjs.PURPLECode.GDfloorObjects2= [];
gdjs.PURPLECode.GDbrickwallObjects1= [];
gdjs.PURPLECode.GDbrickwallObjects2= [];
gdjs.PURPLECode.GDwoodObjects1= [];
gdjs.PURPLECode.GDwoodObjects2= [];
gdjs.PURPLECode.GDbasic_9595guyObjects1= [];
gdjs.PURPLECode.GDbasic_9595guyObjects2= [];
gdjs.PURPLECode.GDbookObjects1= [];
gdjs.PURPLECode.GDbookObjects2= [];
gdjs.PURPLECode.GDnotebook_9595countObjects1= [];
gdjs.PURPLECode.GDnotebook_9595countObjects2= [];
gdjs.PURPLECode.GDbaldiappearObjects1= [];
gdjs.PURPLECode.GDbaldiappearObjects2= [];
gdjs.PURPLECode.GDhead_9595basicObjects1= [];
gdjs.PURPLECode.GDhead_9595basicObjects2= [];
gdjs.PURPLECode.GDhuggerbotObjects1= [];
gdjs.PURPLECode.GDhuggerbotObjects2= [];
gdjs.PURPLECode.GDbuttonObjects1= [];
gdjs.PURPLECode.GDbuttonObjects2= [];
gdjs.PURPLECode.GDwalllockObjects1= [];
gdjs.PURPLECode.GDwalllockObjects2= [];
gdjs.PURPLECode.GDNewSprite3DObjects1= [];
gdjs.PURPLECode.GDNewSprite3DObjects2= [];
gdjs.PURPLECode.GDaddbuttonfloorObjects1= [];
gdjs.PURPLECode.GDaddbuttonfloorObjects2= [];
gdjs.PURPLECode.GDbook2Objects1= [];
gdjs.PURPLECode.GDbook2Objects2= [];
gdjs.PURPLECode.GDfadescreenObjects1= [];
gdjs.PURPLECode.GDfadescreenObjects2= [];
gdjs.PURPLECode.GDNewTextObjects1= [];
gdjs.PURPLECode.GDNewTextObjects2= [];


gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.PURPLECode.GDplayerObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbrickwallObjects1Objects = Hashtable.newFrom({"brickwall": gdjs.PURPLECode.GDbrickwallObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDwoodObjects1Objects = Hashtable.newFrom({"wood": gdjs.PURPLECode.GDwoodObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDwalllockObjects1Objects = Hashtable.newFrom({"walllock": gdjs.PURPLECode.GDwalllockObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.PURPLECode.GDplayerObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbookObjects1Objects = Hashtable.newFrom({"book": gdjs.PURPLECode.GDbookObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.PURPLECode.GDplayerObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbook2Objects1Objects = Hashtable.newFrom({"book2": gdjs.PURPLECode.GDbook2Objects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.PURPLECode.GDplayerObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbaldiappearObjects1Objects = Hashtable.newFrom({"baldiappear": gdjs.PURPLECode.GDbaldiappearObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbasic_95959595guyObjects1Objects = Hashtable.newFrom({"basic_guy": gdjs.PURPLECode.GDbasic_9595guyObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.PURPLECode.GDplayerObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.PURPLECode.GDplayerObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbuttonObjects1Objects = Hashtable.newFrom({"button": gdjs.PURPLECode.GDbuttonObjects1});
gdjs.PURPLECode.asyncCallback12082812 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.PURPLECode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("button"), gdjs.PURPLECode.GDbuttonObjects2);

{gdjs.evtTools.sound.playSound(runtimeScene, "Click.mp3", false, 100, 1);
}{for(var i = 0, len = gdjs.PURPLECode.GDbuttonObjects2.length ;i < len;++i) {
    gdjs.PURPLECode.GDbuttonObjects2[i].getBehavior("Animation").setAnimationName("buttonidle");
}
}gdjs.PURPLECode.localVariables.length = 0;
}
gdjs.PURPLECode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.PURPLECode.localVariables);
for (const obj of gdjs.PURPLECode.GDbuttonObjects1) asyncObjectsList.addObject("button", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4.3), (runtimeScene) => (gdjs.PURPLECode.asyncCallback12082812(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.PURPLECode.GDplayerObjects1});
gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDaddbuttonfloorObjects1Objects = Hashtable.newFrom({"addbuttonfloor": gdjs.PURPLECode.GDaddbuttonfloorObjects1});
gdjs.PURPLECode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].setAngle(gdjs.PURPLECode.GDplayerObjects1[i].getAngle() + (gdjs.evtsExt__MousePointerLock__MovementX.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) / 20));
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
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects, "", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + ((( gdjs.PURPLECode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.PURPLECode.GDplayerObjects1[0].getBehavior("Object3D").getDepth())), "", 0);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("brickwall"), gdjs.PURPLECode.GDbrickwallObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbrickwallObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("wood"), gdjs.PURPLECode.GDwoodObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDwoodObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("walllock"), gdjs.PURPLECode.GDwalllockObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PURPLECode.GDwalllockObjects1.length;i<l;++i) {
    if ( gdjs.PURPLECode.GDwalllockObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.PURPLECode.GDwalllockObjects1[k] = gdjs.PURPLECode.GDwalllockObjects1[i];
        ++k;
    }
}
gdjs.PURPLECode.GDwalllockObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
/* Reuse gdjs.PURPLECode.GDwalllockObjects1 */
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Jump3D").SeparateFromPlatforms(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDwalllockObjects1Objects, "Object3D", (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveForwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveBackwardKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveLeftKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Walk3D").SimulateMoveRightKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDplayerObjects1[i].getBehavior("Jump3D").SimulateJumpKey((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "WELCOME TO THE PURPLE LAND.mp3", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("book"), gdjs.PURPLECode.GDbookObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects, gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbookObjects1Objects, 310, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "finish", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("book2"), gdjs.PURPLECode.GDbook2Objects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects, gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbook2Objects1Objects, 310, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "yctpsecret", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("baldiappear"), gdjs.PURPLECode.GDbaldiappearObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects, gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbaldiappearObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PURPLECode.GDbaldiappearObjects1 */
gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.PURPLECode.GDbasic_9595guyObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDbaldiappearObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDbaldiappearObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.PURPLECode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDbasic_9595guyObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.PURPLECode.GDbasic_9595guyObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDbasic_9595guyObjects1[i].hide();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.PURPLECode.GDbasic_9595guyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PURPLECode.GDbasic_9595guyObjects1.length;i<l;++i) {
    if ( gdjs.PURPLECode.GDbasic_9595guyObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.PURPLECode.GDbasic_9595guyObjects1[k] = gdjs.PURPLECode.GDbasic_9595guyObjects1[i];
        ++k;
    }
}
gdjs.PURPLECode.GDbasic_9595guyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PURPLECode.GDbasic_9595guyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDbasic_9595guyObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDbasic_9595guyObjects1[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.PURPLECode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.PURPLECode.GDplayerObjects1[0].getX()), (( gdjs.PURPLECode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.PURPLECode.GDplayerObjects1[0].getY()));
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "output - 2024-07-31T212529.468.wav", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("basic_guy"), gdjs.PURPLECode.GDbasic_9595guyObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbasic_95959595guyObjects1Objects, gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "jumpscare", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.PURPLECode.GDbuttonObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects, gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDbuttonObjects1Objects, 350, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PURPLECode.GDbuttonObjects1.length;i<l;++i) {
    if ( gdjs.PURPLECode.GDbuttonObjects1[i].getBehavior("Animation").getAnimationName() == "buttonidle" ) {
        isConditionTrue_0 = true;
        gdjs.PURPLECode.GDbuttonObjects1[k] = gdjs.PURPLECode.GDbuttonObjects1[i];
        ++k;
    }
}
gdjs.PURPLECode.GDbuttonObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PURPLECode.GDbuttonObjects1 */
{for(var i = 0, len = gdjs.PURPLECode.GDbuttonObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDbuttonObjects1[i].getBehavior("Animation").setAnimationName("buttonclicked");
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "Click.mp3", false, 100, 1);
}
{ //Subevents
gdjs.PURPLECode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.PURPLECode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PURPLECode.GDbuttonObjects1.length;i<l;++i) {
    if ( gdjs.PURPLECode.GDbuttonObjects1[i].getBehavior("Animation").getAnimationName() == "buttonclicked" ) {
        isConditionTrue_0 = true;
        gdjs.PURPLECode.GDbuttonObjects1[k] = gdjs.PURPLECode.GDbuttonObjects1[i];
        ++k;
    }
}
gdjs.PURPLECode.GDbuttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("walllock"), gdjs.PURPLECode.GDwalllockObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDwalllockObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDwalllockObjects1[i].hide();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.PURPLECode.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PURPLECode.GDbuttonObjects1.length;i<l;++i) {
    if ( gdjs.PURPLECode.GDbuttonObjects1[i].getBehavior("Animation").getAnimationName() == "buttonidle" ) {
        isConditionTrue_0 = true;
        gdjs.PURPLECode.GDbuttonObjects1[k] = gdjs.PURPLECode.GDbuttonObjects1[i];
        ++k;
    }
}
gdjs.PURPLECode.GDbuttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("walllock"), gdjs.PURPLECode.GDwalllockObjects1);
{for(var i = 0, len = gdjs.PURPLECode.GDwalllockObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDwalllockObjects1[i].hide(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("addbuttonfloor"), gdjs.PURPLECode.GDaddbuttonfloorObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.PURPLECode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDplayerObjects1Objects, gdjs.PURPLECode.mapOfGDgdjs_9546PURPLECode_9546GDaddbuttonfloorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12085652);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PURPLECode.GDaddbuttonfloorObjects1 */
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs.PURPLECode.GDbuttonObjects1);
{gdjs.evtTools.sound.playSound(runtimeScene, "Click.mp3", false, 100, 1);
}{for(var i = 0, len = gdjs.PURPLECode.GDbuttonObjects1.length ;i < len;++i) {
    gdjs.PURPLECode.GDbuttonObjects1[i].putAround((( gdjs.PURPLECode.GDaddbuttonfloorObjects1.length === 0 ) ? 0 :gdjs.PURPLECode.GDaddbuttonfloorObjects1[0].getCenterXInScene()), (( gdjs.PURPLECode.GDaddbuttonfloorObjects1.length === 0 ) ? 0 :gdjs.PURPLECode.GDaddbuttonfloorObjects1[0].getCenterYInScene()), gdjs.randomWithStep(40, 200, 0), gdjs.randomWithStep(10, 70, 0));
}
}}

}


};

gdjs.PURPLECode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PURPLECode.GDplayerObjects1.length = 0;
gdjs.PURPLECode.GDplayerObjects2.length = 0;
gdjs.PURPLECode.GDfloorObjects1.length = 0;
gdjs.PURPLECode.GDfloorObjects2.length = 0;
gdjs.PURPLECode.GDbrickwallObjects1.length = 0;
gdjs.PURPLECode.GDbrickwallObjects2.length = 0;
gdjs.PURPLECode.GDwoodObjects1.length = 0;
gdjs.PURPLECode.GDwoodObjects2.length = 0;
gdjs.PURPLECode.GDbasic_9595guyObjects1.length = 0;
gdjs.PURPLECode.GDbasic_9595guyObjects2.length = 0;
gdjs.PURPLECode.GDbookObjects1.length = 0;
gdjs.PURPLECode.GDbookObjects2.length = 0;
gdjs.PURPLECode.GDnotebook_9595countObjects1.length = 0;
gdjs.PURPLECode.GDnotebook_9595countObjects2.length = 0;
gdjs.PURPLECode.GDbaldiappearObjects1.length = 0;
gdjs.PURPLECode.GDbaldiappearObjects2.length = 0;
gdjs.PURPLECode.GDhead_9595basicObjects1.length = 0;
gdjs.PURPLECode.GDhead_9595basicObjects2.length = 0;
gdjs.PURPLECode.GDhuggerbotObjects1.length = 0;
gdjs.PURPLECode.GDhuggerbotObjects2.length = 0;
gdjs.PURPLECode.GDbuttonObjects1.length = 0;
gdjs.PURPLECode.GDbuttonObjects2.length = 0;
gdjs.PURPLECode.GDwalllockObjects1.length = 0;
gdjs.PURPLECode.GDwalllockObjects2.length = 0;
gdjs.PURPLECode.GDNewSprite3DObjects1.length = 0;
gdjs.PURPLECode.GDNewSprite3DObjects2.length = 0;
gdjs.PURPLECode.GDaddbuttonfloorObjects1.length = 0;
gdjs.PURPLECode.GDaddbuttonfloorObjects2.length = 0;
gdjs.PURPLECode.GDbook2Objects1.length = 0;
gdjs.PURPLECode.GDbook2Objects2.length = 0;
gdjs.PURPLECode.GDfadescreenObjects1.length = 0;
gdjs.PURPLECode.GDfadescreenObjects2.length = 0;
gdjs.PURPLECode.GDNewTextObjects1.length = 0;
gdjs.PURPLECode.GDNewTextObjects2.length = 0;

gdjs.PURPLECode.eventsList1(runtimeScene);

return;

}

gdjs['PURPLECode'] = gdjs.PURPLECode;
