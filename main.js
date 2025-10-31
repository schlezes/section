// window on load

/*global
     window
     getComputedStyle
*/

//  adjust section property height to match image property height

function adjust() {
    "use strict";
    var a = document.getElementsByClassName('image_right')[0];
    var imageHeight = window.parseInt(getComputedStyle(a, null).height, 10);
    var b = document.getElementById("last");
    var distance = window.parseInt(getComputedStyle(b).height, 10);
    if (imageHeight > distance) {
        b.style.height = imageHeight + "px";
    } else {
        return;
    }
    console.log(imageHeight);
    console.log(distance);
}

// do not use window.onload = myFunction directly.
// use this to "test" to see if other functions are loading
// can interfere with other window.onloads in process
// use this one
//  this is preferred onload function
//  in replace of window.onload = function()

function testOnLoad() {
    "use strict";
    if (window.attachEvent) {
        window.attachEvent('onload', adjust);
    } else if (window.addEventListener) {
        window.addEventListener('load', adjust, false);
    } else {
        document.addEventListener('load', adjust, false);
    }
}

window.onload = testOnLoad;
window.onresize = adjust;