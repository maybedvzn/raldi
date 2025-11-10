gdjs.yctp1Code = {};
gdjs.yctp1Code.localVariables = [];
gdjs.yctp1Code.GDNewSpriteObjects1= [];
gdjs.yctp1Code.GDNewSpriteObjects2= [];
gdjs.yctp1Code.GDNewTextObjects1= [];
gdjs.yctp1Code.GDNewTextObjects2= [];
gdjs.yctp1Code.GDanswerObjects1= [];
gdjs.yctp1Code.GDanswerObjects2= [];
gdjs.yctp1Code.GDcheck1Objects1= [];
gdjs.yctp1Code.GDcheck1Objects2= [];
gdjs.yctp1Code.GDcheck2Objects1= [];
gdjs.yctp1Code.GDcheck2Objects2= [];
gdjs.yctp1Code.GDcheck3Objects1= [];
gdjs.yctp1Code.GDcheck3Objects2= [];


gdjs.yctp1Code.asyncCallback19465300 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.yctp1Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level1", false);
}gdjs.yctp1Code.localVariables.length = 0;
}
gdjs.yctp1Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.yctp1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(5), (runtimeScene) => (gdjs.yctp1Code.asyncCallback19465300(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.yctp1Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "output - 2024-07-31T191436.464.wav", true, 100, 1);
}{gdjs.evtsExt__MousePointerLock__ExitPointerLock.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer"), gdjs.yctp1Code.GDanswerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.yctp1Code.GDanswerObjects1.length;i<l;++i) {
    if ( gdjs.yctp1Code.GDanswerObjects1[i].getBehavior("Text").getText() == "13" ) {
        isConditionTrue_0 = true;
        gdjs.yctp1Code.GDanswerObjects1[k] = gdjs.yctp1Code.GDanswerObjects1[i];
        ++k;
    }
}
gdjs.yctp1Code.GDanswerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 1;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.yctp1Code.GDNewTextObjects1);
/* Reuse gdjs.yctp1Code.GDanswerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("check1"), gdjs.yctp1Code.GDcheck1Objects1);
{for(var i = 0, len = gdjs.yctp1Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDNewTextObjects1[i].getBehavior("Text").setText("3+7=");
}
}{for(var i = 0, len = gdjs.yctp1Code.GDanswerObjects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDanswerObjects1[i].getBehavior("Text").setText("");
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}{for(var i = 0, len = gdjs.yctp1Code.GDcheck1Objects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDcheck1Objects1[i].hide(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer"), gdjs.yctp1Code.GDanswerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.yctp1Code.GDanswerObjects1.length;i<l;++i) {
    if ( gdjs.yctp1Code.GDanswerObjects1[i].getBehavior("Text").getText() == "12" ) {
        isConditionTrue_0 = true;
        gdjs.yctp1Code.GDanswerObjects1[k] = gdjs.yctp1Code.GDanswerObjects1[i];
        ++k;
    }
}
gdjs.yctp1Code.GDanswerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 2;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.yctp1Code.GDNewTextObjects1);
/* Reuse gdjs.yctp1Code.GDanswerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("check2"), gdjs.yctp1Code.GDcheck2Objects1);
{for(var i = 0, len = gdjs.yctp1Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDNewTextObjects1[i].getBehavior("Text").setText("9+7");
}
}{for(var i = 0, len = gdjs.yctp1Code.GDanswerObjects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDanswerObjects1[i].getBehavior("Text").setText("");
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(3);
}{for(var i = 0, len = gdjs.yctp1Code.GDcheck2Objects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDcheck2Objects1[i].hide(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer"), gdjs.yctp1Code.GDanswerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.yctp1Code.GDanswerObjects1.length;i<l;++i) {
    if ( gdjs.yctp1Code.GDanswerObjects1[i].getBehavior("Text").getText() == "16" ) {
        isConditionTrue_0 = true;
        gdjs.yctp1Code.GDanswerObjects1[k] = gdjs.yctp1Code.GDanswerObjects1[i];
        ++k;
    }
}
gdjs.yctp1Code.GDanswerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 3;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.yctp1Code.GDNewTextObjects1);
/* Reuse gdjs.yctp1Code.GDanswerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("check3"), gdjs.yctp1Code.GDcheck3Objects1);
{for(var i = 0, len = gdjs.yctp1Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDNewTextObjects1[i].getBehavior("Text").setText("QUESTIONS SOLVED!");
}
}{for(var i = 0, len = gdjs.yctp1Code.GDanswerObjects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDanswerObjects1[i].getBehavior("Text").setText("");
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}{for(var i = 0, len = gdjs.yctp1Code.GDcheck3Objects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDcheck3Objects1[i].hide(false);
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "output - 2024-07-31T194659.142.wav", false, 80, 1);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "output - 2024-07-31T193252.573.wav", false, 50, 1);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) == 0;
if (isConditionTrue_0) {

{ //Subevents
gdjs.yctp1Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("check1"), gdjs.yctp1Code.GDcheck1Objects1);
gdjs.copyArray(runtimeScene.getObjects("check2"), gdjs.yctp1Code.GDcheck2Objects1);
gdjs.copyArray(runtimeScene.getObjects("check3"), gdjs.yctp1Code.GDcheck3Objects1);
{for(var i = 0, len = gdjs.yctp1Code.GDcheck2Objects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDcheck2Objects1[i].hide();
}
}{for(var i = 0, len = gdjs.yctp1Code.GDcheck1Objects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDcheck1Objects1[i].hide();
}
}{for(var i = 0, len = gdjs.yctp1Code.GDcheck3Objects1.length ;i < len;++i) {
    gdjs.yctp1Code.GDcheck3Objects1[i].hide();
}
}}

}


};

gdjs.yctp1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.yctp1Code.GDNewSpriteObjects1.length = 0;
gdjs.yctp1Code.GDNewSpriteObjects2.length = 0;
gdjs.yctp1Code.GDNewTextObjects1.length = 0;
gdjs.yctp1Code.GDNewTextObjects2.length = 0;
gdjs.yctp1Code.GDanswerObjects1.length = 0;
gdjs.yctp1Code.GDanswerObjects2.length = 0;
gdjs.yctp1Code.GDcheck1Objects1.length = 0;
gdjs.yctp1Code.GDcheck1Objects2.length = 0;
gdjs.yctp1Code.GDcheck2Objects1.length = 0;
gdjs.yctp1Code.GDcheck2Objects2.length = 0;
gdjs.yctp1Code.GDcheck3Objects1.length = 0;
gdjs.yctp1Code.GDcheck3Objects2.length = 0;

gdjs.yctp1Code.eventsList1(runtimeScene);

return;

}

gdjs['yctp1Code'] = gdjs.yctp1Code;
