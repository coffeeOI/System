// 简单的测试文件
var Test = {
    init: function() {
        console.log('Test script loaded successfully!');
        if (typeof Utils !== 'undefined') {
            console.log('Utils is available!');
        } else {
            console.log('Utils is NOT available!');
        }
    }
};

// 挂载到window对象
window.Test = Test;