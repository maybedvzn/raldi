gdjs.yctp2Code = {};
gdjs.yctp2Code.localVariables = [];
gdjs.yctp2Code.GDNewSpriteObjects1= [];
gdjs.yctp2Code.GDNewSpriteObjects2= [];
gdjs.yctp2Code.GDNewTextObjects1= [];
gdjs.yctp2Code.GDNewTextObjects2= [];
gdjs.yctp2Code.GDanswerObjects1= [];
gdjs.yctp2Code.GDanswerObjects2= [];
gdjs.yctp2Code.GDcheck1Objects1= [];
gdjs.yctp2Code.GDcheck1Objects2= [];
gdjs.yctp2Code.GDcheck2Objects1= [];
gdjs.yctp2Code.GDcheck2Objects2= [];
gdjs.yctp2Code.GDcheck3Objects1= [];
gdjs.yctp2Code.GDcheck3Objects2= [];


gdjs.yctp2Code.asyncCallback19499908 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.yctp2Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level2a", false);
}gdjs.yctp2Code.localVariables.length = 0;
}
gdjs.yctp2Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.yctp2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.yctp2Code.asyncCallback19499908(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.yctp2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "output - 2024-07-31T191436.464.wav", 1, true, 100, 1);
}{gdjs.evtsExt__MousePointerLock__ExitPointerLock.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer"), gdjs.yctp2Code.GDanswerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.yctp2Code.GDanswerObjects1.length;i<l;++i) {
    if ( gdjs.yctp2Code.GDanswerObjects1[i].getBehavior("Text").getText() == "14" ) {
        isConditionTrue_0 = true;
        gdjs.yctp2Code.GDanswerObjects1[k] = gdjs.yctp2Code.GDanswerObjects1[i];
        ++k;
    }
}
gdjs.yctp2Code.GDanswerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 1;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.yctp2Code.GDNewTextObjects1);
/* Reuse gdjs.yctp2Code.GDanswerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("check1"), gdjs.yctp2Code.GDcheck1Objects1);
{for(var i = 0, len = gdjs.yctp2Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDNewTextObjects1[i].getBehavior("Text").setText("2+4=");
}
}{for(var i = 0, len = gdjs.yctp2Code.GDanswerObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDanswerObjects1[i].getBehavior("Text").setText("");
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}{for(var i = 0, len = gdjs.yctp2Code.GDcheck1Objects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDcheck1Objects1[i].hide(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer"), gdjs.yctp2Code.GDanswerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.yctp2Code.GDanswerObjects1.length;i<l;++i) {
    if ( gdjs.yctp2Code.GDanswerObjects1[i].getBehavior("Text").getText() == "6" ) {
        isConditionTrue_0 = true;
        gdjs.yctp2Code.GDanswerObjects1[k] = gdjs.yctp2Code.GDanswerObjects1[i];
        ++k;
    }
}
gdjs.yctp2Code.GDanswerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 2;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.yctp2Code.GDNewTextObjects1);
/* Reuse gdjs.yctp2Code.GDanswerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("check2"), gdjs.yctp2Code.GDcheck2Objects1);
{for(var i = 0, len = gdjs.yctp2Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDNewTextObjects1[i].getBehavior("Text").setText("8UHETRG8434I92jmg894hf843323443");
}
}{for(var i = 0, len = gdjs.yctp2Code.GDanswerObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDanswerObjects1[i].getBehavior("Text").setText("");
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(3);
}{for(var i = 0, len = gdjs.yctp2Code.GDcheck2Objects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDcheck2Objects1[i].hide(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer"), gdjs.yctp2Code.GDanswerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.yctp2Code.GDanswerObjects1.length;i<l;++i) {
    if ( gdjs.yctp2Code.GDanswerObjects1[i].getBehavior("Text").getText() != "" ) {
        isConditionTrue_0 = true;
        gdjs.yctp2Code.GDanswerObjects1[k] = gdjs.yctp2Code.GDanswerObjects1[i];
        ++k;
    }
}
gdjs.yctp2Code.GDanswerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 3;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.yctp2Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.yctp2Code.GDNewTextObjects1);
/* Reuse gdjs.yctp2Code.GDanswerObjects1 */
{for(var i = 0, len = gdjs.yctp2Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDNewTextObjects1[i].getBehavior("Text").setText("");
}
}{for(var i = 0, len = gdjs.yctp2Code.GDanswerObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDanswerObjects1[i].getBehavior("Text").setText("");
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}{gdjs.evtTools.sound.playSound(runtimeScene, "ERRSound.mp3", false, 80, 1);
}{for(var i = 0, len = gdjs.yctp2Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDNewSpriteObjects1[i].getBehavior("Animation").setAnimationName("glitch");
}
}{for(var i = 0, len = gdjs.yctp2Code.GDanswerObjects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDanswerObjects1[i].deleteFromScene(runtimeScene);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("check1"), gdjs.yctp2Code.GDcheck1Objects1);
gdjs.copyArray(runtimeScene.getObjects("check2"), gdjs.yctp2Code.GDcheck2Objects1);
{for(var i = 0, len = gdjs.yctp2Code.GDcheck1Objects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDcheck1Objects1[i].hide();
}
}{for(var i = 0, len = gdjs.yctp2Code.GDcheck2Objects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDcheck2Objects1[i].hide();
}
}{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 1);
}
{ //Subevents
gdjs.yctp2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("check1"), gdjs.yctp2Code.GDcheck1Objects1);
gdjs.copyArray(runtimeScene.getObjects("check2"), gdjs.yctp2Code.GDcheck2Objects1);
gdjs.copyArray(runtimeScene.getObjects("check3"), gdjs.yctp2Code.GDcheck3Objects1);
{for(var i = 0, len = gdjs.yctp2Code.GDcheck1Objects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDcheck1Objects1[i].hide();
}
}{for(var i = 0, len = gdjs.yctp2Code.GDcheck2Objects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDcheck2Objects1[i].hide();
}
}{for(var i = 0, len = gdjs.yctp2Code.GDcheck3Objects1.length ;i < len;++i) {
    gdjs.yctp2Code.GDcheck3Objects1[i].hide();
}
}}

}


};

gdjs.yctp2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.yctp2Code.GDNewSpriteObjects1.length = 0;
gdjs.yctp2Code.GDNewSpriteObjects2.length = 0;
gdjs.yctp2Code.GDNewTextObjects1.length = 0;
gdjs.yctp2Code.GDNewTextObjects2.length = 0;
gdjs.yctp2Code.GDanswerObjects1.length = 0;
gdjs.yctp2Code.GDanswerObjects2.length = 0;
gdjs.yctp2Code.GDcheck1Objects1.length = 0;
gdjs.yctp2Code.GDcheck1Objects2.length = 0;
gdjs.yctp2Code.GDcheck2Objects1.length = 0;
gdjs.yctp2Code.GDcheck2Objects2.length = 0;
gdjs.yctp2Code.GDcheck3Objects1.length = 0;
gdjs.yctp2Code.GDcheck3Objects2.length = 0;

gdjs.yctp2Code.eventsList1(runtimeScene);

return;

}

gdjs['yctp2Code'] = gdjs.yctp2Code;
