// ==UserScript==
// @name         4399 Anti-Debug Bypass
// @namespace    http://tampermonkey.net/
// @version      1.3
// @description  绕过4399网站的无限debugger检测，移除登录弹窗，允许正常使用开发者工具
// @author       You
// @match        *://www.4399.com/*
// @match        *://h.4399.com/*
// @match        *://zuopin.4399.com/*
// @match        *://h.api.4399.com/*
// @match        *://zxwyouxi.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';
    
    // ============================================
    // 第一部分：绕过debugger检测
    // ============================================
    
    // 1. 重写setInterval，过滤debugger检测
    const originalSetInterval = window.setInterval;
    window.setInterval = function(callback, delay) {
        if (callback && callback.toString().includes('debugger')) {
            return;
        }
        if (callback && callback.toString().includes('consoleOpenCallback')) {
            return;
        }
        if (callback && (callback.toString().includes('check()') || callback.name === 'check')) {
            return;
        }
        // 拦截防沉迷心跳检测
        if (callback && callback.toString().includes('heartBeat')) {
            return;
        }
        return originalSetInterval.apply(this, arguments);
    };
    
    // 2. 重写setTimeout，过滤debugger检测
    const originalSetTimeout = window.setTimeout;
    window.setTimeout = function(callback, delay) {
        if (callback && callback.toString().includes('debugger')) {
            return;
        }
        return originalSetTimeout.apply(this, arguments);
    };
    
    // 3. 重写Function构造函数，阻止通过Function('debugger')()执行的debugger
    const originalFunction = window.Function;
    window.Function = function(...args) {
        if (args.some(arg => arg && arg.toString().includes('debugger'))) {
            return function() {};
        }
        return originalFunction.apply(this, args);
    };
    
    // 4. 覆盖consoleOpenCallback函数
    Object.defineProperty(window, 'consoleOpenCallback', {
        value: function() {},
        writable: false,
        configurable: false,
        enumerable: true
    });
    
    // 5. 覆盖check函数
    Object.defineProperty(window, 'check', {
        value: function() {},
        writable: false,
        configurable: false,
        enumerable: true
    });
    
    // 6. 覆盖Anti_numtots和_windon_handler变量
    Object.defineProperty(window, 'Anti_numtots', {
        value: 0,
        writable: false,
        configurable: false,
        enumerable: true
    });
    Object.defineProperty(window, '_windon_handler', {
        value: null,
        writable: false,
        configurable: false,
        enumerable: true
    });
    
    // ============================================
    // 第二部分：移除F12和右键菜单禁用
    // ============================================
    
    // 7. 禁用事件监听器
    const originalAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (type === 'keydown' && listener) {
            const listenerStr = listener.toString();
            if (listenerStr.includes('event.keyCode==123') || 
                listenerStr.includes('event.keyCode===123') ||
                listenerStr.includes('event.ctrlKey && event.shiftKey')) {
                return;
            }
        }
        if (type === 'contextmenu' && listener) {
            const listenerStr = listener.toString();
            if (listenerStr.includes('return false')) {
                return;
            }
        }
        return originalAddEventListener.apply(this, arguments);
    };
    
    // 8. 拦截直接设置onkeydown属性
    const originalOnkeydownDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'onkeydown');
    if (originalOnkeydownDescriptor) {
        Object.defineProperty(HTMLElement.prototype, 'onkeydown', {
            set: function(value) {
                if (value && typeof value === 'function') {
                    const valueStr = value.toString();
                    if (valueStr.includes('event.keyCode==123') || 
                        valueStr.includes('event.ctrlKey && event.shiftKey')) {
                        return;
                    }
                }
                return originalOnkeydownDescriptor.set.call(this, value);
            },
            get: function() {
                return originalOnkeydownDescriptor.get.call(this);
            },
            configurable: true,
            enumerable: true
        });
    }
    
    // 9. 拦截document.onkeydown和window.onkeydown
    const originalDocumentOnkeydownDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'onkeydown');
    if (originalDocumentOnkeydownDescriptor) {
        Object.defineProperty(Document.prototype, 'onkeydown', {
            set: function(value) {
                if (value && typeof value === 'function') {
                    const valueStr = value.toString();
                    if (valueStr.includes('event.keyCode==123') || 
                        valueStr.includes('event.ctrlKey && event.shiftKey')) {
                        return;
                    }
                }
                return originalDocumentOnkeydownDescriptor.set.call(this, value);
            },
            get: function() {
                return originalDocumentOnkeydownDescriptor.get.call(this);
            },
            configurable: true,
            enumerable: true
        });
    }
    
    // ============================================
    // 第三部分：移除登录弹窗和遮罩
    // ============================================
    
    // 10. 移除弹窗和遮罩的函数
    function removeAntiDialog() {
        // 移除遮罩
        const masks = document.querySelectorAll('#Anti_mask, .cmMask');
        masks.forEach(mask => {
            mask.remove();
            console.log('已移除遮罩');
        });
        
        // 移除弹窗
        const dialogs = document.querySelectorAll('#Anti_open, .sdkDialog');
        dialogs.forEach(dialog => {
            dialog.remove();
            console.log('已移除登录弹窗');
        });
        
        // 显示被隐藏的游戏元素
        const pusher = document.getElementById('pusher');
        if (pusher) {
            pusher.style.display = 'none';
            pusher.style.height = '0px';
        }
        
        // 确保游戏区域可见
        const gamebox = document.getElementById('gamebox');
        if (gamebox) {
            gamebox.style.display = 'block';
        }
        
        const swfdiv = document.getElementById('swfdiv');
        if (swfdiv) {
            swfdiv.style.display = 'block';
        }
    }
    
    // 11. 覆盖防沉迷系统的相关函数
    Object.defineProperty(window, 'Anti_showSWF', {
        value: function() {
            const pusher = document.getElementById('pusher');
            if (pusher) {
                pusher.style.display = 'none';
                pusher.style.height = '0px';
            }
        },
        writable: false,
        configurable: false
    });
    
    Object.defineProperty(window, 'Anti_hideSWF', {
        value: function() {},
        writable: false,
        configurable: false
    });
    
    Object.defineProperty(window, 'hiddenswf', {
        value: function() {},
        writable: false,
        configurable: false
    });
    
    Object.defineProperty(window, 'displayswf', {
        value: function() {
            const pusher = document.getElementById('pusher');
            if (pusher) {
                pusher.style.display = 'none';
                pusher.style.height = '0px';
            }
        },
        writable: false,
        configurable: false
    });
    
    // 12. 覆盖弹窗显示函数
    Object.defineProperty(window, 'showWindows', {
        value: function() {},
        writable: false,
        configurable: false
    });
    
    Object.defineProperty(window, 'showClientDenied', {
        value: function() {},
        writable: false,
        configurable: false
    });
    
    Object.defineProperty(window, 'showClientDeniedShowLogin', {
        value: function() {},
        writable: false,
        configurable: false
    });
    
    Object.defineProperty(window, 'showClientDeniedForUniLoginFalse', {
        value: function() {},
        writable: false,
        configurable: false
    });
    
    // 13. 覆盖Anti_close函数
    Object.defineProperty(window, 'Anti_close', {
        value: function() {
            removeAntiDialog();
        },
        writable: false,
        configurable: false
    });
    
    // ============================================
    // 第四部分：拦截jQuery
    // ============================================
    
    const interceptJQuery = function() {
        if (window.jQuery) {
            const originaljQueryOn = window.jQuery.fn.on;
            window.jQuery.fn.on = function(events, selector, data, handler) {
                if (events === 'keydown' && typeof selector === 'function') {
                    const handlerStr = selector.toString();
                    if (handlerStr.includes('event.keyCode==123') || 
                        handlerStr.includes('event.ctrlKey && event.shiftKey')) {
                        return this;
                    }
                }
                if (events === 'contextmenu' && typeof selector === 'function') {
                    const handlerStr = selector.toString();
                    if (handlerStr.includes('return false')) {
                        return this;
                    }
                }
                return originaljQueryOn.apply(this, arguments);
            };
            
            if (window.jQuery.fn.keydown) {
                const originalKeydown = window.jQuery.fn.keydown;
                window.jQuery.fn.keydown = function(handler) {
                    if (handler && typeof handler === 'function') {
                        const handlerStr = handler.toString();
                        if (handlerStr.includes('event.keyCode==123') || 
                            handlerStr.includes('event.ctrlKey && event.shiftKey')) {
                            return this;
                        }
                    }
                    return originalKeydown.apply(this, arguments);
                };
            }
        }
    };
    
    const jQueryCheckInterval = setInterval(function() {
        if (window.jQuery) {
            interceptJQuery();
            clearInterval(jQueryCheckInterval);
        }
    }, 100);
    
    // ============================================
    // 第五部分：其他辅助功能
    // ============================================
    
    // 14. 拦截eval和new Function中的debugger
    const originalEval = window.eval;
    window.eval = function(code) {
        if (typeof code === 'string' && code.includes('debugger')) {
            return;
        }
        return originalEval.apply(this, arguments);
    };
    
    // 15. 控制台输出提示
    console.log('4399 Anti-Debug Bypass脚本已加载');
    
    // 16. 页面加载完成后执行清理
    window.addEventListener('DOMContentLoaded', function() {
        removeAntiDialog();
        console.log('反调试事件监听器已移除');
    });
    
    // 17. 定期检查并移除弹窗（防止动态加载）
    const removeInterval = setInterval(function() {
        const mask = document.getElementById('Anti_mask');
        const dialog = document.getElementById('Anti_open');
        if (mask || dialog) {
            removeAntiDialog();
        }
    }, 500);
    
    // 10秒后停止定期检查
    setTimeout(function() {
        clearInterval(removeInterval);
    }, 10000);
    
})();